// Sample data only. Real data connects later from Notion.
const today = [
  { time: "09:30", text: "Sample: reply to inquiries" },
  { time: "13:00", text: "Sample: post case study" },
  { time: "18:30", text: "Sample: update invoice sheet" }
];
const meetings = [
  { when: "Today 16:00", text: "Sample client call" },
  { when: "Sun 19:00", text: "Sample get-together" }
];
const money = [
  { type: "Income", amt: 800 },
  { type: "Expense", amt: 45 }
];
const waiting = ["Sample Client A: waiting on moodboard feedback"];
const running = ["Sample Client B: invoice sent, payment pending, due 22 Dec"];

const li = (html) => `<li>${html}</li>`;
const esc = (s) => { const d = document.createElement("div"); d.textContent = s; return d.innerHTML; };

function renderToday() {
  today.sort((a, b) => a.time.localeCompare(b.time));
  document.getElementById("todayList").innerHTML =
    today.map((t) => li(`<span class="time">${esc(t.time)}</span> ${esc(t.text)}`)).join("");
}
function renderMoney() {
  document.getElementById("moneyList").innerHTML =
    money.slice(-4).reverse().map((m) => li(`${esc(m.type)}: $${esc(String(m.amt))}`)).join("");
}

document.getElementById("meetingList").innerHTML =
  meetings.map((m) => li(`<span class="time">${esc(m.when)}</span> ${esc(m.text)}`)).join("");
document.getElementById("waiting").innerHTML = waiting.map((w) => li(esc(w))).join("");
document.getElementById("running").innerHTML = running.map((r) => li(esc(r))).join("");

document.getElementById("addTask").addEventListener("submit", (e) => {
  e.preventDefault();
  today.push({ time: document.getElementById("taskTime").value, text: document.getElementById("taskText").value });
  e.target.reset();
  renderToday();
});
document.getElementById("addMoney").addEventListener("submit", (e) => {
  e.preventDefault();
  money.push({ type: document.getElementById("mType").value, amt: document.getElementById("mAmt").value });
  e.target.reset();
  renderMoney();
});

renderToday();
renderMoney();
