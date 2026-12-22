(() => {
  "use strict";

  const notes = window.portfolioNotes;
  const noteList = document.querySelector("#note-list");
  const filterGroup = document.querySelector("#note-filters");
  const search = document.querySelector("#note-search");
  const empty = document.querySelector("#notes-empty");
  const notesStatus = document.querySelector("#notes-status");
  const allCategories = "全部";
  const requestedSeries = new URLSearchParams(location.search).get("series");
  let selectedCategory = notes.find(note => note.series === requestedSeries)?.category ?? allCategories;

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }

  for (const category of [allCategories, ...new Set(notes.map(note => note.category))]) {
    const button = element("button", "note-filter", category);
    button.type = "button";
    button.dataset.category = category;
    button.addEventListener("click", () => {
      selectedCategory = category;
      renderNotes();
    });
    filterGroup.append(button);
  }

  function paragraphText(item) {
    if (typeof item === "string") return item;
    if (item.figure) return item.figure.alt;
    if (item.table) return [...item.table.columns, ...item.table.rows.flat()].join(" ");
    if (item.list) return item.list.join(" ");
    return item.code ?? item.quote;
  }

  function searchMatches(note, terms) {
    const sections = note.sections.flatMap(section => [
      section.title, ...section.paragraphs.map(paragraphText), section.figure?.caption,
      section.table?.caption, ...(section.table?.columns ?? []), ...(section.table?.rows.flat() ?? []),
    ]);
    const searchable = [note.title, note.summary, note.category, ...sections].join(" ")
      .replace(/\[([^\]]+)\]\(https:\/\/[^)\s]+\)/g, "$1").toLowerCase();
    return terms.every(term => searchable.includes(term));
  }

  function noteRow(note) {
    const row = element("li", "note-item");
    const link = element("a", "note-link");
    link.href = "note.html?id=" + encodeURIComponent(note.id);
    const text = element("span", "note-text");
    text.append(element("span", "note-name", note.title), element("span", "note-summary", note.summary));
    const meta = element("span", "note-meta");
    const views = element("span", "note-views");
    views.dataset.noteViews = note.id;
    views.hidden = true;
    meta.append(element("span", "note-category", note.category), element("span", "note-duration", note.minutes + " 分钟"), views);
    link.append(text, meta);
    row.append(link);
    return row;
  }

  function renderNotes() {
    const query = search.value.trim().toLowerCase();
    const terms = query ? query.split(/\s+/) : [];
    const matches = notes.filter(note =>
      (selectedCategory === allCategories || note.category === selectedCategory) && searchMatches(note, terms)
    );
    for (const button of filterGroup.children) {
      button.setAttribute("aria-pressed", String(button.dataset.category === selectedCategory));
    }
    noteList.replaceChildren(...matches.map(noteRow));
    empty.hidden = matches.length > 0;
    notesStatus.textContent = matches.length ? "找到 " + matches.length + " 篇笔记" : "没有匹配的笔记";
    document.dispatchEvent(new Event("portfolio:note-list-rendered"));
  }

  search.addEventListener("input", renderNotes);
  document.querySelector("#clear-notes").addEventListener("click", () => {
    search.value = "";
    selectedCategory = allCategories;
    renderNotes();
    search.focus();
  });
  renderNotes();
})();
