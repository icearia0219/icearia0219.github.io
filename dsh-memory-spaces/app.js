"use strict"
const $ = selector => document.querySelector(selector)
const en = new URLSearchParams(location.search).get("lang") === "en"
const text = (zh, english) => en ? english : zh
if (en) {
  document.documentElement.lang = "en"
  document.title = "Memory Spaces for DeepSeek Harness"
  document.querySelectorAll("[data-en]").forEach(node => node.textContent = node.dataset.en)
  $("#screen").alt = "Session B previews the Orion launch color saved by A."
  $("#lang").textContent = "中文"
  $("#lang").lang = "zh-CN"
  $("#tutorial").href = "https://github.com/icearia0219/dsh-memory-spaces#try-one-memory-in-two-sessions"
  $("#desktopGuide").href = $("#desktopGuide").href.replace("README.zh.md", "README.md")
  $("#market").href = $("#market").href.replace("/zh/", "/")
}
const hosts = [...document.querySelectorAll(".switch button")]
function selectHost(id) {
  for (const tab of hosts) {
    const host = tab.getAttribute("aria-controls")
    tab.setAttribute("aria-pressed", String(host === id))
    document.getElementById(host).hidden = host !== id
  }
  $("#copyStatus").textContent = ""
}
for (const tab of hosts) tab.onclick = () => {
  const host = tab.getAttribute("aria-controls")
  selectHost(host)
  history.replaceState(null, "", "#" + host)
}
function sync() {
  selectHost(location.hash === "#desktop" ? "desktop" : "web")
  const anchor = location.hash
  $("#lang").href = (en ? "./" : "?lang=en") + anchor
  if (anchor === "#desktop" || anchor === "#web") $("#install").scrollIntoView()
}
$("#lang").onclick = () => { $("#lang").href = (en ? "./" : "?lang=en") + location.hash }
addEventListener("hashchange", sync)
sync()
for (const button of document.querySelectorAll(".copy")) button.onclick = async () => {
  const source = button.parentElement.querySelector("code")
  try {
    await navigator.clipboard.writeText(source.textContent)
    $("#copyStatus").textContent = text("命令已复制", "Commands copied")
  } catch {
    const range = document.createRange()
    range.selectNodeContents(source)
    const selected = getSelection()
    selected.removeAllRanges()
    selected.addRange(range)
    $("#copyStatus").textContent = text("请手动复制选中的命令", "Copy the selected commands manually.")
  }
}
const play = $("#play")
const screenImage = $("#screen")
const toggle = $("#toggle")
let timer
function setPlaying(playing) {
  clearTimeout(timer)
  play.setAttribute("aria-pressed", String(playing))
  const label = playing ? text("■ 停止播放", "■ Stop demo") : text("▶ 播放 14 秒", "▶ Play 14 s")
  play.setAttribute("aria-label", label)
  toggle.textContent = label
  screenImage.alt = playing ? text("Web 实录，A 保存配色，B 在发送前预览并取消勾选。", "A saves a color. B previews and excludes it before sending.") : text("会话 B 预览 A 保存的 Orion 配色", "Session B previews the Orion launch color saved by A.")
  screenImage.onload = playing ? () => {timer = setTimeout(() => setPlaying(false), 14000)} : null
  screenImage.src = playing ? "demo.gif" : "preview.png"
}
play.onclick = toggle.onclick = () => setPlaying(play.getAttribute("aria-pressed") !== "true")
setPlaying(false)
