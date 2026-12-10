(() => {
  "use strict";

  const storageNote = document.getElementById("storage-note");
  const unavailableMessage = "浏览器存储暂不可用，本次更改仅在当前页面保留。";

  function storageUnavailable() {
    storageNote.textContent = unavailableMessage;
    storageNote.hidden = false;
  }

  function makeElement(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function songUrl(input) {
    const url = new URL(input);
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      throw new Error("Invalid link protocol");
    }
    return url.href;
  }

  function songContent(song) {
    const content = document.createElement("div");
    content.append(makeElement("h3", song.title));
    if (song.artist) content.append(makeElement("p", song.artist, "about-song-artist"));
    if (song.url) {
      try {
        const link = makeElement("a", "试听链接", "text-link about-song-link");
        link.href = songUrl(song.url);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.setAttribute("aria-label", song.title + "的试听链接（新窗口）");
        content.append(link);
      } catch {
        // A saved value may have been changed outside the form.
      }
    }
    return content;
  }

  function setupCollection({ kind, plural, label, fields, renderContent }) {
    const storageKey = "yuyan-portfolio-about-" + plural;
    const add = document.getElementById("add-" + kind);
    const cancel = document.getElementById("cancel-" + kind);
    const form = document.getElementById(kind + "-form");
    const list = document.getElementById(plural + "-list");
    const empty = document.getElementById(plural + "-empty");
    const status = document.getElementById(plural + "-status");
    const inputs = fields.map((field) => form.elements.namedItem(field));
    let entries = [];
    let editingId = null;

    try {
      const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
      if (Array.isArray(stored)) {
        entries = stored.filter((entry) => entry && typeof entry.id === "string"
          && fields.every((field) => typeof entry[field] === "string"));
      }
    } catch {
      storageUnavailable();
    }

    function openForm(entry) {
      editingId = entry?.id ?? null;
      for (const input of inputs) {
        input.setCustomValidity("");
        input.value = entry?.[input.name] ?? "";
      }
      form.hidden = false;
      add?.setAttribute("aria-expanded", "true");
      inputs[0].focus();
    }

    function focusCollection() {
      (add ?? list.querySelector("button") ?? empty).focus();
    }

    function closeForm() {
      form.hidden = true;
      add?.setAttribute("aria-expanded", "false");
      editingId = null;
      form.reset();
      focusCollection();
    }

    function saveEntries() {
      try {
        localStorage.setItem(storageKey, JSON.stringify(entries));
      } catch {
        storageUnavailable();
      }
      render();
    }

    function render() {
      const items = document.createDocumentFragment();
      for (const entry of entries) {
        const item = document.createElement("li");
        const actions = makeElement("div", "", "about-entry-actions");
        const edit = makeElement("button", "编辑", "text-link");
        const remove = makeElement("button", "移除", "text-link");
        const description = entry[fields[0]].slice(0, 45);
        edit.type = remove.type = "button";
        edit.dataset[kind + "Edit"] = entry.id;
        remove.dataset[kind + "Remove"] = entry.id;
        edit.setAttribute("aria-label", "编辑" + label + "「" + description + "」");
        remove.setAttribute("aria-label", "移除" + label + "「" + description + "」");
        edit.addEventListener("click", () => openForm(entry));
        remove.addEventListener("click", () => {
          entries = entries.filter(({ id }) => id !== entry.id);
          if (editingId === entry.id) closeForm();
          saveEntries();
          status.textContent = "已移除" + label + "。";
          focusCollection();
        });
        actions.append(edit, remove);
        item.append(renderContent(entry), actions);
        items.append(item);
      }
      list.replaceChildren(items);
      empty.hidden = entries.length > 0;
    }

    add?.addEventListener("click", () => {
      if (form.hidden || editingId !== null) openForm(null);
      else closeForm();
    });
    cancel.addEventListener("click", closeForm);

    for (const input of inputs) {
      input.addEventListener("input", () => input.setCustomValidity(""));
    }

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!add && editingId === null) return;
      const entry = Object.fromEntries(inputs.map((input) => [input.name, input.value.trim()]));
      if (!entry[fields[0]]) {
        inputs[0].setCustomValidity("请填写" + (kind === "song" ? "歌名" : "随想内容") + "。");
        inputs[0].reportValidity();
        return;
      }
      if (entry.url) {
        try {
          entry.url = songUrl(entry.url);
        } catch {
          const urlInput = form.elements.namedItem("url");
          urlInput.setCustomValidity("请输入以 https:// 或 http:// 开头的链接。");
          urlInput.reportValidity();
          return;
        }
      }
      if (editingId) {
        entries = entries.map((item) => item.id === editingId ? { id: editingId, ...entry } : item);
      } else {
        const id = globalThis.crypto?.randomUUID?.() ?? String(Date.now()) + "-" + Math.random().toString(36).slice(2);
        entries.unshift({ id, ...entry });
      }
      saveEntries();
      status.textContent = "已保存" + label + "。";
      closeForm();
    });

    render();
    if (add) add.hidden = false;
  }

  setupCollection({
    kind: "song",
    plural: "songs",
    label: "歌曲",
    fields: ["title", "artist", "url"],
    renderContent: songContent,
  });

  setupCollection({
    kind: "thought",
    plural: "thoughts",
    label: "随想",
    fields: ["text"],
    renderContent: (thought) => makeElement("p", thought.text, "about-thought-text"),
  });
})();
