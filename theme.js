(() => {
  const key = "yuyan-portfolio-theme";
  const query = new URLSearchParams(location.search).get("theme");
  let stored;
  try { stored = localStorage.getItem(key); } catch {}
  const isTheme = value => value === "light" || value === "dark";
  let current = isTheme(query) ? query : isTheme(stored) ? stored : "light";
  const root = document.documentElement;
  const folder = new URL(".", location.href);

  function withTheme(anchor) {
    const raw = anchor.getAttribute("href");
    if (!raw || raw.startsWith("#")) return;
    const url = new URL(raw, location.href);
    if (!url.href.startsWith(folder.href) || !url.pathname.endsWith(".html")) return;
    url.searchParams.set("theme", current);
    anchor.href = url.href;
  }

  function syncThemeColor() {
    const paper = getComputedStyle(root).getPropertyValue("--paper").trim();
    if (paper) document.querySelector('meta[name="theme-color"]')?.setAttribute("content", paper);
  }

  function syncControls() {
    root.dataset.theme = current;
    const dark = current === "dark";
    const label = dark ? "切换到浅色模式" : "切换到夜间模式";
    for (const button of document.querySelectorAll(".theme-toggle")) {
      button.setAttribute("aria-pressed", String(dark));
      button.setAttribute("aria-label", label);
      button.title = label;
      const text = button.querySelector(".sr-only");
      if (text) text.textContent = label;
    }
    syncThemeColor();
    for (const anchor of document.querySelectorAll("a[href]")) withTheme(anchor);
  }

  function save({ updateUrl = false } = {}) {
    try { localStorage.setItem(key, current); } catch {}
    if (!updateUrl) return;
    const url = new URL(location.href);
    if (!url.searchParams.has("theme")) return;
    url.searchParams.set("theme", current);
    try { history.replaceState(history.state, "", url.href); } catch {}
  }

  root.dataset.theme = current;
  save();
  document.addEventListener("DOMContentLoaded", syncControls);
  document.addEventListener("portfolio:page-mounted", syncControls);
  window.addEventListener("load", syncThemeColor, { once: true });
  document.addEventListener("click", event => {
    const toggle = event.target.closest(".theme-toggle");
    if (toggle) {
      current = current === "dark" ? "light" : "dark";
      save({ updateUrl: true });
      syncControls();
      return;
    }
    const anchor = event.target.closest("a[href]");
    if (anchor) withTheme(anchor);
  }, true);
  document.addEventListener("auxclick", event => {
    const anchor = event.target.closest("a[href]");
    if (anchor) withTheme(anchor);
  }, true);

  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    try {
      const latest = localStorage.getItem(key);
      if (isTheme(latest)) current = latest;
    } catch {}
    syncControls();
  });
})();

