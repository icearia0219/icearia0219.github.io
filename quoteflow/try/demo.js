"use strict"

const $ = selector => document.querySelector(selector)
const english = new URLSearchParams(location.search).get("lang") === "en"
const t = (zh, en) => english ? en : zh
const note = $("#note")
if (english) {
  document.documentElement.lang = "en"
  document.title = "Try QuoteFlow · Reprice a customer order and download a sample Excel quote"
  for (const node of document.querySelectorAll("[data-en]")) node.textContent = node.dataset.en
  $("#language").href = "./"
  $("#language").textContent = "中文"
  $("#language").lang = "zh-CN"
  $("#watch").href = $("#brand").href = "../?lang=en"
  $("#guide").href = "https://github.com/icearia0219/QuoteFlow-Desktop/blob/main/README.en.md#quick-start"
  note.setAttribute("aria-label", "Your feedback")
  note.placeholder = "Choose an option or describe a made-up example…"
}

const choices = document.querySelectorAll("[data-qty]")
const money = cents => "¥" + (cents / 100).toFixed(2)
const price = qty => qty >= 200 ? 450 : 520
const total = qty => money(qty * price(qty))
const count = qty => t(qty + " 个", String(qty))
let draft = 100
let requested = 100
const sample = $("#export")
const button = $("#apply")

function compare(selector, current, next) {
  const field = $(selector)
  field.replaceChildren()
  if (current !== next) {
    const old = document.createElement("del")
    old.textContent = current
    field.append(old)
  }
  field.append(next)
}

function render() {
  const pending = draft !== requested
  const approved = !pending && draft !== 100
  for (const choice of choices) {
    choice.setAttribute("aria-pressed", Number(choice.dataset.qty) === requested)
  }
  $(".draft").classList.toggle("stale", pending)
  $("#draftLabel").textContent = pending ? t("旧草稿", "Previous draft") : t("回复草稿", "Reply draft")
  $("#locked").textContent = pending ? t("已拦截 · 不可发送", "Blocked · Out of date") : t("未发送", "Unsent")
  $("#reply").textContent = t(
    "白色礼品盒（小号）" + draft + " 个，单价 " + money(price(draft)) + "，合计 " + total(draft) + "。",
    draft + " small white gift boxes at " + money(price(draft)) + " each. Total " + total(draft) + "."
  )
  $("#status").textContent = pending ? t("待核对", "Review change") :
    approved ? t("已核对", "Reviewed") : t("初次询价", "Initial quote")
  $("#status").dataset.state = pending ? "pending" : approved ? "confirmed" : "initial"
  compare("#qty", count(draft), count(requested))
  compare("#unit", money(price(draft)), money(price(requested)))
  $("#tier").textContent = requested === 100
    ? t("满 200 个，单价降至 ¥4.50。", "At 200 units, the price drops to ¥4.50 each.")
    : t("已用阶梯价，比按原单价计算少 " + money(requested * 70) + "。",
        "Tier price applied. You save " + money(requested * 70) + " at this quantity.")
  $("#total").textContent = total(requested)
  $("#instruction").textContent = pending
    ? t("客户要 " + requested + " 个。旧稿已拦截，请核对 " + total(requested) + " 的新报价。",
        "The buyer wants " + requested + ". Old draft blocked. Review the new total of " + total(requested) + ".")
    : approved
      ? t("已更新为 " + draft + " 个，共 " + total(draft) + "。可以下载样单了。", "Draft updated for " + draft + " units. The sample is ready.")
      : t("选一个新数量，看看旧草稿和单价会怎么变。", "Choose a new quantity to see what happens to the draft and price.")
  button.hidden = approved
  button.disabled = !pending
  $("#applyLabel").textContent = pending ? t("核对并更新草稿", "Accept and update draft") : t("等待客户改量", "Waiting for a change")
  sample.hidden = $("#copyReply").hidden = !approved
  if (approved) sample.href = "QuoteFlow-" + draft + ".xlsx"
  else sample.removeAttribute("href")
}

function transition() {
  render()
  $(".paper").classList.add("refresh")
}
$(".paper").addEventListener("animationend", () => $(".paper").classList.remove("refresh"))
for (const choice of choices) choice.onclick = () => {
  requested = Number(choice.dataset.qty)
  transition()
  if (matchMedia("(max-width:740px)").matches) {
    $(".draft").scrollIntoView({ block: "start", behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth" })
  }
}
button.onclick = () => {
  if (requested === draft) return
  draft = requested
  transition()
  sample.focus({ preventScroll: true })
}
$("#restart").onclick = () => {
  draft = requested = 100
  transition()
  $("#customer").scrollIntoView({ block: "nearest" })
}
render()

let timer
async function copyText(text, success) {
  try {
    await navigator.clipboard.writeText(text)
    const toast = $(".toast")
    toast.textContent = success
    toast.hidden = false
    clearTimeout(timer)
    timer = setTimeout(() => { toast.hidden = true }, 2500)
  } catch {
    window.prompt(t("复制下方文字", "Copy this text"), text)
  }
}
$("#copyReply").onclick = () => copyText($("#reply").textContent, t("回复已复制", "Draft copied"))
$("#shareDemo").onclick = async () => {
  const url = new URL(english ? "./?lang=en" : "./", location.href).href
  const text = t(
    "100 个礼盒报 520 元，改成 200 个该报多少？试试这笔模拟订单，告诉我你最容易漏改哪一步。",
    "100 gift boxes cost ¥520. How much for 200? Try this sample order and tell me which detail you might miss."
  )
  if (navigator.share) {
    try {
      await navigator.share({ title: document.title, text, url })
      return
    } catch (error) {
      if (error.name === "AbortError") return
    }
  }
  await copyText(text + "\n" + url, t("已复制试用邀请和链接", "Invitation and link copied"))
}

const shareNote = $("#shareNote")
const copyNote = $("#copyNote")
const options = document.querySelectorAll(".options button")
const subject = t("QuoteFlow 在线试用反馈", "QuoteFlow demo feedback")
if (navigator.share) {
  shareNote.hidden = false
  copyNote.classList.remove("primary")
}

const vote = $("#vote")
const result = $("#result")
const explanation = result.textContent
let voting = false
let voted = false
const selectedChoice = () => $(".options button[aria-pressed=true]")
vote.onclick = async () => {
  const option = selectedChoice()
  if (voting || voted || !option) return
  voting = true
  updateFeedback()
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 9000)
  result.textContent = t("正在提交所选项…", "Submitting your choice…")
  try {
    const response = await fetch("https://br-plain-sunset-bith51sl-qfpoll.compute.c-5.ap-southeast-1.aws.neon.tech/", {
      method: "POST", credentials: "omit", referrerPolicy: "no-referrer", redirect: "error",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ choice: option.dataset.choice }),
      signal: controller.signal
    })
    if (response.status !== 204) throw new Error()
    voted = true
    result.textContent = t("已计入「" + option.textContent + "」。未提交文字。", "Vote counted for “" + option.textContent + "”. No text sent.")
  } catch {
    result.textContent = t("未能确认投票，可复制反馈或发邮件。", "Vote unconfirmed. Copy or email your feedback instead.") + " " + explanation
  } finally {
    clearTimeout(timeout)
    voting = false
    updateFeedback()
  }
}

function updateFeedback() {
  vote.disabled = voting || voted || !selectedChoice()
  for (const action of document.querySelectorAll(".send button")) action.disabled = !note.value.trim()
}

for (const option of options) option.onclick = () => {
  const selected = option.getAttribute("aria-pressed") === "true"
  const answer = selected ? "" : t(
    "客户改量后，我最怕漏改的是" + option.textContent + "。",
    "Easy to miss when an order changes — " + option.textContent + "."
  )
  const previous = note.dataset.suggestion || ""
  const freeText = note.value.startsWith(previous) ? note.value.slice(previous.length).trim() : note.value.trim()
  const value = [answer, freeText].filter(Boolean).join(" ")
  if (value.length > note.maxLength) {
    note.focus()
    return
  }
  note.value = value
  note.dataset.suggestion = answer
  for (const button of options) button.setAttribute("aria-pressed", !selected && button === option)
  updateFeedback()
}
note.oninput = () => {
  if (!note.value.startsWith(note.dataset.suggestion || "")) {
    delete note.dataset.suggestion
    for (const button of options) button.setAttribute("aria-pressed", "false")
  }
  updateFeedback()
}
updateFeedback()

shareNote.onclick = async () => {
  try {
    await navigator.share({ text: note.value.trim() })
  } catch (error) {
    if (error.name !== "AbortError") {
      shareNote.hidden = true
      copyNote.classList.add("primary")
      copyNote.focus()
    }
  }
}
copyNote.onclick = () => copyText(note.value.trim(), t("已复制，请发给邀请你的人", "Copied. Paste it into your chat."))

// Build destinations only on explicit action. Keep draft text out of link previews and prefetches.
$("#mail").onclick = () => {
  const query = new URLSearchParams({ subject, body: note.value.trim() })
  location.href = "mailto:1749504068@qq.com?" + query.toString().replaceAll("+", "%20")
}
$("#issue").onclick = () => {
  const query = new URLSearchParams({ title: subject, body: note.value.trim() })
  window.open("https://github.com/icearia0219/QuoteFlow-Desktop/issues/new?" + query, "_blank", "noopener,noreferrer")
}
