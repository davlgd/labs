---
author: davlgd
pubDatetime: 2026-12-29T14:42:00Z
title: "Compile the Linux kernel with a GPU? Wait a minute"
description: "I tested gpucc on an RTX 3090 to see what the Linux kernel benchmark measures, what linking adds and how the CPU compiler FTLC compares."
subtitle: "Half a second, and then?"
tags:
  - Compiler
  - Linux
  - Hardware
  - Tools
ogImage: /images/2026-12-linux-kernel-gpu-compiler.webp
---

In 2004, Fabrice Bellard released [TCCBOOT](https://bellard.org/tcc/tccboot.html), a boot loader that compiled a Linux kernel from source, then started it. It took less than 15 seconds, on a Pentium 4.

This week, another compiler made headlines by doing it on a GPU: 1.46 million lines of C in 0.56 s with an RTX 3090, 49 times faster than GCC on a server CPU. [Tom's Hardware](https://www.tomshardware.com/software/programming/gpu-accelerated-c-compiler-produces-a-linux-kernel-49x-faster-than-an-epyc-cpu-with-only-an-rtx-3090-experimental-effort-yields-impressive-results-but-currently-produces-in-slower-binaries) explained the limits: slower programs, and linking not included. X mostly kept the number.

Moving ordinary software to the GPU is a hope as old as CUDA. In 2007, NVIDIA [opened its GPUs](https://www.webwire.com/ViewPressRel.asp?aId=27584) to "_virtually any developer_", for problems with a lot of maths. It worked for science, rendering, and above all AI. But most software, compilers included, stayed on the CPU.

Big speedups were already debated back then. In 2010, Intel engineers (not the most neutral judges) [compared a GPU and a CPU](https://www.cs.umd.edu/class/fall2019/cmsc714/readings/Lee-GPU.pdf) with code tuned for both. The speedup, often claimed to be 10 to 1,000 times, fell to 2.5 times on average.

Is this time different? I have an RTX 3090 at hand, so I tried.

## A C compiler, on the card

[gpucc](https://github.com/kklemon/gpucc) is written in CUDA by Kristian Klemon, under the MIT licence. The CPU sends the source files to the card and gets object files back. Preprocessing, parsing, register allocation and code generation happen on the GPU. For the kernel, some inline assembly stays on the CPU.

That's the impressive part, because C doesn't look like a job for thousands of threads. To know if a quote opens or closes a string, you have to read what comes before.

gpucc turns this into a [parallel scan](https://github.com/kklemon/gpucc/blob/master/docs/architecture.md): each thread computes what its piece of text does to every possible state, then the results are combined. It's not the first attempt: in 2021, [Pareas](https://github.com/Snektron/pareas) came out of two theses at Leiden University, for a small language of its own.

The project doesn't oversell it. Its README calls it an experimental proof of concept, not to be used in production, with generated code close to `-O0` or `-O1`.

## Half a second, for the right kernel

The test machine has a Core Ultra 7 270K Plus (8P+16E cores), Debian 13 and GCC 14.2. The kernel is Linux 6.12.6, like in the project's demo. Its configuration isn't published.

I started with the default one for x86-64. gpucc produced its 2,824 objects without an error, but they didn't link. I removed options until they did, but this kernel froze at startup.

So I went the other way, from `tinyconfig`, the smallest configuration, and added options back: SMP, PCI, ACPI, VirtIO, TCP/IP, ext4, cgroups, io_uring... This one boots. But with jump labels, a relocatable kernel or EFI, it doesn't. With swap or SELinux, it doesn't link.

That leaves 1,541 C files and 1.37 million lines, close to the demo. gpucc can start for each build, or stay loaded on the card as a daemon, as in the 0.56 s of the announcement:

| C files only | Time |
|---|---|
| GCC `-O2`, the kernel's default | 16.8 s |
| GCC `-O1` | 14.7 s |
| GCC `-O0` | 12.3 s, but 60 files fail |
| gpucc, cold start | 1.2 s |
| gpucc, daemon, first build | 0.92 s |
| gpucc, daemon, next builds | 0.58 s |

GCC still needs 12.3 s without optimising, so most of its time goes elsewhere. It ran 24 jobs at a time, and only fails at `-O0`, because the kernel relies on optimisations.

With the daemon, gpucc is 18 times faster than GCC at `-O2` for a first build. Then it keeps the prepared headers on the card, and reaches 29 times. Headers probably weigh a lot in this gap: GCC reads the same ones for each file, gpucc prepares them once.

## Then comes the rest of the build

A kernel build also generates headers, assembles `.S` files, checks objects with `objtool`, links everything and compresses the image. None of this moves to the GPU.

The project gives both times in [its benchmarks](https://github.com/kklemon/gpucc/blob/master/docs/benchmarks.md), for its own server and kernel configuration: with GCC, 27.6 s for the C files, but 54.5 s for the full build. On the test machine, GCC goes from 16.8 s for the C files to 21.7 s for the full build.

And with gpucc? It only handles the C files, so I did it in two steps. First, gpucc compiled them in 0.92 s, in a tree with its headers already generated. Then I ran the usual `make bzImage`, with [a small script](https://gist.github.com/davlgd/53ebd3d0a58f0d0eb916e69992176c63) acting as GCC.

Each time `make` asks for one of these files, the script copies the object gpucc has already built. For everything else, it calls GCC. Here are the totals, still on the test machine:

| Full build | Time |
|---|---|
| GCC only | 21.7 s |
| gpucc, then the rest of the build | 10.6 s |
| GCC, with the C files already compiled | 6.2 s |

For the C files alone, gpucc was 18 times faster than GCC: 0.92 s against 16.8 s. For the full build, it's only 2 times faster: 10.6 s against 21.7 s.

The last line only counts the rest of the build. It's more than the 4.9 s between 16.8 and 21.7 s, probably because a normal build does part of this work while the C files compile. This is what remains when they cost nothing, or [Amdahl's law](https://en.wikipedia.org/wiki/Amdahl%27s_law) at work.

gpucc stays above these 6.2 s mostly because the kernel it produces is bigger: 30.4 MB of machine code, against 11.6 MB with GCC. That's more to check, to link and to compress. These numbers are with `gzip`, the default on x86. With `xz`, the build was only 1.5 times faster.

And a full build isn't the most common case. Kernel developers often change one file, then build again: only this file is compiled, but the kernel is linked and compressed again. With `kernel/sched/fair.c`, it takes 4.3 s with GCC, including 1.3 s to compile the file. Even with an instant compiler, you would still wait 3 s.

## It boots, but what did we boot?

I wrote [a small init](https://gist.github.com/davlgd/6c1a8294e24c31a22e34fb7250231e3a) that times a few system calls, and ran both kernels in the same KVM virtual machine, with the same configuration:

| Operation | GCC | gpucc |
|---|---|---|
| `getppid` | 34 ns | 142 ns |
| Read 4 KB from tmpfs | 290 ns | 1,060 ns |
| Open and close a file in tmpfs | 324 ns | 3,570 ns |
| `fork`, exit and wait | 27 µs | 180 µs |
| TCP connection to 127.0.0.1 | works | times out |

The kernel built by gpucc is 4 to 11 times slower here. The last line is worse: UDP works on loopback, but TCP can't connect within 3 seconds. The project's demo only shows a `ping`.

Then I looked for the protections. My configuration enables many of them, and I checked two that depend on the compiler. The [stack protector](https://en.wikipedia.org/wiki/Buffer_overflow_protection) detects some buffer overflows when a function returns. [Retpolines](https://en.wikipedia.org/wiki/Retpoline) replace indirect jumps, against Spectre v2, on the CPUs that need them.

Both leave traces that `objdump` can count:

| In `vmlinux` | GCC | gpucc |
|---|---|---|
| Calls to `__stack_chk_fail` | 5,681 | 2 |
| References to retpoline thunks | 4,797 | 32 |

The kernel's configuration still says both are enabled. I used the command from the project's documentation, without the matching flags, but adding them changes nothing: gpucc has no code for these protections, and silently accepts any option it doesn't know.

`objtool` did complain, with more than 2,000 warnings. Over 400 are about another protection, on function returns, but none mentions the stack protector. And they don't stop the build.

The code can also be wrong. Ask gpucc for the opposite of `0.0`, and the program prints `0` where GCC's prints `-0`. It's [already reported](https://github.com/kklemon/gpucc/issues/4), with a fix proposed.

## And a more recent kernel?

Linux 6.12.6 is two years old, so I tried [7.4](https://www.kernel.org/), released this month, with the same options. gpucc fails on one file, and the link ends with 76 undefined references.

By handing 28 of the 1,586 files back to GCC, I got a kernel that boots when QEMU emulates the CPU. With KVM, on the real CPU, it crashes at startup.

gpucc is tuned for its targets, and it shows in the source. [One function](https://github.com/kklemon/gpucc/blob/15c7fcf6ddff818b627531815f4acb3fce88c94c/src/gpu_decl_pass.cuh#L1674) recognises, token by token, the kernel's bit-counting macro once expanded, to compute its value directly. The comment says that one file goes from 188 ms to 0.3 ms. It's clever, but fragile.

## Meanwhile, on the CPU

On [Hacker News](https://news.ycombinator.com/item?id=51079151), someone asked why gpucc wasn't compared with TCC, another compiler that barely optimises. It's the TinyCC that Bellard used in 2004, on a much older kernel. With this one, it stops in the first headers, but for smaller programs the question is a good one.

So I ran the comparison, and added [FTLC](https://github.com/rysana-os/ftlc), a C and C++ compiler released by Rysana on December 25, under the MIT licence. It runs on the CPU, and optimises at `-O3` by default.

I built zlib, Lua, zstd, mbedTLS and SQLite with each, then put them to work:

| Five programs | Build | Run |
|---|---|---|
| GCC `-O0` | 2.57 s | 15.1 s |
| GCC `-O2` | 14.97 s | 6.1 s |
| TCC 0.9.27 | 0.23 s | 23.2 s |
| gpucc, daemon, next builds | 0.34 s | 31.8 s |
| FTLC 0.5.4, `-O3` | 0.48 s | 5.9 s |

All of them produced the same output. TCC, in a Debian package made from 2020 sources, builds faster than the GPU, and its programs run faster too. These projects are small, and a card like this needs thousands of files to show what it can do. But plenty of C projects are this size.

gpucc's programs also take twice as long as GCC's at `-O0`, so its README is optimistic.

FTLC is the real good surprise here: almost as quick to build, for programs as fast as GCC's at `-O2`. Part of it comes from its design. It compiles all the files together and drops unused code. It also brings its own C library, so the run times don't only compare compilers.

You can try it on SQLite, published as [one big C file](https://www.sqlite.org/download.html). The times are from the same machine:

```bash
# 12.8 s
time gcc -O2 -o sqlite-gcc shell.c sqlite3.c -lm

# 0.18 s
time ftlc -o sqlite-ftlc shell.c sqlite3.c -lm

# 0.93 s, on a single core
time taskset -c 0 ftlc -o sqlite-ftlc shell.c sqlite3.c -lm
```

Even on one core, it's 14 times faster than GCC. A good part of the time we spend waiting for a compiler comes from how it was designed, not from the chip it runs on.

## No kernel for FTLC either

But FTLC won't build Linux. It refuses some of the kernel's options, like `-fshort-wchar`. Without them, it stops on `kernel/fork.c`, where the inline assembly uses directives it doesn't support. And its `.o` files contain source code, so only FTLC can link them.

At least it says so, with error messages and [a page](https://github.com/rysana-os/ftlc/blob/master/docs/differences.md) about what it does differently: no shared libraries, and no prebuilt ones either. Everything has to be compiled from source.

It's also a few days old. [Daniel Lemire](https://x.com/lemire/status/2136901692126118051) tried an earlier version on 13 libraries: 41 times faster than GCC on one core, for code 8% slower on average. But most of them needed changes to build, and Lemire wouldn't ship software compiled with it today.

So, are compilers finally moving to the GPU? For the kernel, not yet. Optimisations and linking are on gpucc's roadmap, and will tell how much of its lead survives. For other programs, the compiler to beat may no longer be GCC: FTLC came out the same week, and runs on a CPU.
