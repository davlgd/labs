// Editorial picks and metadata complement the live Verne repository list.
document.addEventListener("DOMContentLoaded", () => {
  const notes = {
    "33": {
      "href": "/posts/2026-05-27-verne-static-site-generator/",
      "title": "Verne: I rewrote my blog's generator, in V",
      "date": "May 27, 2026",
    },
    "89": {
      "href": "/posts/2023-12-how-this-blog-was-built/",
      "title": "How this blog was built",
      "date": "Dec 29, 2023",
    },
    "19": {
      "href": "/posts/2026-09-26-freebox-openapi/",
      "title": "Freebox API: from HTML docs to OpenAPI and llms.txt",
      "date": "Sep 26, 2026",
    },
    "22": {
      "href": "/posts/2026-08-31-rfc-atlas/",
      "title": "RFC Atlas: the whole RFC series, on a sphere",
      "date": "Aug 31, 2026",
    },
    "21": {
      "href": "/posts/2026-09-09-forge-github-dashboard/",
      "title": "Forge: my personal GitHub dashboard you can use",
      "date": "Sep 9, 2026",
    },
    "14": {
      "href": "/posts/2026-10-28-rdap-whois/",
      "title": "RDAP: whois, with JSON and a bootstrap file",
      "date": "Oct 28, 2026",
    },
    "20": {
      "href": "/posts/2026-09-23-shouldi-jev-ai/",
      "title": "shouldi: exploring Jev AI by example",
      "date": "Sep 23, 2026",
    },
    "73": {
      "href": "/posts/2024-03-my-first-exherbo-packages/",
      "title": "A road story to my first Exherbo Linux packages",
      "date": "Mar 17, 2024",
    },
  };
  const versions = {
    "Verne": [
      "v0.4.0",
      "https://github.com/davlgd/Verne/releases/tag/v0.4.0",
      "2026-12-30",
    ],
    "openai-api-tester": [
      "v0.9.2",
      "https://github.com/davlgd/openai-api-tester/releases/tag/v0.9.2",
      "2026-12-30",
    ],
    "lrfs": [
      "20261229.0",
      "https://github.com/davlgd/lrfs/releases/tag/20261229.0",
      "2026-12-29",
    ],
    "drc": [
      "0.3.0",
      "https://github.com/davlgd/drc/releases/tag/0.3.0",
      "2026-12-28",
    ],
    "tVeb": [
      "v0.3.0",
      "https://github.com/davlgd/tVeb/releases/tag/v0.3.0",
      "2026-11-13",
    ],
    "forge": [
      "0.1.0",
      "https://github.com/davlgd/forge/releases/tag/0.1.0",
      "2026-09-06",
    ],
  };
  const snapshot = [
    {
      "name": "www.davlgd.fr",
      "url": "https://github.com/davlgd/www.davlgd.fr",
      "desc": "My personal website",
      "lang": "HTML",
      "license": "",
      "push": "2026-12-31",
      "created": "2023-12-28T19:59:40Z",
    },
    {
      "name": "labs",
      "url": "https://github.com/davlgd/labs",
      "desc": "davlgd tech blog",
      "lang": "CSS",
      "license": "MIT",
      "push": "2026-12-31",
      "created": "2023-12-29T09:45:29Z",
    },
    {
      "name": "openai-api-tester",
      "url": "https://github.com/davlgd/openai-api-tester",
      "desc": "A simple web tool to test any OpenAI compatible API",
      "lang": "Python",
      "license": "Apache-2.0",
      "push": "2026-12-31",
      "created": "2024-12-23T02:43:03Z",
    },
    {
      "name": "better-readme",
      "url": "https://github.com/davlgd/better-readme",
      "desc":
        "Rules, a checker, and an agent skill to write the README, CONTRIBUTING, and AGENTS.md files of a repository",
      "lang": "JavaScript",
      "license": "Apache-2.0",
      "push": "2026-12-30",
      "created": "2026-11-15T18:04:19Z",
    },
    {
      "name": "Verne",
      "url": "https://github.com/davlgd/Verne",
      "desc": "The other static site generator named after a famous French author",
      "lang": "V",
      "license": "Apache-2.0",
      "push": "2026-12-30",
      "created": "2026-05-04T08:34:46Z",
    },
    {
      "name": "lrfs",
      "url": "https://github.com/davlgd/lrfs",
      "desc": "Linux Really From Scratch: a Linux system built from a 257-byte seed",
      "lang": "C",
      "license": "Apache-2.0",
      "push": "2026-12-29",
      "created": "2026-12-27T14:48:34Z",
    },
    {
      "name": "gnap",
      "url": "https://github.com/davlgd/gnap",
      "desc":
        "Experimental Rust libraries, application examples and diagnostic tools for the Grant Negotiation and Authorization Protocol (GNAP).",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-12-29",
      "created": "2026-09-05T14:26:25Z",
    },
    {
      "name": "repology-docker",
      "url": "https://github.com/davlgd/repology-docker",
      "desc": "Container images and Kubernetes manifests for a self-hosted Repology mirror",
      "lang": "Shell",
      "license": "",
      "push": "2026-12-28",
      "created": "2026-08-15T16:42:05Z",
    },
    {
      "name": "davlgd",
      "url": "https://github.com/davlgd/davlgd",
      "desc": "",
      "lang": "",
      "license": "",
      "push": "2026-12-28",
      "created": "2024-12-22T11:48:25Z",
    },
    {
      "name": "drc",
      "url": "https://github.com/davlgd/drc",
      "desc":
        "Disposable Remote Container: run a throwaway container of any Linux distribution on a remote host, over SSH, with no shell in the way",
      "lang": "V",
      "license": "Apache-2.0",
      "push": "2026-12-28",
      "created": "2026-08-30T21:38:39Z",
    },
    {
      "name": "exheres",
      "url": "https://github.com/davlgd/exheres",
      "desc": "My Exherbo packages",
      "lang": "",
      "license": "",
      "push": "2026-12-28",
      "created": "2024-01-28T22:39:06Z",
    },
    {
      "name": "minimal-kernel",
      "url": "https://github.com/davlgd/minimal-kernel",
      "desc":
        "A small Linux kernel for x86-64 virtual machines, rebuilt from kernel.org for every stable release",
      "lang": "Shell",
      "license": "Apache-2.0",
      "push": "2026-12-27",
      "created": "2026-12-27T12:00:56Z",
    },
    {
      "name": "freebox-openapi",
      "url": "https://github.com/davlgd/freebox-openapi",
      "desc":
        "OpenAPI 3.1 description of the Freebox OS API, generated from the documentation served by the Freebox",
      "lang": "TypeScript",
      "license": "Apache-2.0",
      "push": "2026-12-25",
      "created": "2026-09-25T22:19:28Z",
    },
    {
      "name": "biscuit-c",
      "url": "https://github.com/davlgd/biscuit-c",
      "desc":
        "Biscuit authorization tokens in a single C99 header. Zero dependencies, arena-allocated, conformance-tested against the official spec samples.",
      "lang": "C",
      "license": "Apache-2.0",
      "push": "2026-12-21",
      "created": "2026-08-29T07:43:07Z",
    },
    {
      "name": "biscuit-atelier",
      "url": "https://github.com/davlgd/biscuit-atelier",
      "desc": "Offline delegation with Biscuit, two station implementations and an ESP32-C5",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-12-21",
      "created": "2026-12-21T06:37:02Z",
    },
    {
      "name": "biscuit-embedded",
      "url": "https://github.com/davlgd/biscuit-embedded",
      "desc": "Bounded, allocation-free Biscuit verification in no_std Rust",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-12-21",
      "created": "2026-12-21T06:36:53Z",
    },
    {
      "name": "vDNS",
      "url": "https://github.com/davlgd/vDNS",
      "desc": "DNS response cache and prefetching on top of net.dns",
      "lang": "V",
      "license": "MIT",
      "push": "2026-12-21",
      "created": "2026-11-01T20:22:24Z",
    },
    {
      "name": "biscuit-embedded-tests",
      "url": "https://github.com/davlgd/biscuit-embedded-tests",
      "desc": "Shared conformance and interoperability tests for embedded Biscuit implementations",
      "lang": "Python",
      "license": "Apache-2.0",
      "push": "2026-12-21",
      "created": "2026-12-21T06:36:57Z",
    },
    {
      "name": "frankenphp-static",
      "url": "https://github.com/davlgd/frankenphp-static",
      "desc": "Static FrankenPHP builds for GNU/Linux amd64",
      "lang": "Shell",
      "license": "",
      "push": "2026-12-18",
      "created": "2026-12-18T10:52:44Z",
    },
    {
      "name": "vpxe",
      "url": "https://github.com/davlgd/vpxe",
      "desc":
        "Network boot server in V: proxyDHCP, TFTP and HTTP, booting Linux and Windows ISO images over iPXE without extracting them",
      "lang": "V",
      "license": "Apache-2.0",
      "push": "2026-11-16",
      "created": "2026-11-16T04:27:14Z",
    },
    {
      "name": "tVeb",
      "url": "https://github.com/davlgd/tVeb",
      "desc":
        "Tiniest Veb Server, the efficient multiplatform open source solution to host your static stuff, written in V",
      "lang": "V",
      "license": "Apache-2.0",
      "push": "2026-11-13",
      "created": "2024-02-11T06:10:37Z",
    },
    {
      "name": "biscuit-sandbox",
      "url": "https://github.com/davlgd/biscuit-sandbox",
      "desc": "Short-lived sandbox containers reachable through the biscuit-ssh bastion",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-11-11",
      "created": "2026-11-10T12:37:43Z",
    },
    {
      "name": "biscuit-ssh",
      "url": "https://github.com/davlgd/biscuit-ssh",
      "desc":
        "SSH access through Biscuit tokens: a bastion that checks them for every second of a session, and an optional certificate issuer",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-11-11",
      "created": "2026-11-10T12:37:24Z",
    },
    {
      "name": "forge",
      "url": "https://github.com/davlgd/forge",
      "desc": "A personal GitHub dashboard in Rust",
      "lang": "TypeScript",
      "license": "Apache-2.0",
      "push": "2026-11-08",
      "created": "2026-09-06T07:22:35Z",
    },
    {
      "name": "vircd",
      "url": "https://github.com/davlgd/vircd",
      "desc": "An IRCv3 server written in V, with SASL authentication and SQLite storage.",
      "lang": "V",
      "license": "Apache-2.0",
      "push": "2026-11-03",
      "created": "2026-11-02T09:18:18Z",
    },
    {
      "name": "github-rust",
      "url": "https://github.com/davlgd/github-rust",
      "desc": "A lightweight Rust library for GitHub API interactions with GraphQL/REST support",
      "lang": "Rust",
      "license": "NOASSERTION",
      "push": "2026-11-02",
      "created": "2026-01-05T06:58:54Z",
    },
    {
      "name": "vWhois",
      "url": "https://github.com/davlgd/vWhois",
      "desc": "RDAP-first WHOIS client and library for V",
      "lang": "V",
      "license": "MIT",
      "push": "2026-11-01",
      "created": "2026-11-01T21:07:20Z",
    },
    {
      "name": "deli",
      "url": "https://github.com/davlgd/deli",
      "desc":
        "DELI, the Davlgd Exherbo Linux Installer: Exherbo Linux on a server in minutes, from its own ISO or a cloud-init image",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-10-20",
      "created": "2026-10-19T18:15:58Z",
    },
    {
      "name": "wisegate",
      "url": "https://github.com/davlgd/wisegate",
      "desc":
        "An efficient, secure reverse proxy written in Rust with built-in rate limiting and IP filtering capabilities",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-10-20",
      "created": "2025-07-20T21:16:34Z",
    },
    {
      "name": "JarVis",
      "url": "https://github.com/davlgd/JarVis",
      "desc": "\ud83e\udd16 JarVis, your always ready-to-go CLI assistant, multi-platform, written in V",
      "lang": "V",
      "license": "MIT",
      "push": "2026-10-04",
      "created": "2024-12-09T21:08:28Z",
    },
    {
      "name": "shouldi",
      "url": "https://github.com/davlgd/shouldi",
      "desc":
        "Should I send that? Checks a message's tone before you send it, and suggests a rewrite that keeps what you meant.",
      "lang": "TypeScript",
      "license": "Apache-2.0",
      "push": "2026-09-25",
      "created": "2026-09-25T06:56:40Z",
    },
    {
      "name": "x402-checker",
      "url": "https://github.com/davlgd/x402-checker",
      "desc": "Conformance checker for x402 v2 resource servers",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-09-22",
      "created": "2026-09-22T09:23:40Z",
    },
    {
      "name": "otoroshi-cli",
      "url": "https://github.com/davlgd/otoroshi-cli",
      "desc": "",
      "lang": "",
      "license": "",
      "push": "2026-09-19",
      "created": "2026-09-19T16:49:19Z",
    },
    {
      "name": "otoroshi-tf",
      "url": "https://github.com/davlgd/otoroshi-tf",
      "desc": "",
      "lang": "",
      "license": "",
      "push": "2026-09-19",
      "created": "2026-09-19T16:48:00Z",
    },
    {
      "name": "otoroshi-go",
      "url": "https://github.com/davlgd/otoroshi-go",
      "desc": "",
      "lang": "",
      "license": "",
      "push": "2026-09-19",
      "created": "2026-09-19T16:47:56Z",
    },
    {
      "name": "otoroshi-rs",
      "url": "https://github.com/davlgd/otoroshi-rs",
      "desc": "",
      "lang": "",
      "license": "",
      "push": "2026-09-19",
      "created": "2026-09-19T16:47:52Z",
    },
    {
      "name": "pulsar-companion",
      "url": "https://github.com/davlgd/pulsar-companion",
      "desc":
        "A CLI tool for Apache Pulsar. It allows you to create producers and consumers, send and receive messages, and more",
      "lang": "JavaScript",
      "license": "Apache-2.0",
      "push": "2026-09-14",
      "created": "2025-02-09T12:50:58Z",
    },
    {
      "name": "ghosttyTUI",
      "url": "https://github.com/davlgd/ghosttyTUI",
      "desc":
        "A terminal UI to configure Ghostty: every option read from your own Ghostty binary, previewed live in the terminal you are running it in",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-09-13",
      "created": "2026-09-13T21:16:51Z",
    },
    {
      "name": "base64-reduce",
      "url": "https://github.com/davlgd/base64-reduce",
      "desc":
        "Decode Base64 images and get shorter data URIs: WebP, optimized PNG, SVG cleanup. Runs in your browser. Bun + TypeScript.",
      "lang": "TypeScript",
      "license": "Apache-2.0",
      "push": "2026-09-11",
      "created": "2026-09-11T18:34:04Z",
    },
    {
      "name": "seo-toolkit",
      "url": "https://github.com/davlgd/seo-toolkit",
      "desc":
        "A macOS app for Google Search Console and IndexNow: search performance, URL inspection, redirect checks and submissions",
      "lang": "Swift",
      "license": "Apache-2.0",
      "push": "2026-08-30",
      "created": "2024-05-11T19:56:43Z",
    },
    {
      "name": "rfc-atlas",
      "url": "https://github.com/davlgd/rfc-atlas",
      "desc": "A GPU-accelerated visual map of RFC metadata and relationships.",
      "lang": "TypeScript",
      "license": "MIT",
      "push": "2026-08-30",
      "created": "2026-08-30T10:21:31Z",
    },
    {
      "name": "exheres-bin",
      "url": "https://github.com/davlgd/exheres-bin",
      "desc": "",
      "lang": "Shell",
      "license": "",
      "push": "2026-08-23",
      "created": "2024-04-02T14:03:12Z",
    },
    {
      "name": "exherbo-Dockerfile",
      "url": "https://github.com/davlgd/exherbo-Dockerfile",
      "desc": "",
      "lang": "Dockerfile",
      "license": "MIT",
      "push": "2026-08-22",
      "created": "2025-05-25T14:29:09Z",
    },
    {
      "name": "app4242",
      "url": "https://github.com/davlgd/app4242",
      "desc": "Minimal Node.js HTTP server listening on port 4242",
      "lang": "JavaScript",
      "license": "",
      "push": "2026-08-14",
      "created": "2026-08-14T13:21:25Z",
    },
    {
      "name": "dali",
      "url": "https://github.com/davlgd/dali",
      "desc": "Rust-based Arch Linux simple installer",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-06-01",
      "created": "2026-05-30T14:46:02Z",
    },
    {
      "name": "uuidgen",
      "url": "https://github.com/davlgd/uuidgen",
      "desc":
        "Generate UUID v4, UUID v7, ULID and Nano ID instantly. One-click copy \u2014 no tracking, no dependencies.",
      "lang": "TypeScript",
      "license": "Apache-2.0",
      "push": "2026-05-13",
      "created": "2026-05-11T10:45:02Z",
    },
    {
      "name": "ietf-tools",
      "url": "https://github.com/davlgd/ietf-tools",
      "desc": "A CLI in V bundling several tools that interact with IETF RFCs and the IETF Datatracker",
      "lang": "V",
      "license": "Apache-2.0",
      "push": "2026-05-13",
      "created": "2026-05-09T17:06:39Z",
    },
    {
      "name": "uuid_altenc",
      "url": "https://github.com/davlgd/uuid_altenc",
      "desc":
        "Alternate UUID text encodings (Base16/32/36/52/58/62/64/85, NCName-32/58/64, Base62id) per draft-davis-uuidrev-alt-uuid-encoding-methods-00",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-05-11",
      "created": "2026-05-05T21:41:16Z",
    },
    {
      "name": "tabs-cleaner",
      "url": "https://github.com/davlgd/tabs-cleaner",
      "desc": "Tabs manager. Detect duplicates, clean across windows. Simple.",
      "lang": "JavaScript",
      "license": "Apache-2.0",
      "push": "2026-04-24",
      "created": "2026-04-24T18:58:43Z",
    },
    {
      "name": "scaleway-vision-test",
      "url": "https://github.com/davlgd/scaleway-vision-test",
      "desc":
        "A small Node.js CLI that describes an image using a Mistral vision model served by a Scaleway through Otoroshi",
      "lang": "JavaScript",
      "license": "",
      "push": "2026-04-16",
      "created": "2026-04-16T08:31:15Z",
    },
    {
      "name": "clever-code-mode-mcp",
      "url": "https://github.com/davlgd/clever-code-mode-mcp",
      "desc":
        "An MCP server that gives AI agents full access to the Clever Cloud API through just two tools",
      "lang": "TypeScript",
      "license": "",
      "push": "2026-04-14",
      "created": "2026-02-20T22:46:22Z",
    },
    {
      "name": "p2sync",
      "url": "https://github.com/davlgd/p2sync",
      "desc": "P2P real-time folder synchronization, powered by libp2p",
      "lang": "Rust",
      "license": "Apache-2.0",
      "push": "2026-04-08",
      "created": "2026-04-08T08:18:04Z",
    },
    {
      "name": "gitval",
      "url": "https://github.com/davlgd/gitval",
      "desc": "A static site generator for Git repositories, written in V",
      "lang": "V",
      "license": "MIT",
      "push": "2026-01-15",
      "created": "2026-01-15T06:45:44Z",
    },
    {
      "name": "site2md_website",
      "url": "https://github.com/davlgd/site2md_website",
      "desc":
        "A tool to convert any website to Markdown through an API or a dedicated web page. Based on site2md.",
      "lang": "JavaScript",
      "license": "",
      "push": "2025-11-23",
      "created": "2025-01-19T15:36:07Z",
    },
    {
      "name": "site2md",
      "url": "https://github.com/davlgd/site2md",
      "desc": "Convert any HTML page to Markdown. Ideal to provide content to LLMs(.txt)",
      "lang": "Python",
      "license": "MIT",
      "push": "2025-11-23",
      "created": "2024-12-27T00:10:24Z",
    },
    {
      "name": "email-password-toolkit",
      "url": "https://github.com/davlgd/email-password-toolkit",
      "desc": "",
      "lang": "Scala",
      "license": "Apache-2.0",
      "push": "2025-11-09",
      "created": "2025-11-08T21:49:34Z",
    },
    {
      "name": "create-gh-project",
      "url": "https://github.com/davlgd/create-gh-project",
      "desc": "\ud83d\ude80 Bootstrap your projects with all the essential files and configurations",
      "lang": "TypeScript",
      "license": "NOASSERTION",
      "push": "2025-08-25",
      "created": "2025-08-24T21:35:29Z",
    },
    {
      "name": "send-sms",
      "url": "https://github.com/davlgd/send-sms",
      "desc":
        "\ud83d\udcf1 A light and user-friendly CLI to send SMS instantly via FreeMobile API, written in Rust",
      "lang": "Rust",
      "license": "NOASSERTION",
      "push": "2025-08-24",
      "created": "2025-08-24T01:19:58Z",
    },
    {
      "name": "send-sms-freemobile",
      "url": "https://github.com/davlgd/send-sms-freemobile",
      "desc": "\ud83d\udcf1 Modern CLI tool for sending SMS via FreeMobile API with TypeScript",
      "lang": "TypeScript",
      "license": "NOASSERTION",
      "push": "2025-08-23",
      "created": "2025-08-23T17:42:14Z",
    },
    {
      "name": "freemobile-api-emojis",
      "url": "https://github.com/davlgd/freemobile-api-emojis",
      "desc": "TypeScript CLI tool for testing emoji compatibility with FreeMobile SMS API",
      "lang": "TypeScript",
      "license": "MIT",
      "push": "2025-08-16",
      "created": "2025-08-16T01:00:15Z",
    },
    {
      "name": "roadmap-gen",
      "url": "https://github.com/davlgd/roadmap-gen",
      "desc": "\ud83d\uddfa\ufe0f Professional HTML roadmap generator from YAML data",
      "lang": "TypeScript",
      "license": "NOASSERTION",
      "push": "2025-08-11",
      "created": "2025-08-10T10:05:28Z",
    },
    {
      "name": "mcp-js-server",
      "url": "https://github.com/davlgd/mcp-js-server",
      "desc": "An unofficial JavaScript SDK for Model Context Protocol",
      "lang": "JavaScript",
      "license": "Apache-2.0",
      "push": "2025-08-05",
      "created": "2025-01-13T08:41:03Z",
    },
    {
      "name": "mcp-clever-demo",
      "url": "https://github.com/davlgd/mcp-clever-demo",
      "desc": "Have fun with MCP from Clever Cloud's documentation and Clever Tools",
      "lang": "JavaScript",
      "license": "MIT",
      "push": "2025-08-04",
      "created": "2025-01-20T01:23:33Z",
    },
    {
      "name": "cellar-static-deploy",
      "url": "https://github.com/davlgd/cellar-static-deploy",
      "desc": "A bun-based tool to deploy static websites on Cellar object storage",
      "lang": "TypeScript",
      "license": "NOASSERTION",
      "push": "2025-08-03",
      "created": "2025-08-03T14:39:10Z",
    },
    {
      "name": "varnish-rules",
      "url": "https://github.com/davlgd/varnish-rules",
      "desc": "Varnish files examples",
      "lang": "Shell",
      "license": "",
      "push": "2025-07-19",
      "created": "2025-07-19T16:12:22Z",
    },
    {
      "name": "tinyrp",
      "url": "https://github.com/davlgd/tinyrp",
      "desc":
        "Tiny Reverse Proxy, a lightweight tool to redirect requests on a given port to a backend, the simplest way",
      "lang": "Go",
      "license": "MIT",
      "push": "2025-06-24",
      "created": "2025-06-23T11:44:06Z",
    },
    {
      "name": "goaccess-logs-converter",
      "url": "https://github.com/davlgd/goaccess-logs-converter",
      "desc": "Convert Clever Cloud access logs to use them with GoAccess (COMMON logs format).",
      "lang": "Go",
      "license": "MIT",
      "push": "2025-04-24",
      "created": "2024-12-23T17:59:19Z",
    },
    {
      "name": "cleVer",
      "url": "https://github.com/davlgd/cleVer",
      "desc": "Clever Cloud SDK in V",
      "lang": "V",
      "license": "MIT",
      "push": "2025-03-10",
      "created": "2025-03-10T00:19:06Z",
    },
    {
      "name": "cleverv",
      "url": "https://github.com/davlgd/cleverv",
      "desc": "A CLI to interact with the Clever Cloud API with API Tokens",
      "lang": "V",
      "license": "MIT",
      "push": "2025-03-10",
      "created": "2025-03-10T00:27:20Z",
    },
    {
      "name": "mcpDemo",
      "url": "https://github.com/davlgd/mcpDemo",
      "desc": "MCP Server demo",
      "lang": "JavaScript",
      "license": "MIT",
      "push": "2025-03-09",
      "created": "2025-01-11T13:13:21Z",
    },
    {
      "name": "mcpPythonSSE",
      "url": "https://github.com/davlgd/mcpPythonSSE",
      "desc": "",
      "lang": "Python",
      "license": "",
      "push": "2025-01-12",
      "created": "2025-01-12T17:09:01Z",
    },
    {
      "name": "cc-vsc-ext",
      "url": "https://github.com/davlgd/cc-vsc-ext",
      "desc": "",
      "lang": "JavaScript",
      "license": "",
      "push": "2024-12-28",
      "created": "2024-12-28T03:05:11Z",
    },
    {
      "name": "vCompressor",
      "url": "https://github.com/davlgd/vCompressor",
      "desc": "A tiny CLI to compress a file through multiple algorithms written in V",
      "lang": "V",
      "license": "MIT",
      "push": "2024-10-21",
      "created": "2024-10-20T08:08:14Z",
    },
    {
      "name": "frankendemo",
      "url": "https://github.com/davlgd/frankendemo",
      "desc": "",
      "lang": "PHP",
      "license": "",
      "push": "2024-10-09",
      "created": "2024-10-09T22:16:32Z",
    },
    {
      "name": "seatest",
      "url": "https://github.com/davlgd/seatest",
      "desc": "",
      "lang": "JavaScript",
      "license": "",
      "push": "2024-05-17",
      "created": "2024-05-14T15:12:10Z",
    },
    {
      "name": "chroot-from-image",
      "url": "https://github.com/davlgd/chroot-from-image",
      "desc": "A simple Bash script to `chroot` in any Linux distribution",
      "lang": "Shell",
      "license": "MIT",
      "push": "2024-05-12",
      "created": "2024-05-11T21:30:24Z",
    },
    {
      "name": "exherbo-setup",
      "url": "https://github.com/davlgd/exherbo-setup",
      "desc":
        "Scripts for installing Exherbo Linux in a (x86_64) virtual machine environment with EFI support",
      "lang": "Shell",
      "license": "",
      "push": "2024-05-10",
      "created": "2023-11-11T19:56:42Z",
    },
    {
      "name": "taskdemo",
      "url": "https://github.com/davlgd/taskdemo",
      "desc": "",
      "lang": "Shell",
      "license": "",
      "push": "2024-03-28",
      "created": "2024-03-27T16:52:45Z",
    },
    {
      "name": "cc-gitlab-runner",
      "url": "https://github.com/davlgd/cc-gitlab-runner",
      "desc": "Deploy a GitLab Runner on Clever Cloud",
      "lang": "Dockerfile",
      "license": "",
      "push": "2024-03-15",
      "created": "2024-03-15T15:12:58Z",
    },
    {
      "name": "v-api-demo",
      "url": "https://github.com/davlgd/v-api-demo",
      "desc": "A server API demo built with V, to deploy on Clever Cloud",
      "lang": "V",
      "license": "",
      "push": "2024-03-14",
      "created": "2024-03-14T21:38:01Z",
    },
    {
      "name": "gleam-demo",
      "url": "https://github.com/davlgd/gleam-demo",
      "desc": "A demo project about how to deploy a Gleam app on Clever Cloud",
      "lang": "Shell",
      "license": "",
      "push": "2024-03-06",
      "created": "2024-03-05T23:15:42Z",
    },
    {
      "name": "pglite-tests",
      "url": "https://github.com/davlgd/pglite-tests",
      "desc": "Tests with Bun and pglite",
      "lang": "TypeScript",
      "license": "",
      "push": "2024-02-29",
      "created": "2024-02-28T22:54:17Z",
    },
    {
      "name": "anchor-download-ping-demo",
      "url": "https://github.com/davlgd/anchor-download-ping-demo",
      "desc":
        "A simple HTML website that demonstrates `download` and `ping` attributes of the HTML `<a>` element.",
      "lang": "HTML",
      "license": "",
      "push": "2024-02-26",
      "created": "2024-02-25T20:56:44Z",
    },
    {
      "name": "vserve_gzip",
      "url": "https://github.com/davlgd/vserve_gzip",
      "desc": "V Web Server to serve gzipped static content",
      "lang": "V",
      "license": "",
      "push": "2024-02-20",
      "created": "2024-02-18T17:39:53Z",
    },
    {
      "name": "testga",
      "url": "https://github.com/davlgd/testga",
      "desc": "",
      "lang": "",
      "license": "",
      "push": "2024-02-11",
      "created": "2024-02-11T10:28:52Z",
    },
    {
      "name": "cc-dart",
      "url": "https://github.com/davlgd/cc-dart",
      "desc": "A Dart application example to deploy on Clever Cloud",
      "lang": "Dart",
      "license": "",
      "push": "2024-02-10",
      "created": "2024-02-10T16:56:07Z",
    },
    {
      "name": "simplego",
      "url": "https://github.com/davlgd/simplego",
      "desc": "",
      "lang": "Go",
      "license": "",
      "push": "2024-01-06",
      "created": "2024-01-06T20:26:49Z",
    },
    {
      "name": "test-ga",
      "url": "https://github.com/davlgd/test-ga",
      "desc": "",
      "lang": "Astro",
      "license": "MIT",
      "push": "2023-12-29",
      "created": "2023-12-23T12:14:50Z",
    },
    {
      "name": "arch-setup",
      "url": "https://github.com/davlgd/arch-setup",
      "desc":
        " Scripts for installing Arch Linux in a (x86_64) virtual machine environment with EFI support ",
      "lang": "Shell",
      "license": "",
      "push": "2023-11-13",
      "created": "2023-11-13T04:24:23Z",
    },
    {
      "name": "redfish-toolkit",
      "url": "https://github.com/davlgd/redfish-toolkit",
      "desc": "",
      "lang": "Shell",
      "license": "MIT",
      "push": "2023-11-04",
      "created": "2023-08-15T20:43:14Z",
    },
    {
      "name": "img2ascii",
      "url": "https://github.com/davlgd/img2ascii",
      "desc": "An application to convert an image to ASCII art",
      "lang": "V",
      "license": "",
      "push": "2023-09-06",
      "created": "2023-09-06T06:04:37Z",
    },
    {
      "name": "dotfiles",
      "url": "https://github.com/davlgd/dotfiles",
      "desc": "My dotfiles ",
      "lang": "Shell",
      "license": "",
      "push": "2023-08-21",
      "created": "2023-08-19T20:17:09Z",
    },
    {
      "name": "bash-compiler",
      "url": "https://github.com/davlgd/bash-compiler",
      "desc": "Compile a Bash scripts and execute it from a C environment",
      "lang": "Shell",
      "license": "MIT",
      "push": "2023-08-20",
      "created": "2023-08-19T12:23:35Z",
    },
    {
      "name": "dockerfiles",
      "url": "https://github.com/davlgd/dockerfiles",
      "desc": "Dockerflies & tools to use them",
      "lang": "Shell",
      "license": "",
      "push": "2023-08-19",
      "created": "2023-08-19T20:02:02Z",
    },
    {
      "name": "pwa-static-winget",
      "url": "https://github.com/davlgd/pwa-static-winget",
      "desc":
        "Projet de PWA bas\u00e9e sur un site statique r\u00e9p\u00e9rtoriant les manifestes de winget-pkgs",
      "lang": "JavaScript",
      "license": "MIT",
      "push": "2021-11-25",
      "created": "2020-09-19T08:36:56Z",
    },
    {
      "name": "rust-tuto",
      "url": "https://github.com/davlgd/rust-tuto",
      "desc": "",
      "lang": "Rust",
      "license": "",
      "push": "2020-10-11",
      "created": "2020-10-11T18:45:29Z",
    },
    {
      "name": "motdepasse-en-clair",
      "url": "https://github.com/davlgd/motdepasse-en-clair",
      "desc":
        "Regroupement de tous les sites qui proposent de renvoyer le mot de passe en clair \u00e0 leurs utilisateurs",
      "lang": "HTML",
      "license": "GPL-3.0",
      "push": "2019-03-22",
      "created": "2018-04-19T17:27:31Z",
    },
    {
      "name": "privacy-search",
      "url": "https://github.com/davlgd/privacy-search",
      "desc":
        "Une extension pour forcer l'utilisation d'un moteur de recherche respectueux de la vie priv\u00e9e dans votre navigateur. Par l'\u00e9quipe de Next INpact.",
      "lang": "JavaScript",
      "license": "GPL-3.0",
      "push": "2018-09-16",
      "created": "2018-09-06T13:54:28Z",
    },
    {
      "name": "pages-site-guide-creation",
      "url": "https://github.com/davlgd/pages-site-guide-creation",
      "desc": "",
      "lang": "",
      "license": "",
      "push": "2018-05-02",
      "created": "2018-05-01T12:01:44Z",
    },
    {
      "name": "testsite",
      "url": "https://github.com/davlgd/testsite",
      "desc": "",
      "lang": "HTML",
      "license": "",
      "push": "2018-05-01",
      "created": "2018-04-27T14:15:52Z",
    },
    {
      "name": "kimetrak",
      "url": "https://github.com/davlgd/kimetrak",
      "desc":
        "Quels sont les services qui vous pistent en ligne ? On vous aide \u00e0 le d\u00e9couvrir. Par l'\u00e9quipe de Nextinpact",
      "lang": "JavaScript",
      "license": "GPL-3.0",
      "push": "2018-04-30",
      "created": "2017-12-29T11:47:11Z",
    },
    {
      "name": "Poop-News-Bot",
      "url": "https://github.com/davlgd/Poop-News-Bot",
      "desc": "A bot to make poop news great again on Facebook !",
      "lang": "",
      "license": "GPL-3.0",
      "push": "2018-01-21",
      "created": "2018-01-20T19:39:46Z",
    },
    {
      "name": "Tracking-Trackers",
      "url": "https://github.com/davlgd/Tracking-Trackers",
      "desc":
        "Extension de d\u00e9monstration concernant l'analyse du tracking par des domaines tiers depuis les sites visit\u00e9s",
      "lang": "JavaScript",
      "license": "GPL-3.0",
      "push": "2018-01-11",
      "created": "2018-01-11T07:36:57Z",
    },
    {
      "name": "LAN-Bench",
      "url": "https://github.com/davlgd/LAN-Bench",
      "desc": "Benchmark permettant de tester le d\u00e9bit d'un r\u00e9seau filaire ou Wi-Fi",
      "lang": "C#",
      "license": "GPL-3.0",
      "push": "2017-09-30",
      "created": "2017-09-30T21:19:40Z",
    },
    {
      "name": "CheckHash",
      "url": "https://github.com/davlgd/CheckHash",
      "desc":
        "Outil permettant de calculer les empreintes (hash) d'un fichier puis de les v\u00e9rifier automatiquement",
      "lang": "C#",
      "license": "GPL-3.0",
      "push": "2017-09-30",
      "created": "2017-08-27T15:44:35Z",
    },
    {
      "name": "Browser-Memory-Logger",
      "url": "https://github.com/davlgd/Browser-Memory-Logger",
      "desc":
        "Un outil permettant de surveiller la consommation m\u00e9moire des diff\u00e9rents navigateurs, et de la logguer",
      "lang": "C#",
      "license": "GPL-3.0",
      "push": "2017-09-30",
      "created": "2012-07-22T00:39:31Z",
    },
    {
      "name": "GPG-Toolkit",
      "url": "https://github.com/davlgd/GPG-Toolkit",
      "desc": "Biblioth\u00e8que de classes pour utiliser GnuPG sous Windows",
      "lang": "C#",
      "license": "GPL-3.0",
      "push": "2017-09-30",
      "created": "2017-09-30T19:32:57Z",
    },
    {
      "name": "GPG-Pad",
      "url": "https://github.com/davlgd/GPG-Pad",
      "desc": "Outil permettant de chiffrer/d\u00e9chiffrer facilement du texte via GnuPG",
      "lang": "C#",
      "license": "GPL-3.0",
      "push": "2017-09-30",
      "created": "2017-09-30T20:20:44Z",
    },
    {
      "name": "GPG-SymMT",
      "url": "https://github.com/davlgd/GPG-SymMT",
      "desc":
        "Outil permettant d'exploiter l'ensemble des coeurs du CPU avec le mode sym\u00e9trique de GnuPG",
      "lang": "C#",
      "license": "GPL-3.0",
      "push": "2017-09-30",
      "created": "2017-09-30T20:44:06Z",
    },
    {
      "name": "ConsoleTools",
      "url": "https://github.com/davlgd/ConsoleTools",
      "desc":
        "Biblioth\u00e8que de classes contenant des fonctionnalit\u00e9s utiles pour des applications console",
      "lang": "C#",
      "license": "GPL-3.0",
      "push": "2017-09-30",
      "created": "2017-09-30T20:48:51Z",
    },
    {
      "name": "AppsToolkit",
      "url": "https://github.com/davlgd/AppsToolkit",
      "desc":
        "Biblioth\u00e8que de classes contenant des fonctionnalit\u00e9s utiles pour des applications",
      "lang": "C#",
      "license": "GPL-3.0",
      "push": "2017-09-30",
      "created": "2017-09-30T20:52:38Z",
    },
    {
      "name": "Cleanmgr-Assistant",
      "url": "https://github.com/davlgd/Cleanmgr-Assistant",
      "desc":
        "Outil permettant d'utiliser simplement les fonctionnalit\u00e9s de l'assistant de nettoyage de disque de Windows",
      "lang": "C#",
      "license": "GPL-3.0",
      "push": "2017-08-25",
      "created": "2017-08-25T13:23:39Z",
    },
    {
      "name": "PCi-Crypto-Tipper",
      "url": "https://github.com/davlgd/PCi-Crypto-Tipper",
      "desc":
        'Outil permettant de rajouter des boutons de "Tip" Twitter via Bitcoin / Dogecoin \u00e0 PC INpact',
      "lang": "JavaScript",
      "license": "",
      "push": "2014-06-21",
      "created": "2014-03-23T22:32:44Z",
    },
  ];
  const catalog = new Map(snapshot.map((p) => [p.name, p]));
  for (const row of $$("#github a")) {
    const name = row.querySelector("strong").textContent.trim();
    if (!/^https:\/\/github\.com\/davlgd\/[a-zA-Z0-9._-]+$/i.test(row.href)) continue;
    const entry = catalog.get(name) ||
      { name, url: row.href, created: "", push: "", lang: "", license: "" };
    const desc = row.querySelector("span").textContent;
    if (desc && desc !== "null") entry.desc = desc;
    catalog.set(name, entry);
  }
  const projects = Array.from(catalog.values());
  const github = "https://github.com/davlgd";
  const repoByName = Object.fromEntries(projects.map((p) => [p.name, p]));
  const sourceLink = (name, label = name) => ext(repoByName[name].url, esc(label) + " ↗");
  const cited = {
    "Verne": 33,
    "labs": 89,
    "freebox-openapi": 19,
    "rfc-atlas": 22,
    "forge": 21,
    "github-rust": 21,
    "vWhois": 14,
    "shouldi": 20,
    "exheres": 73,
    "ietf-tools": 22,
    "exherbo-setup": 73,
  };
  const picks = [
    [
      "lrfs",
      "seed",
      "Linux from <em>257 bytes.</em>",
      "How small can the starting point for a Linux system be? I built an x86-64 userspace from a 257-byte seed. The result includes GCC, glibc and Bash. You can try it in a container or a chroot.",
      "Linux Really From Scratch",
      "Build notes",
      "/tree/20261229.0#use",
    ],
    [
      "Verne",
      "balloon",
      "The press behind <em>Labs.</em>",
      "Every page of this blog starts as Markdown. After moving from Astro to Hugo, I wrote my own static site generator in V. The first version took shape during that same 22-hour stretch.",
      "Verne",
      "Read the story",
      33,
    ],
    [
      "biscuit-c",
      "esp",
      "Biscuit on <em>a chip.</em>",
      "I put a Biscuit implementation in a single C99 header. The embedded Rust library and the C implementation share a test suite. An ESP32-C5 is part of the offline delegation experiment.",
      "Biscuit for embedded systems",
      "The test suite",
      "biscuit-embedded-tests",
    ],
    [
      "rfc-atlas",
      "model",
      "A sphere of <em>Internet standards.</em>",
      "Which RFC replaced the one you’re reading? I plotted 9,834 documents on a sphere and traced 65,511 relationships between them. Follow a line to see how a standard changed.",
      "RFC Atlas",
      "Read the story",
      22,
    ],
    [
      "forge",
      "finder",
      "The issues I <em>forgot.</em>",
      "A GitHub notification tells me what just happened. I wanted to find the pull request I left unanswered three weeks ago. Forge gathers repositories, issues and pull requests across my accounts and organizations.",
      "Forge",
      "Read the story",
      21,
    ],
  ];
  let focusName = "lrfs", term = "", born = "", language = "", order = "push", licensed = false;
  const lognotes = {
    "Verne": "Clearer build diagnostics and revised project ordering.",
    "openai-api-tester": "Check client certificates and keys before starting the web panel.",
    "lrfs": "An x86-64 base system, its sources and build tools.",
    "drc": "Separate container failures from command errors in scripts.",
    "tVeb": "Graceful shutdown on SIGINT, SIGTERM and SIGHUP.",
    "forge": "The first release for Linux, macOS and Windows.",
  };
  const isoShort = (d) =>
    !d ? "—" : new Date(d + "T00:00:00Z").toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    });
  function highlight() {
    const [name, pic, headline, intro, longname, caption, detail] = picks.find((a) =>
      a[0] === focusName
    );
    const p = repoByName[name];
    const moreLink = typeof detail === "number"
      ? link(notes[detail].href, caption + " →")
      : detail.startsWith("/")
      ? ext(p.url + detail, caption + " ↗")
      : sourceLink(detail, caption);
    $("#featured").innerHTML = '<div class="leadpic">' + ext(p.url, mark(pic)) + '<div class="ptag">' +
      esc(longname) + '</div></div><div class="leadcopy"><div class="rubric">' + name +
      " &nbsp; / &nbsp; " + (name === "forge" ? "Rust &amp; TypeScript" : esc(p.lang)) +
      " &nbsp; / &nbsp; " + esc(p.license) + "</div><h2>" + headline + "</h2><p>" + intro +
      '</p><div class="actions">' + sourceLink(name, "View source") + moreLink + "</div></div>";
    $$("[data-focusrepo]").forEach((x) =>
      x.setAttribute("aria-pressed", x.dataset.focusrepo === focusName)
    );
  }
  function projectsPage() {
    const years = [...new Set(projects.map((p) => p.created.slice(0, 4)).filter(Boolean))].sort()
      .reverse();
    const languages = [...new Set(projects.map((p) => p.lang).filter(Boolean))].sort();
    const coordinated = [["biscuit-c", "C99 header"], ["biscuit-embedded", "Embedded Rust"], [
      "biscuit-embedded-tests",
      "Shared tests",
    ], ["biscuit-atelier", "Hardware demo"]];
    $("#main").innerHTML = '<div class="workshop"><div class="workhead"><div><div class="rubric">' +
      ext(github, "github.com/davlgd ↗") +
      '</div><h1>Open <em>source.</em></h1></div><div class="repoIntro"><div>' + projects.length +
      ' repositories &nbsp;·&nbsp; <button id="recently">' + projects.filter((x) =>
        x.created.startsWith("2026")
      ).length + " created in 2026 ↘</button></div><nav>" +
      [["Selected work", "stage"], ["Releases", "releaseLog"], ["Lab notes", "notebook"], [
        "All repositories",
        "directory",
      ]].map(([l, s]) => '<button data-scrollid="' + s + '">' + l + " ↓</button>").join("") +
      "</nav></div></div>" +
      '<div class="spreadwork"><section id="stage"><div class="projecttabs">' + picks.map(([name], i) =>
        '<button data-focusrepo="' + name + '"><small>' + pad(i + 1) + "</small>" + (name === "lrfs"
          ? "LRFS"
          : name === "biscuit-c"
          ? "Biscuit"
          : name === "rfc-atlas"
          ? "RFC Atlas"
          : name === "forge"
          ? "Forge"
          : name) +
        "</button>"
      ).join("") +
      '</div><div id="featured" aria-live="polite"></div><div class="linkswork"></div></section>' +
      '<aside id="releaseLog"><div class="releasehead"><h2>Release notes</h2><span class="ptag">Selected</span></div>' +
      Object.entries(versions).map(([name, [tag, url, day]], i) =>
        ext(
          url,
          "<div><time>" + isoShort(day) + "</time><small>" + esc(tag) + "</small></div><h3>" +
            esc(name) + " <i>↗</i></h3><p>" + lognotes[name] + "</p>",
          "logentry" + (i >= 4 ? " morelog" : ""),
        )
      ).join("") + '<button id="older" aria-expanded="false">Earlier releases ↓</button></aside></div>' +
      '<section id="notebook"><div class="workbar"><h2>From the <em>notebook.</em></h2>' +
      link("plate/press", "Plate VI · How Labs is made ↗") + "</div>" +
      [
        ["freebox-openapi", 19, "host"],
        ["Verne", 33, "type"],
        ["rfc-atlas", 22, "globe"],
        ["vWhois", 14, "glass"],
        ["forge", 21, "finder"],
        ["shouldi", 20, "roll"],
      ].map(([name, i, drawing]) =>
        '<div class="pairing">' +
        link(
          notes[i].href,
          mark(drawing) + "<div><time>" + notes[i].date + "</time><h3>" + esc(notes[i].title) +
            "</h3></div>",
        ) + sourceLink(name) + "</div>"
      ).join("") + "</section>" +
      '<section id="directory"><div class="workbar"><h2>Repository <em>index.</em></h2>' +
      ext(github + "?tab=repositories", "View on GitHub ↗") +
      '</div><p class="scope">Per-repository dates, languages and licenses as of 1 January 2027. Dates show the last push.</p><div class="repoTools"><label>' +
      mag + '<input type="search" aria-label="Find a repository" value="' + esc(term) +
      '" placeholder="Search names and descriptions"></label><select aria-label="Language" id="lang"><option value="">All languages</option>' +
      languages.map((l) =>
        "<option " + (l === language ? "selected" : "") + ">" + esc(l) + "</option>"
      ).join("") +
      '</select><select id="born" aria-label="Year created"><option value="">All years</option>' +
      years.map((y) => "<option " + (born === y ? "selected" : "") + ">" + y + "</option>").join("") +
      '</select><select id="sortby"  aria-label="Sort repositories"><option value="push">Last push</option><option value="name">Name A–Z</option><option value="start">Newest first</option></select><label class="known"><input id="license" type="checkbox" ' +
      (licensed ? "checked" : "") +
      '> Identified license</label></div><div id="repos"></div></section></div>';
    $("#sortby").value = order;
    $(".repoTools input").oninput = (e) => {
      term = e.target.value;
      projectList();
    };
    $("#recently").onclick = () => {
      term = language = "";
      licensed = false;
      born = "2026";
      $("#born").value = born;
      $("#lang").value = "";
      $(".repoTools input").value = "";
      $("#license").checked = false;
      projectList();
      $("#directory").scrollIntoView();
    };
    $("#born").onchange = (e) => {
      born = e.target.value;
      projectList();
    };
    $("#lang").onchange = (e) => {
      language = e.target.value;
      projectList();
    };
    $("#sortby").onchange = (e) => {
      order = e.target.value;
      projectList();
    };
    $("#license").onchange = (e) => {
      licensed = e.target.checked;
      projectList();
    };
    $("#older").onclick = (e) => {
      const show = $("#releaseLog").classList.toggle("expand");
      e.target.setAttribute("aria-expanded", show);
      e.target.textContent = show ? "Show fewer ↑" : "Earlier releases ↓";
    };
    updateFeature();
    projectList();
    function updateFeature() {
      highlight();
      $(".linkswork").innerHTML = focusName === "biscuit-c"
        ? '<div class="ptag">One experiment, four repositories</div><div class="chain">' +
          coordinated.map(([name, desc]) => sourceLink(name, desc)).join("") + "</div>"
        : '<div class="ptag">Related work</div><div class="chain">' +
          ({
            lrfs: ["minimal-kernel", "drc", "deli"],
            Verne: ["labs", "tVeb", "gitval"],
            "rfc-atlas": ["ietf-tools", "vWhois"],
            forge: ["github-rust", "better-readme"],
          })[focusName].map((name) => sourceLink(name)).join("") + "</div>";
    }
    $$("[data-focusrepo]").forEach((b) =>
      b.onclick = () => {
        focusName = b.dataset.focusrepo;
        updateFeature();
      }
    );
    $$("[data-scrollid]").forEach((b) =>
      b.onclick = () => document.getElementById(b.dataset.scrollid).scrollIntoView()
    );
  }
  function projectList() {
    const known = (p) => p.license && p.license !== "NOASSERTION";
    const words = term.toLowerCase().trim().split(/\s+/);
    const pool = projects.filter((p) =>
      (!born || p.created.startsWith(born)) && (!language || p.lang === language) &&
      (!licensed || known(p)) && words.every((w) =>
        (p.name + " " + p.desc + " " + p.lang).toLowerCase().includes(w)
      )
    );
    if (order === "name") pool.sort((a, b) => a.name.localeCompare(b.name));
    if (order === "start") pool.sort((a, b) => b.created.localeCompare(a.created));
    $("#repos").innerHTML = '<div class="repocount" aria-live="polite">' + pool.length + " of " +
      projects.length + ' repositories <button id="clearRepos">Reset filters</button></div>' +
      pool.map((p) =>
        '<div class="reporow"><time>' + isoShort(p.push) +
        (p.created ? "<small>Since " + p.created.slice(0, 4) + "</small>" : "") + "</time><div><h3>" +
        sourceLink(p.name) + "</h3>" + (p.desc ? "<p>" + esc(p.desc) + "</p>" : "") +
        '</div><div class="repoinfo">' + esc(esc(p.lang)) + "<small>" +
        (known(p) ? esc(p.license) : "") + "</small></div><div>" +
        (p.name in cited ? link(notes[cited[p.name]].href, "Article →") : "") + "</div></div>"
      ).join("");
    $("#clearRepos").onclick = () => {
      born = language = term = "";
      $("#born").value = "";
      order = "push";
      licensed = false;
      $(".repoTools input").value = "";
      $("#lang").value = "";
      $("#sortby").value = "push";
      $("#license").checked = false;
      projectList();
    };
  }

  projectsPage();
});
