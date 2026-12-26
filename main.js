/*
 * Open source contributions ("External reports").
 * Add one object per pull request. status is "open", "approved" or "merged".
 * Bug reports to one project share an object and are listed in "issues".
 * When the counts change, update the summary line (.ext-summary) in index.html.
 * If this list is empty, the Open source section and its tab are hidden.
 */
const OPEN_SOURCE = [
  {
    project: "mohitsoni48/TurboLLM",
    projectUrl: "https://github.com/mohitsoni48/TurboLLM",
    pr: "PR #431",
    prUrl: "https://github.com/mohitsoni48/TurboLLM/pull/431",
    status: "merged",
    summary:
      "Added the first Playwright e2e tests for the Chat and Models screens, including checks on the live SSE stream, and an e2e typecheck in scripts/check.mjs.",
  },
  {
    project: "mohitsoni48/TurboLLM",
    projectUrl: "https://github.com/mohitsoni48/TurboLLM",
    pr: "PR #449",
    prUrl: "https://github.com/mohitsoni48/TurboLLM/pull/449",
    status: "open",
    summary:
      "Added an e2e test for a successful model load in the Models library: after Load, the row ends with Eject.",
  },
  {
    project: "mohitsoni48/TurboLLM",
    projectUrl: "https://github.com/mohitsoni48/TurboLLM",
    pr: "PR #455",
    prUrl: "https://github.com/mohitsoni48/TurboLLM/pull/455",
    status: "open",
    summary:
      "Added API key tests on the public /v1 routes: missing, wrong, created and revoked keys, from the LAN and on the same machine.",
  },
  {
    project: "mohitsoni48/TurboLLM",
    projectUrl: "https://github.com/mohitsoni48/TurboLLM",
    pr: "PR #458",
    prUrl: "https://github.com/mohitsoni48/TurboLLM/pull/458",
    status: "open",
    summary:
      "Added tests for a whole Claude Code tool turn on /v1/messages: tool call, tool result and final answer, streamed and not streamed.",
  },
  {
    project: "mohitsoni48/TurboLLM",
    projectUrl: "https://github.com/mohitsoni48/TurboLLM",
    pr: "7 bug reports",
    prUrl: "https://github.com/mohitsoni48/TurboLLM/issues?q=is%3Aissue+author%3Arohi-mahajan6",
    status: "open",
    issues: [
      { id: "#432", url: "https://github.com/mohitsoni48/TurboLLM/issues/432", title: "New chat can stay on \"Generating...\" after the reply is done (reproduced with mocked responses only)" },
      { id: "#448", url: "https://github.com/mohitsoni48/TurboLLM/issues/448", title: "Model row can stay on \"Load\" after switching models while the events stream is down" },
      { id: "#452", url: "https://github.com/mohitsoni48/TurboLLM/issues/452", title: "/v1/chat/completions answers a claude- model id with whichever model is loaded" },
      { id: "#453", url: "https://github.com/mohitsoni48/TurboLLM/issues/453", title: "Some invalid /v1 request bodies get a 500 instead of a 400" },
      { id: "#454", url: "https://github.com/mohitsoni48/TurboLLM/issues/454", title: "/v1/messages/count_tokens leaves out tools and the chat template, so it counts too few tokens" },
      { id: "#456", url: "https://github.com/mohitsoni48/TurboLLM/issues/456", title: "A DFlash draft GGUF is listed as a normal model, and Load fails" },
      { id: "#457", url: "https://github.com/mohitsoni48/TurboLLM/issues/457", title: "Older NVIDIA GPUs get a CUDA 13 build that cannot run on them, and every load crashes" },
    ],
  },
  {
    project: "Abhijayshah/English-Tutor-AI",
    projectUrl: "https://github.com/Abhijayshah/English-Tutor-AI",
    pr: "PR #1",
    prUrl: "https://github.com/Abhijayshah/English-Tutor-AI/pull/1",
    status: "open",
    summary:
      "Fixed the AI tutor not replying: replaced the retired gpt-3.5-turbo default with a configurable AI_MODEL setting, and added handling for empty model replies and clearer rate-limit logs.",
  },
];

/*
 * Resume button. Put resume.pdf next to index.html, then set this to true.
 * (A flag instead of probing for the file, so a missing file never logs a 404.)
 */
const HAS_RESUME = true;

(function () {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Theme */
  const toggle = document.querySelector(".theme-toggle");
  const darkMedia = window.matchMedia("(prefers-color-scheme: dark)");
  function resolvedTheme() {
    const set = root.getAttribute("data-theme");
    if (set === "light" || set === "dark") return set;
    return darkMedia.matches ? "dark" : "light";
  }
  function paintTheme() {
    const theme = resolvedTheme();
    root.setAttribute("data-theme-resolved", theme);
    const next = theme === "dark" ? "light" : "dark";
    toggle.setAttribute("aria-label", "Switch to " + next + " theme");
    toggle.setAttribute("title", "Switch to " + next + " theme");
  }
  toggle.addEventListener("click", function () {
    const next = resolvedTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    paintTheme();
  });
  darkMedia.addEventListener("change", paintTheme);
  paintTheme();

  /* Open source */
  const ossSection = document.getElementById("open-source");
  const ossTab = document.querySelector('[data-tab="open-source"]');
  if (OPEN_SOURCE.length === 0) {
    ossSection.hidden = true;
    ossTab.hidden = true;
  } else {
    const list = document.getElementById("oss-list");
    OPEN_SOURCE.forEach(function (item) {
      const li = document.createElement("li");
      const head = document.createElement("p");
      head.className = "ext-head";
      const project = document.createElement("a");
      project.href = item.projectUrl;
      project.textContent = item.project;
      const pr = document.createElement("a");
      pr.href = item.prUrl;
      pr.textContent = item.pr;
      const status = document.createElement("span");
      status.className = "stamp stamp-" + item.status;
      status.textContent = { merged: "Merged", approved: "Approved" }[item.status] || "Open";
      head.append(project, pr, status);
      li.append(head);
      if (item.summary) {
        const text = document.createElement("p");
        text.textContent = item.summary;
        li.append(text);
      }
      if (item.issues) {
        const issues = document.createElement("ul");
        issues.className = "ext-issues";
        item.issues.forEach(function (issue) {
          const row = document.createElement("li");
          const link = document.createElement("a");
          link.href = issue.url;
          link.textContent = issue.id;
          row.append(link, " " + issue.title);
          issues.append(row);
        });
        li.append(issues);
      }
      list.append(li);
    });
  }

  /* Resume */
  const resume = document.getElementById("resume-btn");
  if (resume && HAS_RESUME) resume.hidden = false;

  /* Footer: "Report generated" = when the page was last deployed */
  const lastRun = document.getElementById("last-run");
  const modified = new Date(document.lastModified);
  if (lastRun && !isNaN(modified)) {
    const iso = modified.toISOString().slice(0, 10);
    lastRun.textContent = iso;
    lastRun.setAttribute("datetime", iso);
  }

  /* Tabs: highlight the section in view, mobile menu */
  const tabLinks = Array.from(document.querySelectorAll(".tabs a"));
  const menuBtn = document.querySelector(".menu-btn");
  const tabs = document.getElementById("tabs");
  function setCurrent(id) {
    tabLinks.forEach(function (a) {
      if (a.getAttribute("href") === "#" + id) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    const active = tabLinks.find(function (a) { return a.getAttribute("href") === "#" + id; });
    menuBtn.textContent = active ? active.textContent : "Menu";
  }
  function onScroll() {
    const offset = Math.min(window.innerHeight * 0.4, 320);
    let current = "report";
    tabLinks.forEach(function (a) {
      const s = document.getElementById(a.getAttribute("href").slice(1));
      if (s && !s.hidden && s.getBoundingClientRect().top - offset <= 0) current = s.id;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = "contact";
    setCurrent(current);
  }
  let ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(function () { onScroll(); ticking = false; }); }
  }, { passive: true });
  onScroll();
  menuBtn.addEventListener("click", function () {
    const open = menuBtn.getAttribute("aria-expanded") === "true";
    menuBtn.setAttribute("aria-expanded", String(!open));
    tabs.classList.toggle("open", !open);
  });
  tabLinks.forEach(function (a) {
    a.addEventListener("click", function () {
      menuBtn.setAttribute("aria-expanded", "false");
      tabs.classList.remove("open");
    });
  });

  /* Specimens: filters */
  const suites = Array.from(document.querySelectorAll(".specimen"));
  const filters = Array.from(document.querySelectorAll(".filter"));
  const status = document.querySelector(".filter-status");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const f = btn.dataset.filter;
      filters.forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      let shown = 0;
      suites.forEach(function (s) {
        const match = f === "all" || s.dataset.cats.split(" ").indexOf(f) !== -1;
        s.hidden = !match;
        if (match) shown++;
      });
      status.textContent = f === "all" ? "" : shown + " of " + suites.length + " specimens match " + btn.textContent;
    });
  });

  /* Specimens: accordion. The whole card opens it; links inside work as normal. */
  function setOpen(card, open) {
    const btn = card.querySelector(".spec-toggle");
    const details = card.querySelector(".spec-details");
    btn.setAttribute("aria-expanded", String(open));
    details.hidden = !open;
    card.classList.toggle("open", open);
  }
  suites.forEach(function (card) {
    const btn = card.querySelector(".spec-toggle");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(card, btn.getAttribute("aria-expanded") !== "true");
    });
    card.addEventListener("click", function (e) {
      if (e.target.closest("a, button, .spec-details")) return;
      if (window.getSelection && String(window.getSelection())) return;
      setOpen(card, btn.getAttribute("aria-expanded") !== "true");
    });
  });
})();
