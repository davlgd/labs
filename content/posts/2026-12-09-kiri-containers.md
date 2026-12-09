---
author: davlgd
pubDatetime: 2026-12-09T13:37:00Z
title: "Kiri: a small Docker engine in Rust, for Linux and macOS"
description: "Small is the point"
tags:
  - Docker
  - Linux
  - macOS
  - Tools
ogImage: /images/2026-12-kiri-containers.webp
---

I have been [running Linux distributions on my Mac with a Docker alias](/posts/2024-02-docker-alias/) for years. It works, but it needs Docker Desktop: a big application for a small need, and not free for every company.

There are already many alternatives out there, from [Podman](https://podman.io/) to Apple's [container](https://github.com/apple/container), but recently I discovered [Kiri](https://github.com/libracoder/kiri). It is written in Rust and has been public for five weeks. Its name comes from *ntakịrị*, an Igbo word that means "small".

It keeps the `docker` command you already have and replaces the engine behind it.

## Two binaries where Docker has four

A Docker engine is a stack of programs, and a container goes through all of them. `dockerd` receives the request and hands it to `containerd`. For each container, `containerd` starts a shim, a small supervisor process that stays next to it, and the shim calls `runc` to create it.

Kiri keeps two programs, a daemon and one agent shared by every container:

```text
Docker   docker CLI → dockerd → containerd → shim → runc → container
Kiri     docker CLI → kiri daemon → kiri-init → container
```

The daemon speaks the [Docker Engine API](https://docs.docker.com/reference/api/engine/), so `docker`, Compose and buildx talk to it as they are. It is also the one that pulls the images from the registries.

The agent, `kiri-init`, is a static Rust binary of about 900 KB. It unpacks the layers, stacks them with overlayfs, sets up the network and answers DNS.

It then creates each container with a single `clone3` call, straight into new namespaces and into the container's cgroup. No process is added per container afterwards: the agent watches them all from one loop. Fewer programs to cross, fewer to keep in memory.

On Linux, both run on the host kernel: the daemon as a systemd service, `kiri-init` as a root process next to it. On a Mac, containers need a Linux kernel, so the daemon boots one virtual machine for all of them, with Apple's Virtualization framework:

```text
┌─ macOS ──────────────────┐         ┌─ Linux VM ─────────────────────┐
│ docker CLI → kiri daemon │─ vsock ─│ kiri-init (PID 1) → containers │
└──────────────────────────┘         └────────────────────────────────┘
```

The VM runs a custom kernel of about 10 MB, and `kiri-init` is its first process: there is no distribution inside, and no systemd.

The daemon stays on the Mac side and sends its orders to the agent over one vsock connection, a socket between a host and its guest.

[Precious Okwu](https://github.com/libracoder) wrote 454 of the 537 commits behind this version. The code is under the Apache-2.0 license (the guest kernel stays under GPL-2.0). Kiri runs on Windows too, with WSL 2.

I tested version 0.3.2, released two days ago, on Linux and on a Mac. The Mac was heavily loaded that day, so the measurements come from Linux.

## On Linux, a package and a socket

The Linux test ran in a Debian 13 virtual machine with 4 vCPUs, on a server that had nothing else to do. The `kiri-lite` package holds the engine alone, and Debian provides the `docker` CLI:

```bash
# fetch the engine and check it against the checksums of the release
curl -sLO https://github.com/libracoder/kiri/releases/download/v0.3.2/kiri-lite_0.3.2_amd64.deb
curl -sL https://github.com/libracoder/kiri/releases/download/v0.3.2/SHA256SUMS \
  | grep kiri-lite_0.3.2_amd64.deb | sha256sum -c -
sudo apt-get install -y ./kiri-lite_0.3.2_amd64.deb docker-cli

# start it, join its group (log in again after that), make it docker's engine
sudo systemctl enable --now kiri
sudo usermod -aG kiri "$USER"
docker context create kiri --docker host=unix:///run/kiri/docker.sock
docker context use kiri
```

`sha256sum -c -` reads the expected checksum from the pipe and answers `OK`. `enable --now` starts the service and keeps it at boot, `usermod -aG` adds a group to the user.

The package warns that members of the `kiri` group can run containers as root, exactly like those of the `docker` group on a classic setup.

Once started, the daemon listens on ports 80 and 443 of the loopback, for the local names shown further down. It also links `/var/run/docker.sock` to its own socket when no Docker engine holds it. Containers now start on Kiri:

```bash
$ docker run --rm alpine echo hello
hello

$ docker info --format '{{.OperatingSystem}}, kernel {{.KernelVersion}}, {{.NCPU}} CPUs, runtime {{.DefaultRuntime}}'
Kiri, kernel 6.12.122+deb13-cloud-amd64, 4 CPUs, runtime kiri
```

`--rm` removes the container when it exits, and `--format` picks four fields of `docker info`: the kernel in the answer is Debian's own, not a guest's.

Kiri and Docker can live on the same machine. Each engine has its own socket, its own images and its own containers: an image pulled on one is unknown to the other.

The context decides which engine the `docker` command talks to, and nothing else changes. `docker context use default` goes back to Docker Engine, and `docker context ls` lists the contexts, with a star next to the current one.

## Ten times faster to start

The README claims a container started and removed in 2.55 ms through the API on a Mac, and 188 ms against 697 ms for Docker Engine on Linux.

To check on my side, I wrote one script for both engines, `bench.py`. It times the life of an `alpine` container running `true`, through the API then through the `docker` CLI:

```python
#!/usr/bin/env python3
"""usage: bench.py SOCKET [RUNS] -- alpine running `true`: create, start, wait, remove"""
import http.client, json, socket, statistics, subprocess, sys, time

SOCK, RUNS = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 30

class Conn(http.client.HTTPConnection):
    def connect(self):
        self.sock = socket.socket(socket.AF_UNIX); self.sock.connect(SOCK)

def call(method, path, body=None):
    c = Conn("localhost"); data = json.dumps(body) if body is not None else None
    c.request(method, path, data, {"Content-Type": "application/json"} if data else {})
    r = c.getresponse(); out = r.read(); c.close()
    if r.status >= 300: raise SystemExit(f"{method} {path}: {r.status} {out[:200]}")
    return json.loads(out) if out else None

def api(net):
    t = time.perf_counter()
    cid = call("POST", "/containers/create", {"Image": "alpine", "Cmd": ["true"], "HostConfig": {"NetworkMode": net}})["Id"]
    call("POST", f"/containers/{cid}/start"); call("POST", f"/containers/{cid}/wait"); call("DELETE", f"/containers/{cid}")
    return (time.perf_counter() - t) * 1000

def cli(net):
    t = time.perf_counter()
    subprocess.run(["docker", "-H", f"unix://{SOCK}", "run", "--rm", "--network", net, "alpine", "true"], check=True)
    return (time.perf_counter() - t) * 1000

for name, fn in (("API", api), ("CLI", cli)):
    for net in ("none", "bridge"):
        for _ in range(5): fn(net)
        v = sorted(fn(net) for _ in range(RUNS))
        print(f"{name} {net:6}  p50 {statistics.median(v):7.1f} ms   min {v[0]:7.1f}   max {v[-1]:7.1f}")
```

Each line is the median of 30 runs after 5 warm-up runs, with no network (`none`) then with the bridge network that a plain `docker run` gets by default.

I ran it twice on Kiri, and twice on Debian's Docker Engine 26.1.5 (the `docker.io` package) in the same machine. Each engine had pulled `alpine` first, and only one was running at a time. Here is the first run of each engine:

```bash
$ chmod +x bench.py

$ ./bench.py /run/kiri/docker.sock
API none    p50    30.0 ms   min    23.6   max    40.1
API bridge  p50    62.9 ms   min    47.1   max    88.5
CLI none    p50    31.6 ms   min    28.5   max    37.1
CLI bridge  p50    59.0 ms   min    50.0   max   102.4

$ ./bench.py /var/run/docker.sock
API none    p50   423.8 ms   min   396.5   max   468.5
API bridge  p50   489.8 ms   min   435.3   max   594.5
CLI none    p50   345.0 ms   min   313.8   max   398.1
CLI bridge  p50   513.5 ms   min   467.5   max   571.2
```

The second runs gave the same picture. Through the API, Kiri took 30 ms without a network and 66 ms with the bridge, where Docker took 326 ms and 472 ms.

Depending on the line, Kiri starts a container seven to eleven times faster, and fourteen times on a single line of the first run.

Even its slowest run with a network beats Docker's fastest without one.

The README's 188 ms against 697 ms is a factor of 3.7, on another machine and another Docker version. The same line here, the CLI with the bridge, gives 59 ms against 514 ms.

Memory follows. After these runs, the Kiri daemon held 15 MB, where `dockerd` and `containerd` took 166 MB together. With a container running, the only other process on Kiri's side was the agent, `kiri-init`, with 2 MB of its own.

Starting fast is not everything. The README's own table shows a published port ten times slower than Docker's on bulk traffic, since Kiri relays it in user space. I did not measure that part.

## On a Mac, out of the way

Kiri 0.3.2 asks for macOS 14. There is a `.dmg` with a window, and a Homebrew formula. I took the archive from the GitHub release instead, to check it first:

```bash
# fetch the archive and its checksums from release v0.3.2, verify, unpack
gh release download v0.3.2 -R libracoder/kiri -p 'Kiri-0.3.2-arm64.tar.gz' -p SHA256SUMS
grep 'Kiri-0.3.2-arm64.tar.gz' SHA256SUMS | shasum -a 256 -c -
tar -xzf Kiri-0.3.2-arm64.tar.gz

# start the engine in the background, then declare it to docker
./Kiri.app/Contents/MacOS/kiri daemon &
./Kiri.app/Contents/MacOS/kiri setup --no-agent --no-profiles --no-domains
```

`gh release download` takes the repository with `-R` and one file pattern per `-p`. The application in the archive is signed and notarized by Apple.

`kiri setup` creates the Docker context and links the `kiri` command into `/usr/local/bin`. Its three options keep it from doing more:

- `--no-agent` installs no service started at login
- `--no-profiles` leaves the shell profile alone
- `--no-domains` skips the `*.kiri.local` names (they need a password)

It left my current context untouched, and kept the Compose and buildx plugins of Docker Desktop. The `kiri` command takes Docker's commands too (`kiri run`, `kiri ps`, `kiri compose up`) and always targets Kiri, whatever the current context.

Docker Desktop can run next to Kiri, and I had both started for a while. As on Linux, the context picks the engine, with one line for each direction:

```bash
docker context use kiri
docker context use desktop-linux
```

The Mac build ships its own benchmark, `kiri bench`. My Mac (M3 Pro, 12 cores) had a load average close to 40 that day, so I only keep an order of magnitude from it. Through the API, a container started and was removed in 1.5 ms without a network, and in 33 ms with the bridge.

## The rest of Docker

An engine is more than `run`. On the Mac, I went through what I use most:

```bash
# a published port: -d runs nginx in the background, -p maps 8080 to its port 80
docker run -d --name web -p 8080:80 nginx:alpine
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:8080/

# a memory limit, read from inside the container
docker run --rm --memory 64m alpine cat /sys/fs/cgroup/memory.max

# an amd64 image, through Rosetta
docker run --rm --platform linux/amd64 alpine uname -m

# a folder of the Mac, mounted in the container
echo 'hello from the Mac' > note.txt
docker run --rm -v "$PWD":/work alpine cat /work/note.txt
```

The four answers were the expected ones: `200` from nginx (`curl` only prints the HTTP status here), `67108864` for the limit, `x86_64` for the image, and the content of `note.txt`. On Linux, the published port and the memory limit answered the same. I did not try Compose there.

Kiri adds one thing I liked. Even without the `*.kiri.local` setup, every container answers on a local name, on the Mac and on Linux, with no line in `/etc/hosts`:

```bash
$ curl -s -o /dev/null -w '%{http_code}\n' http://web.kiri.localhost/
200
```

The same works over HTTPS, with a certificate from Kiri's own authority that I did not add to my keychain. Compose follows, with `<service>.<project>.kiri.localhost`. Here with two services in a `compose.yaml`, from a folder named `kiri-test`:

```yaml
services:
  web:
    image: nginx:alpine
  cache:
    image: valkey/valkey:alpine
```

```bash
$ docker compose up -d
$ curl -s -o /dev/null -w '%{http_code}\n' http://web.kiri-test.kiri.localhost/
200

$ docker compose exec -T web nc -zv cache 6379
cache (172.18.0.2:6379) open
```

`up -d` prints its progress, cut here. `nc -zv` only checks that a port answers: from `web`, the name `cache` resolves and Valkey listens.

## A VM that sleeps

On the Mac, the VM stops after 60 seconds with no container running. `kiri engine status` reads the engine's state without waking it up:

```bash
$ docker compose down
$ docker rm -f web

$ kiri engine status
Kiri engine: asleep (VM idle; wakes on next request)
Version:     0.3.2 (Docker API 1.47)
Resources:   2 CPUs, 8 GiB
Containers:  0 running, 0 stopped
```

In that state, the daemon had a memory footprint of 19 MB. The next `docker run` wakes the VM.

The README says it takes about 0.15 seconds. On my loaded Mac, the daemon logged a boot of 1 to 1.7 seconds, and the command returned in 1 to 2 seconds. One wake took more than 14 seconds.

A detail to know: after a `docker build`, the BuildKit container stays up for about five minutes and keeps the VM awake during that time.

## Five weeks in public

Kiri does a lot for its age: a release every few days, and a long list of features that goes from Kubernetes to USB devices. I tested none of those, and I never opened the graphical application that comes with the Mac build.

I left `kiri share` aside too. It publishes a local port on the internet, and that traffic goes through a service run by the project.

A project this young moves fast, so look at what it does to a Mac before you start it:

- the daemon listens on ports 80 and 443 of every interface
- it creates `~/.kiri`, `~/Kiri` and a disk in `~/Library/Application Support`
- opened after 14 days away, the application downloads its newest version

`kiri update --when-away off` turns that download off. `kiri setup --uninstall` stops the engine and removes the links, and the data folders are yours to delete.

Still, an engine that starts a container ten times faster on Linux, and sleeps on my Mac when I do not use it, is what I have wanted from Docker for years. I will keep both installed for a while, to see how Kiri ages over the next releases 😉
