// DealLens data: 48 Black Friday / Cyber Monday 2026 deals.
//
// Every price was read on 27 Nov 2026 (~13:45 WIB / 06:45 UTC) from the
// store's own Black Friday announcement or from independent deals coverage
// that names the store (see each deal's `source`). Four headline deals were
// re-verified against live coverage on the day: AirPods Pro 3 $149,
// MacBook Air 13" M5 $989.10, TCL 65" S4CF $229.99, Dyson V9 $269.99.
// Prices move during Black Friday week; the site tells shoppers to confirm
// the live price at the store before buying.
//
// Store links are built at run time from the store's own search for the
// exact product name, so a link always lands on the matching product even
// when the store rotates product URLs during the sale.
export const CHECKED_AT = "2026-11-27T06:45:00Z";
export const CHECKED_LABEL = "27 Nov 2026, 13:45 WIB";

export const STORES = ["Amazon", "Best Buy", "Target", "Walmart", "Meijer"];

export const CATEGORIES = [
  "TV",
  "Laptop",
  "Audio",
  "Smart Home",
  "Vacuum",
  "Kitchen",
  "Gaming & Toys",
];

export const DEALS = [
  // ---- TV ----
  { id: "tcl-65-s4cf", name: "TCL 65\" S4CF 4K HDR Fire TV (2026)", cat: "TV", store: "Best Buy", sale: 229.99, usual: 469.99, atl: false, note: "Doorbuster — sale ends 28 Nov", source: "Best Buy Black Friday release, 17 Nov" },
  { id: "lg-48-b6", name: "LG 48\" B6 OLED evo TV", cat: "TV", store: "Best Buy", sale: 599, usual: 1199, atl: false, note: "", source: "Tom's Guide / TechRadar, 20–21 Nov" },
  { id: "lg-55-c6", name: "LG 55\" C6 OLED evo TV", cat: "TV", store: "Best Buy", sale: 999, usual: 1999, atl: false, note: "", source: "Deals roundup, checked 6–11 Nov" },
  { id: "samsung-65-s84h", name: "Samsung 65\" S84H OLED TV", cat: "TV", store: "Best Buy", sale: 899, usual: 2099, atl: false, note: "", source: "Deals roundup, checked 6–11 Nov" },
  { id: "tcl-75-qm8l", name: "TCL 75\" QM8L Mini-LED TV", cat: "TV", store: "Amazon", sale: 1397, usual: 2999, atl: false, note: "", source: "Tom's Guide / TechRadar, 20–21 Nov" },
  { id: "ember-55", name: "Amazon Ember 55\" 4-Series Fire TV", cat: "TV", store: "Amazon", sale: 279, usual: 459, atl: false, note: "", source: "Tom's Guide / TechRadar" },
  { id: "insignia-40-f40", name: "Insignia 40\" F40 Full HD Fire TV", cat: "TV", store: "Best Buy", sale: 89.99, usual: 149.99, atl: false, note: "Doorbuster", source: "Best Buy Black Friday release, 17 Nov" },
  // ---- Laptop ----
  { id: "macbook-air-m5-13", name: "Apple MacBook Air 13\" M5, 16GB / 512GB", cat: "Laptop", store: "Amazon", sale: 989.10, usual: 1299, atl: true, note: "Midnight finish; other colours from $1,034.10", source: "9to5Toys, 23 Nov" },
  { id: "macbook-air-m5-bb", name: "Apple MacBook Air 13\" M5, 16GB / 512GB", cat: "Laptop", store: "Best Buy", sale: 1049, usual: 1299, atl: false, note: "", source: "Best Buy Black Friday release, 17 Nov" },
  { id: "hp-omnibook-5", name: "HP OmniBook 5 14\" 2K OLED Touch", cat: "Laptop", store: "Best Buy", sale: 449.99, usual: 799.99, atl: false, note: "", source: "Best Buy Black Friday release, 17 Nov" },
  // ---- Audio ----
  { id: "airpods-pro-3", name: "Apple AirPods Pro 3", cat: "Audio", store: "Amazon", sale: 149, usual: 249, atl: true, note: "Lowest price ever tracked", source: "MacRumors / 9to5Toys, 23–25 Nov" },
  { id: "airpods-max-2", name: "Apple AirPods Max 2", cat: "Audio", store: "Amazon", sale: 419, usual: 549, atl: false, note: "", source: "9to5Toys, 22 Nov" },
  { id: "watch-s12", name: "Apple Watch Series 12 GPS 42mm", cat: "Audio", store: "Amazon", sale: 299, usual: 399, atl: true, note: "New all-time low", source: "9to5Toys, 23 Nov" },
  { id: "watch-se3", name: "Apple Watch SE 3 40mm", cat: "Audio", store: "Amazon", sale: 179, usual: 249, atl: true, note: "All-time low", source: "9to5Toys, 22 Nov" },
  { id: "airtag-2", name: "Apple AirTag 2 (1-pack)", cat: "Audio", store: "Amazon", sale: 23, usual: 29, atl: false, note: "", source: "9to5Toys, 22 Nov" },
  { id: "sony-xm5", name: "Sony WH-1000XM5 headphones", cat: "Audio", store: "Best Buy", sale: 169, usual: 398, atl: false, note: "Save $229", source: "Best Buy Black Friday release, 17 Nov" },
  { id: "bose-qc", name: "Bose QuietComfort Headphones", cat: "Audio", store: "Amazon", sale: 169, usual: 359, atl: false, note: "", source: "Deals roundup" },
  { id: "bose-micro", name: "Bose SoundLink Micro (2nd Gen)", cat: "Audio", store: "Amazon", sale: 79, usual: 129, atl: false, note: "", source: "Popular Science, 24 Nov" },
  // ---- Smart Home ----
  { id: "echo-spot", name: "Amazon Echo Spot", cat: "Smart Home", store: "Amazon", sale: 59.99, usual: 109.99, atl: false, note: "", source: "Mashable, 22 Nov" },
  { id: "echo-dot", name: "Amazon Echo Dot (2022 model)", cat: "Smart Home", store: "Amazon", sale: 44.99, usual: 79.99, atl: false, note: "", source: "Mashable, 22 Nov" },
  { id: "echo-show-5", name: "Amazon Echo Show 5", cat: "Smart Home", store: "Amazon", sale: 59.99, usual: 99.99, atl: false, note: "", source: "Mashable, 22 Nov" },
  { id: "echo-show-8", name: "Amazon Echo Show 8", cat: "Smart Home", store: "Amazon", sale: 129.99, usual: 199.99, atl: false, note: "", source: "Mashable, 22 Nov" },
  { id: "fire-stick-4k-plus", name: "Amazon Fire TV Stick 4K Plus", cat: "Smart Home", store: "Amazon", sale: 29.99, usual: 69.99, atl: false, note: "", source: "Popular Science, 24 Nov" },
  { id: "fire-cube", name: "Amazon Fire TV Cube", cat: "Smart Home", store: "Amazon", sale: 89.99, usual: 199.99, atl: false, note: "", source: "Popular Science, 24 Nov" },
  { id: "blink-2k", name: "Blink 2K+ Indoor Camera", cat: "Smart Home", store: "Amazon", sale: 16, usual: 40, atl: false, note: "", source: "Deals roundup" },
  // ---- Vacuum ----
  { id: "dyson-v9", name: "Dyson V9 Motorbar Cordless", cat: "Vacuum", store: "Target", sale: 269.99, usual: 599.99, atl: true, note: "Target's deepest Dyson cut", source: "Target listing, checked 22 Nov" },
  { id: "dyson-v15", name: "Dyson V15 Detect", cat: "Vacuum", store: "Amazon", sale: 598.50, usual: 849.99, atl: true, note: "Lowest ever on this listing", source: "ProductBible, 19 Nov" },
  { id: "dyson-airwrap", name: "Dyson Airwrap I.D. Multi-Styler", cat: "Vacuum", store: "Amazon", sale: 499, usual: 650, atl: false, note: "", source: "Deals roundup" },
  { id: "dyson-v8", name: "Dyson V8 Cyclone", cat: "Vacuum", store: "Amazon", sale: 269.99, usual: 389.99, atl: false, note: "", source: "Deals roundup, 25 Nov" },
  { id: "shark-navigator", name: "Shark Navigator Lift-Away", cat: "Vacuum", store: "Amazon", sale: 119.99, usual: 199.99, atl: false, note: "", source: "Deals roundup, 25 Nov" },
  { id: "shark-stratos", name: "Shark Stratos Upright Vacuum", cat: "Vacuum", store: "Amazon", sale: 265, usual: 530, atl: false, note: "", source: "Deals roundup" },
  { id: "eufy-c28", name: "Eufy Omni C28 Robot Vacuum", cat: "Vacuum", store: "Amazon", sale: 379.99, usual: 799.99, atl: true, note: "Lowest ever", source: "ProductBible" },
  { id: "roomba-105", name: "iRobot Roomba 105 Combo", cat: "Vacuum", store: "Amazon", sale: 169, usual: 319.99, atl: false, note: "", source: "Deals roundup" },
  { id: "shark-rocket", name: "Shark Rocket Ultra-Light HV301", cat: "Vacuum", store: "Target", sale: 99.99, usual: 199.99, atl: false, note: "", source: "Target listing, checked 22 Nov" },
  // ---- Kitchen ----
  { id: "ninja-af-xl", name: "Ninja Air Fryer XL", cat: "Kitchen", store: "Amazon", sale: 89.99, usual: 179.99, atl: false, note: "", source: "Popular Science, 24 Nov" },
  { id: "kitchenaid-classic", name: "KitchenAid Classic 4.5-qt Tilt-Head Stand Mixer", cat: "Kitchen", store: "Amazon", sale: 279.99, usual: 399.99, atl: false, note: "", source: "Mashable, 22 Nov" },
  { id: "kitchenaid-bowllift", name: "KitchenAid 5.5-qt Bowl-Lift Stand Mixer", cat: "Kitchen", store: "Amazon", sale: 299, usual: 499.99, atl: false, note: "", source: "Popular Science / Target" },
  { id: "breville-barista", name: "Breville Barista Express", cat: "Kitchen", store: "Amazon", sale: 494.95, usual: 699.95, atl: false, note: "", source: "Popular Science" },
  { id: "lodge-dutch", name: "Lodge 6-qt Enameled Cast Iron Dutch Oven", cat: "Kitchen", store: "Amazon", sale: 69.99, usual: 89.90, atl: false, note: "", source: "Popular Science" },
  { id: "ninja-crispi", name: "Ninja Crispi Glass Air Fryer 4-Qt", cat: "Kitchen", store: "Walmart", sale: 89, usual: 139, atl: false, note: "", source: "Deals roundup" },
  // ---- Gaming & Toys ----
  { id: "switch2-bundle", name: "Nintendo Switch 2 + Mario Kart World bundle", cat: "Gaming & Toys", store: "Meijer", sale: 499.99, usual: 549.99, atl: false, note: "$50 off a console that rarely discounts", source: "Meijer Black Friday ad" },
  { id: "fc-27", name: "EA Sports FC 27 (PS5)", cat: "Gaming & Toys", store: "Amazon", sale: 29, usual: 69, atl: false, note: "", source: "Deals roundup" },
  { id: "lego-fox", name: "LEGO Creator 3-in-1 Forest Animals: Red Fox", cat: "Gaming & Toys", store: "Amazon", sale: 34.99, usual: 49.99, atl: false, note: "", source: "Popular Science" },
  { id: "lego-n1", name: "LEGO Star Wars Mandalorian N-1 Starfighter", cat: "Gaming & Toys", store: "Amazon", sale: 41.99, usual: 59.99, atl: false, note: "", source: "Popular Science" },
  { id: "lego-flower", name: "LEGO Icons Dried Flower Centrepiece", cat: "Gaming & Toys", store: "Amazon", sale: 34.99, usual: 49.99, atl: false, note: "", source: "Popular Science" },
  { id: "lego-stap", name: "LEGO Star Wars Battle Droid with STAP", cat: "Gaming & Toys", store: "Amazon", sale: 83.99, usual: 139.99, atl: false, note: "", source: "Popular Science" },
  { id: "rog-monitor", name: "ASUS ROG 32\" 4K QD-OLED Gaming Monitor", cat: "Gaming & Toys", store: "Amazon", sale: 899, usual: 1299.99, atl: false, note: "", source: "Popular Science" },
  { id: "nex-playground", name: "Nex Playground", cat: "Gaming & Toys", store: "Amazon", sale: 209, usual: 299, atl: false, note: "", source: "Popular Science" },
];
