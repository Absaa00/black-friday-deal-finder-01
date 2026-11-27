// DealLens views: deal cards, the detail page, and the "really a deal?"
// verdict. All text and design here is this site's own; prices come from
// data.js and links point at the store's own search for the exact product.
import { CHECKED_LABEL } from "./data.js";

export const STORE_SEARCH = {
  Amazon: "https://www.amazon.com/s?k=",
  "Best Buy": "https://www.bestbuy.com/site/searchpage.jsp?st=",
  Target: "https://www.target.com/s?searchTerm=",
  Walmart: "https://www.walmart.com/search?q=",
  Meijer: "https://www.meijer.com/shopping/search/?text=",
};

export function storeLink(deal) {
  const base = STORE_SEARCH[deal.store] ?? "https://www.google.com/search?q=";
  return base + encodeURIComponent(deal.name);
}

export function discountPct(deal) {
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

export function saveAmount(deal) {
  return deal.usual - deal.sale;
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

// The honesty signal: computed from the numbers, never asserted by hand.
export function verdict(deal) {
  const pct = discountPct(deal);
  if (deal.atl || pct >= 40) {
    return {
      label: "Real deal",
      cls: "real",
      why: deal.atl
        ? `All-time low — ${pct}% off the usual price`
        : `${pct}% off — more than a third off the usual price`,
    };
  }
  if (pct >= 25) {
    return {
      label: "Solid deal",
      cls: "solid",
      why: `${pct}% off the usual price`,
    };
  }
  if (pct >= 15) {
    return {
      label: "Worth a look",
      cls: "look",
      why: `${pct}% off — a real cut, not the deepest of the week`,
    };
  }
  return {
    label: "Modest",
    cls: "modest",
    why: `Only ${pct}% off — check it only if you were buying it anyway`,
  };
}

function esc(s) {
  return String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export function cardHtml(deal) {
  const v = verdict(deal);
  const pct = discountPct(deal);
  return `<article class="card" data-id="${deal.id}">
    <a class="card-link" href="#/deal/${deal.id}" aria-label="${esc(deal.name)} — details">
      <div class="card-top">
        <span class="store">${esc(deal.store)}</span>
        <span class="verdict ${v.cls}">${v.label}</span>
      </div>
      <h3 class="card-name">${esc(deal.name)}</h3>
      <div class="card-cat">${esc(deal.cat)}</div>
      <div class="card-prices">
        <span class="sale">${money(deal.sale)}</span>
        <span class="usual">${money(deal.usual)}</span>
        <span class="pct">−${pct}%</span>
      </div>
      <div class="card-save">You save ${money(saveAmount(deal))}</div>
      <div class="card-meta">Checked ${CHECKED_LABEL}</div>
    </a>
    <a class="store-btn" href="${storeLink(deal)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
  </article>`;
}

export function detailHtml(deal) {
  const v = verdict(deal);
  const pct = discountPct(deal);
  return `<div class="detail">
    <p><a class="back" href="#/">← All deals</a></p>
    <div class="detail-head">
      <div>
        <span class="store">${esc(deal.store)}</span>
        <span class="verdict ${v.cls}">${v.label}</span>
      </div>
      <h2>${esc(deal.name)}</h2>
      <div class="card-cat">${esc(deal.cat)}</div>
    </div>
    <div class="detail-prices">
      <div><span class="lbl">Sale price</span><span class="sale big">${money(deal.sale)}</span></div>
      <div><span class="lbl">Usual price</span><span class="usual big">${money(deal.usual)}</span></div>
      <div><span class="lbl">You save</span><span class="save big">${money(saveAmount(deal))} (−${pct}%)</span></div>
    </div>
    <dl class="detail-facts">
      <div><dt>Really a deal?</dt><dd><strong>${v.label}.</strong> ${esc(v.why)}.</dd></div>
      ${deal.note ? `<div><dt>Note</dt><dd>${esc(deal.note)}</dd></div>` : ""}
      <div><dt>Price checked</dt><dd>${CHECKED_LABEL} (UTC ${"2026-11-27 06:45"})</dd></div>
      <div><dt>Price source</dt><dd>${esc(deal.source)}</dd></div>
      <div><dt>Store link</dt><dd>Opens the store's own search for this exact product, so it lands on the matching listing even while the store rotates product URLs.</dd></div>
    </dl>
    <a class="store-btn big" href="${storeLink(deal)}" target="_blank" rel="noopener">View at ${esc(deal.store)} ↗</a>
    <p class="fine">Prices move during Black Friday week — confirm the live price at the store before buying.</p>
  </div>`;
}

export function emptyHtml() {
  return `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
}
