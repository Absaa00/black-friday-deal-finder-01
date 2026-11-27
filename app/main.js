// DealLens main: search, filters, sorting, stats and hash routing.
// No network at run time: all deals come from data.js in this same folder.
import { CATEGORIES, CHECKED_LABEL, DEALS, STORES } from "./data.js";
import {
  cardHtml,
  detailHtml,
  discountPct,
  emptyHtml,
  money,
  saveAmount,
  verdict,
} from "./views.js";

const view = document.getElementById("view");
const resultLine = document.getElementById("result-line");
const qInput = document.getElementById("q");
const catSelect = document.getElementById("cat");
const storeSelect = document.getElementById("store");
const minPctSelect = document.getElementById("minpct");
const sortSelect = document.getElementById("sort");
const realOnlyBox = document.getElementById("realonly");

function option(select, value, label) {
  const el = document.createElement("option");
  el.value = value;
  el.textContent = label;
  select.appendChild(el);
}

option(catSelect, "", "All categories");
for (const c of CATEGORIES) option(catSelect, c, c);
option(storeSelect, "", "All stores");
for (const s of STORES) option(storeSelect, s, s);

function renderStats() {
  const total = DEALS.length;
  const avgPct = Math.round(
    DEALS.reduce((sum, d) => sum + discountPct(d), 0) / total,
  );
  const totalSave = DEALS.reduce((sum, d) => sum + saveAmount(d), 0);
  const realCount = DEALS.filter((d) => verdict(d).cls === "real").length;
  document.getElementById("stats").innerHTML = `
    <div class="stat"><span class="num">${total}</span><span class="lbl">Verified deals</span></div>
    <div class="stat"><span class="num">${realCount}</span><span class="lbl">Real deals (40%+ / ATL)</span></div>
    <div class="stat"><span class="num">${avgPct}%</span><span class="lbl">Average discount</span></div>
    <div class="stat"><span class="num">${money(totalSave)}</span><span class="lbl">Total saving vs usual</span></div>
    <div class="stat"><span class="num">${STORES.length}</span><span class="lbl">Stores</span></div>
    <div class="stat"><span class="num">27 Nov</span><span class="lbl">Prices checked</span></div>`;
}

function currentFilters() {
  return {
    q: qInput.value.trim().toLowerCase(),
    cat: catSelect.value,
    store: storeSelect.value,
    minPct: Number(minPctSelect.value),
    sort: sortSelect.value,
    realOnly: realOnlyBox.checked,
  };
}

function applyFilters(list, f) {
  let out = list.filter((d) => {
    if (f.q && !d.name.toLowerCase().includes(f.q)) return false;
    if (f.cat && d.cat !== f.cat) return false;
    if (f.store && d.store !== f.store) return false;
    if (discountPct(d) < f.minPct) return false;
    if (f.realOnly && verdict(d).cls !== "real") return false;
    return true;
  });
  const by = {
    pct: (a, b) => discountPct(b) - discountPct(a),
    save: (a, b) => saveAmount(b) - saveAmount(a),
    "price-asc": (a, b) => a.sale - b.sale,
    "price-desc": (a, b) => b.sale - a.sale,
    name: (a, b) => a.name.localeCompare(b.name),
  };
  return out.sort(by[f.sort] ?? by.pct);
}

function renderList() {
  const f = currentFilters();
  const list = applyFilters(DEALS, f);
  resultLine.textContent =
    list.length === DEALS.length
      ? `Showing all ${list.length} deals — checked ${CHECKED_LABEL}.`
      : `Showing ${list.length} of ${DEALS.length} deals.`;
  view.innerHTML = list.length
    ? `<div class="grid">${list.map(cardHtml).join("")}</div>`
    : emptyHtml();
}

function renderRoute() {
  const hash = location.hash;
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = DEALS.find((d) => d.id === match[1]);
    if (deal) {
      view.innerHTML = detailHtml(deal);
      resultLine.textContent = "";
      window.scrollTo(0, 0);
      return;
    }
  }
  renderList();
}

for (const el of [qInput, catSelect, storeSelect, minPctSelect, sortSelect, realOnlyBox]) {
  el.addEventListener("input", renderRoute);
  el.addEventListener("change", renderRoute);
}
window.addEventListener("hashchange", renderRoute);

// Pressing "/" anywhere focuses the search box, so shoppers can start
// typing a product without reaching for the mouse.
document.addEventListener("keydown", (event) => {
  if (event.key === "/" && document.activeElement !== qInput) {
    event.preventDefault();
    qInput.focus();
  }
});

renderStats();
renderRoute();
