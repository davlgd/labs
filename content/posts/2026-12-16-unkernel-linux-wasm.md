---
author: davlgd
pubDatetime: 2026-12-16T13:37:00Z
title: "unkernel: Linux boots in a second, wherever Node runs"
description: "How unkernel runs Linux in Node.js and the browser, with a WebAssembly kernel and a Zig emulator for unmodified Arm64 programs."
subtitle: "Linux, one npx away"
tags:
  - Linux
  - WASM
  - Tools
ogImage: /images/2026-12-unkernel-linux-wasm.webp
---

In 2024, I wondered [what a minimal Linux is](/posts/2024-05-whats-a-minimal-linux/): a kernel, an init, and not much else. [unkernel](https://github.com/pithings/unkernel) gives another answer. It is Linux 7.3 built as a single [WebAssembly](https://webassembly.org/) module.

The same kernel boots from one command in a terminal, behind a few lines of JavaScript, or in a web page with a desktop and windows.

## A compiled kernel, an emulated CPU

Running Linux in a browser is not new. Projects like [v86](https://github.com/copy/v86) emulate a whole PC: faithful, but the kernel runs as emulated code too. Others drop the kernel and answer the syscalls themselves, or rebuild each program for WebAssembly.

unkernel splits the machine in two. The kernel is compiled code: its scheduler, its memory management, ext4 and the TCP/IP stack run as WebAssembly, with real page tables.

Only user programs are emulated, by an aarch64 CPU written in Zig and linked into the kernel. A JIT compiles their hot code to WebAssembly as it runs.

So the binaries are the ones Alpine and Debian ship for arm64, unmodified. When one of them makes a syscall, the emulator hands it to the kernel, where it runs as compiled code.

## One command

unkernel is the work of [Pooya Parsa](https://github.com/pi0). The project is under GPL-2.0-or-later, its kernel patches under GPL-2.0-only like Linux itself, the JavaScript SDK under the MIT license.

The npm package has no dependency, weighs 18 MB once unpacked, kernel included, and needs Node 24.20 or a later version to run on your machine.

I ran the sessions below with the release of December 11, on a Mac (M3 Pro) and in a Debian 13 container on an x86-64 server, both with Node 26.15:

```bash
npx unkernel@0.3.0-261211-8c60aa6
```

The first run downloads an Alpine image of 4 MB, checks it and keeps it in `~/.cache/unkernel`. Then the kernel log scrolls and a prompt appears. `Ctrl-]` quits:

```bash
Welcome to Alpine Linux v3.24 on unkernel (aarch64)
~ ⇒ uname -a
Linux unkernel 7.3.8+ #bdb9ff8723eb Tue Dec  8 09:12:39 UTC 2026 aarch64 Linux

~ ⇒ id
uid=1000(user) gid=1000(user) groups=10(wheel),18(audio),23(input),27(video),100(users),1000(user)
```

The console belongs to `user`, who has `sudo` without a password. On the Mac, the kernel log shows `/init` starting 46 ms after boot. With `--input '{0.3}sudo poweroff\n'`, the command is typed after 0.3 seconds: a whole run took between 1.1 and 1.6 seconds, `npx` included.

## Is it really Linux?

A syscall emulator gives itself away quickly: ask for something its authors did not plan. I asked for a new PID namespace with its own `/proc`, then for the cgroup tree:

```bash
~ ⇒ sudo unshare --pid --fork --mount-proc ps aux
PID   USER     TIME  COMMAND
    1 root      0:00 ps aux

~ ⇒ cat /sys/fs/cgroup/cgroup.controllers
pids
```

`unshare --pid` creates the namespace, `--fork` runs `ps` as its first process and `--mount-proc` gives it a `/proc` of its own: `ps` sees itself as PID 1. As for the root, `mount` shows an overlay, on top of a read-only [EROFS](https://erofs.docs.kernel.org/) image.

The network is there too, as a user-mode NAT over the host's sockets. Packages come from Alpine's regular mirrors, and a command that is not installed gets fetched when you type it. The progress bars are removed from this output:

```bash
~ ⇒ jq --version
jq: not found, fetching the apk index
apk add cmd:jq
(1/2) Installing oniguruma (6.9.10-r0)
(2/2) Installing jq (1.8.2-r0)
Executing busybox-1.37.0-r31.trigger
OK: 9493 KiB in 20 packages
jq-1.8.2
```

`fork` usually breaks in Linux ports to WebAssembly, since it needs an MMU to copy pages. Here it works, from a Python installed in less than five seconds on the server.

The `-q` option keeps `apk` quiet during the installation:

```bash
~ ⇒ sudo apk add -q python3
~ ⇒ python3 -c "import os; print('parent' if os.fork() else 'child')"
child
parent
```

## Files, ports and a disk

By default, everything written in the guest lives in memory and is gone at exit. Three options of the CLI connect the guest to the host, for files, ports and storage:

- `--mount DIR:PATH` shares a host directory, through 9p
- `--forward HOST:GUEST` opens a port on `127.0.0.1` that reaches a guest server
- `--data FILE` attaches a disk image where changes persist

I started with a folder, shared in both directions:

```bash
$ echo 'hello from the host' > note.txt
$ npx unkernel@0.3.0-261211-8c60aa6 --mount .:/work

~ ⇒ cat /work/note.txt
hello from the host
~ ⇒ uname -m > /work/from-guest.txt
```

After the session, `from-guest.txt` is in the host folder and holds `aarch64`.

Then a web server, in a new session started with `--forward 8000:80`. Port 80 needs `sudo`, `-d www` picks the folder to serve, and the `curl` command runs on the host, in a second terminal:

```bash
~ ⇒ sudo apk add -q python3
~ ⇒ mkdir www && echo 'served from the guest' > www/hello.txt
~ ⇒ sudo python3 -m http.server 80 -d www &

$ curl http://127.0.0.1:8000/hello.txt
served from the guest
```

The guest accepts no inbound connection from the network. The forward reaches it through a vsock, a socket between host and guest, not through its IP address.

With `--data my-data.img`, a file I wrote in the home directory was still there at the next boot. The image is a sparse file: 4 GiB announced, 2.4 MiB used on the server after that session.

## Scripted, with an exit code

`--input` types text into the console on a schedule: each number in braces is a wait, in seconds. `--timeout`, in seconds too, ends the session if the guest is still running.

Here unkernel boots, waits two seconds, reads a file and powers off. The kernel log and the shutdown messages are cut from this output:

```bash
$ npx unkernel@0.3.0-261211-8c60aa6 --timeout 60 \
    --input '{2}cat /etc/alpine-release\n{1}sudo poweroff\n'
~ ⇒ cat /etc/alpine-release
3.24.4
~ ⇒ sudo poweroff
[host] kernel exited: halt (code 0)

$ echo $?
0
```

The exit code tells how the guest ended: 0 for a power off (the host line calls it a halt), 124 when `--timeout` fires first, 253 for a kernel panic.

`--distro debian` boots Debian 13 the same way, from a 78 MB image, with `apt` and arm64 packages. `--distro none` stops at the base system, a BusyBox shell as root.

Enough to run a test in a real Linux from a CI job, with Node alone.

## From your own code

The CLI is a thin layer over a JavaScript SDK, in the same npm package. `createKernel` boots a machine, `exec` runs a program on pipes and returns its output, `exited` resolves when the guest stops. All of them fit in a `demo.mjs` file:

```js
// boot Alpine, run two programs on pipes, power off
import { createKernel, fetchDistro } from "unkernel";

const vm = await createKernel({ distro: await fetchDistro("alpine") });

const { stdout } = await vm.exec("uname", ["-sr"]);
console.log(stdout.trim());

const sum = await vm.exec("sha256sum", [], { input: "hello" });
console.log(sum.stdout.trim(), sum.exitCode);

vm.write("sudo poweroff\n");
const { code, kind } = await vm.exited;
console.log(code, kind);
```

```bash
$ npm install unkernel@0.3.0-261211-8c60aa6

$ node demo.mjs
Linux 7.3.8+
2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824  - 0
0 halt
```

`input` feeds the program's standard input, and `write` types into the console like `--input` did. `fetchDistro` reuses the Alpine image the CLI had already downloaded. On the Mac, the whole script took 0.64 second: a boot, two programs and a power off.

## The same kernel, in a tab

That package has a browser entry too. Without a `distro`, `createKernel` boots the same base system as `--distro none`, shipped next to the kernel, so a page needs nothing else.

This `index.html` sits next to `node_modules`:

```html
<!doctype html>
<meta charset="utf-8">
<title>unkernel in a page</title>
<pre id="out">booting...</pre>
<script type="module">
  // boot the base shell shipped in the package, run one program, show its output
  import { createKernel } from "./node_modules/unkernel/dist/web.mjs";

  const t0 = performance.now();
  const vm = await createKernel();
  const { stdout } = await vm.exec("uname", ["-srm"]);
  const ms = Math.round(performance.now() - t0);
  document.querySelector("#out").textContent = `${stdout.trim()} (${ms} ms)`;
</script>
```

Any static server will do, here Python's on port 8765:

```bash
python3 -m http.server 8765
```

At `http://localhost:8765/`, the page showed `Linux 7.3.8+ aarch64 (311 ms)`: a kernel booted and a program run in a third of a second here, with no build step.

The browser needs JSPI (Chrome 137, Firefox 153, Safari 27), and more than one CPU would ask for cross-origin isolation headers.

The project's [demo page](https://unkernel.dev/) goes much further. It booted Debian 13 on 4 CPUs here (half the threads of the device, 4 at most), behind a desktop with windows.

Its Terminal reported 1.45 seconds for the first boot, and `uname -a` printed the build ID of the npm package's kernel, in its SMP variant.

Two things differ from Node on that page. A browser cannot open a TCP socket, so the guest reaches the internet through a relay, a Wisp proxy set by the page. It sees the addresses you reach, and the content of anything not encrypted.

It worked on the first try: `curl -sI https://example.com` answered `HTTP/2 200` from the guest.

And the disk lives in the browser's storage. I wrote a file, reloaded the page, and found it again after a second boot of 893 ms.

## Fast to boot, slow to compute

unkernel pays for its emulated CPU in computing speed. Its README measures syscalls close to their native cost, but user code is emulated, JIT or not. I timed a loop and a reverse sort on the Mac, then in the guest, the script coming from a shared folder:

```bash
$ echo 'i=0; while [ $i -lt 200000 ]; do i=$((i+1)); done' > loop.sh
$ time sh loop.sh
real	0m0.570s
$ time sh -c "seq 100000 | sort -r | tail -1"
real	0m0.034s

~ ⇒ time sh /work/loop.sh
real	0m 8.15s
~ ⇒ time sh -c "seq 100000 | sort -r | tail -1"
real	0m 1.69s
```

Only the `real` lines are kept. The shells differ (bash on macOS, dash on Debian, BusyBox in the guest), so read these as orders of magnitude. On the x86-64 server, the same loop took 14.7 seconds in the guest against 0.3 second on the host.

This is a machine to run a tool or a test in, not one where you would compile a kernel.

The CLI boots a single CPU by default (`--cpus` asks for more), and the cgroup tree offered a single controller. There is no IPv6, and no ICMP beyond the gateway.

A WebAssembly trap in the kernel ends the session. And the project is five weeks old, with a release every few days: expect things to move.

What I keep is the size of the thing: 18 MB for a kernel with namespaces, overlayfs and a network stack. Two years after my minimal Linux, a whole system is one `npx` away.
