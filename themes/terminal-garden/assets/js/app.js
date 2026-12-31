(() => {
  const root = document.documentElement;

  // ── Theme ─────────────────────────────────────────────────
  const THEME_KEY = "blog-theme-tg2";
  const setTheme = (t) => {
    root.setAttribute("data-theme", t);
    try { localStorage.setItem(THEME_KEY, t); } catch {}
    const btn = document.querySelector(".theme-toggle");
    if (btn) btn.textContent = t === "dark" ? "☀" : "☾";
  };
  const initialTheme = (() => {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored) return stored;
    } catch {}
    return "dark";
  })();
  setTheme(initialTheme);
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".theme-toggle");
    if (!btn) return;
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark");
  });

  // ── Typewriter ────────────────────────────────────────────
  const typeOne = (el) => {
    const text = el.dataset.text || el.textContent;
    const speed = parseInt(el.dataset.speed || "32", 10);
    const delay = parseInt(el.dataset.delay || "0", 10);
    el.textContent = "";
    el.classList.add("tw");
    const caret = document.createElement("span");
    caret.className = "caret";
    el.appendChild(caret);
    let i = 0;
    setTimeout(function tick() {
      if (i <= text.length) {
        caret.remove();
        el.textContent = text.slice(0, i);
        el.appendChild(caret);
        i += 1;
        setTimeout(tick, speed);
      } else {
        caret.remove();
      }
    }, delay);
  };
  document.querySelectorAll("[data-typewriter]").forEach(typeOne);

  // ── Glitch hover ──────────────────────────────────────────
  const GLITCH = "!<>-_\\/[]{}—=+*^?#________ABC";
  document.querySelectorAll(".glitch").forEach((el) => {
    let raf;
    const target = el.dataset.text || el.textContent;
    el.addEventListener("mouseenter", () => {
      cancelAnimationFrame(raf);
      let frame = 0;
      const total = 14;
      const lock = new Array(target.length).fill(false);
      const tick = () => {
        frame += 1;
        const out = target.split("").map((ch, i) => {
          if (ch === " ") return " ";
          if (lock[i]) return ch;
          if (Math.random() < frame / total) { lock[i] = true; return ch; }
          return GLITCH[Math.floor(Math.random() * GLITCH.length)];
        }).join("");
        el.textContent = out;
        if (frame < total) raf = requestAnimationFrame(tick);
        else el.textContent = target;
      };
      raf = requestAnimationFrame(tick);
    });
  });

  // ── Reading progress ──────────────────────────────────────
  const bar = document.getElementById("progressBar");
  if (bar && document.querySelector(".article")) {
    const onScroll = () => {
      const max = root.scrollHeight - root.clientHeight;
      bar.style.width = (max > 0 ? (root.scrollTop / max) * 100 : 0) + "%";
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ── Reveal on scroll ─────────────────────────────────────
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length && "IntersectionObserver" in window) {
    root.classList.add("reveal-enabled");
    const vh = window.innerHeight || 800;
    reveals.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 1.1) el.classList.add("in");
    });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("in")),
      { threshold: 0.1 }
    );
    document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
  }

  // ── Tag filter chips (homepage) ──────────────────────────
  const chips = document.querySelectorAll(".chip[data-tag]");
  const fileRows = document.querySelectorAll("[data-tags]");
  const visibleEl = document.getElementById("statVisible");
  const minTotalEl = document.getElementById("statMinTotal");
  const avgMinEl = document.getElementById("statAvgMin");
  const recompute = (tag) => {
    let visible = 0, total = 0;
    fileRows.forEach((row) => {
      const tags = (row.dataset.tags || "").split(",").filter(Boolean);
      const match = tag === "all" || tags.includes(tag);
      row.classList.toggle("hidden", !match);
      if (match) {
        visible += 1;
        total += parseInt(row.dataset.read || "0", 10);
      }
    });
    if (visibleEl) visibleEl.textContent = visible;
    if (minTotalEl) minTotalEl.textContent = total;
    if (avgMinEl) avgMinEl.textContent = visible > 0 ? Math.round(total / visible) : 0;
  };
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chips.forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      recompute(chip.dataset.tag);
    });
  });

  // ── Share-bar copy link ──────────────────────────────────
  document.querySelectorAll(".share-link[data-copy]").forEach((a) => {
    a.addEventListener("click", async (e) => {
      e.preventDefault();
      try {
        await navigator.clipboard.writeText(a.dataset.copy);
        const orig = a.textContent;
        a.textContent = "↗ copied";
        setTimeout(() => { a.textContent = orig; }, 1400);
      } catch {}
    });
  });

  // ── Code copy buttons ────────────────────────────────────
  document.querySelectorAll(".code-copy").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const wrap = btn.closest(".code-wrap");
      const code = wrap?.querySelector("pre")?.textContent || "";
      try {
        await navigator.clipboard.writeText(code);
        const orig = btn.textContent;
        btn.textContent = "✓ copied";
        setTimeout(() => { btn.textContent = orig; }, 1400);
      } catch {}
    });
  });

  // ── Image lightbox ───────────────────────────────────────
  // Click, tap or Enter on an article image opens it in a modal <dialog>;
  // click, tap or Escape closes it. Pinch-zoom keeps working inside.
  const figImgs = document.querySelectorAll(".article-figure img");
  if (figImgs.length && typeof HTMLDialogElement !== "undefined") {
    let box;
    const openBox = (img) => {
      if (!box) {
        box = document.createElement("dialog");
        box.className = "lightbox";
        box.innerHTML = '<img alt=""><p class="lightbox-cap mono"></p>';
        box.addEventListener("click", () => box.close());
        document.body.appendChild(box);
      }
      const big = box.querySelector("img");
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      box.querySelector(".lightbox-cap").textContent = img.alt;
      box.showModal();
    };
    figImgs.forEach((img) => {
      img.tabIndex = 0;
      img.setAttribute("role", "button");
      img.setAttribute("aria-label", `Enlarge image: ${img.alt}`);
      img.addEventListener("click", () => openBox(img));
      img.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openBox(img); }
      });
    });
  }

  // ── Article TOC active state ─────────────────────────────
  const outline = document.querySelector("details.toc-stack");
  if (outline) {
    const wide = window.matchMedia("(min-width: 981px)");
    outline.open = wide.matches;
    wide.addEventListener("change", () => { outline.open = wide.matches; });
  }
  const tocLinks = document.querySelectorAll(".toc a[href^='#']");
  if (tocLinks.length) {
    const headings = Array.from(tocLinks).map((a) => document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)))).filter(Boolean);
    const onScroll = () => {
      let cur = headings[0];
      for (const h of headings) {
        if (h.getBoundingClientRect().top < 140) cur = h;
      }
      tocLinks.forEach((a) => {
        const id = decodeURIComponent(a.getAttribute("href").slice(1));
        a.classList.toggle("active", cur && cur.id === id);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ── Command palette ───────────────────────────────────────
  const overlay = document.getElementById("kbarOverlay");
  const kbarInput = document.getElementById("kbarInput");
  let kbarItems = overlay ? Array.from(overlay.querySelectorAll(".kbar-item")) : [];
  const kbarStatus = document.getElementById("kbarStatus");
  const kbarList = overlay?.querySelector(".kbar-list");
  // Posts in date order: the five recent ones, then the archive once loaded.
  let kbarPosts = kbarItems.filter((it) => it.dataset.url?.startsWith("/posts/") && it.dataset.url !== "/posts/");
  const kbarNav = kbarItems.filter((it) => !kbarPosts.includes(it));
  let kbarSel = 0;

  // Verne's plain-text extraction also strips underscores in inline code.
  const matchesSearch = (text, needle) => text.includes(needle) ||
    (needle.includes("_") && /[a-z0-9]/.test(needle) &&
      text.replaceAll("_", "").includes(needle.replaceAll("_", "")));
  const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  // Lower is better: whole word in the title, then the first field that matches.
  // Fields go from title to file name, tags, description and full text.
  const searchRank = (fields, needle) => {
    const word = new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegex(needle)}(?![\\p{L}\\p{N}])`, "u");
    if (word.test(fields[0].toLowerCase())) return -1;
    const index = fields.findIndex((field) => matchesSearch(field.toLowerCase(), needle));
    return index < 0 ? fields.length : index;
  };
  // Keep the five recent shortcuts inline and reuse the search page on first use.
  let archiveState = "idle";
  const loadArchive = async () => {
    if (archiveState === "ready" || archiveState === "loading") return;
    archiveState = "loading";
    try {
      let results = document.getElementById("searchResults");
      if (!results) {
        const response = await fetch("/search/");
        if (!response.ok) throw new Error("Search unavailable");
        const doc = new DOMParser().parseFromString(await response.text(), "text/html");
        results = doc.getElementById("searchResults");
      }
      if (!results) throw new Error("Missing search index");
      const byUrl = new Map(kbarItems.map(item => [item.dataset.url, item]));
      const posts = [];
      for (const row of results.querySelectorAll(".file-row")) {
        const url = row.getAttribute("href");
        const title = row.querySelector(".name .title").textContent;
        let item = byUrl.get(url);
        if (!item) {
          item = document.createElement("div");
          item.className = "kbar-item kbar-only-search";
          item.dataset.url = url;
          item.innerHTML = '<span class="icn">≡</span><span class="lbl"></span>';
          item.querySelector(".lbl").textContent = title;
          const date = document.createElement("span");
          date.className = "sub";
          date.textContent = row.querySelector(".date-cell").textContent;
          item.querySelector(".lbl").append(date);
          bindKbarItem(item);
        }
        item.searchFields = [title, row.querySelector(".name > span").textContent,
          row.dataset.tags.replaceAll(",", " "), row.dataset.excerpt, row.dataset.content];
        item.dataset.search = item.searchFields.join(" ");
        posts.push(item);
      }
      kbarPosts = posts;
      archiveState = "ready";
    } catch {
      archiveState = "failed";
    }
    // Keep an item chosen while the request was pending; otherwise select the best match.
    if (!overlay.hidden) filterKbar(kbarInput.value, kbarSel > 0 ? overlay.querySelector(".kbar-item.active") : null);
  };

  const openKbar = () => {
    if (!overlay) return;
    overlay.hidden = false;
    if (kbarInput) { kbarInput.value = ""; setTimeout(() => kbarInput.focus(), 30); }
    kbarSel = 0;
    loadArchive();
    filterKbar("");
  };
  const closeKbar = () => { if (overlay) overlay.hidden = true; };
  const filterKbar = (q, selected = null) => {
    const needle = q.toLowerCase();
    let visible = 0;
    let selectedIndex = 0;
    const rank = new Map(kbarPosts.map((it) => [it, needle
      ? searchRank(it.searchFields || [it.querySelector(".lbl").firstChild.textContent, it.dataset.search], needle) : 0]));
    const posts = kbarPosts.toSorted((a, b) => rank.get(a) - rank.get(b));
    kbarItems = [...kbarNav, ...posts];
    kbarList?.append(...posts);
    kbarItems.forEach((it) => {
      const text = (it.dataset.search || it.textContent).toLowerCase();
      const onlySearch = it.classList.contains("kbar-only-search");
      const match = needle ? matchesSearch(text, needle) : !onlySearch;
      it.classList.toggle("hidden", !match);
      if (match && it === selected) selectedIndex = visible;
      if (match) visible += 1;
    });
    if (overlay) {
      overlay.querySelectorAll("[data-only-empty]").forEach((el) => {
        el.hidden = !!needle;
      });
    }
    if (kbarStatus) {
      const message = archiveState === "failed" ? "Archive unavailable. Results are limited. Reopen to retry."
        : archiveState === "loading" && needle ? "Searching the archive…"
        : visible ? "" : "No matches. Try another query.";
      if (kbarStatus.textContent !== message) kbarStatus.textContent = message;
    }
    setKbarSel(selectedIndex);
  };
  const setKbarSel = (idx) => {
    const visible = kbarItems.filter((it) => !it.classList.contains("hidden"));
    kbarItems.forEach((it) => it.classList.remove("active"));
    if (!visible.length) return;
    kbarSel = (idx + visible.length) % visible.length;
    visible[kbarSel].classList.add("active");
    visible[kbarSel].scrollIntoView({ block: "nearest" });
  };

  const bindKbarItem = (it) => {
    it.addEventListener("click", () => {
      const url = it.dataset.url;
      if (url) window.location.href = url;
      closeKbar();
    });
    it.addEventListener("mouseenter", () => {
      const visible = kbarItems.filter((x) => !x.classList.contains("hidden"));
      const idx = visible.indexOf(it);
      if (idx >= 0) setKbarSel(idx);
    });
  };
  if (overlay) {
    overlay.addEventListener("click", (e) => { if (e.target === overlay) closeKbar(); });
    kbarInput?.addEventListener("input", (e) => filterKbar(e.target.value));
    kbarItems.forEach(bindKbarItem);
  }

  document.querySelectorAll(".kbar-trigger").forEach((b) => b.addEventListener("click", openKbar));

  // ── Prev/next article (← / →) ────────────────────────────
  const pnPrev = document.querySelector(".prev-next .pn-card:not(.pn-next)");
  const pnNext = document.querySelector(".prev-next .pn-card.pn-next");

  // ── Global keys ──────────────────────────────────────────
  let gPending = false;
  const gTimer = { id: null };
  document.addEventListener("keydown", (e) => {
    const tag = (document.activeElement?.tagName || "").toUpperCase();
    const inField = tag === "INPUT" || tag === "TEXTAREA";
    // An open lightbox owns the keyboard: Escape closes it natively.
    if (document.querySelector("dialog.lightbox[open]")) return;
    if (!overlay?.hidden) {
      if (e.key === "Escape") { e.preventDefault(); closeKbar(); return; }
      if (e.key === "ArrowDown") { e.preventDefault(); setKbarSel(kbarSel + 1); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); setKbarSel(kbarSel - 1); return; }
      if (e.key === "Enter") {
        e.preventDefault();
        const visible = kbarItems.filter((it) => !it.classList.contains("hidden"));
        const target = visible[kbarSel];
        if (target?.dataset.url) window.location.href = target.dataset.url;
        return;
      }
    }
    if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
      e.preventDefault(); openKbar(); return;
    }
    if (inField) return;
    if (e.key === "/") { e.preventDefault(); openKbar(); return; }
    // ← / → jump between posts, unless a scrollable/editable element has focus
    const scrollable = e.target instanceof Element && e.target.closest("pre, select, [contenteditable]");
    if (!scrollable && !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey && overlay?.hidden !== false) {
      const pn = e.key === "ArrowLeft" ? pnPrev : e.key === "ArrowRight" ? pnNext : null;
      if (pn) { e.preventDefault(); window.location.href = pn.href; return; }
    }
    if (gPending) {
      const map = window.__navMap || {};
      const url = map[e.key];
      if (url) { e.preventDefault(); window.location.href = url; }
      gPending = false;
      clearTimeout(gTimer.id);
      return;
    }
    if (e.key === "g") {
      gPending = true;
      gTimer.id = setTimeout(() => { gPending = false; }, 800);
    }
  });

  // ── Client-side search (search page) ─────────────────────
  const searchInput = document.getElementById("searchInput");
  const searchMeta = document.getElementById("searchMeta");
  const searchResults = document.getElementById("searchResults");
  if (searchInput && searchResults) {
    const items = Array.from(searchResults.querySelectorAll(".file-row"));
    const titleCache = items.map((it) => ({
      el: it,
      title: it.querySelector(".name .title")?.textContent || "",
      id: it.querySelector(".name > span:first-child")?.textContent || "",
      tags: (it.dataset.tags || ""),
      excerpt: it.dataset.excerpt || "",
      content: it.dataset.content || "",
    }));
    const apply = (q) => {
      const needle = q.trim().toLowerCase();
      let count = 0;
      const rank = new Map(titleCache.map((it) => [it.el,
        needle ? searchRank([it.title, it.id, it.tags, it.excerpt, it.content], needle) : 0]));
      searchResults.append(...items.toSorted((a, b) => rank.get(a) - rank.get(b)));
      titleCache.forEach(({ el, title, id, tags, excerpt, content }) => {
        const haystack = (title + " " + id + " " + tags + " " + excerpt + " " + content).toLowerCase();
        const match = !needle || matchesSearch(haystack, needle);
        el.classList.toggle("hidden", !match);
        if (match) count += 1;
        const titleEl = el.querySelector(".name .title");
        if (titleEl) {
          if (!needle) titleEl.textContent = title;
          else {
            const re = new RegExp("(" + escapeRegex(q) + ")", "ig");
            titleEl.replaceChildren(...title.split(re).map((part, i) => {
              if (i % 2 === 0) return part;
              const mark = document.createElement("mark");
              mark.textContent = part;
              return mark;
            }));
          }
        }
      });
      if (searchMeta) {
        searchMeta.textContent = needle
          ? `→ ${count} match${count === 1 ? "" : "es"} found`
          : "→ Type a pattern. Searches titles, tags, descriptions, and full post content.";
      }
    };
    searchInput.addEventListener("input", (e) => apply(e.target.value));
    searchInput.focus();
    apply("");
  }
})();
