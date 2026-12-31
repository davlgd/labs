---
author: davlgd
pubDatetime: 2026-12-31T08:42:00Z
title: "Manage BIOS settings from Linux"
description: "Four bytes, no keyboard"
tags:
  - Hardware
  - Linux
  - Tutorials
ogImage: /images/2026-12-bios-settings-from-linux.webp
---

Last month, I was [slicing an Arc Pro B60](/posts/2026-11-14-arc-pro-b60-sriov/) on a recent motherboard. This time, two of these cards went into an older AM4 machine. Linux saw them both, but Intel's compute runtime found none.

The cause was in the BIOS settings, and I wasn't in front of the machine. This consumer board has no remote management, so I only had SSH. Can you change a BIOS setting from there? Yes, and the BIOS itself can tell you where each one is stored.

## The test bench

- [Gigabyte X470 AORUS GAMING 7 WIFI](https://www.gigabyte.com/Motherboard/X470-AORUS-GAMING-7-WIFI-rev-10), BIOS F65g
- [AMD Ryzen 9 3900XT](https://www.techpowerup.com/cpu-specs/ryzen-9-3900xt.c2308), 12 cores
- 4 x 16 GB of DDR4 ([Crucial CP16G4DFRA32A](https://www.crucial.com/memory/ddr4/cp16g4dfra32a))
- 2 x [ASRock Intel Arc Pro B60 Creator 24GB](https://www.asrock.com/Graphics-Card/Intel/Intel%20Arc%20Pro%20B60%20Creator%2024GB/)
- Samsung MZVLB1T0HBLR 1 TB, NVMe
- Corsair RM850e (2025)
- Ubuntu 26.10

## 256 MB out of 24 GB

The kernel log was clear about the problem:

```bash
$ sudo dmesg | grep -E '0b:00.0.*(resize|Small BAR)' | sort -u -k3
[    7.655610] xe 0000:0b:00.0: [drm] Attempting to resize bar from 256MiB -> 32768MiB
[    7.655615] xe 0000:0b:00.0: [drm] Can't resize VRAM BAR - platform support is missing. Consider enabling 'Resizable BAR' support in your BIOS
[    7.657260] xe 0000:0b:00.0: [drm] Small BAR device
```

A [BAR](https://en.wikipedia.org/wiki/PCI_configuration_space), for Base Address Register, is the window through which the processor reaches the memory of a card. By default it is 256 MB wide. [Resizable BAR](https://en.wikipedia.org/wiki/PCI_configuration_space#Resizable_BAR) lets it cover the whole memory, if the firmware leaves room above the first 4 GB of addresses.

Many cards work with a small window, only slower. With the [xe driver](https://docs.kernel.org/gpu/xe/index.html), [Intel's runtime refuses to start](https://github.com/intel/compute-runtime/blob/master/documentation/FAQ.md), so no [OpenCL](https://en.wikipedia.org/wiki/OpenCL) and no [SYCL](https://en.wikipedia.org/wiki/SYCL), the two usual ways to compute on these cards:

> WARNING: Resizable BAR not detected for device 0000:0b:00.0

Two options had to change: "Above 4G Decoding" and "Re-Size BAR Support".

## Your BIOS is a filesystem (kinda)

A [UEFI](https://en.wikipedia.org/wiki/UEFI) firmware keeps its settings in variables, stored in a flash chip. Some are only visible during boot, others stay available to the system. Linux shows them as files, with [efivarfs](https://docs.kernel.org/filesystems/efivarfs.html):

```bash
$ ls /sys/firmware/efi/efivars | grep -E '^(Setup|PCI_COMMON|HiiDB)-'
HiiDB-1b838190-4625-4ead-abc9-cd5e6af18fe0
PCI_COMMON-aca9f304-21e2-4852-9875-7ff4881d67a5
Setup-80e1202e-2697-4264-9cc9-80762c3e5863
Setup-ec87d643-eba4-4bb5-a1e5-3f3e36b20da9
```

Each name ends with the identifier of its owner. The first 4 bytes of a file are the attributes of the variable, the rest is its content. The second `Setup` holds 645 bytes, and most of the options live there, one after the other, with no name and no separator.

So the values are there, but which byte is which? A forum post would give you an offset for another board, or another BIOS version. Write there, and you may change something else.

## Ask the BIOS for its own map

The menus you see at boot are described in a standard format, the [UEFI Human Interface Infrastructure](https://uefi.org/specs/UEFI/2.10/33_Human_Interface_Infrastructure.html) (HII). It lists each option with its title, its possible values, and where the choice is stored: the name of a variable and an offset.

This firmware leaves a copy of that description in memory, and `HiiDB` says where:

```bash
$ sudo xxd /sys/firmware/efi/efivars/HiiDB-1b838190-4625-4ead-abc9-cd5e6af18fe0
00000000: 0600 0000 1397 1a00 0050 f2bc            .........P..
```

`xxd` prints the bytes in hexadecimal. After the attributes come a size, `0x1a9713` or 1.7 MB, and an address, `0xbcf25000`. Both are [little-endian](https://en.wikipedia.org/wiki/Endianness), so they read from right to left. The address can change at each boot: before I rebooted this machine, it was `0xacf25000`.

This script, `bios-find.py`, reads that memory through [/dev/mem](https://man7.org/linux/man-pages/man4/mem.4.html), decodes the menus and prints the options matching a pattern. It writes nothing:

```python
#!/usr/bin/env python3
# list the BIOS options matching a pattern, and where their value is stored
import re, struct, sys, uuid

EFI = "/sys/firmware/efi/efivars/"
BITS = uuid.UUID("82ddd68b-9163-4187-9b27-20a8fd60a71d").bytes_le
u16 = lambda b, o: struct.unpack_from("<H", b, o)[0]
u32 = lambda b, o: struct.unpack_from("<I", b, o)[0]

def strings(p):
    # string package: a language, then blocks numbered from 1
    out, i, o = {}, 1, u32(p, 8)
    lang = p[46:].split(b"\0")[0].decode()
    while p[o]:
        kind, o = p[o], o + 1
        if kind == 0x14:                                   # UTF-16 text
            end = o
            while u16(p, end): end += 2
            out[i] = p[o:end].decode("utf-16le", "replace")
            o, i = end + 2, i + 1
        elif kind == 0x20: out[i] = out.get(u16(p, o), ""); o += 2; i += 1
        elif kind == 0x21: i += u16(p, o); o += 2          # skipped numbers
        elif kind == 0x22: i += p[o]; o += 1
        else: sys.exit(f"unknown string block {kind:#x}")
    return out if lang.startswith("en") else {}

def options(f, text, pattern):
    # form package: a list of opcodes, one byte of type, one of length
    stores, show, bits, o = {}, False, False, 0
    while o + 2 <= len(f):
        op, size = f[o], f[o + 1] & 0x7F
        d = f[o:o + size]
        if op in (0x24, 0x26):                             # where values live
            i, g, s, n = (18, 2, 20, 22) if op == 0x24 else (2, 4, 24, 26)
            if size > n:
                name = d[n:].split(b"\0")[0].decode()
                stores[u16(d, i)] = f"{name}-{uuid.UUID(bytes_le=d[g:g + 16])}", u16(d, s)
        elif op in (0x05, 0x06, 0x07):                     # list, checkbox, number
            title = text.get(u16(d, 2), "")
            show = re.search(pattern, title, re.I) and u16(d, 8) in stores
            if show and (bits or op != 0x06 and d[13] & 3):
                print(f"\n{title}\n  skipped, not exactly one byte")
                show = False
            if show:
                var, length = stores[u16(d, 8)]
                print(f"\n{title}\n  {var}, {length} bytes\n  offset {u16(d, 10):#x}", end="")
                try: data = open(EFI + var, "rb").read()[4:]
                except OSError: data = b""
                print(", now", data[u16(d, 10)] if len(data) == length else "unknown, no variable of this size")
        elif op == 0x09 and show:                          # one possible value
            print(f"    {d[6]} = {text.get(u16(d, 2))}")
        elif op == 0x23: show = False                      # ordered list, not handled
        elif op == 0x5F: bits = bits or d[2:18] == BITS    # next option is a few bits
        elif op == 0x29: bits = False                      # end of a block
        o += max(size, 2)

# the firmware gives the size and the address of its menus
size, addr = struct.unpack("<II", open(EFI + "HiiDB-1b838190-4625-4ead-abc9-cd5e6af18fe0", "rb").read()[4:])
with open("/dev/mem", "rb") as mem:
    mem.seek(addr)
    db = mem.read(size)

o = 0
while o + 20 <= len(db):
    end, p, text, forms = o + u32(db, o + 16), o + 20, {}, []
    if end < p: sys.exit("no valid menu at this address")
    while p < end and db[p + 3] != 0xDF:
        length = u32(db, p) & 0xFFFFFF
        if length < 4: sys.exit("invalid menu")
        if db[p + 3] == 0x04: text.update(strings(db[p:p + length]))
        if db[p + 3] == 0x02: forms.append(db[p + 4:p + length])
        p += length
    for f in forms: options(f, text, sys.argv[1])
    o = end
```

It only knows the kinds of text blocks found on this board, and stops on any other. It handles lists, checkboxes and numbers stored on exactly one byte. It reports other sizes as skipped, and says nothing of other types, such as the boot order.

Here is what it finds with the settings from before the change, that I gave it as a copy:

```bash
$ chmod +x bios-find.py
$ sudo ./bios-find.py "above 4g dec|re-size|csm support"

CSM Support
  Setup-ec87d643-eba4-4bb5-a1e5-3f3e36b20da9, 645 bytes
  offset 0x21c, now 0
    0 = Disabled
    1 = Enabled

Above 4G Decoding
  Setup-ec87d643-eba4-4bb5-a1e5-3f3e36b20da9, 645 bytes
  offset 0x281, now 0
    0 = Disabled
    1 = Enabled

Re-Size BAR Support
  Setup-ec87d643-eba4-4bb5-a1e5-3f3e36b20da9, 645 bytes
  offset 0x282, now 0
    0 = Disabled
    1 = Auto

Above 4G Decoding
  PCI_COMMON-aca9f304-21e2-4852-9875-7ff4881d67a5, 8 bytes
  offset 0x3, now 0

Re-Size BAR Support
  PCI_COMMON-aca9f304-21e2-4852-9875-7ff4881d67a5, 8 bytes
  offset 0x4, now 0
    0 = Disabled
    1 = Auto
```

[CSM](https://en.wikipedia.org/wiki/UEFI#CSM_booting), the legacy boot mode that gets in the way of Resizable BAR, was already off. The two other options exist twice, in two menus with their own variables. I didn't look for which one wins, so I decided to change all four bytes, from 0 to 1.

The script also lists options that the menu hides, for a processor or a password for example, and doesn't say so. Finding one here doesn't mean the BIOS will honour it.

## Four bytes to write

Start with a backup, and keep it on another machine:

```bash
# archive every variable on the remote machine, then copy the file to yours
ssh -t myserver 'sudo tar -C /sys/firmware/efi -cf - efivars > efivars.tar'
scp myserver:efivars.tar .

# check that it is not empty
tar -tf efivars.tar | wc -l
```

`-t` opens a terminal, so that `sudo` can ask for your password. The archive is there to compare and to find the old values. It will not revive a board that no longer boots, and must not be extracted over `efivars`: `tar` could delete variables before writing them again.

The kernel marks most of these files as immutable. Its documentation explains why: with some buggy firmwares, removing a variable is enough to prevent the machine from starting. [chattr -i](https://man7.org/linux/man-pages/man1/chattr.1.html) lifts this protection, and `chattr +i` puts it back.

Attributes and data must also be written in one go. `bios-set.py` takes care of both, and refuses to write if the size or the current value is not the expected one:

```python
#!/usr/bin/env python3
# bios-set.py <variable> <expected size> <offset>=<old>:<new>...
import os, subprocess, sys

path, size, changes = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
old = open(path, "rb").read()
new = bytearray(old)
if len(old) != size + 4 or not changes:
    sys.exit("unexpected size or no change, nothing written")
for change in changes:
    offset, values = change.split("=")
    before, after = map(int, values.split(":"))
    position = int(offset, 16)
    if not 0 <= position < size or new[4 + position] != before:
        sys.exit(f"unexpected offset or value at {offset}, nothing written")
    new[4 + position] = after

# attributes and data must go in one single write
subprocess.run(["chattr", "-i", path], check=True)
try:
    fd = os.open(path, os.O_WRONLY)
    os.write(fd, new)
    os.close(fd)
finally:
    subprocess.run(["chattr", "+i", path], check=True)
if open(path, "rb").read() != new:
    sys.exit("MISMATCH, check before any reboot")
print("written")
```

It takes the file, the size given by `bios-find.py`, then the changes, as `offset=old:new`. Don't copy the values below: the names, sizes and offsets are those of this board, with this version of its BIOS. To get those of your machine, ask `bios-find.py`.

```bash
chmod +x ~/bios-set.py
cd /sys/firmware/efi/efivars

sudo ~/bios-set.py Setup-ec87d643-eba4-4bb5-a1e5-3f3e36b20da9 645 0x281=0:1 0x282=0:1
sudo ~/bios-set.py PCI_COMMON-aca9f304-21e2-4852-9875-7ff4881d67a5 8 0x3=0:1 0x4=0:1
```

If both commands printed `written`, and only then, restart the machine:

```bash
sudo systemctl reboot
```

To go back, as long as Linux runs, use `bios-set.py` again on both variables with the values swapped, `0x281=1:0` for example. Do it before any reboot if only one command worked.

For the record, I changed the settings of this machine with a longer version of `bios-set.py`. I tested the one above on copies of the variables, and it wrote the same bytes. You can also [test both scripts](https://gist.github.com/davlgd/38e159dca68274623f705bef89f8d0a2) on fake menus and variables, without touching your BIOS.

## 42 seconds later

That's how long the machine took to come back on SSH. Both cards had their full window:

```bash
$ sudo lspci -vv -d 8086:e211 | grep -A1 'Physical Resizable BAR'
	Capabilities: [420 v1] Physical Resizable BAR
		BAR 2: current size: 32GB, supported: 256MB 512MB 1GB 2GB 4GB 8GB 16GB 32GB
--
	Capabilities: [420 v1] Physical Resizable BAR
		BAR 2: current size: 32GB, supported: 256MB 512MB 1GB 2GB 4GB 8GB 16GB 32GB
```

`-d` selects the cards by their vendor and device identifiers, `-A1` keeps the line after each match. The size is a power of two, hence 32 GB for 24 GB of memory. The warning is gone, and Intel's runtime lists two GPUs with 22.7 GiB each, with OpenCL and [Level Zero](https://github.com/oneapi-src/level-zero), its own API.

## Should you do it?

If you can reach the keyboard, use the BIOS menu. It knows which options depend on each other, a script does not. When someone is in front of the screen, `sudo systemctl reboot --firmware-setup` restarts the machine and opens this menu directly.

This method also depends on the manufacturer. Here the variables were visible, writable, and the map was in memory. Another firmware may hide or lock any of them.

On Ubuntu, [Secure Boot](https://en.wikipedia.org/wiki/UEFI#Secure_Boot) also turns on [the kernel's lockdown](https://manpages.ubuntu.com/manpages/noble/man7/kernel_lockdown.7.html), and that closes `/dev/mem`. `bios-find.py` worked here because Secure Boot was off on this machine.

A valid value can still be a bad one, and a machine that no longer starts has no SSH. The first thing to try is then to clear the [CMOS](https://en.wikipedia.org/wiki/Nonvolatile_BIOS_memory), on the motherboard itself. If that's not enough, the next step is to write the whole BIOS to its chip again.

This machine is there to tinker with, and I could get to it the next day. I wouldn't try that on a server I can't reach, at the other end of the country.
