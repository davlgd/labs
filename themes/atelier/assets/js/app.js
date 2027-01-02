"use strict";
const $ = (s) => document.querySelector(s),
  $$ = (s) => Array.from(document.querySelectorAll(s)),
  esc = (s) =>
    String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll(
      '"',
      "&quot;",
    );
const fmt = (t) => ({
  ai: "AI",
  v: "V",
  cli: "CLI",
  php: "PHP",
  macos: "macOS",
  github: "GitHub",
  wasm: "WASM",
  html: "HTML",
  greenit: "Green IT",
  gitlab: "GitLab",
  frankenphp: "FrankenPHP",
  javascript: "JavaScript",
  typescript: "TypeScript",
  astropaper: "AstroPaper",
  api: "API",
}[t] || t.charAt(0).toUpperCase() + t.slice(1));
const pad = (n) => String(n).padStart(2, "0");
const ext = (url, label, cl = "") =>
  '<a href="' + esc(url) + '" target="_blank" rel="noopener" class="' + cl + '">' + label + "</a>";
const dot = '<i class="square"></i>',
  mag =
    '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>';
const more = (s) => '<span class="more">' + s + " <span>⟶</span></span>";
const plates = [
  {
    "key": "agents",
    "tab": "AI agents",
    "title": "Inside a coding agent",
    "art": "agent",
    "no": "I",
    "intro":
      "How much does an agent need? Start with a prompt, give the model a tool, then look at what the shell actually ran.",
    "rows": [
      [
        "/posts/2026-12-06-freehand-agent-harness/",
        "roll",
        "Prompt",
        "Deploy an app with 200 words",
        "Freehand: one bash tool, 200 words of context... let's deploy an app",
        "Less harness, more model",
        "9",
      ],
      [
        "/posts/2026-12-22-let-your-model-decide/",
        "model",
        "Model",
        "How much should the model decide?",
        "From Freehand to Claude Opus 5.6: let your model decide",
        "Tell it why, not how",
        "5",
      ],
      [
        "/posts/2026-08-19-v-mcp-module/",
        "jack",
        "Tool calls",
        "Keeping up with MCP in V",
        "MCP in V: shipping against a moving specification",
        "Aligned to the spec, then the spec moved",
        "3",
      ],
      [
        "/posts/2026-12-29-zsh-no-matches-found/",
        "keyboard",
        "Shell",
        "The searches zsh never ran",
        "zsh: one line to stop losing your coding agent's searches",
        "Lost in expansion",
        "5",
      ],
    ],
  },
  {
    "key": "cloud",
    "tab": "Cloud",
    "title": "Tools for the cloud",
    "art": "cloud",
    "no": "II",
    "intro":
      "Sign the request, choose an isolation boundary and store the result. Four experiments with the tools behind a deployment.",
    "rows": [
      [
        "/posts/2026-10-14-curl-httpsig/",
        "cloudmail",
        "HTTP",
        "Sign a request with curl",
        "curl: signing requests with HTTP Message Signatures",
        "Sign here, verify anywhere",
        "5",
      ],
      [
        "/posts/2026-06-24-smolvm-microvms/",
        "server",
        "MicroVMs",
        "Run untrusted code with SmolVM",
        "smolvm: microVMs for code you did not write",
        "Three hypervisors behind one API",
        "3",
      ],
      [
        "/posts/2026-12-09-kiri-containers/",
        "crate",
        "Containers",
        "A smaller Docker engine",
        "Kiri: a small Docker engine in Rust, for Linux and macOS",
        "Small is the point",
        "11",
      ],
      [
        "/posts/2026-07-22-v-net-s3/",
        "store",
        "Object storage",
        "Talk to S3 from V",
        "V 0.5.2: object storage in the standard library",
        "SigV4 in pure V, no dependencies",
        "4",
      ],
    ],
  },
  {
    "key": "linux",
    "tab": "Linux",
    "title": "Inside a Linux machine",
    "art": "machine",
    "no": "III",
    "intro": "From firmware to the scheduler, four ways to find out what a machine is really doing.",
    "rows": [
      [
        "/posts/2026-12-29-linux-kernel-gpu-compiler/",
        "part0",
        "Graphics card",
        "Build the kernel on a GPU?",
        "Compile the Linux kernel with a GPU? Wait a minute",
        "Half a second, and then?",
        "10",
      ],
      [
        "/posts/2026-01-28-cgroups-v2-limits/",
        "part1",
        "Memory",
        "The limits hidden by cgroups",
        "cgroups v2: the limits your tools cannot see",
        "free says 31 GB, the kernel disagrees",
        "3",
      ],
      [
        "/posts/2025-12-03-taskset-cpu-affinity/",
        "part2",
        "Processor",
        "Choose the cores with taskset",
        "taskset: choosing which cores your command runs on",
        "Pin it down",
        "3",
      ],
      [
        "/posts/2026-12-31-bios-settings-from-linux/",
        "part3",
        "Motherboard",
        "Change the BIOS over SSH",
        "Manage BIOS settings from Linux",
        "Four bytes, no keyboard",
        "10",
      ],
    ],
  },
  {
    "key": "shell",
    "tab": "Shell",
    "title": "Through a Unix pipe",
    "art": "pipeline",
    "no": "IV",
    "intro":
      "A few bytes go in at one end. Give the pipe a name, measure the flow, branch it and see what holds up the output.",
    "rows": [
      [
        "/posts/2025-08-27-mkfifo-named-pipe/",
        "pipe",
        "mkfifo",
        "Give a pipe a name",
        "mkfifo: a file that is actually a pipe",
        "Zero bytes, and it carries everything",
        "3",
      ],
      [
        "/posts/2025-09-10-pv-pipe-viewer/",
        "gauge",
        "pv",
        "Watch the bytes go by",
        "pv: put a progress bar on any pipe",
        "Watching bytes go by",
        "3",
      ],
      [
        "/posts/2025-06-18-tee-command/",
        "junction",
        "tee",
        "Send a copy to a file",
        "tee: writing to a file you are not allowed to write to",
        "The pipe that forks",
        "2",
      ],
      [
        "/posts/2025-08-13-stdbuf-buffering/",
        "valve",
        "stdbuf",
        "Why the output comes in bursts",
        "stdbuf: why your tail -f | grep prints nothing",
        "The buffer nobody asked for",
        "3",
      ],
    ],
  },
  {
    "key": "apple",
    "tab": "Mac",
    "no": "V",
    "title": "From Finder to silicon",
    "art": "apple",
    "intro":
      "Four stops on a Mac, from a Finder shortcut and a Git repository in iCloud Drive to scheduling and power use on Apple Silicon.",
    "rows": [
      [
        "/posts/2024-01-automator-convert-webp-macos/",
        "finder",
        "Finder",
        "Turn pictures into WebP",
        "Convert images to WebP from Finder in macOS, thanks to Automator and Quick actions",
        "This blog's key to lightness",
        "1",
      ],
      [
        "/posts/2024-01-easygit-icloud-drive/",
        "icloud",
        "iCloud Drive",
        "Host a Git repository in iCloud",
        "EasyGit: a git server… based on iCloud Drive",
        "How simple is that?",
        "1",
      ],
      [
        "/posts/2025-12-17-taskpolicy-macos/",
        "policy",
        "Scheduler",
        "Set priorities with taskpolicy",
        "taskpolicy: the macOS answer to taskset",
        "Ask, do not pin",
        "3",
      ],
      [
        "/posts/2024-01-apple-silicon-asitop/",
        "soc",
        "Apple Silicon",
        "Measure power draw with asitop",
        "asitop: monitor your Apple Silicon SoC, power consumption included",
        "How low is it?",
        "1",
      ],
    ],
  },
  {
    "key": "press",
    "tab": "Publishing",
    "no": "VI",
    "title": "How Labs is made",
    "art": "press",
    "intro":
      "The tools behind a personal blog, from the first Astro pages to the generator I wrote in V, with a detour into static hosting.",
    "rows": [
      [
        "/posts/2023-12-how-this-blog-was-built/",
        "proof",
        "First edition",
        "Launch a blog with Astro",
        "How this blog was built",
        "Thanks to Astro, Clever Cloud and GitHub",
        "1",
      ],
      [
        "/posts/2024-01-schedule-posts-astropaper/",
        "schedule",
        "Publication",
        "Schedule a static post",
        "Schedule article publication in an AstroPaper blog",
        "Static is fantastic (sort of)",
        "3",
      ],
      [
        "/posts/2026-05-27-verne-static-site-generator/",
        "type",
        "Generator",
        "Build the site with Verne",
        "Verne: I rewrote my blog's generator, in V",
        "From Astro to Hugo to my own, in 22 hours",
        "5",
      ],
      [
        "/posts/2024-02-how-own-web-server-vlang/",
        "host",
        "Hosting",
        "Write a static web server in V",
        "How I developed my own static hosting web server, in V",
        "Not the better, but self crafted",
        "3",
      ],
    ],
  },
];
const inlines = {
  "/posts/2026-12-31-bios-settings-from-linux/": [
    "part0",
    "Arc Pro B60",
    "bios",
    "BIOS settings",
  ],
  "/posts/2026-12-30-ai-developer-tools/": [
    "model",
    "coding agents",
    "keyboard",
    "terminal",
  ],
  "/posts/2026-12-29-linux-kernel-gpu-compiler/": [
    "part0",
    "GPU",
    "part2",
    "CPU",
  ],
  "/posts/2026-12-29-zsh-no-matches-found/": [
    "key",
    "shell",
    "glass",
    "searches",
  ],
  "/posts/2026-12-22-let-your-model-decide/": [
    "roll",
    "prompt",
    "model",
    "models",
  ],
  "/posts/2026-12-16-unkernel-linux-wasm/": [
    "part2",
    "kernel",
    "crt",
    "desktop",
  ],
  "/posts/2026-12-09-kiri-containers/": [
    "crate",
    "Docker",
    "server",
    "engine",
  ],
  "/posts/2026-12-06-freehand-agent-harness/": [
    "jack",
    "MCP servers",
    "roll",
    "prompt",
  ],
  "/posts/2026-12-02-esp32-c5-target-wake-time/": [
    "esp",
    "ESP32-C5",
    "clock",
    "interval",
  ],
  "/posts/2026-11-25-esp32-chips-comparison/": [
    "esp",
    "ESP32",
    "part2",
    "CPU",
  ],
  "/posts/2026-11-18-paste-command/": [
    "paste",
    "paste",
    "pipe",
    "columns",
  ],
  "/posts/2026-11-14-arc-pro-b60-sriov/": [
    "part0",
    "GPU",
    "part3",
    "motherboard",
  ],
  "/posts/2026-11-11-git-3-breaking-changes/": [
    "folder",
    "Git",
    "key",
    "command",
  ],
  "/posts/2026-11-04-install-command/": [
    "folder",
    "file",
  ],
  "/posts/2026-10-28-rdap-whois/": [
    "globe",
    "domain",
  ],
  "/posts/2026-10-21-getent-command/": [
    "glass",
    "name",
  ],
  "/posts/2026-10-14-curl-httpsig/": [
    "cloudmail",
    "HTTP Message Signatures",
    "key",
    "curl",
  ],
  "/posts/2026-10-07-trap-signals/": [
    "key",
    "shell",
  ],
  "/posts/2026-09-30-ssh-certificates/": [
    "key",
    "SSH",
  ],
  "/posts/2026-09-26-freebox-openapi/": [
    "globe",
    "Freebox",
  ],
  "/posts/2026-09-23-shouldi-jev-ai/": [
    "model",
    "model",
    "cloudmail",
    "API",
  ],
  "/posts/2026-09-09-forge-github-dashboard/": [
    "folder",
    "GitHub",
  ],
  "/posts/2026-08-31-rfc-atlas/": [
    "globe",
    "RFC",
  ],
  "/posts/2026-08-26-uutils-rust-coreutils/": [
    "key",
    "coreutils",
  ],
  "/posts/2026-08-19-v-mcp-module/": [
    "jack",
    "Model Context Protocol",
    "store",
    "storage",
  ],
  "/posts/2026-08-12-mktemp-install/": [
    "folder",
    "file",
  ],
  "/posts/2026-07-29-env-shebang/": [
    "key",
    "shell",
  ],
  "/posts/2026-07-22-v-net-s3/": [
    "store",
    "S3-compatible client",
    "cloudmail",
    "HTTP client",
  ],
  "/posts/2026-07-15-time-command/": [
    "clock",
    "time",
  ],
  "/posts/2026-07-01-script-record-terminal/": [
    "crt",
    "terminal",
  ],
  "/posts/2026-06-24-smolvm-microvms/": [
    "server",
    "microVM",
    "crate",
    "container",
  ],
  "/posts/2026-06-17-lsof-open-files/": [
    "glass",
    "file",
  ],
  "/posts/2026-06-03-strings-file-xxd/": [
    "glass",
    "binary",
  ],
  "/posts/2026-05-27-verne-static-site-generator/": [
    "type",
    "static site generator",
  ],
  "/posts/2026-05-20-shuf-split/": [
    "folder",
    "files",
  ],
  "/posts/2026-05-13-zen-c/": [
    "keyboard",
    "C",
  ],
  "/posts/2026-05-06-tr-translate/": [
    "key",
    "command",
  ],
  "/posts/2026-04-29-x402-v2/": [
    "cloudmail",
    "HTTP",
  ],
  "/posts/2026-04-22-comm-join/": [
    "paste",
    "files",
  ],
  "/posts/2026-04-08-column-numfmt/": [
    "gauge",
    "numbers",
  ],
  "/posts/2026-03-25-seq-command/": [
    "roll",
    "numbers",
  ],
  "/posts/2026-03-11-true-false-commands/": [
    "key",
    "command",
  ],
  "/posts/2026-02-25-factor-primes/": [
    "glass",
    "number",
  ],
  "/posts/2026-02-18-zellij-multiplexer/": [
    "crt",
    "terminal",
  ],
  "/posts/2026-02-11-tsort-topological/": [
    "folder",
    "files",
  ],
  "/posts/2026-01-28-cgroups-v2-limits/": [
    "part1",
    "control group",
    "crate",
    "container",
  ],
  "/posts/2026-01-14-nice-priority/": [
    "part2",
    "CPU",
  ],
  "/posts/2026-01-07-jj-version-control/": [
    "folder",
    "Git",
  ],
  "/posts/2025-12-31-cal-1752/": [
    "clock",
    "calendar",
  ],
  "/posts/2025-12-17-taskpolicy-macos/": [
    "policy",
    "CPU",
  ],
  "/posts/2025-12-03-taskset-cpu-affinity/": [
    "part2",
    "core",
    "gauge",
    "benchmark",
  ],
  "/posts/2025-11-19-watch-command/": [
    "clock",
    "seconds",
  ],
  "/posts/2025-11-12-systemd-timers/": [
    "clock",
    "timer",
  ],
  "/posts/2025-11-05-nohup-disown-setsid/": [
    "crt",
    "terminal",
  ],
  "/posts/2025-10-22-flock-command/": [
    "folder",
    "file",
  ],
  "/posts/2025-10-08-at-command/": [
    "clock",
    "command",
  ],
  "/posts/2025-09-24-sleep-timeout/": [
    "clock",
    "seconds",
  ],
  "/posts/2025-09-10-pv-pipe-viewer/": [
    "gauge",
    "terminal",
    "pipe",
    "pipe",
  ],
  "/posts/2025-09-03-mkosi-images/": [
    "server",
    "image",
  ],
  "/posts/2025-08-27-mkfifo-named-pipe/": [
    "pipe",
    "pipe",
    "folder",
    "filesystem",
  ],
  "/posts/2025-08-13-stdbuf-buffering/": [
    "valve",
    "log",
    "crt",
    "terminal",
  ],
  "/posts/2025-07-30-moreutils/": [
    "key",
    "coreutils",
  ],
  "/posts/2025-07-16-sponge-command/": [
    "folder",
    "file",
  ],
  "/posts/2025-07-02-xargs-command/": [
    "key",
    "command",
  ],
  "/posts/2025-06-18-tee-command/": [
    "junction",
    "shell",
    "pipe",
    "pipe",
  ],
  "/posts/2025-06-04-units-conversion/": [
    "gauge",
    "units",
  ],
  "/posts/2025-05-21-dc-calculator/": [
    "keyboard",
    "calculator",
  ],
  "/posts/2025-05-07-expect-command/": [
    "crt",
    "terminal",
  ],
  "/posts/2025-05-06-back-to-write/": [
    "keyboard",
    "write",
  ],
  "/posts/2024-10-21-how-to-create-a-cli-vlang/": [
    "key",
    "CLI",
  ],
  "/posts/2024-05-chroot-to-any-linux-to-test-it/": [
    "server",
    "Linux",
  ],
  "/posts/2024-05-whats-a-minimal-linux/": [
    "part2",
    "kernel",
  ],
  "/posts/2024-04-why-i-now-use-wordpress-for-this-blog/": [
    "balloon",
    "blog",
  ],
  "/posts/2024-03-my-first-exherbo-packages/": [
    "crate",
    "package",
  ],
  "/posts/2024-03-zig-compiler-wasm/": [
    "globe",
    "WebAssembly",
  ],
  "/posts/2024-03-having-fun-with-franken-php/": [
    "server",
    "server",
  ],
  "/posts/2024-02-anchor-download-ping-attributes/": [
    "globe",
    "HTML",
  ],
  "/posts/2024-02-how-own-web-server-vlang/": [
    "host",
    "server",
  ],
  "/posts/2024-02-yes-command/": [
    "key",
    "yes",
  ],
  "/posts/2024-02-docker-alias/": [
    "crate",
    "Docker",
  ],
  "/posts/2024-02-add-up-aliases/": [
    "key",
    "alias",
  ],
  "/posts/2024-01-automator-convert-webp-macos/": [
    "finder",
    "images",
  ],
  "/posts/2024-01-zed/": [
    "keyboard",
    "editor",
  ],
  "/posts/2024-01-easygit-icloud-drive/": [
    "icloud",
    "iCloud",
  ],
  "/posts/2024-01-schedule-posts-astropaper/": [
    "schedule",
    "blog",
  ],
  "/posts/2024-01-apple-silicon-asitop/": [
    "soc",
    "Apple",
  ],
  "/posts/2024-01-github-desktop-rewrite-history/": [
    "folder",
    "Git",
  ],
  "/posts/2024-01-blog-update-astropaper-v4/": [
    "balloon",
    "blog",
  ],
  "/posts/2023-12-github-gitlab-framagit/": [
    "folder",
    "GitHub",
  ],
  "/posts/2023-12-how-this-blog-was-built/": [
    "proof",
    "blog",
  ],
  "/posts/2027-01-01-ai-ready-cli-manifesto/": [
    "manifesto",
    "Git",
    "model",
    "agent",
  ],
};
const cloud = new Set([
  "/posts/2026-12-09-kiri-containers/",
  "/posts/2026-12-06-freehand-agent-harness/",
  "/posts/2026-10-14-curl-httpsig/",
  "/posts/2026-09-26-freebox-openapi/",
  "/posts/2026-08-19-v-mcp-module/",
  "/posts/2026-07-22-v-net-s3/",
  "/posts/2026-06-24-smolvm-microvms/",
  "/posts/2024-03-having-fun-with-franken-php/",
  "/posts/2024-02-how-own-web-server-vlang/",
  "/posts/2024-02-docker-alias/",
  "/posts/2024-01-easygit-icloud-drive/",
  "/posts/2023-12-github-gitlab-framagit/",
]);
const flats = new Set([
  "apple",
  "press",
  "finder",
  "icloud",
  "policy",
  "soc",
  "proof",
  "schedule",
  "type",
  "host",
  "agent",
  "cloud",
  "machine",
  "pipeline",
  "model",
  "keyboard",
  "manifesto",
  "roll",
  "jack",
  "cloudmail",
  "crate",
  "server",
  "store",
  "part0",
  "part1",
  "part2",
  "part3",
  "gauge",
]);
const route = location.pathname.replace(/\/index\.html$/, "/");
const keyboardRoutes = { h: "/", l: "/posts/", t: "/tags/", p: "/projects/" };
let prefixTime = -Infinity;
const modeButton = $(".mode");
function applyMode(value) {
  document.documentElement.dataset.mode = value;
  const dark = value === "dark";
  modeButton.setAttribute("aria-pressed", dark);
  modeButton.title = dark ? "Switch to light mode" : "Switch to dark mode";
  $('meta[name="theme-color"]').content = dark ? "#141e25" : "#f4f6f3";
}
applyMode(document.documentElement.dataset.mode);
modeButton.hidden = false;
modeButton.onclick = () => {
  const next = document.documentElement.dataset.mode === "dark" ? "light" : "dark";
  applyMode(next);
  try {
    localStorage.setItem("labs-mode", next);
  } catch {}
};
for (const a of $$("header nav a")) {
  if (a.pathname === route) a.setAttribute("aria-current", "page");
}
const toolFilters = $(".toolsFilters");
if (toolFilters) {
  const entries = $$(".toolEntry");
  const counts = new Map();
  for (const { dataset: { category } } of entries) {
    counts.set(category, (counts.get(category) || 0) + 1);
  }
  $(".toolsCount").append(" / " + counts.size + " categories");
  for (const [label, count] of [["All", entries.length], ...counts]) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    const total = document.createElement("span");
    total.textContent = " " + count;
    button.append(total);
    button.setAttribute("aria-pressed", String(label === "All"));
    button.onclick = () => {
      for (const item of entries) {
        item.hidden = label !== "All" && item.dataset.category !== label;
      }
      for (const filter of toolFilters.children) {
        filter.setAttribute("aria-pressed", String(filter === button));
      }
    };
    toolFilters.append(button);
  }
  toolFilters.hidden = false;
}
document.addEventListener("keydown", (e) => {
  if (e.target.closest("input,textarea,select,[contenteditable]") || $("dialog[open]")) return;
  if (!e.metaKey && !e.ctrlKey && !e.altKey) {
    if (performance.now() - prefixTime < 1000 && Object.hasOwn(keyboardRoutes, e.key)) {
      location.assign(keyboardRoutes[e.key]);
      return;
    }
    prefixTime = e.key === "g" ? performance.now() : -Infinity;
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      if (e.target.closest("button,a,pre") || getSelection()?.toString()) return;
      const neighbor = document.querySelector(
        e.key === "ArrowLeft" ? "link[rel=prev]" : "link[rel=next]",
      );
      if (neighbor) location.assign(neighbor.href);
    }
  }
  if (e.key === "/" || ((e.metaKey || e.ctrlKey) && e.key === "k")) {
    e.preventDefault();
    const search = $("#searchBox") || $(".seek input");
    if (search) search.focus();
    else location.assign("/search/");
  }
});

const svg = (key) =>
  '<img class="baseArt" src="/atelier/' + key + '.svg" alt="">' +
  (flats.has(key) ? '<img class="optical" src="/atelier/' + key + '-flat.svg" alt="">' : "");
const mark = (key) => '<span class="wood">' + svg(key) + "</span>";
const link = (to, content, cl = "") => {
  let dest = to;
  if (to === "home") dest = "/";
  if (to === "plates") dest = "/plates/";
  if (to.startsWith("plate/")) dest = "/plates/#" + to.slice(6);
  if (to.startsWith("archive")) dest = "/posts/" + (to.includes("/") ? "#" + to : "");
  if (/^p\d+/.test(to)) {
    const [post, block, n] = to.split("/");
    dest = posts[+post.slice(1)].href + (block ? "#" + block + "-" + n : "");
  }
  return '<a class="' + cl + '" href="' + esc(dest) + '">' + content + "</a>";
};
const posts = $$("#articles a.item").map((el, i) => {
  const href = el.pathname;
  const tags = el.dataset.topics.split(",").filter(Boolean);
  if (cloud.has(href) && !tags.includes("cloud")) tags.push("cloud");
  return {
    href,
    tags,
    i,
    title: el.querySelector("h3").textContent,
    sub: el.querySelector("p").textContent,
    date: el.querySelector("time").textContent,
    mins: el.dataset.minutes,
  };
});
const counts = Object.create(null);
for (const post of posts) for (const t of post.tags) counts[t] = (counts[t] || 0) + 1;
const topics = Object.keys(counts).sort();
let homeTag = "", topic = "", year = "", active = plates[0];
function cover(p) {
  if (p.href.includes("bios-settings-from-linux")) return "bios";
  return inlines[p.href]?.[0] ||
    ({ ai: "model", linux: "machine", shell: "key", hardware: "esp", cloud: "cloudmail" }[p.tags[0]]) ||
    "roll";
}
function displayPlate() {
  active = plates.find((p) => p.key === location.hash.slice(1));
  if (!active) {
    document.title = "Plates · Labs";
    catalogue();
    return;
  }
  plate();
  document.title = active.title + " · Labs";
}
function cut(pl) {
  const images = pl.rows.map(([href], j) =>
    '<a style="--j:' + j + '" tabindex="-1" aria-hidden="true" href="' + href + '"></a>'
  ).join("");
  const descriptions = pl.rows.map(([href, k, label, , title, sub, minutes]) =>
    link(
      href,
      '<div class="fragment">' + svg(k) + '</div><div><div class="ptag">' + label + " &nbsp; / &nbsp; " +
        minutes + " min</div><h3>" + esc(title) + "</h3><p>" + esc(sub) + "</p></div>",
      "legend",
    )
  ).join("");
  return '<div class="specimen"><div class="cutaway">' + svg(pl.art) + images +
    '</div><div class="legends">' + descriptions + "</div></div>";
}
function read() {
  const pl = plates.find((p) => p.rows.some(([href]) => href === route));
  if (pl) {
    const n = pl.rows.findIndex(([href]) => href === route);
    $(".storytop .rubric").innerHTML =
      link("plate/" + pl.key, "Plate " + pl.no + " &nbsp; / &nbsp; " + pl.tab) +
      " &nbsp; · &nbsp; Fig. " + (n + 1) + " &nbsp; · &nbsp; " + pl.rows[n][2];
    $(".reading aside").insertAdjacentHTML(
      "beforeend",
      link(
        "plate/" + pl.key,
        '<div class="miniPlate">' + svg(pl.art) + "</div><span>Plate " + pl.no + " · " + pl.tab +
          " ↗</span>",
        "miniBack",
      ),
    );
    $("article + .bar").innerHTML = "<h2>On the same plate</h2>" +
      link("plate/" + pl.key, "Plate " + pl.no + " ↗");
    $("article + .bar + .rows").innerHTML = pl.rows.filter(([href]) => href !== route).map((
      [href, , , short, title],
    ) => link(href, esc(title) + " ↗", "neighbor")).join("");
  }
  if (inlines[route]) illustrate(route);
  const secs = $$(".prose h2");
  if (secs.length) {
    $("#toc").innerHTML = '<div class="rubric">Contents</div>' +
      secs.map((h, n) =>
        '<button data-jump="' + n + '"><small>' + pad(n + 1) + "</small>" +
        esc(h.textContent.replace(/#$/, "").trim()) + "</button>"
      ).join("");
  }
  $$("#toc button").forEach((b, n) => b.onclick = () => visitSection(secs[n]));
  $$(".prose table").forEach((t) => {
    const d = document.createElement("div");
    d.className = "scroll";
    t.replaceWith(d);
    d.append(t);
  });
  bindReading();
  function anchor() {
    const match = location.hash.match(/^#code-(\d+)-(\d+)$/);
    if (match) scrollCode(+match[1], +match[2]);
    else if (location.hash) restoreHeading(location.hash.slice(1), location.hash);
  }
  document.fonts.ready.then(anchor);
  addEventListener("hashchange", anchor);
  function progress() {
    trackSection();
    $(".progress").style.width =
      Math.min(100, 100 * scrollY / Math.max(1, $("article").offsetHeight - innerHeight * .6)) + "%";
  }
  addEventListener("scroll", progress, { passive: true });
  progress();
}
function searchPage() {
  const input = $("#searchBox");
  input.value = new URLSearchParams(location.search).get("q") || "";
  const results = $$(".result").map((el) => ({
    el,
    fields: [
      el.querySelector("h3").textContent,
      el.firstElementChild.dataset.topics,
      el.querySelector("p").textContent,
      el.dataset.body,
    ].map((x) => x.toLowerCase()),
  }));
  input.oninput = () => {
    const words = input.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const row of results) {
      const ranks = words.map((w) => row.fields.findIndex((f) => f.includes(w)));
      row.el.hidden = ranks.includes(-1);
      row.rank = ranks.reduce((a, b) => a + b, 0);
      if (!row.el.hidden) shown++;
    }
    $("#articles").append(...results.slice().sort((a, b) => a.rank - b.rank).map((r) => r.el));
    $("#total").textContent = shown + (shown === 1 ? " article" : " articles");
  };
  input.oninput();
  input.focus({ preventScroll: true });
}
function tabs(route) {
  return '<nav class="plateTabs" aria-label="Choose a plate">' +
    plates.map((x) => link(route + "/" + x.key, x.tab, x === active ? "on" : "")).join("") + "</nav>";
}
const stamp = (p) =>
  '<div class="stamp"><time>' + p.date + "</time><span>" + esc(fmt(p.tags[0] || "Notes")) +
  "</span><span>" + p.mins + " min</span></div>";
const shortDate = (p) =>
  '<time title="' + p.date + '">' + p.date.split(",")[0] + "<small>" + p.date.slice(-4) +
  "</small></time>";
const rootLinks = (pool) =>
  link(
    "archive" + (homeTag ? "/" + homeTag : ""),
    "Browse all " + pool.length + (homeTag ? " " + fmt(homeTag) : "") + " articles ⟶",
    "journal-end",
  );
function home() {
  $("#main").innerHTML =
    '<div class="edition e3"><div class="ribbon"><h1>Latest <em>articles</em></h1><nav class="topics" aria-label="Filter by topic">' +
    filters(["ai", "cloud", "shell", "linux", "hardware", "apple"], homeTag, "home-tag") + "</nav>" +
    link("archive", "Archive ↗", "allposts") + '</div><div id="spread"></div></div>';
  indexHome();
}
function indexHome() {
  const pool = posts.filter((p) => !homeTag || p.tags.includes(homeTag));
  $$(".topics button").forEach((el) => el.setAttribute("aria-pressed", el.dataset.homeTag === homeTag));
  $("#spread").innerHTML = frontPage(pool);
}
function line(p, picture = false) {
  return link(
    "p" + p.i,
    shortDate(p) + (picture ? mark(cover(p)) : "") + "<h2>" + esc(p.title) +
      '</h2><span class="category">' + esc(fmt(p.tags[0] || "Notes")) +
      '</span><span class="duration">' + p.mins + " min</span>",
    "rowpost",
  );
}
function featurePost(p, draw = false) {
  return link(
    "p" + p.i,
    (draw ? mark(cover(p)) : "") + "<div>" + stamp(p) + "<h2>" + esc(p.title) + "</h2><p>" + esc(p.sub) +
      "</p></div>",
    "bigpost",
  );
}
function frontPage(pool) {
  return '<div class="columns"><div class="leading">' +
    pool.slice(0, 2).map((p) => featurePost(p, true)).join("") + '</div><div class="middle">' +
    pool.slice(2, 9).map((p) => link("p" + p.i, stamp(p) + "<h2>" + esc(p.title) + "</h2>", "brief"))
      .join("") +
    '</div><aside class="collection"><div class="cap">' + link("plates", "The plates ↗") + "</div>" +
    plates.map((x) =>
      link(
        "plate/" + x.key,
        mark(x.art) + "<div><small>Plate " + x.no + "</small><h3>" + x.title + "</h3></div>",
      )
    ).join("") + '</aside></div><div class="lower">' + pool.slice(9, 17).map((p) => line(p)).join("") +
    rootLinks(pool) + "</div>";
}

function plate() {
  $("#main").innerHTML = '<div class="dedicated"><div class="panel-top">' +
    link("plates", "All plates", "entry") + tabs("plate") + '</div><div class="plate-title"><h1>' +
    active.title + "</h1><span>Plate " + active.no + " &nbsp; / &nbsp; Four readings</span></div>" +
    cut(active, true) + '<section class="plate-footer"><p>' + active.intro + "</p>" +
    link("plate/" + plates[(plates.indexOf(active) + 1) % plates.length].key, "Next plate ⟶") +
    "</section></div>";
}
function catalogue() {
  $("#main").innerHTML =
    '<div class="archiveTop"><div><div class="rubric">Six paths through the archive</div><h1>The <em>plates.</em></h1></div>' +
    link("home", "Latest articles →") + '</div><div class="library">' + plates.map((pl) =>
      link(
        "plate/" + pl.key,
        '<div class="shelf">' + svg(pl.art) + '</div><div><div class="rubric">Plate ' + pl.no +
          " &nbsp; / &nbsp; " + pl.tab + "</div><h2>" + pl.title + "</h2><p>" + pl.intro + "</p>" +
          more("Open plate") + "</div>",
        "volume",
      )
    ).join("") + "</div>";
}

function filters(names, current, type, all = "All") {
  return '<div class="filters">' +
    ["", ...names].map((t) =>
      "<button data-" + type + '="' + esc(t) + '" aria-pressed="' + (t === current) + '">' +
      (t ? esc(fmt(t)) : all) + "</button>"
    ).join("") + "</div>";
}

const documents = new Map(
  Array.from(
    $("#index")?.content.querySelectorAll("template[data-path]") || [],
    (el) => [el.dataset.path, el.content],
  ),
);
const archiveIndex = $("#index")
  ? posts.map((p) => {
    const el = documents.get(p.href);
    p.text = el?.textContent.toLowerCase() || "";
    const codes = Array.from(el?.querySelectorAll(".code-wrap pre") || [], (pre) =>
      pre.textContent.split("\n"));
    const base = [p.title, p.sub, ...p.tags].join(" ").toLowerCase();
    return { codes, base };
  })
  : [];
let archiveWords = "", onlyCode = false;
const archiveURL = () =>
  "archive/" + topic + "/" + year + "/" + (onlyCode ? "code" : "all") + "/" +
  encodeURIComponent(archiveWords);
function archive() {
  const seg = location.hash.slice(1).split("/");
  try {
    archiveWords = decodeURIComponent(seg[4] || "");
  } catch {
    archiveWords = "";
  }
  onlyCode = seg[3] === "code";
  const years = [...new Set(posts.map((p) => p.date.slice(-4)))];
  $("#main").innerHTML =
    '<div class="chronicle"><div class="ledger"><h1>The <em>archive.</em></h1><nav aria-label="Publication year">' +
    ["", ...years].map((y) =>
      '<button data-annual="' + y + '">' + (y || "All years") + " <small>" + posts.filter((p) =>
        p.date.endsWith(y)
      ).length + "</small></button>"
    ).join("") + '</nav></div><div class="lookup"><label class="seek">' + mag +
    '<input type="search" aria-label="Search the archive" placeholder="Find an article, a command, a library…" value="' +
    esc(archiveWords) + '"></label><label class="checkcode"><input type="checkbox" ' +
    (onlyCode ? "checked" : "") +
    '> Code only</label><select aria-label="Topic" id="subjects"><option value="">All topics</option>' +
    topics.map((t) => '<option value="' + esc(t) + '">' + esc(fmt(t)) + " (" + counts[t] + ")</option>")
      .join("") +
    '</select><button id="emptyForm">Reset</button></div><div class="chronGrid"><section><div id="hits" role="status"></div><div id="records"></div></section><aside class="annual"><div class="rubric">Jump to a month</div><div id="jumpMonths"></div><div class="rubric browseplates">' +
    link("plates", "Explore the plates ↗") + '</div><div class="arcPlates">' +
    plates.map((x) => link("plate/" + x.key, mark(x.art) + "<span>" + x.tab + "</span>")).join("") +
    "</div></aside></div></div>";
  $("#subjects").value = topic;
  $(".seek input").oninput = (e) => {
    archiveWords = e.target.value;
    fillArchive();
  };
  $(".checkcode input").onchange = (e) => {
    onlyCode = e.target.checked;
    fillArchive();
  };
  $("#subjects").onchange = (e) => {
    topic = e.target.value;
    fillArchive();
  };
  $$("[data-annual]").forEach((b) =>
    b.onclick = () => {
      year = b.dataset.annual;
      fillArchive();
    }
  );
  $("#emptyForm").onclick = () => {
    topic = year = archiveWords = "";
    onlyCode = false;
    $("#subjects").value = "";
    $(".seek input").value = "";
    $(".checkcode input").checked = false;
    fillArchive();
  };
  fillArchive(false);
}
function fillArchive(change = true) {
  const q = archiveWords.toLowerCase().trim(), words = q.split(/\s+/).filter(Boolean);
  if (change) history.replaceState(null, "", "#" + archiveURL());
  const hits = [], buckets = new Map();
  for (const p of posts) {
    if (!p.date.endsWith(year) || (topic && !p.tags.includes(topic))) continue;
    const { codes, base } = archiveIndex[p.i];
    let sample = null;
    if (onlyCode || words.length) {
      for (const [idx, rows] of codes.entries()) {
        const n = rows.findIndex((s) => s.trim() && words.every((w) => s.toLowerCase().includes(w)));
        if (n < 0) continue;
        const raw = rows[n].trim(),
          at = q ? raw.toLowerCase().indexOf(words[0]) : 0,
          from = Math.max(0, at - 28);
        const snip = (from ? "…" : "") + raw.slice(from, from + 135) +
          (raw.length > from + 135 ? "…" : "");
        sample = { idx: idx + 1, line: n + 1, snip };
        break;
      }
    }
    if (onlyCode && !sample) continue;
    if (!onlyCode && words.some((w) => !base.includes(w) && !p.text.includes(w))) continue;
    if (!onlyCode && words.every((w) => base.includes(w))) sample = null;
    const key = p.date.slice(-4) + " " + p.date.slice(0, 3);
    if (!buckets.has(key)) buckets.set(key, []);
    buckets.get(key).push({ p, sample });
    hits.push(p);
  }
  $$("[data-annual]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.annual === year));
  $("#emptyForm").disabled = !onlyCode && !archiveWords && !topic && !year;
  $("#hits").textContent = hits.length + " article" + (hits.length === 1 ? "" : "s") +
    (topic ? " · " + fmt(topic) : "") + (onlyCode ? " · Code samples" : "");
  const month = (key) =>
    new Date(key.slice(5) + " 1, " + key.slice(0, 4)).toLocaleDateString("en-GB", { month: "long" });
  const selected = [...buckets.keys()];
  const useMark = (s) => {
    if (!words.length) return esc(s);
    const at = s.toLowerCase().indexOf(words[0]);
    if (at < 0) return esc(s);
    return esc(s.slice(0, at)) + "<mark>" + esc(s.slice(at, at + words[0].length)) + "</mark>" +
      esc(s.slice(at + words[0].length));
  };
  $("#records").innerHTML =
    selected.map((key, m) =>
      '<section id="month' + m + '"><h2>' + month(key) + " <em>" + key.slice(0, 4) + "</em></h2>" +
      buckets.get(key).map(({ p, sample }) =>
        '<div class="record"><time>' + pad(parseInt(p.date.slice(4))) + "</time><div>" +
        link("p" + p.i, "<h3>" + useMark(p.title) + "</h3>") + (sample
          ? link(
            "p" + p.i + "/code-" + sample.idx + "/" + sample.line,
            "<span>Block " + sample.idx + " · L" + sample.line + " ↗</span><code>" +
              useMark(sample.snip) + "</code>",
            "foundCode",
          )
          : "") +
        '</div><button data-subject="' + esc(p.tags[0]) + '">' + esc(fmt(p.tags[0])) +
        "</button><small>" + p.mins + " min</small></div>"
      ).join("") + "</section>"
    ).join("") ||
    ('<div class="empty">No results. Try a shorter search or <button id="tryAgain">reset the filters</button>.</div>');
  $$("#records [data-subject]").forEach((b) =>
    b.onclick = () => {
      topic = b.dataset.subject;
      $("#subjects").value = topic;
      fillArchive();
      $(".lookup").scrollIntoView();
    }
  );
  if ($("#tryAgain")) $("#tryAgain").onclick = () => $("#emptyForm").click();
  const yrs = [...new Set(selected.map((k) => k.slice(0, 4)))];
  $("#jumpMonths").innerHTML =
    yrs.map((y) =>
      '<div class="cal"><strong>' + y + "</strong>" + Array.from({ length: 12 }, (_, i) => {
        const s = new Date(2026, 11 - i, 1).toLocaleDateString("en-US", { month: "short" }),
          key = y + " " + s;
        return buckets.has(key)
          ? '<button data-month="' + selected.indexOf(key) + '" title="' + buckets.get(key).length +
            ' article(s)">' + s + "</button>"
          : "<span>" + s + "</span>";
      }).join("") + "</div>"
    ).join("") || "—";
  $$("[data-month]").forEach((b) => b.onclick = () => $("#month" + b.dataset.month).scrollIntoView());
}

const originalCode = new WeakMap();
const iconFull =
  '<svg viewBox="0 0 18 18" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 7V2H7M11 2H16V7M16 11V16H11M7 16H2V11"/></svg>';
const iconWrap =
  '<svg viewBox="0 0 18 18" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 3H17M1 8H13a3 3 0 1 1 0 6H9m2-3-3 3 3 3M1 14H5"/></svg>';
function inkLog(s) {
  return esc(s).replace(
    /(\[\s*\d+(?:\.\d+)?\]|\[drm\]|\b[\da-f]{4}:[\da-f]{2}:[\da-f]{2}\.\d|\b0x[\da-f]+\b|\b\d+(?:\.\d+)?(?:MiB|GiB|KiB|GB|MB|ms|MB\/s)\b)/gi,
    (x) =>
      '<span class="' + (x.startsWith("[") ? "logclock" : x.includes(":") ? "logdevice" : "lognumber") +
      '">' + x + "</span>",
  );
}
function shellInk(el) {
  const nodes = [], walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (walk.nextNode()) if (walk.currentNode.parentElement === el) nodes.push(walk.currentNode);
  for (const node of nodes) {
    const value = node.nodeValue, frag = document.createDocumentFragment();
    let last = 0;
    const prev = node.previousSibling?.textContent || "";
    const firstWord = !node.previousSibling || /[|;&(]$/.test(prev.trim());
    for (
      const m of value.matchAll(
        /(^\s*\$\s+)|((?:^|\s)--?[A-Za-z0-9][\w-]*)|((?:^|\s)(?:~?\/|\.\/)[^\s|;]*)|[A-Za-z_][\w.-]*/g,
      )
    ) {
      const isExe = firstWord && /^(?:\s*\$\s+)?(?:sudo\s+)?$/.test(value.slice(0, m.index));
      if (!m[1] && !m[2] && !m[3] && !isExe) continue;
      frag.append(value.slice(last, m.index));
      const tok = document.createElement("span");
      tok.className = m[1] ? "prompt" : m[2] ? "flag" : m[3] ? "filepath" : "exe";
      tok.textContent = m[0];
      frag.append(tok);
      last = m.index + m[0].length;
    }
    if (last) {
      frag.append(value.slice(last));
      node.replaceWith(frag);
    }
  }
}
function makeCode(w, k) {
  const pre = w.querySelector("pre"),
    code = pre.querySelector("code") || pre,
    raw = code.textContent,
    lang = w.dataset.lang || code.dataset.lang || "text";
  const term = /^(bash|sh|shell|zsh|console|shell-session)$/.test(lang);
  const transcript = (term || lang === "text") && /^\$ \S/.test(raw);
  const first = raw.split("\n")[0];
  const single = transcript && raw.split("\n").filter((l) => /^\$ /.test(l)).length === 1 &&
    !/\\\s*$|<<|[|&]\s*$/.test(first) && !/^> /m.test(raw);
  originalCode.set(w, { raw, cmd: single ? first.slice(2) : null, lang });
  const lines = Array.from(code.querySelectorAll(":scope > .line"));
  w.id = "block-" + (k + 1);
  w.dataset.num = k + 1;
  w.classList.add("soft", "snippet");
  if (lines.length > 0) {
    w.classList.toggle("numbered", lines.length >= 7 && !transcript);
    let continued = false;
    lines.forEach((line, n) => {
      const cl = line.querySelector(".cl") || line;
      const t = cl.textContent;
      line.dataset.l = n + 1;
      if (transcript && !/^\$ /.test(t) && !continued) {
        line.classList.add("output");
        cl.innerHTML = inkLog(t);
      } else if (term || transcript) {
        if (transcript) line.classList.add("request");
        shellInk(cl);
      }
      continued = transcript && (/\\\s*$/.test(t)) && !line.classList.contains("output");
    });
  }
  const count = lines.length || raw.replace(/\n$/, "").split("\n").length;
  const name = transcript ? "Terminal" : ({
    bash: "Bash",
    python: "Python",
    text: "Text",
    v: "V",
    json: "JSON",
    html: "HTML",
    rust: "Rust",
    js: "JS",
  }[lang] || lang);
  const label = esc(name);
  w.querySelector(".code-meta").innerHTML = '<span class="code-lang">' + label +
    '</span><span class="loc">' + count + (count === 1 ? " line" : " lines") + "</span>" +
    (count >= 24
      ? '<button type="button" class="jumpEnd" aria-label="Skip this code block">Skip ↓</button>'
      : "") +
    '<button type="button" class="wrapToggle" aria-pressed="true" title="Wrap long lines" aria-label="Wrap long lines">' +
    iconWrap +
    '<span>Wrap</span></button><button type="button" class="growCode" title="Expand code" aria-label="Expand code">' +
    iconFull + "<span>Expand</span></button>" +
    (single
      ? '<button type="button" class="copyCmd" title="Copy the command without the prompt or output">Copy command</button>'
      : "") +
    '<button type="button" class="copyRaw" aria-label="Copy entire block">' +
    (transcript ? "Copy all" : "Copy") + '</button><span class="sr" role="status"></span>';
  pre.setAttribute("tabindex", "0");
  pre.setAttribute("aria-label", name + " · " + count + " lines");
}
function bindReading() {
  const snippets = $$(".prose .code-wrap");
  snippets.forEach(makeCode);
  const hs = $$(".prose h2");
  if (!hs.length) return;
  const nav = document.createElement("div");
  nav.className = "mobileToc";
  nav.innerHTML =
    '<label>Contents <span class="currentSection"></span><select aria-label="Jump to a section"><option value="">Top of article</option>' +
    hs.map((h, j) =>
      '<option value="' + j + '">' + esc(h.textContent.replace(/#$/, "").trim()) + "</option>"
    ).join("") + "</select></label>";
  $(".reading").before(nav);
  nav.querySelector("select").onchange = (e) => {
    if (e.target.value === "") {
      if (location.hash !== "#") history.pushState(null, "", "#");
      scrollTo(0, 0);
    } else visitSection(hs[+e.target.value]);
  };
  for (const h of hs) {
    const a = h.querySelector("a.anchor");
    if (!a) continue;
    a.innerHTML =
      '<svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" fill="none" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7L11.8 5m2.2 6a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.5"/></svg>';
    a.href = "#" + encodeURIComponent(h.id);
    a.title = "Link to this section";
    a.onclick = (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      e.preventDefault();
      visitSection(h);
    };
  }
}
function visitSection(h) {
  if (!h) return;
  const dest = "#" + encodeURIComponent(h.id);
  if (location.hash !== dest) history.pushState(null, "", dest);
  h.scrollIntoView({ block: "start" });
  trackSection();
}
function restoreHeading(slug, route) {
  let id;
  try {
    id = decodeURIComponent(slug);
  } catch {
    return;
  }
  const h = $$(".prose h2").find((el) => el.id === id);
  if (!h) return;
  const jump = () => {
    if (location.hash === route && h.isConnected) {
      h.scrollIntoView({ block: "start" });
      trackSection();
    }
  };
  const restore = () =>
    document.fonts.ready.then(() => requestAnimationFrame(() => requestAnimationFrame(jump)));
  if (document.readyState === "complete") restore();
  else window.addEventListener("pageshow", restore, { once: true });
}
function scrollCode(i, row = 0) {
  const w = document.getElementById("block-" + i);
  if (!w) return;
  const which = row ? w.querySelector('[data-l="' + row + '"]') : null;
  $$(".snippet .hit").forEach((el) => el.classList.remove("hit"));
  if (which) {
    which.classList.add("hit");
    which.scrollIntoView({ block: "center" });
  } else w.scrollIntoView({ block: "start" });
}
function trackSection() {
  const heads = $$(".prose h2");
  if (!heads.length) return;
  const idx =
    heads.filter((h) => h.getBoundingClientRect().top <= Math.min(190, innerHeight * .28)).length - 1;
  const el = $(".mobileToc select");
  if (!el) return;
  const active = idx >= 0 ? heads[idx] : null;
  $(".currentSection").hidden = !active || active.getBoundingClientRect().bottom > 44;
  if (el.dataset.now === String(idx)) return;
  el.dataset.now = idx;
  el.value = idx < 0 ? "" : String(idx);
  $(".currentSection").textContent = idx < 0 ? "" : heads[idx].textContent.trim();
  $$("#toc [data-jump]").forEach((b, j) => {
    if (j === idx) b.setAttribute("aria-current", "location");
    else b.removeAttribute("aria-current");
  });
}
function openCode(w) {
  const box = document.createElement("dialog");
  box.className = "readerDialog";
  box.setAttribute("aria-label", "Expanded code");
  const copy = w.cloneNode(true);
  copy.removeAttribute("id");
  originalCode.set(copy, originalCode.get(w));
  copy.querySelector(".jumpEnd")?.remove();
  const expand = copy.querySelector(".growCode");
  expand.className = "closeCode";
  expand.innerHTML = "×";
  expand.title = "Close (Esc)";
  expand.setAttribute("aria-label", "Close expanded code");
  copy.querySelector(".code-meta").append(expand);
  box.append(copy);
  document.body.append(box);
  box.addEventListener("close", () => {
    box.remove();
    w.querySelector(".growCode")?.focus({ preventScroll: true });
  });
  box.addEventListener("click", (e) => {
    if (e.target === box || e.target.closest(".closeCode")) box.close();
  });
  box.showModal();
  if (copy.querySelector(".hit")) copy.querySelector(".hit").scrollIntoView({ block: "center" });
}
async function copyText(b, w, t) {
  if (b.dataset.busy) return;
  const old = b.textContent;
  b.dataset.busy = "1";
  let ok = false;
  try {
    await navigator.clipboard.writeText(t);
    ok = true;
  } catch {
    const area = document.createElement("textarea");
    area.value = t;
    area.style.cssText = "position:fixed;left:0;top:0;width:1px;height:1px;opacity:0";
    w.append(area);
    area.select();
    try {
      ok = document.execCommand("copy");
    } catch {}
    area.remove();
    b.focus({ preventScroll: true });
  }
  b.textContent = ok ? "Copied" : "Failed";
  w.querySelector("[role=status]").textContent = ok
    ? "Copied to clipboard"
    : "Clipboard unavailable. Select code manually.";
  setTimeout(() => {
    delete b.dataset.busy;
    b.textContent = old;
  }, 1700);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button"), w = b?.closest(".snippet");
  if (!w) return;
  if (b.matches(".wrapToggle")) {
    const spot = w.querySelector("pre"),
      y = spot.scrollTop / Math.max(1, spot.scrollHeight - spot.clientHeight);
    b.setAttribute("aria-pressed", w.classList.toggle("soft"));
    spot.scrollLeft = 0;
    spot.scrollTop = y * Math.max(0, spot.scrollHeight - spot.clientHeight);
  }
  if (b.matches(".jumpEnd")) {
    const el = w.nextElementSibling || w.parentElement.nextElementSibling;
    if (el) {
      el.setAttribute("tabindex", "-1");
      el.focus({ preventScroll: true });
      el.scrollIntoView({ block: "start" });
      scrollBy(0, -54);
    } else w.scrollIntoView({ block: "end" });
  }
  if (b.matches(".growCode")) openCode(w);
  if (b.matches(".copyRaw,.copyCmd")) {
    const src = originalCode.get(w);
    copyText(b, w, b.matches(".copyCmd") ? src.cmd : src.raw);
  }
});

function vignette(img) {
  const mini = document.createElement("span");
  mini.setAttribute("aria-hidden", "true");
  mini.className = "inlineink " + img;
  mini.innerHTML = svg(img);
  return mini;
}
function illustrate(i) {
  const [first, needle, second, other] = inlines[i] || ["key", "shell"];
  const ps = $$(".prose>p").filter((p) => p.textContent.length > 25 && !p.querySelector("img"));
  function drop(key, word, from, to, backup) {
    let slice = ps.slice(from, to);
    let p = slice.find((p) => p.textContent.toLowerCase().includes(word.toLowerCase()));
    if (!p && backup) p = slice[0];
    if (!p) return -1;
    const walker = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    let found;
    while (walker.nextNode()) {
      const n = walker.currentNode, idx = n.data.toLowerCase().indexOf(word.toLowerCase());
      if (idx < 0) continue;
      const before = n.data.slice(0, idx), after = n.data.slice(idx + word.length);
      if (/[a-z0-9]$/i.test(before) || /^[a-z0-9]/i.test(after)) continue;
      let outer = n.parentElement.closest("code,a,strong,em");
      if (outer) {
        while (outer.parentElement !== p) outer = outer.parentElement;
        const right = outer.nextSibling;
        if (right?.nodeType === 3 && /^[.,?!:;]/.test(right.data)) {
          right.splitText(1).before(vignette(key));
        } else outer.after(vignette(key));
      } else {
        const trail = (after.match(/^[.,—!?;:’”]+/) || [""])[0];
        const tail = n.splitText(idx + word.length + trail.length);
        tail.before(vignette(key));
      }
      found = true;
      break;
    }
    if (!found) p.append(vignette(key));
    return ps.indexOf(p);
  }
  const beginning = drop(first, needle, 0, 3, true);
  if (second) drop(second, other, Math.max(3, beginning + 3), ps.length, false);
}
if (route === "/") {
  home();
  $("#main").addEventListener("click", (e) => {
    const button = e.target.closest("[data-home-tag]");
    if (!button) return;
    homeTag = button.dataset.homeTag;
    indexHome();
  });
} else if (route === "/plates/") {
  displayPlate();
  addEventListener("hashchange", () => {
    displayPlate();
    scrollTo(0, 0);
  });
} else if ($("#index")) {
  const parts = location.hash.split("/");
  topic = topics.includes(parts[1]) ? parts[1] : "";
  year = /^\d{4}$/.test(parts[2]) ? parts[2] : "";
  archive();
} else if ($(".reading")) read();
else if ($("#searchBox")) searchPage();
