(() => {
  "use strict";

  const id = new URLSearchParams(window.location.search).get("id");
  const notes = window.portfolioNotes ?? [];
  const note = notes.find((entry) => entry.id === id);
  const heading = document.getElementById("detail-title");
  const intro = document.getElementById("detail-intro");
  if (!note) {
    document.title = "未找到笔记 · 付雨嫣";
    heading.textContent = "未找到笔记";
    intro.textContent = "可返回学习笔记，选择要阅读的主题。";
    intro.hidden = false;
    return;
  }

  const article = document.getElementById("detail-article");
  const toc = document.getElementById("detail-toc");

  function element(tag, value, className) {
    const node = document.createElement(tag);
    if (value) node.textContent = value;
    if (className) node.className = className;
    return node;
  }

  function section(id, title) {
    const block = element("section", "", "detail-section");
    block.id = id;
    block.append(element("h2", title));
    article.append(block);

    const entry = element("li");
    const link = element("a", title, "detail-toc-link");
    link.href = "#" + id;
    entry.append(link);
    toc.append(entry);
    return block;
  }

  // Only format inline text, never evaluate HTML from a note.
  function inline(node, text) {
    const tokens = /\x60([^\x60\n]+)\x60|\*\*([^*\n]+)\*\*|\[([^\]\n]+)\]\((https:\/\/[^)\s]+)\)/g;
    let start = 0;
    for (const match of text.matchAll(tokens)) {
      node.append(text.slice(start, match.index));
      const [raw, code, strong, label, url] = match;
      if (url) {
        const link = element("a", label);
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        node.append(link);
      } else {
        node.append(element(code ? "code" : "strong", code || strong));
      }
      start = match.index + raw.length;
    }
    node.append(text.slice(start));
    return node;
  }

  function comparisonTable({ caption, columns, rows }) {
    const table = element("table", "", "note-table");
    if (caption) table.createCaption().textContent = caption;
    const header = table.createTHead().insertRow();
    for (const label of columns) {
      const cell = element("th", label);
      cell.scope = "col";
      header.append(cell);
    }
    const body = table.createTBody();
    for (const [label, ...values] of rows) {
      const row = body.insertRow();
      const cell = inline(element("th"), label);
      cell.scope = "row";
      row.append(cell);
      for (const value of values) inline(row.insertCell(), value);
    }
    return table;
  }

  function screenshot({ src, alt, caption, width = 1360, height = 900 }) {
    const figure = element("figure", "", "detail-figure");
    const link = element("a");
    link.href = src;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    const image = element("img");
    image.src = src;
    image.alt = alt;
    image.width = width;
    image.height = height;
    image.loading = "lazy";
    link.append(image);
    figure.append(link);
    if (caption) figure.append(element("figcaption", caption));
    return figure;
  }

  function paragraph(item) {
    if (typeof item === "string") return inline(element("p"), item);
    if (item.figure) return screenshot(item.figure);
    if (item.quote) return inline(element("blockquote", "", "detail-callout"), item.quote);
    if (item.list) {
      const list = element(item.ordered ? "ol" : "ul", "", "note-steps");
      for (const text of item.list) list.append(inline(element("li"), text));
      return list;
    }
    if (item.table) {
      const wrap = element("div", "", "note-scroll");
      wrap.tabIndex = 0;
      wrap.append(comparisonTable(item.table));
      return wrap;
    }
    const pre = element("pre", "", "note-code");
    pre.setAttribute("aria-label", item.language + " 代码");
    pre.tabIndex = 0;
    pre.append(element("code", item.code));
    return pre;
  }

  function paperBagPricing() {
    const demo = element("div", "", "note-pricing");
    const label = element("label", "试算牛皮纸袋的整行价格");
    const range = element("input");
    range.type = "range";
    range.id = label.htmlFor = "bag-quantity";
    range.min = "1";
    range.max = "600";
    range.value = "450";
    const result = element("output");
    result.htmlFor.add(range.id);
    const presets = element("div", "", "note-presets");
    const yuan = new Intl.NumberFormat("zh-CN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    function calculate() {
      const quantity = range.valueAsNumber;
      const unitFen = quantity >= 500 ? 200 : quantity >= 300 ? 240 : 300;
      const totalFen = quantity * unitFen;
      const delta = totalFen - 500 * 200;
      const difference = delta === 0 ? "与原报价相同" :
        "比原报价" + (delta > 0 ? "多 " : "少 ") + yuan.format(Math.abs(delta) / 100) + " 元";
      range.setAttribute("aria-valuetext", quantity + " 个");
      result.replaceChildren(
        element("strong", quantity + " 个 × " + yuan.format(unitFen / 100) + " 元 = " + yuan.format(totalFen / 100) + " 元"),
        element("span", difference)
      );
    }
    for (const n of [50, 450, 499, 500]) {
      const button = element("button", n + " 个");
      button.type = "button";
      button.addEventListener("click", () => {
        range.value = String(n);
        calculate();
      });
      presets.append(button);
    }
    range.addEventListener("input", calculate);
    calculate();
    demo.append(label, result, range, presets);
    return demo;
  }

  document.title = note.title + " · 付雨嫣";
  document.querySelector("meta[name=description]").content = note.summary;
  heading.textContent = note.title;
  intro.textContent = note.summary;
  intro.hidden = false;
  const pills = document.getElementById("detail-pills");
  const views = element("li", "", "note-views");
  views.dataset.noteViews = note.id;
  views.hidden = true;
  const series = note.series ? notes.filter((entry) => entry.series === note.series) : [];
  const category = element("li", note.category);
  if (series.length) {
    const link = element("a", note.category + " · " + (series.indexOf(note) + 1) + " / " + series.length);
    link.href = "notes.html?series=" + encodeURIComponent(note.series);
    category.replaceChildren(link);
  }
  pills.append(category, element("li", note.minutes + " 分钟阅读", "detail-reading-time"), views);
  if (note.project) {
    const item = element("li");
    const project = element("a", "查看项目案例 →", "text-link");
    project.href = "project.html?id=" + encodeURIComponent(note.project);
    item.append(project);
    pills.append(item);
  }
  pills.hidden = false;

  let part = 0;
  for (const item of note.sections) {
    const block = item.title ? section("part-" + ++part, item.title) : element("div", "", "detail-section");
    if (!item.title) article.append(block);
    block.append(...item.paragraphs.map(paragraph));
    if (item.pricingDemo) block.append(paperBagPricing());
    if (item.figure) block.append(screenshot(item.figure));
    if (item.table) block.append(comparisonTable(item.table));
  }

  const sources = (note.sources ?? []).flatMap((source) => {
    try {
      const url = new URL(source.url);
      return ["http:", "https:"].includes(url.protocol) ? [{ label: source.label, url: url.href }] : [];
    } catch {
      return [];
    }
  });
  if (sources.length) {
    const list = element("ul", "", "detail-links");
    for (const source of sources) {
      const row = element("li");
      const link = element("a", source.label, "text-link");
      link.href = source.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      row.append(link);
      list.append(row);
    }
    section("sources", "参考资料").append(list);
  }

  if (series.length) {
    const list = element("ol", "", "note-series");
    for (const entry of series) {
      const row = element("li");
      if (entry === note) {
        row.setAttribute("aria-current", "page");
        row.textContent = entry.title;
      } else {
        const link = element("a", entry.title);
        link.href = "note.html?id=" + encodeURIComponent(entry.id);
        row.append(link);
      }
      list.append(row);
    }
    section("series", note.category + " · 系列目录").append(list);
  }
  const others = notes.filter((entry) => entry.id !== note.id && !series.includes(entry));
  function relevance(entry) {
    if (note.project && entry.project === note.project) return 2;
    return entry.category === note.category ? 1 : 0;
  }
  const related = others.sort((a, b) => relevance(b) - relevance(a)).slice(0, 3);
  if (related.length) {
    const list = element("ul", "", "detail-links detail-related");
    for (const entry of related) {
      const row = element("li");
      const link = element("a", entry.title, "text-link");
      link.href = "note.html?id=" + encodeURIComponent(entry.id);
      row.append(link, element("p", entry.summary));
      list.append(row);
    }
    section("related", "继续阅读").append(list);
  }
  document.getElementById("detail-layout").hidden = false;
  if (window.location.hash) {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
  }
})();
