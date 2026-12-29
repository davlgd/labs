---
author: davlgd
pubDatetime: 2026-11-25T13:37:00Z
title: "ESP32 in 2026: thirteen chips behind one name"
description: "Compare thirteen Espressif chips by CPU, Wi-Fi, Bluetooth and memory, then see which ESP32 boards can run Linux."
subtitle: "Pick a letter"
tags:
  - Hardware
  - Tools
ogImage: /images/2026-11-esp32-chips-comparison.webp
---

The ESP32, launched by Espressif in 2016, is a small and cheap microcontroller with Wi-Fi and Bluetooth built in. It powers countless connected objects and maker projects.

But "an ESP32" used to mean one chip. Espressif's own chart now puts thirteen of them side by side, with different processors, radios and memory sizes, and picking the wrong one is easy. That chart is a wall of checkmarks, with no explanation. Let's analyze it:

- [Espressif SoC Product Portfolio](https://products.espressif.com/api/user/file/Espressif_SoC_Product_Portfolio.pdf) (PDF, August 2026)

## Five families

The chart groups its thirteen columns into five families, most of them named after a letter:

- "32": the original ESP32, the only one without a letter
- C: a single RISC-V core with Wi-Fi, for simpler devices
- H: no Wi-Fi, low-power parts for Thread, Zigbee and Bluetooth
- P: the fastest processor, and no radio at all
- S: Wi-Fi, with the extras for screens and cameras

Some families count several models. Here is how they differ, in broad strokes:

| Chip | Main cores | Clock | Wi-Fi | Bluetooth | Thread, Zigbee |
|---|---|---|---|---|---|
| ESP32 | 1 or 2, Xtensa | 240 MHz | Wi-Fi 4 | Classic, LE 4.2 | no |
| ESP32-C2 | 1, RISC-V | 120 MHz | Wi-Fi 4 | LE 5.0 | no |
| ESP32-C3 | 1, RISC-V | 160 MHz | Wi-Fi 4 | LE 5.0 | no |
| ESP32-C5 | 1, RISC-V | 240 MHz | Wi-Fi 6, 5 GHz | LE 5.3 | yes |
| ESP32-C6 | 1, RISC-V | 160 MHz | Wi-Fi 6 | LE 5.3 | yes |
| ESP32-C61 | 1, RISC-V | 160 MHz | Wi-Fi 6 | LE 5.0 | no |
| ESP32-H2 | 1, RISC-V | 96 MHz | no | LE 5.0 | yes |
| ESP32-H4 | 2, RISC-V | 96 MHz | no | LE 5.4 | yes |
| ESP32-H21 | 1, RISC-V | 96 MHz | no | LE 5.0 | yes |
| ESP32-P4 | 2, RISC-V | 400 MHz | no | no | no |
| ESP32-S2 | 1, Xtensa | 240 MHz | Wi-Fi 4 | no | no |
| ESP32-S3 | 2, Xtensa | 240 MHz | Wi-Fi 4 | LE 5.0 | no |
| ESP32-S31 | 2, RISC-V | 300 MHz | Wi-Fi 6 | Classic, LE 5.4 | yes |

First thing to notice: RISC-V is now on a large majority of the range, ten chips out of thirteen. Only the original ESP32, the S2 and the S3 still use Xtensa.

"Main" cores, because several chips also carry a small low-power core, on its own line in the chart. "Wi-Fi 4" means 802.11n: those chips work on 2.4 GHz and also speak 802.11b/g.

Thread and Zigbee share one radio, 802.15.4, also used by [Matter](https://en.wikipedia.org/wiki/Matter_%28standard%29) devices over Thread.

## What the checkmarks say

A few lines of the table settle most choices:

- of the thirteen, only the ESP32-C5 has 5 GHz Wi-Fi
- Wi-Fi 6 is on four: S31, C5, C6 and C61
- Bluetooth Classic, still used by older headsets, is on the original ESP32 and the S31
- Ethernet is on the P4, the S31 and the original

Memory is the other divide. The C2 has 272 KB of SRAM, the P4 768 KB for its main cores, and anything bigger needs external [PSRAM](https://en.wikipedia.org/wiki/Dynamic_random-access_memory#PSRAM). Eight chips accept it: P4, S3, S31, S2, C5, C61, H4 and the original. The popular C6 and C3 do not.

The P4 pairs two cores at 400 MHz with MIPI camera and display ports and a 1080p H.264 encoder: a chip for screens. For the network, it needs an Ethernet PHY or a companion radio chip.

The chart is not the last word either. It gives the S31 a 300 MHz clock where Espressif's [own announcement](https://www.espressif.com/en/news/ESP32_S31_Mass_Production) says 320. And it leaves out the [ESP32-E22](https://www.espressif.com/en/news/ESP32_E22_Announcement), a radio co-processor with Wi-Fi 6E announced last January, in a family of its own.

## What the tools say

A chip on a sheet is one thing, a chip you can build for is another. [ESP-IDF](https://github.com/espressif/esp-idf), Espressif's development framework, answers that with one command. With version 6.1.1, from November 16:

```bash
$ idf.py --list-targets
esp32
esp32s2
esp32c3
esp32s3
esp32c2
esp32c6
esp32h2
esp32p4
esp32c5
esp32c61
esp32s31
```

Eleven targets. `--list-targets` prints the chips a project can be built for. The two missing ones show up with `--preview`, the option that adds experimental targets:

```bash
$ idf.py --preview --list-targets | tail -3
linux
esp32h21
esp32h4
```

`tail -3` keeps the last three lines, the ones the first command did not have. So the H4 and the H21 are on the chart, but their software is still experimental. The S31, in mass production since July only, is already on the stable list.

## Which one, then?

Reading the chart for a few common needs:

- a sensor on Wi-Fi 6: the C6, or the C61 on a module fitted with PSRAM
- anything on 5 GHz: the C5, the only one of the thirteen. Here’s [how its Wi-Fi 6 Target Wake Time performed on my router](/posts/2026-12-02-esp32-c5-target-wake-time/)
- a Zigbee, Thread or Matter over Thread sensor that needs no Wi-Fi: the H2
- a Matter device with both Wi-Fi and Thread: the C6, the C5 or the S31
- a screen, a camera or a small model: the S3, or the S31 for Wi-Fi 6 and Ethernet
- a MIPI display: the P4, with an Ethernet PHY or a companion radio
- an old Bluetooth Classic accessory: the original ESP32, still

The C3 and the C2 both cover basic 2.4 GHz Wi-Fi with a RISC-V core. The S2 is the odd one, with Wi-Fi and no Bluetooth at all.

## What does it cost?

The chart says nothing about price. To give an idea, here is what one bare chip costs at DigiKey, a large distributor, in dollars before tax:

- under $2: the original ESP32
- $2 to $3: the C6, the C2, the C3, the H2 and the S2
- $3 to $4: the C61 and the C5
- above $4: the S3, then the P4 and the S31, around $6

So the most expensive chip costs a bit more than three times the cheapest, and the original ESP32 is still the bargain. The H4 and the H21 are not listed yet.

Power draw is another story: the chart does not cover it either.

## And Linux?

One target of the preview list is not a chip. `linux` lets you test compatible ESP-IDF code on a Linux host, without a board. The opposite exists too, and is more fun: Linux on the chip.

In 2023, Max Filippov, a maintainer of the kernel's Xtensa port, got Linux running on the ESP32-S3. [Boot-Linux-ESP32S3-Playground](https://github.com/ESP32DE/Boot-Linux-ESP32S3-Playground) gathers images and notes for it.

This year, [Linux-on-esp32-S3](https://github.com/paulneja/Linux-on-esp32-S3) took it much further. [Hackaday covered](https://hackaday.com/2026/09/15/running-linux-6-11-on-the-esp32-s3-with-a-few-tweaks/) its version 0.8, with Linux 6.11, in September. Release 0.9.1, from October, runs Linux 7.2.4 on a board with 16 MB of flash and 8 MB of PSRAM. The trick is in the table above: two cores. One keeps running Espressif's firmware for Wi-Fi and Bluetooth, the other runs the kernel, straight from flash.

Linux runs in NOMMU mode, the one made for processors without full memory management, so processes lack the usual protection. The project measures 15 seconds from power-on to login, with Bash, SSH and MicroPython.

The S31 has a real memory management unit ([MMU](https://en.wikipedia.org/wiki/Memory_management_unit)), and Espressif itself is working on Linux for it. Since August, its [own fork of the kernel](https://github.com/espressif/linux) carries patches for the chip, on top of Linux 6.18. It is only a developer preview, not recommended for production.

The community did not wait. [esp32-s31-linux](https://github.com/GrieferPig/esp32-s31-linux) builds on that fork and adds both cores, Wi-Fi and Bluetooth, on a module with 16 MB of flash and 16 MB of PSRAM. Its [support matrix](https://grieferpig.github.io/esp32-s31-linux-docs/en/resources/support-matrix.html) details what works, and a port to the P4 is under way.

I have not tried any of this yet. But a Bash prompt on 8 MB of memory, on a chip sold as a microcontroller, is very tempting.
