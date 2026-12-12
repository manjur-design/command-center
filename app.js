// Sample data only. Real data connects later from Notion.
const USD_TO_BDT = 122; // sample rate, replace with a live rate later
let currency = "USD";

const today = [
  { time: "09:30", text: "Sample: reply to inquiries" },
  { time: "13:00", text: "Sample: post case study" },
  { time: "18:30", text: "Sample: update invoice sheet" }
];
const meetings = [
  { day: "Today", time: "16:00", text: "Sample client call" },
  { day: "Sun", time: "19:00", text: "Sample get-together" }
];
// All money is stored in USD and converted for display.
const netWorthUsd = 12400;
const investmentsUsd = 3200;
const money = [
  { type: "Income", usd: 800 },
  { type: "Expense", usd: 45 }
];
const waiting = ["Sample Client A: waiting on moodboard feedback"];
const running = ["Sample Client B: invoice sent, payment pending, due 22 Dec"];

const li = (html) => `<li>${html}</li>`;
const esc = (s) => { const d = document.createElement("div"); d.textContent = s; return d.innerHTML; };

function time12(t) {
  const [h, m] = t.split(":").map(Number);
  const suffix = h >= 12 ? "PM" : "AM";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${suffix}`;
}

function fmt(usd) {
  if (currency === "BDT") {
    return "৳" + Math.round(usd * USD_TO_BDT).toLocaleString("en-US");
  }
  return "$" + Math.round(usd).toLocaleString("en-US");
}

function renderToday() {
  today.sort((a, b) => a.time.localeCompare(b.time));
  document.getElementById("todayList").innerHTML =
    today.map((t) => li(`<span class="time">${time12(t.time)}</span> ${esc(t.text)}`)).join("");
}

function renderMeetings() {
  document.getElementById("meetingList").innerHTML =
    meetings.map((m) => li(`<span class="time">${esc(m.day)} ${time12(m.time)}</span> ${esc(m.text)}`)).join("");
}

function renderMoney() {
  document.getElementById("netWorth").textContent = fmt(netWorthUsd);
  document.getElementById("investments").textContent = fmt(investmentsUsd);
  document.getElementById("moneyList").innerHTML =
    money.slice(-4).reverse().map((m) => li(`${esc(m.type)}: ${fmt(m.usd)}`)).join("");
  document.getElementById("rateNote").textContent =
    currency === "BDT" ? `Sample rate: $1 = ৳${USD_TO_BDT}` : "";
  document.querySelectorAll(".cur button").forEach((b) =>
    b.classList.toggle("on", b.dataset.cur === currency));
}

document.querySelectorAll(".cur button").forEach((b) =>
  b.addEventListener("click", () => { currency = b.dataset.cur; renderMoney(); }));

document.getElementById("waiting").innerHTML = waiting.map((w) => li(esc(w))).join("");
document.getElementById("running").innerHTML = running.map((r) => li(esc(r))).join("");

document.getElementById("addTask").addEventListener("submit", (e) => {
  e.preventDefault();
  today.push({ time: document.getElementById("taskTime").value, text: document.getElementById("taskText").value });
  e.target.reset();
  renderToday();
});

// The amount is entered in the currency currently selected.
document.getElementById("addMoney").addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = Number(document.getElementById("mAmt").value);
  const usd = currency === "BDT" ? entered / USD_TO_BDT : entered;
  money.push({ type: document.getElementById("mType").value, usd });
  e.target.reset();
  renderMoney();
});

renderToday();
renderMeetings();
renderMoney();
