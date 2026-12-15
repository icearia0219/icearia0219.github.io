(() => {
  "use strict";

  const projects = window.portfolioProjects;
  const projectList = document.querySelector("#project-list");

  function element(tag, className, text) {
    const item = document.createElement(tag);
    if (className) item.className = className;
    if (text) item.textContent = text;
    return item;
  }

  function projectHref(id) {
    return id === "ai-native-crm" ? "case-study.html" : "project.html?id=" + encodeURIComponent(id);
  }

  function projectMedia(project) {
    const media = element("div", "project-media");
    if (project.image) {
      const image = element("img");
      image.src = project.image;
      image.alt = project.alt;
      image.loading = project.id === "ai-native-crm" ? "eager" : "lazy";
      image.decoding = "async";
      media.append(image);
      if (project.imageNote) media.append(element("span", "media-caption", project.imageNote));
      return media;
    }

    const visual = element("div", "project-graphic " + project.art);
    if (project.art === "open-source") {
      visual.append(
        element("p", "graphic-label", "WeKnora / MCP #4975"),
        element("p", "graphic-emphasis", "9007199254740993"),
        element("p", "graphic-trail", "执行阶段数值保真")
      );
    } else {
      visual.append(
        element("p", "graphic-label", "店铺经营 · 流程示意"),
        element("p", "graphic-emphasis", "昨天两家店卖了多少？"),
        element("p", "graphic-trail", "经营 Skill · 授权查数 · 日报")
      );
    }
    media.append(visual);
    return media;
  }

  const highlights = {
    "ai-native-crm": "报价复核 · 人工审批 · 任务重试",
    "quoteflow": "阶梯定价 · 旧稿拦截 · 订单履约",
    "welllog": "100,001 点合成曲线验证",
    "weknora": "20 个合并 PR · 简历记录",
    "xingyuan": "经营 Skill · 既有 CLI · 回归评测"
  };

  function projectCard(project) {
    const featured = project.featured;
    const article = element("article", featured ? "project-card featured-project" : "project-card");
    const link = element("a", "project-card-link");
    link.href = projectHref(project.id);
    link.setAttribute("aria-label", "查看项目 " + project.title);
    const copy = element("div", "project-copy");
    const tags = element("ul", "tags");
    tags.setAttribute("aria-label", "主要技术");
    for (const tag of project.tags) tags.append(element("li", "", tag));
    copy.append(
      element("p", "project-kind", project.type),
      element("h3", "project-title", project.title),
      element("p", "project-summary", project.summary),
      element("p", "project-proof", highlights[project.id]),
      tags,
      element("span", "project-action", featured ? "阅读完整案例" : "查看项目详情")
    );
    if (featured) link.append(copy, projectMedia(project));
    else link.append(projectMedia(project), copy);
    article.append(link);
    return article;
  }

  const grid = element("div", "project-grid");
  for (const project of projects) {
    const container = project.featured ? projectList : grid;
    container.append(projectCard(project));
  }
  if (grid.childElementCount) projectList.append(grid);

  function openPreviousLink() {
    if (location.hash === "#notes") {
      replaceWithThemedPage("notes.html");
      return;
    }
    const old = /^#(project|note)-([a-z0-9-]+)$/.exec(location.hash);
    if (!old) return;
    const [, type, id] = old;
    if (type === "project" && !projects.some(entry => entry.id === id)) return;
    replaceWithThemedPage(type === "project" ? projectHref(id) : "note.html?id=" + encodeURIComponent(id));
  }

  function replaceWithThemedPage(path) {
    const target = new URL(path, location.href);
    const theme = document.documentElement.dataset.theme;
    if (theme) target.searchParams.set("theme", theme);
    location.replace(target.href);
  }
  window.addEventListener("hashchange", openPreviousLink);
  document.addEventListener("portfolio:page-leaving", () => {
    window.removeEventListener("hashchange", openPreviousLink);
  }, { once: true });
  openPreviousLink();
})();
