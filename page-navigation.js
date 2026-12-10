(() => {
  "use strict";

  if (location.protocol === "file:") return;

  const folder = new URL(".", location.href);
  const scripts = new Map([
    ["index.html", ["projects.js", "app.js"]],
    ["about.html", ["about.js"]],
    ["case-study.html", []],
    ["project.html", ["projects.js", "project-detail.js"]],
    ["notes.html", ["notes.js", "notes-list.js"]],
    ["note.html", ["notes.js", "note-detail.js"]],
  ]);
  const sections = [".site-header", "#main", ".site-footer"];
  const pageClasses = ["notes-page", "note-detail-page", "project-detail-page"];
  let displayedPage = pageKey(new URL(location.href));
  let pendingNavigation;

  function pageName(url) {
    if (url.origin !== folder.origin || !url.pathname.startsWith(folder.pathname)) return null;
    const name = url.pathname.slice(folder.pathname.length) || "index.html";
    return scripts.has(name) ? name : null;
  }

  function pageKey(url) {
    const params = new URLSearchParams(url.search);
    params.delete("theme");
    params.sort();
    return pageName(url) + "?" + params.toString();
  }

  async function read(url, signal) {
    const response = await fetch(url, { signal, mode: "same-origin" });
    if (!response.ok) throw new Error("Page resource unavailable");
    return response.text();
  }

  function scrollToPage(url, position) {
    if (position !== undefined) {
      window.scrollTo({ top: position, behavior: "instant" });
      return;
    }
    let target;
    try { target = document.getElementById(decodeURIComponent(url.hash.slice(1))); } catch {}
    if (target) target.scrollIntoView({ behavior: "instant" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }

  function runPageScript(source) {
    const script = document.createElement("script");
    script.textContent = source;
    document.head.append(script);
    script.remove();
  }

  async function navigate(url, historyEntry) {
    pendingNavigation?.abort();
    const controller = new AbortController();
    pendingNavigation = controller;
    const { signal } = controller;

    try {
      const name = pageName(url);
      const [markup, ...pageCode] = await Promise.all([
        read(new URL(name, folder), signal),
        ...scripts.get(name).map(src => read(new URL(src, folder), signal)),
      ]);
      if (signal.aborted) return;

      const nextPage = new DOMParser().parseFromString(markup, "text/html");
      const replacements = sections.map(selector => nextPage.querySelector(selector));
      if (replacements.some(section => !section)) throw new Error("Missing page content");

      if (!historyEntry) {
        history.replaceState({ ...history.state, portfolioScroll: window.scrollY }, "", location.href);
        url.searchParams.set("theme", document.documentElement.dataset.theme);
        history.pushState({}, "", url);
      } else if (url.searchParams.get("theme") !== document.documentElement.dataset.theme) {
        url.searchParams.set("theme", document.documentElement.dataset.theme);
        history.replaceState(historyEntry, "", url);
      }

      document.dispatchEvent(new Event("portfolio:page-leaving"));
      for (const [index, selector] of sections.entries()) {
        document.querySelector(selector).replaceWith(document.importNode(replacements[index], true));
      }
      document.body.classList.remove(...pageClasses);
      document.body.classList.add(...nextPage.body.classList);
      document.title = nextPage.title;
      document.querySelector('meta[name="description"]').content =
        nextPage.querySelector('meta[name="description"]').content;
      displayedPage = pageKey(url);

      for (const source of pageCode) runPageScript(source);
      document.dispatchEvent(new Event("portfolio:page-mounted"));
      const main = document.getElementById("main");
      main.tabIndex = -1;
      main.focus({ preventScroll: true });
      scrollToPage(url, historyEntry?.portfolioScroll);
    } catch {
      if (!signal.aborted) {
        if (historyEntry) location.replace(url.href);
        else location.assign(url.href);
      }
    }
  }

  document.addEventListener("click", event => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey ||
        event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    if (!link || link.hasAttribute("download") || (link.target && link.target !== "_self")) return;
    const url = new URL(link.href);
    if (!pageName(url)) return;

    if (pageKey(url) === displayedPage) {
      pendingNavigation?.abort();
      if (url.hash) return;
      event.preventDefault();
      if (url.href !== location.href) history.pushState({}, "", url);
      scrollToPage(url);
      return;
    }

    event.preventDefault();
    navigate(url);
  });

  window.addEventListener("popstate", event => {
    const url = new URL(location.href);
    if (!pageName(url) || pageKey(url) === displayedPage) {
      pendingNavigation?.abort();
      return;
    }
    navigate(url, event.state ?? {});
  });
})();
