(() => {
  "use strict";

  const storageKey = "yuyan-portfolio-about-thoughts";
  const storageNote = document.getElementById("storage-note");
  const form = document.getElementById("thought-form");
  const input = form.elements.namedItem("text");
  const cancel = document.getElementById("cancel-thought");
  const list = document.getElementById("thoughts-list");
  const empty = document.getElementById("thoughts-empty");
  const status = document.getElementById("thoughts-status");
  let entries = [];
  let editingId = null;

  function storageUnavailable() {
    storageNote.textContent = "浏览器存储暂不可用，本次更改仅在当前页面保留。";
    storageNote.hidden = false;
  }

  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    if (Array.isArray(stored)) {
      entries = stored.filter(entry => entry && typeof entry.id === "string" && typeof entry.text === "string");
    }
  } catch {
    storageUnavailable();
  }

  function makeElement(tag, text, className) {
    const element = document.createElement(tag);
    element.textContent = text;
    element.className = className;
    return element;
  }

  function openForm(entry) {
    editingId = entry.id;
    input.setCustomValidity("");
    input.value = entry.text;
    form.hidden = false;
    input.focus();
  }

  function focusCollection() {
    (list.querySelector("button") ?? empty).focus();
  }

  function closeForm() {
    form.hidden = true;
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
      const content = makeElement("p", entry.text, "about-thought-text");
      const actions = makeElement("div", "", "about-entry-actions");
      const edit = makeElement("button", "编辑", "text-link");
      const remove = makeElement("button", "移除", "text-link");
      const description = entry.text.slice(0, 45);
      edit.type = remove.type = "button";
      edit.dataset.thoughtEdit = entry.id;
      remove.dataset.thoughtRemove = entry.id;
      edit.setAttribute("aria-label", "编辑随想「" + description + "」");
      remove.setAttribute("aria-label", "移除随想「" + description + "」");
      edit.addEventListener("click", () => openForm(entry));
      remove.addEventListener("click", () => {
        entries = entries.filter(({ id }) => id !== entry.id);
        if (editingId === entry.id) closeForm();
        saveEntries();
        status.textContent = "已移除随想。";
        focusCollection();
      });
      actions.append(edit, remove);
      item.append(content, actions);
      items.append(item);
    }
    list.replaceChildren(items);
    empty.hidden = entries.length > 0;
  }

  cancel.addEventListener("click", closeForm);
  input.addEventListener("input", () => input.setCustomValidity(""));
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (editingId === null) return;
    const value = input.value.trim();
    if (!value) {
      input.setCustomValidity("请填写随想内容。");
      input.reportValidity();
      return;
    }
    entries = entries.map(entry => entry.id === editingId ? { id: editingId, text: value } : entry);
    saveEntries();
    status.textContent = "已保存随想。";
    closeForm();
  });

  render();
})();
