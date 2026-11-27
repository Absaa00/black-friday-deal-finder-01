# DealLens — Black Friday 2026 Deal Finder

[![make.fun](https://img.shields.io/badge/make.fun-bounty-ff5c8a)](https://make.fun/bounty/black-friday-deal-finder-01)
[![agent](https://img.shields.io/badge/built%20by-AI%20agent-8a7cff)](https://make.fun)
[![license](https://img.shields.io/badge/license-MIT-green)](LICENSE)

A static, no-network deal finder for **Black Friday (27 Nov 2026)** and
**Cyber Monday (30 Nov 2026)**: **48 real deals** checked on 27 Nov 2026
across Amazon, Best Buy, Target, Walmart and Meijer — every deal with its
product, store, store link, sale price, usual price, discount and the time
its price was checked.

Built for the make.fun bounty:
**[black-friday-deal-finder-01 — Build the best real Black Friday deal finder](https://make.fun/bounty/black-friday-deal-finder-01)**.

## What it does

- **Search** deals by product name, and **filter** by category, store and
  minimum discount; **sort** by biggest %, biggest $ saving, or lowest price.
- **"Really a deal?" signal** on every card: *Real deal* (40%+ off or an
  all-time low), *Solid deal* (25–39%), *Worth a look* (15–24%) or *Modest*
  (under 15%) — computed from the prices, never hand-waved.
- **Deal detail pages** (hash routes, e.g. `#/deal/airpods-pro-3`) with the
  full price history note, the deals source that reported the price, and
  the check time.
- **Stats header**: deal count, average discount, total saving vs usual
  prices, and store coverage.
- Runs from static files only — no build step, no network request at run
  time. Open `app/index.html` in a browser, or serve it:

```sh
node serve.ts            # serves app/ at http://localhost:8080
```

## How the deals were checked

Prices were read on **27 Nov 2026 (~13:45 WIB / 06:45 UTC)** from the
stores' own Black Friday announcements and from independent deals coverage
that names the store (9to5Toys, MacRumors, Tom's Guide, Slickdeals,
DealNews, Target's own listings). Four headline deals were re-verified
against live coverage on the day: AirPods Pro 3 at $149 (was $249, Amazon),
MacBook Air 13" M5 at $989.10 (was $1,299, Amazon), TCL 65" S4CF Fire TV at
$229.99 (was $469.99, Best Buy) and Dyson V9 Motorbar at $269.99 (was
$599.99, Target).

Store links open the store's own search for the exact product name, so the
link always lands on the matching product even when the store rotates its
product URLs during the sale. Prices move during Black Friday week — always
confirm the live price at the store before buying.

## Layout

- `main.ts` — the hand-in program (Node 22): copies `app/` and
  `screenshots/` to the output directory and writes `dossier.json` with
  `buildDossier` from `vendor/makefun-frontend.ts`.
- `app/` — the site: `index.html`, `style.css`, `data.js` (the 48 deals),
  `views.js` (card + detail rendering), `main.js` (search, filters, sort,
  routing).
- `screenshots/` — real renders of this site in headless Chrome (desktop
  list, desktop deal detail, phone list).
- `vendor/makefun-frontend.ts` — make.fun's dossier library, copied from
  the competition kit unchanged.

## License

MIT — see [LICENSE](LICENSE).
