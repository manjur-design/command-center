// Command Center — calm, one-screen home. Sample data saved in this browser.
// Home answers three questions only: What's next? What's today? What needs my yes?

const USD_TO_BDT = 122; // sample rate
const STORE_KEY = "command-center-v2";

function sampleData() {
  return {
    currency: "USD",
    netWorthUsd: 12400,
    timeline: [
      { time: "09:30", text: "Reply to new inquiries", kind: "task", done: false },
      { time: "10:00", text: "Wimber logo revisions", kind: "focus", note: "Office", done: false },
      { time: "13:00", text: "Post case study 2 of 5", kind: "task", note: "LinkedIn", done: false },
      { time: "16:00", text: "Client call: Sample Client B", kind: "meeting", note: "Google Meet", done: false },
      { time: "19:00", text: "Micro tasks", kind: "block", done: false,
        items: ["Log today's expenses", "Reply to Behance comment", "Rename Figma files"] },
      { time: "21:30", text: "Shutdown: plan tomorrow", kind: "ritual", done: false }
    ],
    inbox: ["Idea: motion version of the Lazychat logo", "Check Delaware annual tax amount"],
    approvals: [
      { type: "Social post", title: "LinkedIn case study post", detail: "Caption ready, no links. Behance link goes in the first comment." },
      { type: "Follow-up", title: "Second follow-up to Sample Lead B", detail: "Draft ready. No reply in 4 days." },
      { type: "Payment", title: "Pay sample contractor $150", detail: "Due Friday." }
    ],
    tables: {
      projects: [
        ["Wimber branding", "Client · Rubik", "Logo revisions", "Overdue"],
        ["Lazychat identity", "Client · Design Monks", "Presentation", "8 Dec"],
        ["Personal rebrand", "Personal", "manjur.design homepage", "This week"],
        ["Post 5 case studies", "Portfolio", "Post #2", "Today"],
        ["Room renovation", "Personal", "Finalise item list", "Next week"]
      ],
      clients: [
        ["Sample Client A", "Running", "Invoice payment", 800],
        ["Sample Client B", "Running", "Logo feedback", 0],
        ["Sample Client C", "Waiting on you", "Your reply", 0],
        ["Sample Lead B", "Lead", "Follow-up #2", 0]
      ],
      money: [
        ["12 Dec", "Income", "Sample Client A deposit", 800],
        ["11 Dec", "Expense", "Internet bill", 25],
        ["10 Dec", "Expense", "Figma", 20],
        ["08 Dec", "Investment", "Sample stock", 200]
      ],
      social: [
        ["LinkedIn", "Manjur Billah", "Today 1:00 PM", "Needs approval"],
        ["X", "@manjur_design", "Mon", "Draft"],
        ["Behance", "Manjur Billah", "Wed", "Draft"],
        ["Dribbble", "manjur", "—", "Idle"]
      ],
      people: [
        ["Sample contractor", "Illustrator", "Active", 150],
        ["Sample freelancer", "Motion", "Would hire again", 0]
      ],
      subscriptions: [
        ["Figma", "Professional", "14 Dec", "work email", 20],
        ["Claude", "Pro", "16 Dec", "work email", 20],
        ["Adobe CC", "All apps", "02 Jan", "personal email", 56],
        ["Notion", "Free", "—", "work email", 0]
      ],
      emails: [
        ["work email (sample)", "Clients, tools", 2],
        ["personal email (sample)", "Banks, family", 1],
        ["agent email (sample)", "Newsletters", 12]
      ],
      resources: [
        ["Finance sheet", "Google Sheets", "Wallets, loans, budget"],
        ["Rebranding Myself", "Notion", "Brand Work, kickoff, website"],
        ["Client's Communication", "Notion", "Inquiries and follow-ups"],
        ["Social post tracker", "Figma", "Monthly and daily posts"]
      ],
      archive: [
        ["Sample dev", "Person", "Past collaborator"],
        ["Sample Client D", "Client", "Finished project"]
      ]
    }
  };
}

// Simple line icons (24px grid)
const ICON = {
  home: "M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z",
  inbox: "M3 13h5l2 3h4l2-3h5M5 5h14l2 8v6a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-6z",
  projects: "M3 7h18v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM8 7V4h8v3",
  clients: "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3a4 4 0 0 1 0 8M22 21a7 7 0 0 0-4-6.3",
  money: "M3 6h18v12H3zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 9v.01M18 15v.01",
  social: "M4 12a8 8 0 1 0 3-6.2L4 4v5h5",
  people: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0",
  subscriptions: "M4 4h16v16H4zM4 9h16M9 4v5",
  emails: "M3 5h18v14H3zM3 6l9 7 9-7",
  resources: "M5 4h10l4 4v12H5zM14 4v5h5",
  archive: "M3 4h18v5H3zM5 9v11h14V9M10 13h4"
};
const icon = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${ICON[k]}"/></svg>`;

const TABLES = {
  projects:      { name: "Projects",      group: "Work",   cols: ["Project", "Type", "Next step", "Due"] },
  clients:       { name: "Clients",       group: "Work",   cols: ["Client", "Status", "Waiting for", "Owed to you"], money: 3 },
  social:        { name: "Social",        group: "Work",   cols: ["Platform", "Profile", "Next post", "Status"] },
  people:        { name: "People",        group: "Work",   cols: ["Name", "Role", "Status", "You owe"], money: 3 },
  money:         { name: "Money",         group: "Life",   cols: ["Date", "Type", "Item", "Amount"], money: 3 },
  subscriptions: { name: "Subscriptions", group: "Life",   cols: ["Tool", "Plan", "Renews", "Email", "Cost / mo"], money: 4 },
  emails:        { name: "Emails",        group: "Life",   cols: ["Account", "Used for", "Unread"] },
  resources:     { name: "Where things live", group: "Reference", cols: ["Name", "Lives in", "What's inside"] },
  archive:       { name: "Archive",       group: "Reference", cols: ["Name", "Kind", "Note"] }
};

// ---------- State ----------
let state = load();
let view = "home";
function load() {
  try { const raw = localStorage.getItem(STORE_KEY); if (raw) return JSON.parse(raw); } catch (e) {}
  return sampleData();
}
function save() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} }

// ---------- Helpers ----------
const $ = (id) => document.getElementById(id);
const esc = (s) => { const d = document.createElement("div"); d.textContent = String(s); return d.innerHTML; };
const fmt = (usd) => state.currency === "BDT"
  ? "৳ " + Math.round(usd * USD_TO_BDT).toLocaleString("en-US")
  : "$" + Math.round(usd).toLocaleString("en-US");
function time12(t) { const [h, m] = t.split(":").map(Number); return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`; }
const toMin = (t) => { const [h, m] = t.split(":").map(Number); return h * 60 + m; };
const nowMin = () => { const d = new Date(); return d.getHours() * 60 + d.getMinutes(); };
const sum = (rows, i, f) => rows.filter(f || (() => true)).reduce((a, r) => a + (Number(r[i]) || 0), 0);
const sorted = () => [...state.timeline].sort((a, b) => a.time.localeCompare(b.time));
function untilText(mins) {
  if (mins <= 0) return "now";
  if (mins < 60) return `in ${mins} min`;
  const h = Math.floor(mins / 60), m = mins % 60;
  return `in ${h}h${m ? " " + m + "m" : ""}`;
}

function headsUp() {
  const t = state.tables, out = [];
  t.projects.filter((r) => /overdue/i.test(r[3])).forEach((r) => out.push({ level: "red", text: `${r[0]} is overdue` }));
  t.clients.filter((r) => Number(r[3]) > 0).forEach((r) => out.push({ level: "red", text: `${r[0]} owes you ${fmt(r[3])}` }));
  t.clients.filter((r) => /waiting on you/i.test(r[1])).forEach((r) => out.push({ level: "amber", text: `${r[0]} is waiting on your reply` }));
  t.subscriptions.filter((r) => /dec/i.test(r[2]) && Number(r[4]) > 0).forEach((r) => out.push({ level: "amber", text: `${r[0]} renews ${r[2]} · ${fmt(r[4])}` }));
  t.people.filter((r) => Number(r[3]) > 0).forEach((r) => out.push({ level: "amber", text: `You owe ${r[0]} ${fmt(r[3])}` }));
  return out;
}

// ---------- Nav ----------
function renderNav() {
  const top = [["home", "Home"], ["inbox", "Inbox"]];
  const groups = {};
  Object.entries(TABLES).forEach(([k, t]) => (groups[t.group] = groups[t.group] || []).push([k, t.name]));
  const link = ([k, n]) => {
    const badge = k === "inbox" && state.inbox.length ? `<span class="badge">${state.inbox.length}</span>` : "";
    return `<a href="#" data-view="${k}" class="${view === k ? "active" : ""}">${icon(k)}<span>${esc(n)}</span>${badge}</a>`;
  };
  $("nav").innerHTML = top.map(link).join("") +
    Object.entries(groups).map(([g, items]) => `<p class="nav-group">${g}</p>${items.map(link).join("")}`).join("");
}

// ---------- Home ----------
function renderHome() {
  const now = nowMin();
  const list = sorted();
  const next = list.find((t) => !t.done && toMin(t.time) + 30 >= now) || null;
  const nextIdx = next ? state.timeline.indexOf(next) : -1;
  const ask = state.approvals[0];
  const warnings = headsUp();
  const income = sum(state.tables.money, 3, (r) => r[1] === "Income");
  const spent = sum(state.tables.money, 3, (r) => r[1] === "Expense");
  const openCount = state.timeline.filter((t) => !t.done).length;

  $("page").innerHTML = `
  <div class="bento">

    <section class="tile hero">
      <p class="eyebrow">Up next ${next ? "· " + untilText(toMin(next.time) - now) : ""}</p>
      ${next ? `
        <h2>${esc(next.text)}</h2>
        <p class="hero-meta">${time12(next.time)}${next.note ? " · " + esc(next.note) : ""}</p>
        ${next.items ? `<ul class="hero-list">${next.items.map((s) => `<li>${esc(s)}</li>`).join("")}</ul>` : ""}
        <div class="row"><button class="btn lime" data-done="${nextIdx}">Mark done</button></div>
      ` : `<h2>Nothing left today.</h2><p class="hero-meta">Plan tomorrow, or capture an idea above.</p>`}
    </section>

    <section class="tile ask-tile">
      <div class="tile-head"><h3>Needs your yes</h3><span class="count">${state.approvals.length}</span></div>
      ${ask ? `
        <span class="chip">${esc(ask.type)}</span>
        <p class="ask-title">${esc(ask.title)}</p>
        <p class="muted">${esc(ask.detail)}</p>
        <div class="row">
          <button class="btn dark" data-approve="0">Approve</button>
          <button class="btn ghost" data-skip="0">Skip</button>
        </div>
        ${state.approvals.length > 1 ? `<p class="muted small">Then: ${state.approvals.slice(1).map((a) => esc(a.title)).join(" · ")}</p>` : ""}
      ` : `<p class="muted">All clear.</p>`}
    </section>

    <section class="tile today">
      <div class="tile-head"><h3>Today</h3><span class="muted small">${openCount} open</span></div>
      <ol class="schedule">
        ${list.map((t) => {
          const i = state.timeline.indexOf(t);
          const cls = [t.kind, t.done ? "done" : "", t === next ? "current" : "", !t.done && toMin(t.time) + 30 < now ? "late" : ""].join(" ");
          return `<li class="${cls}">
            <span class="t">${time12(t.time)}</span>
            <label class="what"><input type="checkbox" data-tl="${i}" ${t.done ? "checked" : ""}>
              <span>${esc(t.text)}${t.items ? ` <em>· ${t.items.length} small tasks</em>` : ""}</span></label>
            ${t.note ? `<span class="note">${esc(t.note)}</span>` : ""}
          </li>`;
        }).join("")}
      </ol>
      <form id="addTask" class="add">
        <input id="taskText" placeholder="Add to today" required>
        <input id="taskTime" type="time" required>
        <button class="btn ghost">Add</button>
      </form>
    </section>

    <section class="tile money-tile">
      <div class="tile-head"><h3>Money</h3><a href="#" data-view="money" class="more">Open</a></div>
      <p class="big">${fmt(state.netWorthUsd)}</p>
      <p class="muted small">Net worth</p>
      <div class="split">
        <div><span class="up">+${fmt(income)}</span><small>In this month</small></div>
        <div><span class="down">−${fmt(spent)}</span><small>Out this month</small></div>
      </div>
    </section>

    <section class="tile heads">
      <div class="tile-head"><h3>Heads-up</h3><span class="count ${warnings.some((w) => w.level === "red") ? "red" : ""}">${warnings.length}</span></div>
      <ul class="warn">${warnings.slice(0, 4).map((w) => `<li class="${w.level}">${esc(w.text)}</li>`).join("") || '<li class="ok">All good.</li>'}</ul>
      ${warnings.length > 4 ? `<p class="muted small">+${warnings.length - 4} more</p>` : ""}
    </section>

  </div>`;

  $("addTask").onsubmit = (e) => {
    e.preventDefault();
    state.timeline.push({ time: $("taskTime").value, text: $("taskText").value, kind: "task", done: false });
    save(); render();
  };
}

// ---------- Inbox ----------
function renderInbox() {
  $("page").innerHTML = `
    <section class="tile page-tile">
      <div class="tile-head"><h3>Inbox</h3><span class="muted small">Captured, not sorted yet</span></div>
      ${state.inbox.length ? `<ul class="inbox">${state.inbox.map((x, i) => `
        <li><span>${esc(x)}</span>
          <div class="row">
            <button class="btn ghost sm" data-inbox-today="${i}">Add to today</button>
            <button class="btn ghost sm" data-inbox-note="${i}">Save for later</button>
            <button class="btn ghost sm" data-inbox-del="${i}" aria-label="Delete">✕</button>
          </div></li>`).join("")}</ul>` : `<p class="muted">Inbox zero. Nice.</p>`}
    </section>`;
}

// ---------- Table pages ----------
function renderTable(key) {
  const t = TABLES[key], rows = state.tables[key];
  const cell = (v, i) => (t.money === i && v !== "" && !isNaN(v)) ? fmt(v) : esc(v);
  $("page").innerHTML = `
    <section class="tile page-tile">
      <div class="tile-head"><h3>${esc(t.name)}</h3><span class="muted small">${rows.length} items</span></div>
      <div class="scroll"><table>
        <thead><tr>${t.cols.map((c) => `<th>${esc(c)}</th>`).join("")}<th></th></tr></thead>
        <tbody>${rows.map((r, ri) => `<tr>${r.map((v, i) => `<td>${cell(v, i)}</td>`).join("")}
          <td class="actions">${key !== "archive" ? `<button class="btn ghost sm" data-archive="${ri}">Archive</button>` : ""}<button class="btn ghost sm" data-del="${ri}" aria-label="Delete">✕</button></td></tr>`).join("")}</tbody>
      </table></div>
      <form id="addRow" class="add">
        ${t.cols.map((c, i) => `<input name="c${i}" placeholder="${esc(c)}" ${t.money === i ? 'type="number" step="any"' : ""} ${i === 0 ? "required" : ""}>`).join("")}
        <button class="btn dark">Add</button>
      </form>
      ${t.money !== undefined ? `<p class="muted small">Amounts are typed in ${state.currency}.</p>` : ""}
    </section>`;
  $("addRow").onsubmit = (e) => {
    e.preventDefault();
    rows.unshift(t.cols.map((_, i) => {
      const v = e.target["c" + i].value;
      if (t.money !== i) return v;
      const n = Number(v) || 0;
      return state.currency === "BDT" ? n / USD_TO_BDT : n;
    }));
    save(); render();
  };
}

// ---------- Render ----------
function render() {
  const h = new Date().getHours();
  $("greeting").textContent = view === "home"
    ? `Good ${h < 12 ? "morning" : h < 17 ? "afternoon" : "evening"}, Manjur`
    : (view === "inbox" ? "Inbox" : TABLES[view].name);
  $("dateLine").textContent = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  renderNav();
  if (view === "home") renderHome(); else if (view === "inbox") renderInbox(); else renderTable(view);
  document.querySelectorAll(".cur button").forEach((b) => b.classList.toggle("on", b.dataset.cur === state.currency));
}

// ---------- Events ----------
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-view],[data-approve],[data-skip],[data-done],[data-inbox-today],[data-inbox-note],[data-inbox-del],[data-del],[data-archive],[data-cur],#reset");
  if (!el) return;
  const d = el.dataset;
  if (d.view) { e.preventDefault(); view = d.view; render(); window.scrollTo(0, 0); return; }
  if (d.cur) { state.currency = d.cur; }
  else if (el.id === "reset") { state = sampleData(); view = "home"; }
  else if (d.approve !== undefined || d.skip !== undefined) state.approvals.splice(Number(d.approve ?? d.skip), 1);
  else if (d.done !== undefined) state.timeline[Number(d.done)].done = true;
  else if (d.inboxToday !== undefined) {
    const text = state.inbox.splice(Number(d.inboxToday), 1)[0];
    const block = state.timeline.find((t) => t.kind === "block");
    if (block) block.items.push(text); else state.timeline.push({ time: "19:00", text, kind: "task", done: false });
  } else if (d.inboxNote !== undefined) {
    state.tables.resources.unshift([state.inbox.splice(Number(d.inboxNote), 1)[0], "Note", "From inbox"]);
  } else if (d.inboxDel !== undefined) state.inbox.splice(Number(d.inboxDel), 1);
  else if (d.del !== undefined) state.tables[view].splice(Number(d.del), 1);
  else if (d.archive !== undefined) {
    const row = state.tables[view].splice(Number(d.archive), 1)[0];
    state.tables.archive.unshift([row[0], TABLES[view].name, row.slice(1).filter(Boolean).join(" · ")]);
  }
  save(); render();
});

document.addEventListener("change", (e) => {
  if (e.target.dataset.tl === undefined) return;
  state.timeline[Number(e.target.dataset.tl)].done = e.target.checked;
  save(); render();
});

$("capture").addEventListener("submit", (e) => {
  e.preventDefault();
  const v = $("captureText").value.trim();
  if (!v) return;
  state.inbox.unshift(v);
  $("captureText").value = "";
  save(); render();
});

render();
setInterval(() => { if (view === "home") render(); }, 60000);
