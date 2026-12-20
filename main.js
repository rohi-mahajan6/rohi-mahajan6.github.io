/*
 * Open source contributions ("external suites").
 * Add one object per pull request. status is "open" or "merged".
 * If this list is empty, the Open source section and its tab are hidden.
 */
const OPEN_SOURCE = [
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
const HAS_RESUME = false;

(function () {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* Theme */
  const toggle = document.querySelector(".theme-toggle");
  const lightMedia = window.matchMedia("(prefers-color-scheme: light)");
  function resolvedTheme() {
    const set = root.getAttribute("data-theme");
    if (set === "light" || set === "dark") return set;
    return lightMedia.matches ? "light" : "dark";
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
  lightMedia.addEventListener("change", paintTheme);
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
      project.className = "mono";
      project.textContent = item.project;
      const pr = document.createElement("a");
      pr.href = item.prUrl;
      pr.textContent = item.pr;
      const status = document.createElement("span");
      status.className = "status status-" + item.status;
      status.textContent = item.status === "merged" ? "merged" : "open, in review";
      head.append(project, pr, status);
      const text = document.createElement("p");
      text.textContent = item.summary;
      li.append(head, text);
      list.append(li);
    });
  }

  /* Resume */
  const resume = document.getElementById("resume-btn");
  if (resume && HAS_RESUME) resume.hidden = false;

  /* Footer: last run = when the page was last deployed */
  const lastRun = document.getElementById("last-run");
  const modified = new Date(document.lastModified);
  if (lastRun && !isNaN(modified)) {
    const iso = modified.toISOString().slice(0, 10);
    lastRun.textContent = iso;
    lastRun.setAttribute("datetime", iso);
  }

  /* Terminal typing */
  const term = document.querySelector(".term-body");
  if (term && !reduceMotion.matches) {
    const lines = Array.from(term.querySelectorAll(".t-line"));
    const first = lines[0];
    const command = first.lastChild.textContent;
    const cursor = document.createElement("span");
    cursor.className = "t-cursor";
    term.classList.add("typing");
    first.classList.add("shown");
    first.lastChild.textContent = "";
    first.append(cursor);
    let i = 0;
    function typeCommand() {
      if (i <= command.length) {
        first.childNodes[first.childNodes.length - 2].textContent = command.slice(0, i++);
        setTimeout(typeCommand, 28);
      } else {
        setTimeout(function () { showLine(1); }, 350);
      }
    }
    function showLine(n) {
      if (n >= lines.length) { cursor.remove(); term.classList.remove("typing"); return; }
      lines[n].classList.add("shown");
      lines[n].append(cursor);
      setTimeout(function () { showLine(n + 1); }, n === lines.length - 2 ? 500 : 320);
    }
    setTimeout(typeCommand, 300);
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
    let current = "summary";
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

  /* Suites: filters */
  const suites = Array.from(document.querySelectorAll(".suite"));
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
      status.textContent = f === "all" ? "" : shown + " of " + suites.length + " suites match " + btn.textContent;
    });
  });

  /* Suites: accordion. The whole card opens it; links inside work as normal. */
  function setOpen(card, open) {
    const btn = card.querySelector(".suite-toggle");
    const details = card.querySelector(".suite-details");
    btn.setAttribute("aria-expanded", String(open));
    details.hidden = !open;
    card.classList.toggle("open", open);
  }
  suites.forEach(function (card) {
    const btn = card.querySelector(".suite-toggle");
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      setOpen(card, btn.getAttribute("aria-expanded") !== "true");
    });
    card.addEventListener("click", function (e) {
      if (e.target.closest("a, button, .suite-details")) return;
      if (window.getSelection && String(window.getSelection())) return;
      setOpen(card, btn.getAttribute("aria-expanded") !== "true");
    });
  });
})();
