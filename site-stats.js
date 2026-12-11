(() => {
  "use strict";

  const PRODUCTION_ENDPOINT = "https://br-plain-sunset-bith51sl-blogstats.compute.c-5.ap-southeast-1.aws.neon.tech/";
  const HEARTBEAT_MS = 28000;
  const REQUEST_TIMEOUT_MS = 9000;
  const VISITOR_KEY = "yuyan-portfolio-stats-visitor";
  const PENDING_KEY = "yuyan-portfolio-stats-pending";
  const localHosts = new Set(["localhost", "127.0.0.1", "[::1]"]);
  const endpoint = window.PORTFOLIO_STATS_ENDPOINT
    ?? (localHosts.has(location.hostname) ? "/api/blog-stats" : PRODUCTION_ENDPOINT);

  if (!endpoint || location.protocol === "file:") return;

  const countFormat = new Intl.NumberFormat("zh-CN");
  const pageNames = new Set(["index.html", "about.html", "case-study.html", "project.html", "notes.html", "note.html"]);
  const validCount = (value) => Number.isSafeInteger(value) && value >= 0;
  let visitorId = createId();
  try {
    const previousId = localStorage.getItem(VISITOR_KEY);
    if (previousId) visitorId = previousId;
    else localStorage.setItem(VISITOR_KEY, visitorId);
  } catch {}

  const pending = [];
  let lastRoute = null;
  let snapshot;
  let inFlight = false;
  let onlineAvailable = false;
  let heartbeat;
  restorePending();

  function createId() {
    if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
    const bytes = crypto.getRandomValues(new Uint8Array(16));
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map((byte) => byte.toString(16).padStart(2, "0")).join("");
    return [hex.slice(0, 8), hex.slice(8, 12), hex.slice(12, 16), hex.slice(16, 20), hex.slice(20)].join("-");
  }

  function restorePending() {
    try {
      const saved = JSON.parse(sessionStorage.getItem(PENDING_KEY) ?? "[]");
      if (Array.isArray(saved)) {
        const known = new Set(pending.map((entry) => entry.viewId));
        for (const entry of saved) {
          if (!entry || typeof entry.viewId !== "string" || known.has(entry.viewId)) continue;
          if (entry.noteId !== undefined && typeof entry.noteId !== "string") continue;
          pending.push(entry.noteId === undefined
            ? { viewId: entry.viewId }
            : { viewId: entry.viewId, noteId: entry.noteId });
          known.add(entry.viewId);
        }
      }
    } catch {}
  }

  function savePending() {
    try {
      if (pending.length) sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));
      else sessionStorage.removeItem(PENDING_KEY);
    } catch {}
  }

  function currentRoute() {
    const slug = location.pathname.split("/").at(-1) || "index.html";
    if (!pageNames.has(slug)) return null;
    const id = new URLSearchParams(location.search).get("id");
    if (slug === "index.html") {
      const legacyProject = /^#project-([a-z0-9-]+)$/.exec(location.hash);
      if (location.hash === "#notes" || /^#note-[a-z0-9-]+$/.test(location.hash)) return null;
      if (legacyProject && window.portfolioProjects?.some((project) => project.id === legacyProject[1])) return null;
    }
    if (slug === "note.html") {
      if (!window.portfolioNotes?.some((note) => note.id === id)) return null;
      return { key: slug + ":" + id, noteId: id };
    }
    if (slug === "project.html") {
      if (!window.portfolioProjects?.some((project) => project.id === id && project.id !== "ai-native-crm")) return null;
      return { key: slug + ":" + id };
    }
    return { key: slug };
  }

  function render() {
    if (!snapshot) return;

    const footer = document.querySelector(".site-footer");
    if (footer) {
      let stats = footer.querySelector(".site-stats");
      if (!stats) {
        stats = document.createElement("p");
        stats.className = "site-stats shell";
        footer.append(stats);
      }
      const total = document.createElement("span");
      total.textContent = "全站访问 " + countFormat.format(snapshot.siteViews) + " 次";
      stats.replaceChildren(total);
      if (onlineAvailable) {
        const online = document.createElement("span");
        online.className = "site-stats-online";
        online.title = "最近 90 秒内有活动的浏览器";
        online.textContent = countFormat.format(snapshot.online) + " 人正在看";
        stats.append(online);
      }
    }

    for (const marker of document.querySelectorAll("[data-note-views]")) {
      const count = snapshot.noteViews[marker.dataset.noteViews] ?? 0;
      if (!validCount(count)) continue;
      marker.textContent = countFormat.format(count) + " 次阅读";
      marker.hidden = false;
    }
  }

  async function readStats(view) {
    const controller = new AbortController();
    const deadline = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorId, ...view }),
        keepalive: true,
        signal: controller.signal,
      });
      if (!response.ok) throw new Error("Statistics request failed");
      const data = await response.json();
      if (!validCount(data?.siteViews) || !validCount(data.online) || !data.noteViews
        || typeof data.noteViews !== "object" || Array.isArray(data.noteViews)) {
        throw new Error("Invalid statistics response");
      }
      return data;
    } finally {
      clearTimeout(deadline);
    }
  }

  async function sync() {
    if (inFlight || document.visibilityState !== "visible") return;
    inFlight = true;
    try {
      do {
        const view = pending[0];
        snapshot = await readStats(view);
        if (view) {
          pending.shift();
          savePending();
        }
        onlineAvailable = true;
        render();
      } while (pending.length && document.visibilityState === "visible");
    } catch {
      onlineAvailable = false;
      render();
    } finally {
      inFlight = false;
    }
  }

  function mount() {
    render();
    const route = currentRoute();
    if (!route) {
      lastRoute = null;
      return;
    }
    if (route.key === lastRoute) return;

    lastRoute = route.key;
    const view = { viewId: createId() };
    if (route.noteId) view.noteId = route.noteId;
    pending.push(view);
    savePending();
    void sync();
  }

  function startHeartbeat() {
    if (heartbeat !== undefined || document.visibilityState !== "visible") return;
    heartbeat = setInterval(sync, HEARTBEAT_MS);
  }

  document.addEventListener("DOMContentLoaded", () => {
    mount();
    startHeartbeat();
  }, { once: true });
  document.addEventListener("portfolio:page-mounted", mount);
  document.addEventListener("portfolio:note-list-rendered", render);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      render();
      void sync();
      startHeartbeat();
    } else {
      clearInterval(heartbeat);
      heartbeat = undefined;
      onlineAvailable = false;
    }
  });
  window.addEventListener("pageshow", (event) => {
    if (!event.persisted) return;
    restorePending();
    lastRoute = null;
    mount();
    startHeartbeat();
  });
})();
