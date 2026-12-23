(() => {
"use strict";

// World outline: Natural Earth 1:110m via world-atlas@2.0.2 (TopoJSON), loaded by world-110m.js.
const WORLD = window.CHRONOGLOBE_WORLD;

const PLACES_RAW = [
  "London, United Kingdom|51.507|-0.128", "Paris, France|48.857|2.352", "Rome, Italy|41.893|12.483", "Athens, Greece|37.984|23.728",
  "Istanbul (Constantinople), Turkey|41.008|28.978", "Berlin, Germany|52.520|13.405", "Vienna, Austria|48.208|16.373", "Madrid, Spain|40.417|-3.704",
  "Lisbon, Portugal|38.722|-9.139", "Moscow, Russia|55.756|37.617", "St Petersburg, Russia|59.939|30.316", "Warsaw, Poland|52.230|21.012",
  "Prague, Czechia|50.076|14.438", "Budapest, Hungary|47.498|19.040", "Amsterdam, Netherlands|52.370|4.895", "Brussels, Belgium|50.850|4.352",
  "Waterloo, Belgium|50.680|4.412", "Battle (Hastings), England|50.912|0.487", "Runnymede, England|51.444|-0.565", "Edinburgh, Scotland|55.953|-3.188",
  "Dublin, Ireland|53.350|-6.260", "Stonehenge, England|51.179|-1.826", "Omaha Beach, Normandy, France|49.369|-0.873", "Versailles, France|48.805|2.120",
  "Venice, Italy|45.441|12.316", "Florence, Italy|43.770|11.256", "Pompeii, Italy|40.749|14.485", "Ravenna, Italy|44.418|12.204",
  "Vatican City|41.902|12.453", "Naples, Italy|40.852|14.268", "Pisa, Italy|43.723|10.397", "Syracuse, Sicily|37.075|15.286",
  "Olympia, Greece|37.638|21.630", "Marathon, Greece|38.118|23.978", "Sparta, Greece|37.074|22.430", "Knossos, Crete|35.298|25.163",
  "Troy (Hisarlik), Turkey|39.957|26.239", "Gallipoli, Turkey|40.246|26.277", "Ankara, Turkey|39.933|32.860", "Sarajevo, Bosnia and Herzegovina|43.856|18.413",
  "Auschwitz, Poland|50.027|19.204", "Gdańsk, Poland|54.352|18.646", "Stalingrad (Volgograd), Russia|48.708|44.513", "Kyiv, Ukraine|50.450|30.524",
  "Chernobyl, Ukraine|51.389|30.099", "Wittenberg, Germany|51.866|12.646", "Mainz, Germany|49.993|8.247", "Munich, Germany|48.137|11.575",
  "Nuremberg, Germany|49.452|11.077", "Geneva, Switzerland|46.204|6.143", "Stockholm, Sweden|59.329|18.069", "Oslo, Norway|59.914|10.752",
  "Copenhagen, Denmark|55.676|12.568", "Reykjavík, Iceland|64.147|-21.942", "Agincourt, France|50.463|2.141", "Cape Trafalgar, Spain|36.183|-6.033",
  "Granada, Spain|37.177|-3.599", "Córdoba, Spain|37.888|-4.779", "Seville, Spain|37.389|-5.984", "Barcelona, Spain|41.387|2.170",
  "Lindisfarne, England|55.669|-1.801", "Canterbury, England|51.280|1.079", "Oxford, England|51.752|-1.258", "Cambridge, England|52.205|0.119",
  "Dunkirk, France|51.034|2.377", "Verdun, France|49.160|5.384", "The Somme (Thiepval), France|50.051|2.686", "Ypres, Belgium|50.851|2.886",
  "Jerusalem|31.778|35.235", "Mecca, Saudi Arabia|21.423|39.826", "Medina, Saudi Arabia|24.468|39.614", "Riyadh, Saudi Arabia|24.713|46.675",
  "Baghdad, Iraq|33.315|44.366", "Babylon, Iraq|32.536|44.421", "Ur, Iraq|30.963|46.103", "Nineveh (Mosul), Iraq|36.359|43.153",
  "Persepolis, Iran|29.935|52.891", "Tehran, Iran|35.689|51.389", "Damascus, Syria|33.513|36.292", "Beirut, Lebanon|33.894|35.502",
  "Petra, Jordan|30.328|35.444", "Dubai, UAE|25.205|55.271", "Kabul, Afghanistan|34.555|69.207", "Cairo, Egypt|30.044|31.236",
  "Giza, Egypt|29.979|31.134", "Alexandria, Egypt|31.200|29.918", "Luxor (Thebes), Egypt|25.687|32.640", "Valley of the Kings, Egypt|25.740|32.601",
  "Suez, Egypt|29.967|32.550", "El Alamein, Egypt|30.830|28.955", "Carthage, Tunisia|36.853|10.323", "Tripoli, Libya|32.887|13.191",
  "Marrakesh, Morocco|31.629|-7.981", "Fez, Morocco|34.033|-5.000", "Timbuktu, Mali|16.766|-3.003", "Dakar, Senegal|14.716|-17.467",
  "Gorée Island, Senegal|14.667|-17.398", "Accra, Ghana|5.604|-0.187", "Lagos, Nigeria|6.524|3.379", "Kinshasa, DR Congo|-4.441|15.266",
  "Khartoum, Sudan|15.501|32.560", "Aksum, Ethiopia|14.121|38.723", "Lalibela, Ethiopia|12.032|39.047", "Addis Ababa, Ethiopia|9.030|38.740",
  "Nairobi, Kenya|-1.292|36.822", "Zanzibar, Tanzania|-6.165|39.202", "Kigali, Rwanda|-1.944|30.062", "Great Zimbabwe, Zimbabwe|-20.271|30.934",
  "Johannesburg, South Africa|-26.204|28.047", "Soweto, South Africa|-26.268|27.858", "Pretoria, South Africa|-25.747|28.229", "Isandlwana, South Africa|-28.359|30.652",
  "Cape Town, South Africa|-33.925|18.424", "Robben Island, South Africa|-33.807|18.371", "Paarl, South Africa|-33.800|18.970",
  "Beijing, China|39.904|116.407", "Xi'an, China|34.341|108.940", "Xianyang, China|34.330|108.710", "Shanghai, China|31.230|121.474",
  "Nanjing, China|32.060|118.797", "Wuhan, China|30.593|114.305", "Hong Kong|22.320|114.170", "Guangzhou, China|23.129|113.264",
  "Lhasa, Tibet|29.652|91.172", "Tangshan, China|39.630|118.180", "Tokyo, Japan|35.676|139.650", "Kyoto, Japan|35.012|135.768",
  "Osaka, Japan|34.694|135.502", "Hiroshima, Japan|34.395|132.454", "Nagasaki, Japan|32.750|129.878", "Fukushima Daiichi, Japan|37.421|141.033",
  "Seoul, South Korea|37.566|126.978", "Pyongyang, North Korea|39.039|125.763", "Taipei, Taiwan|25.033|121.565", "Manila, Philippines|14.599|120.984",
  "Hanoi, Vietnam|21.028|105.834", "Ho Chi Minh City (Saigon), Vietnam|10.823|106.630", "Dien Bien Phu, Vietnam|21.386|103.017", "Angkor Wat, Cambodia|13.412|103.867",
  "Phnom Penh, Cambodia|11.556|104.928", "Bangkok, Thailand|13.756|100.502", "Ayutthaya, Thailand|14.355|100.568", "Yangon, Myanmar|16.840|96.173",
  "Bagan, Myanmar|21.172|94.860", "Singapore|1.352|103.820", "Jakarta, Indonesia|-6.208|106.846", "Krakatoa, Indonesia|-6.102|105.423",
  "Borobudur, Indonesia|-7.608|110.204", "Banda Aceh, Indonesia|5.548|95.324", "Delhi, India|28.614|77.209", "Agra, India|27.175|78.042",
  "Mumbai, India|19.076|72.878", "Kolkata, India|22.573|88.364", "Chennai, India|13.083|80.270", "Varanasi, India|25.318|82.974",
  "Amritsar, India|31.634|74.872", "Bodh Gaya, India|24.696|84.991", "Bhopal, India|23.260|77.413", "Kathmandu, Nepal|27.717|85.324",
  "Mount Everest|27.988|86.925", "Lahore, Pakistan|31.549|74.344", "Karachi, Pakistan|24.861|67.010", "Mohenjo-daro, Pakistan|27.329|68.139",
  "Dhaka, Bangladesh|23.810|90.413", "Samarkand, Uzbekistan|39.654|66.976", "Bukhara, Uzbekistan|39.775|64.429", "Tashkent, Uzbekistan|41.299|69.240",
  "Karakorum, Mongolia|47.197|102.830", "Ulaanbaatar, Mongolia|47.886|106.906", "Baikonur, Kazakhstan|45.965|63.305",
  "Sydney, Australia|-33.857|151.215", "Canberra, Australia|-35.281|149.130", "Melbourne, Australia|-37.814|144.963", "Uluru, Australia|-25.345|131.036",
  "Auckland, New Zealand|-36.848|174.763", "Wellington, New Zealand|-41.287|174.776", "Waitangi, New Zealand|-35.268|174.081", "Honolulu, Hawaii|21.307|-157.858",
  "Pearl Harbor, Hawaii|21.365|-157.950", "Midway Atoll|28.207|-177.379", "Easter Island (Rapa Nui)|-27.113|-109.350", "Tahiti|-17.651|-149.426",
  "Guadalcanal, Solomon Islands|-9.433|159.950", "Iwo Jima, Japan|24.780|141.320", "Bikini Atoll|11.583|165.383",
  "Washington, D.C., USA|38.907|-77.037", "New York, USA|40.713|-74.006", "Philadelphia, USA|39.952|-75.165", "Boston, USA|42.360|-71.059",
  "Lexington, USA|42.447|-71.225", "Jamestown, USA|37.209|-76.777", "Plymouth, Massachusetts, USA|41.958|-70.667", "Gettysburg, USA|39.831|-77.231",
  "Yorktown, USA|37.239|-76.509", "Appomattox, USA|37.377|-78.797", "Chicago, USA|41.878|-87.630", "Detroit, USA|42.331|-83.046",
  "Dallas, USA|32.777|-96.797", "Memphis, USA|35.149|-90.049", "Selma, USA|32.407|-87.021", "Montgomery, USA|32.377|-86.300",
  "Atlanta, USA|33.749|-84.388", "New Orleans, USA|29.951|-90.072", "Kitty Hawk, USA|36.014|-75.668", "Cape Canaveral, USA|28.608|-80.604",
  "Houston, USA|29.760|-95.370", "Los Alamos, USA|35.881|-106.299", "Trinity Site, USA|33.677|-106.475", "The Alamo, San Antonio, USA|29.426|-98.486",
  "San Francisco, USA|37.775|-122.419", "Los Angeles, USA|34.052|-118.244", "Seattle, USA|47.606|-122.332", "Little Bighorn, USA|45.570|-107.427",
  "Promontory Summit, USA|41.618|-112.551", "Wounded Knee, USA|43.142|-102.365", "Mount St. Helens, USA|46.191|-122.194", "Woodstock (Bethel), USA|41.701|-74.880",
  "Ottawa, Canada|45.421|-75.697", "Québec City, Canada|46.813|-71.208", "Montréal, Canada|45.502|-73.567", "Toronto, Canada|43.653|-79.383",
  "Halifax, Canada|44.649|-63.575", "Dawson City (Klondike), Canada|64.060|-139.432", "L'Anse aux Meadows, Canada|51.596|-55.533",
  "Mexico City (Tenochtitlan), Mexico|19.433|-99.133", "Teotihuacan, Mexico|19.692|-98.844", "Chichén Itzá, Mexico|20.684|-88.568", "Tikal, Guatemala|17.222|-89.623",
  "Havana, Cuba|23.113|-82.366", "Bay of Pigs (Playa Girón), Cuba|22.068|-81.032", "San Salvador Island, Bahamas|24.050|-74.500", "Port-au-Prince, Haiti|18.594|-72.307",
  "Port Royal, Jamaica|17.937|-76.841", "Panama Canal|9.080|-79.680", "Bogotá, Colombia|4.711|-74.072", "Caracas, Venezuela|10.481|-66.904",
  "Quito, Ecuador|-0.181|-78.468", "Galápagos Islands|-0.954|-90.966", "Lima, Peru|-12.046|-77.043", "Cusco, Peru|-13.532|-71.968",
  "Machu Picchu, Peru|-13.163|-72.545", "La Paz, Bolivia|-16.490|-68.119", "Potosí, Bolivia|-19.589|-65.753", "Santiago, Chile|-33.449|-70.669",
  "Buenos Aires, Argentina|-34.604|-58.382", "Montevideo, Uruguay|-34.901|-56.164", "Rio de Janeiro, Brazil|-22.907|-43.173", "São Paulo, Brazil|-23.551|-46.633",
  "Brasília, Brazil|-15.794|-47.882", "Manaus, Brazil|-3.119|-60.022", "Stanley, Falkland Islands|-51.697|-57.851",
  "Titanic wreck site, North Atlantic|41.726|-49.948", "North Pole|90|0", "South Pole|-90|0", "McMurdo Station, Antarctica|-77.846|166.676"
];

const CATEGORIES = [
  ["conflict", "Conflict & war"], ["politics", "Politics & law"], ["science", "Science & invention"],
  ["culture", "Culture & religion"], ["exploration", "Exploration"], ["disaster", "Disaster & nature"], ["other", "Other"]
];
const CAT_LABEL = Object.fromEntries(CATEGORIES);
const ERAS = [
  [-Infinity, -3299, "Prehistory"], [-3299, -1199, "Bronze Age"], [-1199, -499, "Iron Age"], [-499, 476, "Classical antiquity"],
  [476, 1492, "Middle Ages"], [1492, 1789, "Early modern"], [1789, 1945, "Modern"], [1945, Infinity, "Contemporary"]
];
const NOW_YEAR = new Date().getFullYear();
const FONT_BODY = '"Instrument Sans", system-ui, -apple-system, "Segoe UI", sans-serif';
const FONT_MONO = '"IBM Plex Mono", ui-monospace, Menlo, monospace';
const TAU = Math.PI * 2, HALF_PI = Math.PI / 2;
const PREFS_KEY = "chronoglobe:prefs:v1";
const LOCAL_KEY = "chronoglobe:events:v1";

const $ = (s) => document.querySelector(s);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const narrow = window.matchMedia("(max-width: 900px)");

function h(tag, attrs, ...kids) {
  const n = document.createElement(tag);
  if (attrs) for (const [k, v] of Object.entries(attrs)) {
    if (v == null || v === false) continue;
    if (k === "class") n.className = v;
    else if (k === "text") n.textContent = v;
    else if (k.startsWith("on") && typeof v === "function") n.addEventListener(k.slice(2), v);
    else n.setAttribute(k, v === true ? "" : String(v));
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) n.append(kid instanceof Node ? kid : document.createTextNode(String(kid)));
  return n;
}
function lsGet(k) { try { return window.localStorage.getItem(k); } catch (_) { return null; } }
function lsSet(k, v) { try { window.localStorage.setItem(k, v); return true; } catch (_) { return false; } }

// ---------- years (astronomical numbering internally: 1 BC = 0, 44 BC = -43)
function toDisplay(y) { return y <= 0 ? { n: 1 - y, era: "BC" } : { n: y, era: "AD" }; }
function fromDisplay(n, era) { return era === "BC" ? 1 - n : n; }
function fmtYear(y) { if (y <= 0) return `${1 - y} BC`; if (y < 1000) return `AD ${y}`; return String(y); }
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTH_DAYS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
// "29 May 1453", "March 44 BC", "1969"
function fmtDate(e) {
  if (!e.month) return fmtYear(e.year);
  const y = e.year <= 0 ? `${1 - e.year} BC` : e.year < 1000 ? `AD ${e.year}` : String(e.year);
  return `${e.day ? e.day + " " : ""}${MONTHS[e.month - 1]} ${y}`;
}
function fmtDayMonth(e) { return e.month ? `${e.day ? e.day + " " : ""}${MONTHS[e.month - 1].slice(0, 3)}` : ""; }
const dateOrder = (a, b) => a.year - b.year || (a.month || 0) - (b.month || 0) || (a.day || 0) - (b.day || 0);
function parseYear(str, era) {
  const s = String(str || "").trim().toUpperCase().replace(/,/g, "").replace(/\s+/g, " ");
  if (!s) return null;
  const m = s.match(/^(?:C(?:A|IRCA)?\.? ?)?(AD|CE)? ?(-)? ?(\d{1,5}) ?(BCE|BC|AD|CE)?$/);
  if (!m) return NaN;
  let n = parseInt(m[3], 10);
  if (n === 0) n = 1;
  const e = m[4] ? (m[4][0] === "B" ? "BC" : "AD") : m[1] ? "AD" : m[2] ? "BC" : (era || "AD");
  return fromDisplay(n, e);
}
function ordinal(n) { const s = ["th", "st", "nd", "rd"], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); }
function periodLabel(y) {
  if (y >= 1) return `${ordinal(Math.ceil(y / 100))} century`;
  const b = 1 - y;
  if (b > 1000) return `${ordinal(Math.ceil(b / 1000))} millennium BC`;
  return `${ordinal(Math.ceil(b / 100))} century BC`;
}
function periodKey(y) { if (y >= 1) return "c" + Math.ceil(y / 100); const b = 1 - y; return b > 1000 ? "m" + Math.ceil(b / 1000) : "b" + Math.ceil(b / 100); }
function yrsWord(n, word) { return `${n} ${word}${n === 1 ? "" : "s"}`; }
function yrs(n) { return `${n} year${n === 1 ? "" : "s"}`; }
function yearsAgo(y) { const n = NOW_YEAR - y; return n > 0 ? `(${n.toLocaleString("en")} years ago)` : n === 0 ? "(this year)" : ""; }
function fmtCoord(lat, lng) {
  return `${Math.abs(lat).toFixed(2)}° ${lat >= 0 ? "N" : "S"}, ${Math.abs(lng).toFixed(2)}° ${lng >= 0 ? "E" : "W"}`;
}

// ---------- places
const PLACES = PLACES_RAW.map((s) => { const [name, lat, lng] = s.split("|"); return { name, lat: +lat, lng: +lng }; });
const COUNTRIES = topojson.feature(WORLD, WORLD.objects.countries).features.map((f) => {
  if (!f.geometry) return null;
  let target = f;
  if (f.geometry.type === "MultiPolygon") {
    let best = null, bestA = -1;
    for (const coords of f.geometry.coordinates) {
      const g = { type: "Polygon", coordinates: coords }, a = d3.geoArea(g);
      if (a > bestA) { bestA = a; best = g; }
    }
    target = best;
  }
  const [lng, lat] = d3.geoCentroid(target);
  return { name: f.properties.name, lat, lng, feature: f };
}).filter(Boolean);
const PLACE_INDEX = new Map();
for (const c of COUNTRIES) PLACE_INDEX.set(c.name.toLowerCase(), c);
for (const p of PLACES) PLACE_INDEX.set(p.name.toLowerCase(), p);
function describeLocation(lng, lat) {
  let best = null, bd = Infinity;
  for (const p of PLACES) { const d = d3.geoDistance([lng, lat], [p.lng, p.lat]); if (d < bd) { bd = d; best = p; } }
  if (best && bd * 6371 < 45) return best.name;
  const c = COUNTRIES.find((c) => d3.geoContains(c.feature, [lng, lat]));
  return c ? c.name : "";
}

// ---------- state
const state = {
  events: [], loaded: false, store: "connecting",
  year: 1900, tol: 5, scale: "recent", locked: false, scrubbing: false, playing: false,
  tab: "now", view: "list", selectedId: null,
  query: "", cat: "",
  editingId: null, draft: null, placeAuto: true,
  restored: false,
};
let matchList = [], matchMap = new Map();
const prefs = (() => { try { return JSON.parse(lsGet(PREFS_KEY) || "{}") || {}; } catch (_) { return {}; } })();
if ([0, 1, 5, 10, 25, 50, 100].includes(prefs.tol)) state.tol = prefs.tol;
if (prefs.scale === "even" || prefs.scale === "recent") state.scale = prefs.scale;
if (typeof prefs.locked === "boolean") state.locked = prefs.locked;
else if (prefs.follow === false) state.locked = true;
function savePrefs() { lsSet(PREFS_KEY, JSON.stringify({ tol: state.tol, scale: state.scale, locked: state.locked })); }

function normEvent(id, d) {
  if (!d || typeof d !== "object" || typeof id !== "string") return null;
  const year = Number(d.year), lat = Number(d.lat), lng = Number(d.lng);
  if (!Number.isFinite(year) || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (year < -99998 || year > NOW_YEAR) return null;
  const month = Number.isInteger(d.month) && d.month >= 1 && d.month <= 12 ? d.month : null;
  const day = month && Number.isInteger(d.day) && d.day >= 1 && d.day <= MONTH_DAYS[month - 1] ? d.day : null;
  return {
    id, title: String(d.title || "Untitled event").slice(0, 200), year: Math.round(year), month, day,
    place: String(d.place || "").slice(0, 120), lat: clamp(lat, -90, 90), lng: clamp(lng, -180, 180),
    category: CAT_LABEL[d.category] ? d.category : "", description: String(d.description || "").slice(0, 4000),
    example: d.example === true, createdAt: Number(d.createdAt) || 0, updatedAt: Number(d.updatedAt) || 0,
  };
}
const byId = (id) => state.events.find((e) => e.id === id) || null;
// events that drop out of the time window fade on the globe instead of vanishing
const FADE_MS = 2000;
const afterglow = new Map(); // id -> { s: strength when it left, t: when it left }
const litAt = new Map();     // id -> when it entered the window, for the flash
function recompute() {
  const before = matchMap;
  matchList = state.events.map((e) => ({ e, d: Math.abs(e.year - state.year) })).filter((m) => m.d <= state.tol)
    .sort((a, b) => a.d - b.d || dateOrder(a.e, b.e));
  matchMap = new Map(matchList.map((m) => [m.e.id, m.d]));
  const now = performance.now();
  for (const [id, d] of before) if (!matchMap.has(id) && byId(id)) afterglow.set(id, { s: strength(d), t: now });
  for (const id of before.keys()) if (!matchMap.has(id)) litAt.delete(id);
  for (const id of matchMap.keys()) { afterglow.delete(id); if (!before.has(id)) litAt.set(id, now); }
}
// 1 while lit, easing to 0 over FADE_MS after leaving the window
function glowOf(id, now) {
  const g = afterglow.get(id);
  if (!g) return 0;
  const k = Math.min(0.999, 1 - (now - g.t) / FADE_MS);
  if (k <= 0) { afterglow.delete(id); return 0; }
  return k * k * (3 - 2 * k);
}
function strength(d) { return 1 - d / (state.tol + 1); }

// ---------- theme colors for canvas
const C = {};
const TOKENS = {
  ink: "--ink", ink2: "--ink-2", muted: "--muted", line: "--line", line2: "--line-2",
  sand: "--sand", sandWash: "--sand-wash", rose: "--rose", sage: "--sage", flashCore: "--flash-core", glow: "--glow", glowEdge: "--glow-edge", oceanHi: "--ocean-hi", oceanLo: "--ocean-lo", land: "--land", landEdge: "--land-edge", grat: "--grat",
  dot: "--dot", halo: "--halo", shade: "--shade", atmo: "--atmo", band: "--band", panel: "--panel",
};
function readColors() {
  const cs = getComputedStyle(document.documentElement);
  for (const [k, v] of Object.entries(TOKENS)) C[k] = cs.getPropertyValue(v).trim() || "#888";
}
readColors();

// ======================================================================
// Globe
// ======================================================================
// ======================================================================
// Historical borders: snapshots from historical-basemaps (GPL-3.0), one per period,
// simplified into borders/<year>.json and loaded only when the timeline reaches them.
// Dataset years count BC as negative (-500 = 500 BC); here that is astronomical -499.
// ======================================================================
const history = (() => {
  let years = null, current = null, wanted = null;
  const cache = new Map();
  const polities = new Map();
  function list() {
    if (!years) years = fetch("borders/years.json").then((r) => r.json())
      .then((a) => a.map((y) => ({ file: y, year: y < 0 ? y + 1 : y })))
      .catch(() => []);   // opened from disk: keep today's borders
    return years;
  }
  // keep only real, named states: each map also has a nameless "everywhere else" shape, merged
  // during processing into one broken outline that covers the whole globe and would get shaded
  function usable(fc) {
    for (const f of fc.features) if (d3.geoArea(f) > TAU) rewind(f);
    return fc.features.filter((f) => f.properties && f.properties.NAME && d3.geoArea(f) <= TAU);
  }
  function rewind(f) {
    const g = f.geometry;
    if (g.type === "Polygon") g.coordinates.forEach((r) => r.reverse());
    else if (g.type === "MultiPolygon") g.coordinates.forEach((p) => p.forEach((r) => r.reverse()));
  }
  function load(s) {
    if (!cache.has(s.file)) {
      cache.set(s.file, fetch(`borders/${s.file}.json`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then((t) => {
          // a few shapes come wound inside-out, which d3 reads as "everything but this"
          const features = usable(topojson.feature(t, t.objects.borders));
          // only lines shared by two states: each map's own rough coastline would double the real one
          return { year: s.year, file: s.file, features, mesh: topojson.mesh(t, t.objects.borders, (a, b) => a !== b) };
        })
        .catch(() => { cache.delete(s.file); return null; }));
    }
    return cache.get(s.file);
  }
  // the same snapshot in more detail (borders/detail/, simplified less), for when the globe is zoomed in
  const details = new Map(), detailLoads = new Map();
  function loadDetailFor(snap) {
    if (!detailLoads.has(snap.file)) {
      detailLoads.set(snap.file, fetch(`borders/detail/${snap.file}.json`).then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
        .then((t) => {
          const features = usable(topojson.feature(t, t.objects.borders));
          const d = { features, mesh: topojson.mesh(t, t.objects.borders, (a, b) => a !== b), byName: new Map(features.map((f) => [f.properties.NAME, f])) };
          details.set(snap.file, d);
          return d;
        })
        .catch(() => { detailLoads.delete(snap.file); return null; }));
    }
    return detailLoads.get(snap.file);
  }
  function detailFor(snap) {
    if (!details.has(snap.file)) loadDetailFor(snap).then((d) => { if (d) globe.request(); });
    return details.get(snap.file) || null;
  }
  // the snapshot nearest the given year
  async function forYear(y) {
    const ys = await list();
    if (!ys.length) return null;
    return load(ys.reduce((b, s) => (Math.abs(s.year - y) < Math.abs(b.year - y) ? s : b)));
  }
  // keep the globe's borders on the snapshot nearest the slider
  async function follow(y) {
    wanted = y;
    const snap = await forYear(y);
    if (wanted !== y || !snap || snap === current) return;
    // keep the current borders up until the new map's detailed set has arrived,
    // so the globe never flashes the simpler version
    await loadDetailFor(snap);
    if (wanted !== y) return;
    current = snap;
    globe.request();
    renderBordersNote();
  }
  // the polity a point fell in; coasts and straits are simplified, so look up to ~60 km around it
  function polityAt(snap, lng, lat) {
    // the detailed shapes follow coasts far better, so use them once they're loaded
    const d = details.get(snap.file);
    const key = `${snap.year}:${d ? "d" : "c"}:${lng}:${lat}`;
    if (polities.has(key)) return polities.get(key);
    const shapes = d ? d.features : snap.features;
    const inside = (p) => shapes.find((f) => d3.geoContains(f, p));
    let f = inside([lng, lat]);
    const k = 1 / Math.max(0.2, Math.cos((lat * Math.PI) / 180));
    for (let r = 0.15; !f && r <= 0.61; r += 0.15) {
      for (let a = 0; a < 360 && !f; a += 30) f = inside([lng + r * k * Math.cos((a * Math.PI) / 180), lat + r * Math.sin((a * Math.PI) / 180)]);
    }
    polities.set(key, f || null);
    return f || null;
  }
  return { follow, forYear, polityAt, detailFor, loadDetailFor, get current() { return current; } };
})();

const globe = (() => {
  const wrap = $("#globeWrap"), canvas = $("#globe"), ctx = canvas.getContext("2d");
  let W = 1, H = 1, R = 100, dpr = 1;
  const rot = [-18, -28, 0];
  let zoom = 1;
  const proj = d3.geoOrthographic().clipAngle(90).precision(0.35);
  const path = d3.geoPath(proj, ctx);
  const SPHERE = { type: "Sphere" };
  const GRAT = d3.geoGraticule().step([15, 15])();
  const LAND = topojson.feature(WORLD, WORLD.objects.land);
  // zoomed in, swap to the 1:50m outlines (loaded once, on first zoom); the whole-world view keeps 1:110m
  // detailed from 1.5x zoom, back to simple only below 1.2x, so a small wobble at the threshold
  // doesn't flip between the two
  const DETAIL_ZOOM = 1.5, SIMPLE_ZOOM = 1.2;
  let detailed = false;
  let detail = null, detailLoading = false;
  // zoomed out: the 1:50m map thinned to 15% of its points, which keeps every island and looks the
  // same at whole-globe size for about the cost of 1:110m; it replaces 1:110m as soon as it arrives
  let medium = null;
  fetch("world-medium.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then((t) => {
      // thinning can leave a piece wound inside-out, which d3 would fill as "the whole globe except this"
      const land = topojson.feature(t, t.objects.land);
      for (const f of land.features || [land]) {
        const g = f.geometry;
        const polys = g.type === "MultiPolygon" ? g.coordinates : [g.coordinates];
        for (const p of polys) if (d3.geoArea({ type: "Polygon", coordinates: p }) > TAU) p.forEach((ring) => ring.reverse());
      }
      medium = { land, borders: topojson.mesh(t, t.objects.countries, (a, b) => a !== b) };
      baseKey = ""; request();
    })
    .catch(() => {});
  function loadDetail() {
    if (detail || detailLoading) return;
    detailLoading = true;
    fetch("world-50m.json").then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then((t) => { detail = { land: topojson.feature(t, t.objects.land), borders: topojson.mesh(t, t.objects.countries, (a, b) => a !== b) }; request(); })
      .catch(() => { detailLoading = false; });
  }
  const BORDERS = topojson.mesh(WORLD, WORLD.objects.countries, (a, b) => a !== b);
  let raf = 0, last = 0, anim = null, inertia = null, spinning = true;
  // spin driven by dragging the timeline: spinTarget is refreshed by each drag move and lapses when moves stop
  let spinVel = 0, spinTarget = 0, spinAt = -1e9;
  // names are hidden while time is moving and fade back in when it stops
  let labelAlpha = 1;
  let hits = [], farMatches = [], farKey = "";
  const pointers = new Map();
  let drag = null, pinch = null, hoverId = null;

  function resize() {
    const r = wrap.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    R = Math.max(60, Math.min(W, H * 1.02) / 2 - 30);
    draw(performance.now());
    request();
  }
  function request() { if (!raf) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0;
    const dt = last ? Math.min(64, now - last) : 16;
    last = now;
    let keep = false;
    const fresh = now - spinAt < 120;
    if (spinVel !== 0 || fresh) {
      // pick up speed quickly while the timeline is being dragged, then coast down like a flywheel
      spinVel += ((fresh ? spinTarget : 0) - spinVel) * Math.min(1, dt / (fresh ? 90 : 650));
      if (!fresh && Math.abs(spinVel) < 0.0004) spinVel = 0;
      rot[0] += spinVel * dt;
      keep = true;
    }
    const labelTarget = state.scrubbing || state.playing ? 0 : 1;
    if (labelAlpha !== labelTarget) {
      labelAlpha = labelTarget ? Math.min(1, labelAlpha + dt / 260) : Math.max(0, labelAlpha - dt / 90);
      keep = true;
    }
    if (anim) {
      const t = clamp((now - anim.t0) / anim.dur, 0, 1), k = d3.easeCubicInOut(t);
      rot[0] = anim.from[0] + (anim.to[0] - anim.from[0]) * k;
      rot[1] = anim.from[1] + (anim.to[1] - anim.from[1]) * k;
      if (anim.z1 != null) zoom = anim.z0 + (anim.z1 - anim.z0) * k;
      if (t >= 1) anim = null;
      keep = true;
    } else if (inertia) {
      rot[0] += inertia.vx * dt;
      rot[1] = clamp(rot[1] + inertia.vy * dt, -88, 88);
      const decay = Math.pow(0.93, dt / 16);
      inertia.vx *= decay; inertia.vy *= decay;
      if (Math.hypot(inertia.vx, inertia.vy) < 0.002) inertia = null;
      keep = true;
    } else if (state.playing && !state.locked && !reduceMotion.matches) {
      // Play turns the globe steadily (15 deg/s, the way the Earth spins) so events come into view as they light up
      rot[0] += 0.015 * dt;
      keep = true;
    } else if (spinning && !reduceMotion.matches) {
      rot[0] += 0.004 * dt;
      keep = true;
    }
    draw(now);
    // points on the far side are never drawn, so expire their fades here
    for (const [id, g] of afterglow) if (now - g.t >= FADE_MS) afterglow.delete(id);
    const pulsing = !reduceMotion.matches && matchList.length > 0;
    if (keep || pulsing || afterglow.size) request(); else last = 0;
  }
  const center = () => [-rot[0], -rot[1]];
  function angleTo(lng, lat) { return d3.geoDistance([lng, lat], center()); }

  // The map itself (ocean, land, borders, shading) is drawn on its own canvas underneath and only
  // redrawn when the view, the border map or the lit events change; the points canvas on top is
  // the only one redrawn every frame.
  const baseCv = $("#globeBase"), bctx = baseCv.getContext("2d");
  // Shapes are split into pieces (each island, each border section) with a bounding circle, so
  // pieces round the back of the globe or off-screen are skipped before any projection work.
  const pieceCache = new WeakMap();
  function pieces(obj) {
    let out = pieceCache.get(obj);
    if (out) return out;
    out = [];
    const add = (type, coordinates) => {
      const g = { type, coordinates };
      const c = d3.geoCentroid(g);
      let rad = 0;
      const walk = (a) => { if (typeof a[0] === "number") { const d = d3.geoDistance(c, a); if (d > rad) rad = d; } else a.forEach(walk); };
      walk(coordinates);
      out.push({ g, c, rad });
    };
    const take = (o) => {
      if (!o) return;
      if (o.type === "FeatureCollection") o.features.forEach(take);
      else if (o.type === "Feature") take(o.geometry);
      else if (o.type === "GeometryCollection") o.geometries.forEach(take);
      else if (o.type === "MultiPolygon") o.coordinates.forEach((c) => add("Polygon", c));
      else if (o.type === "MultiLineString") o.coordinates.forEach((c) => add("LineString", c));
      else add(o.type, o.coordinates);
    };
    take(obj);
    pieceCache.set(obj, out);
    return out;
  }
  // the pieces of a shape that can be on screen right now
  function visible(obj, viewRad) {
    const c = [-rot[0], -rot[1]];
    return { type: "GeometryCollection", geometries: pieces(obj).filter((p) => d3.geoDistance(c, p.c) - p.rad < viewRad).map((p) => p.g) };
  }
  const pathString = d3.geoPath(proj);
  let baseKey = "";
  function draw(now) {
    now = now || performance.now();
    const r = R * zoom, cx = W / 2, cy = H / 2;
    // zoomed in, the detailed outlines are already finer than a pixel, so skip the curve-smoothing resampling
    if (zoom >= DETAIL_ZOOM) detailed = true; else if (zoom < SIMPLE_ZOOM) detailed = false;
    proj.rotate(rot).scale(r).translate([cx, cy]).clipExtent([[-8, -8], [W + 8, H + 8]]).precision(detailed ? 0 : 0.35);
    const view = `${rot[0].toFixed(3)},${rot[1].toFixed(3)},${zoom.toFixed(4)}`;
    if (detailed) loadDetail();
    const fine = detailed && !!detail;
    const hist = state.game ? null : history.current;
    // the detailed historical borders are light enough to use at every zoom
    const hd = hist ? history.detailFor(hist) : null;
    const key = [view, W, H, dpr, fine ? 1 : 0, hist ? hist.year : "", hd ? 1 : 0, hist ? matchList.map((m) => m.e.id).join(",") : ""].join("|");
    if (key !== baseKey) { baseKey = key; drawBase(fine, hist, hd, r, cx, cy); }
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    drawPoints(now);
  }
  function drawBase(fine, hist, hd, r, cx, cy) {
    if (baseCv.width !== canvas.width || baseCv.height !== canvas.height) { baseCv.width = canvas.width; baseCv.height = canvas.height; }
    const g = bctx;
    path.context(g);
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);

    const ag = g.createRadialGradient(cx, cy, r * 0.97, cx, cy, r * 1.13);
    ag.addColorStop(0, C.atmo); ag.addColorStop(1, "rgba(0,0,0,0)");
    g.fillStyle = ag; g.beginPath(); g.arc(cx, cy, r * 1.13, 0, TAU); g.fill();

    const og = g.createRadialGradient(cx - r * 0.38, cy - r * 0.42, r * 0.04, cx, cy, r);
    og.addColorStop(0, C.oceanHi); og.addColorStop(1, C.oceanLo);
    g.fillStyle = og; g.beginPath(); path(SPHERE); g.fill();

    g.beginPath(); path(GRAT); g.strokeStyle = C.grat; g.lineWidth = 1; g.stroke();
    // how far from the centre of the view the screen reaches, as an angle on the globe
    const viewRad = Math.min(HALF_PI, Math.asin(Math.min(1, Math.hypot(W, H) / 2 / r))) + 0.02;
    const show = (o) => visible(o, viewRad);
    // the land outline is worked out once and reused to fill, stroke and keep borders inside it
    const base = fine ? detail : medium;
    const land = new Path2D(pathString(show(base ? base.land : LAND)) || "");
    g.fillStyle = C.land; g.fill(land);
    g.strokeStyle = C.landEdge; g.lineWidth = 0.8; g.stroke(land);
    if (hist) {
      // borders of the time, kept to today's land; the polity each lit event fell in is shaded
      g.save();
      g.clip(land);
      const shaded = new Set();
      for (const { e } of matchList) {
        let f = history.polityAt(hist, e.lng, e.lat);
        if (f && hd) f = hd.byName.get(f.properties.NAME) || f;
        if (f && !shaded.has(f)) { shaded.add(f); g.beginPath(); path(f); g.fillStyle = C.sandWash; g.fill(); }
      }
      g.beginPath(); path(show(hd ? hd.mesh : hist.mesh)); g.strokeStyle = C.landEdge; g.lineWidth = 0.6; g.globalAlpha = 0.85; g.stroke(); g.globalAlpha = 1;
      g.restore();
    } else {
      g.beginPath(); path(show(base ? base.borders : BORDERS)); g.lineWidth = 0.5; g.globalAlpha = 0.8; g.stroke(); g.globalAlpha = 1;
    }

    const sg = g.createRadialGradient(cx - r * 0.38, cy - r * 0.42, r * 0.1, cx, cy, r);
    sg.addColorStop(0, "rgba(255,255,255,0.10)"); sg.addColorStop(0.6, "rgba(255,255,255,0)"); sg.addColorStop(1, C.shade);
    g.fillStyle = sg; g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.fill();
    g.beginPath(); g.arc(cx, cy, r, 0, TAU); g.strokeStyle = C.landEdge; g.lineWidth = 1; g.globalAlpha = 0.55; g.stroke(); g.globalAlpha = 1;
    path.context(ctx);
  }

  function drawPoints(now) {
    fanK = fanProgress(now);
    hits = [];
    if (state.game) { drawGame(now); return; }
    const far = [];
    const c = center();
    const lit = [];
    // plain dots first; events in the window, or still fading out of it, are drawn on top
    for (const e of state.events) {
      const ang = d3.geoDistance([e.lng, e.lat], c);
      const d = matchMap.get(e.id);
      if (ang > HALF_PI - 0.015) { if (d != null) far.push(e); continue; }
      const [x, y] = proj([e.lng, e.lat]);
      // while the fan is open its events show in the ring, not at the centre
      const show = fan && fan.ids.includes(e.id) ? 1 - fanK : 1;
      if (show <= 0.01) continue;
      const edge = (0.35 + 0.65 * Math.cos(ang)) * show;
      if (d != null) { lit.push({ e, x, y, edge, s: strength(d), k: 1 }); continue; }
      ctx.globalAlpha = edge;
      ctx.beginPath(); ctx.arc(x, y, 3.6, 0, TAU); ctx.fillStyle = C.halo; ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, 2.5, 0, TAU); ctx.fillStyle = C.dot; ctx.fill();
      hits.push({ e, x, y, r: 3 });
      const k = glowOf(e.id, now);
      if (k > 0) lit.push({ e, x, y, edge, s: afterglow.get(e.id).s, k });
    }
    ctx.globalAlpha = 1;
    lit.sort((a, b) => a.k - b.k || a.s - b.s);
    const labels = [];
    for (const L of lit) {
      const { x, y, edge, s, k } = L;
      // a point of light, no outline: a white-hot centre through sand into a warm haze.
      // It flashes larger as it enters the window, shimmers while lit, and shrinks as it fades.
      const born = litAt.get(L.e.id);
      const still = reduceMotion.matches;
      const flash = k === 1 && born != null && !still ? Math.max(0, 1 - ((now || 0) - born) / 450) : 0;
      const shimmer = k === 1 && !still ? 0.08 * Math.sin((now || 0) / 380 + (hashId(L.e.id) % 97)) : 0;
      const r = (9 + 4.5 * s) * (0.4 + 0.6 * k) * (1 + 0.8 * flash * flash + shimmer);
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, C.flashCore);
      g.addColorStop(0.17, C.flashCore);
      g.addColorStop(0.38, C.sand);
      g.addColorStop(0.62, C.glow);
      g.addColorStop(1, C.glowEdge);
      ctx.globalAlpha = edge * k * (0.75 + 0.25 * s);
      ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = g; ctx.fill();
      ctx.globalAlpha = 1;
      if (k === 1) { hits.push({ e: L.e, x, y, r: Math.max(4, r * 0.6) }); labels.push({ e: L.e, x, y, rad: r * 0.5, s }); }
    }
    // selected ring
    const sel = state.selectedId && byId(state.selectedId);
    if (sel && !(fan && fan.ids.includes(sel.id))) {
      const ang = d3.geoDistance([sel.lng, sel.lat], c);
      if (ang < HALF_PI) {
        const [x, y] = proj([sel.lng, sel.lat]);
        const rr = (matchMap.has(sel.id) ? 5 + 2.5 * strength(matchMap.get(sel.id)) : 3) + 5;
        ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.strokeStyle = C.halo; ctx.lineWidth = 6; ctx.stroke();
        ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.strokeStyle = C.rose; ctx.lineWidth = 3; ctx.stroke();
      }
    }
    // draft pin while adding or editing
    if (state.view === "form" && state.draft) {
      const { lat, lng } = state.draft;
      if (d3.geoDistance([lng, lat], c) < HALF_PI) {
        const [x, y] = proj([lng, lat]);
        ctx.lineCap = "round";
        ctx.strokeStyle = C.halo; ctx.lineWidth = 5;
        crosshair(x, y);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2;
        crosshair(x, y);
        ctx.beginPath(); ctx.arc(x, y, 4, 0, TAU); ctx.fillStyle = C.rose; ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = C.ink; ctx.stroke();
      }
    }
    drawFan(now, c);
    if (labelAlpha > 0.01) drawLabels(fan ? labels.filter((L) => !fan.ids.includes(L.e.id)) : labels);
    const key = far.map((e) => e.id).join(",");
    if (key !== farKey) { farKey = key; farMatches = far; renderFar(far); }
  }
  // ---- quiz: the player's pin, and once revealed the real spot with a line between them
  function drawGame(now) {
    const g = state.game, c = center();
    const at = (p) => (d3.geoDistance([p.lng, p.lat], c) < HALF_PI - 0.01 ? proj([p.lng, p.lat]) : null);
    const e = g.pool[g.round];
    if (g.revealed && g.guess && e) {
      ctx.save(); ctx.setLineDash([5, 5]); ctx.lineWidth = 1.6; ctx.strokeStyle = C.ink; ctx.globalAlpha = 0.7;
      ctx.beginPath(); path({ type: "LineString", coordinates: [[g.guess.lng, g.guess.lat], [e.lng, e.lat]] }); ctx.stroke();
      ctx.restore();
      const q = at(e);
      if (q) {
        const r = 14, grad = ctx.createRadialGradient(q[0], q[1], 0, q[0], q[1], r);
        grad.addColorStop(0, C.flashCore); grad.addColorStop(0.17, C.flashCore); grad.addColorStop(0.38, C.sand); grad.addColorStop(0.62, C.glow); grad.addColorStop(1, C.glowEdge);
        ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fillStyle = grad; ctx.fill();
      }
    }
    if (g.guess) {
      const p = at(g.guess);
      if (p) {
        ctx.lineCap = "round";
        ctx.strokeStyle = C.halo; ctx.lineWidth = 5; crosshair(p[0], p[1]);
        ctx.strokeStyle = C.ink; ctx.lineWidth = 2; crosshair(p[0], p[1]);
        ctx.beginPath(); ctx.arc(p[0], p[1], 4, 0, TAU); ctx.fillStyle = C.rose; ctx.fill();
        ctx.lineWidth = 1.5; ctx.strokeStyle = C.ink; ctx.stroke();
      }
    }
    positionGamePop();
  }
  // ---- fan: events stacked on one spot spread into a ring so each can be picked
  let fan = null;   // { lng, lat, ids, t0, closing, from }
  let fanHits = [], fanK = 0;
  const FAN_OPEN_MS = 240, FAN_CLOSE_MS = 200;
  function openFan(anchor, ids) {
    fan = { lng: anchor.lng, lat: anchor.lat, ids, t0: performance.now(), closing: false };
    request();
  }
  // fold the ring back into the centre from wherever it is
  function closeFan() {
    if (!fan || fan.closing) return;
    fan.from = fanProgress(performance.now());
    fan.closing = true; fan.t0 = performance.now();
    fanHits = [];
    if (reduceMotion.matches) fan = null;
    request();
  }
  // 0 = folded at the centre, 1 = fully open (eased)
  function fanProgress(now) {
    if (!fan) return 0;
    if (reduceMotion.matches) return fan.closing ? 0 : 1;
    if (fan.closing) {
      const k = fan.from * (1 - ((now || 0) - fan.t0) / FAN_CLOSE_MS);
      return Math.max(0, k);
    }
    const t = Math.min(1, ((now || 0) - fan.t0) / FAN_OPEN_MS);
    return 1 - Math.pow(1 - t, 3);
  }
  function drawFan(now, c) {
    fanHits = [];
    if (!fan) return;
    fan.ids = fan.ids.filter((id) => byId(id));
    if (fan.ids.length < 2) { fan = null; return; }
    if (d3.geoDistance([fan.lng, fan.lat], c) > HALF_PI - 0.02) return;
    const [cx, cy] = proj([fan.lng, fan.lat]);
    const k = fanK;
    if (fan.closing && k <= 0) { fan = null; return; }
    if (fan.closing || k < 1) request();
    const n = fan.ids.length, rad = Math.max(30, n * 8);
    ctx.font = `600 11.5px ${FONT_BODY}`; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    fan.ids.forEach((id, i) => {
      const e = byId(id), a = -HALF_PI + (i * TAU) / n;
      const x = cx + Math.cos(a) * rad * k, y = cy + Math.sin(a) * rad * k;
      ctx.globalAlpha = 0.45 * k;
      ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(x, y); ctx.strokeStyle = C.ink; ctx.lineWidth = 1; ctx.stroke();
      ctx.globalAlpha = 1;
      const lit = matchMap.has(id), sel = id === state.selectedId;
      ctx.beginPath(); ctx.arc(x, y, 7.5, 0, TAU); ctx.fillStyle = C.halo; ctx.fill();
      ctx.beginPath(); ctx.arc(x, y, 5.5, 0, TAU); ctx.fillStyle = lit ? C.sand : C.dot; ctx.fill();
      if (sel) { ctx.beginPath(); ctx.arc(x, y, 9.5, 0, TAU); ctx.strokeStyle = C.rose; ctx.lineWidth = 3; ctx.stroke(); }
      if (!fan.closing) fanHits.push({ e, x, y, r: 8, fan: true });
      if (k > 0.6) {
        const right = Math.cos(a) >= -0.01;
        const text = (e.title.length > 28 ? e.title.slice(0, 27).trimEnd() + "…" : e.title) + "  " + fmtYear(e.year);
        const tx = x + (right ? 13 : -13);
        ctx.globalAlpha = (k - 0.6) / 0.4;
        ctx.textAlign = right ? "left" : "right";
        ctx.strokeStyle = C.halo; ctx.lineWidth = 3.5; ctx.strokeText(text, tx, y);
        ctx.fillStyle = C.ink; ctx.fillText(text, tx, y);
        ctx.globalAlpha = 1;
      }
    });
  }
  // every event drawn under the clicked spot
  function stackAt(x, y) {
    return hits.filter((hp) => Math.hypot(hp.x - x, hp.y - y) <= Math.max(hp.r + 8, 12));
  }
  function crosshair(x, y) {
    ctx.beginPath(); ctx.arc(x, y, 9, 0, TAU);
    ctx.moveTo(x - 15, y); ctx.lineTo(x - 5, y); ctx.moveTo(x + 5, y); ctx.lineTo(x + 15, y);
    ctx.moveTo(x, y - 15); ctx.lineTo(x, y - 5); ctx.moveTo(x, y + 5); ctx.lineTo(x, y + 15);
    ctx.stroke();
  }
  function drawLabels(labels) {
    labels.sort((a, b) => b.s - a.s);
    const placed = [];
    ctx.font = `600 12px ${FONT_BODY}`;
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.globalAlpha = labelAlpha;
    let n = 0;
    for (const L of labels) {
      if (n >= 10) break;
      const text = L.e.title.length > 34 ? L.e.title.slice(0, 33).trimEnd() + "…" : L.e.title;
      const w = ctx.measureText(text).width, hgt = 16;
      const opts = [
        { x: L.x + L.rad + 7, y: L.y, align: "left" },
        { x: L.x - L.rad - 7, y: L.y, align: "right" },
        { x: L.x, y: L.y - L.rad - 12, align: "center" },
        { x: L.x, y: L.y + L.rad + 12, align: "center" },
      ];
      for (const o of opts) {
        const x0 = o.align === "left" ? o.x : o.align === "right" ? o.x - w : o.x - w / 2;
        const box = { x0: x0 - 3, y0: o.y - hgt / 2, x1: x0 + w + 3, y1: o.y + hgt / 2 };
        if (box.x0 < 4 || box.x1 > W - 4 || box.y0 < 4 || box.y1 > H - 4) continue;
        if (placed.some((p) => !(box.x1 < p.x0 || box.x0 > p.x1 || box.y1 < p.y0 || box.y0 > p.y1))) continue;
        placed.push(box);
        ctx.textAlign = o.align;
        ctx.strokeStyle = C.halo; ctx.lineWidth = 3.5; ctx.strokeText(text, o.x, o.y);
        ctx.fillStyle = C.ink; ctx.fillText(text, o.x, o.y);
        n++;
        break;
      }
    }
    ctx.globalAlpha = 1;
  }

  function hitAt(x, y) {
    let best = null, bd = Infinity;
    for (const hp of fanHits) { const d = Math.hypot(hp.x - x, hp.y - y); if (d <= hp.r + 6 && d < bd) { bd = d; best = hp; } }
    if (best) return best;
    for (const hp of hits) {
      const d = Math.hypot(hp.x - x, hp.y - y);
      if (d <= hp.r + 8 && d < bd) { bd = d; best = hp; }
    }
    return best;
  }
  function localXY(ev) { const r = canvas.getBoundingClientRect(); return [ev.clientX - r.left, ev.clientY - r.top]; }
  function haltSpin() { spinVel = 0; spinTarget = 0; spinAt = -1e9; }
  function stopMotion() { anim = null; inertia = null; spinning = false; haltSpin(); }

  canvas.addEventListener("pointerdown", (ev) => {
    if (ev.button !== 0 && ev.pointerType === "mouse") return;
    canvas.setPointerCapture(ev.pointerId);
    pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    stopMotion();
    hideTip();
    canvas.classList.remove("over-point");
    if (pointers.size === 1) {
      drag = { x0: ev.clientX, y0: ev.clientY, rot0: [rot[0], rot[1]], moved: false, lx: ev.clientX, ly: ev.clientY, lt: performance.now(), vx: 0, vy: 0 };
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinch = { d0: Math.hypot(a.x - b.x, a.y - b.y), z0: zoom };
      if (drag) drag.moved = true;
    }
  });
  canvas.addEventListener("pointermove", (ev) => {
    if (pointers.has(ev.pointerId)) pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY });
    if (pinch && pointers.size >= 2) {
      const [a, b] = [...pointers.values()];
      zoom = clamp(pinch.z0 * Math.hypot(a.x - b.x, a.y - b.y) / Math.max(1, pinch.d0), 0.7, 8);
      request();
      return;
    }
    if (drag && pointers.has(ev.pointerId)) {
      const dx = ev.clientX - drag.x0, dy = ev.clientY - drag.y0;
      if (!drag.moved && Math.hypot(dx, dy) > 4) { drag.moved = true; canvas.classList.add("dragging"); closeFan(); }
      if (drag.moved) {
        const k = 180 / (Math.PI * R * zoom);
        rot[0] = drag.rot0[0] + dx * k;
        rot[1] = clamp(drag.rot0[1] - dy * k, -88, 88);
        const t = performance.now(), dtm = Math.max(1, t - drag.lt);
        drag.vx = 0.6 * drag.vx + 0.4 * ((ev.clientX - drag.lx) * k / dtm);
        drag.vy = 0.6 * drag.vy + 0.4 * (-(ev.clientY - drag.ly) * k / dtm);
        drag.lx = ev.clientX; drag.ly = ev.clientY; drag.lt = t;
        request();
      }
      return;
    }
    if (ev.pointerType === "mouse") {
      const [x, y] = localXY(ev);
      const hp = hitAt(x, y);
      canvas.classList.toggle("over-point", !!hp);
      if (hp) { if (hoverId !== hp.e.id) { hoverId = hp.e.id; } showTip(hp.e, ev.clientX, ev.clientY); }
      else if (hoverId) { hoverId = null; hideTip(); }
    }
  });
  function endPointer(ev) {
    const wasPinch = !!pinch;
    pointers.delete(ev.pointerId);
    if (pointers.size < 2) pinch = null;
    if (!drag) return;
    if (pointers.size > 0) {
      // a pinch ended with one finger still down: let that finger keep rotating
      const p = [...pointers.values()][0];
      drag = { x0: p.x, y0: p.y, rot0: [rot[0], rot[1]], moved: true, lx: p.x, ly: p.y, lt: performance.now(), vx: 0, vy: 0 };
      return;
    }
    canvas.classList.remove("dragging");
    const d = drag; drag = null;
    if (ev.type === "pointercancel") return;
    if (!d.moved && !wasPinch) { onClick(ev); return; }
    if (performance.now() - d.lt < 80 && !reduceMotion.matches && Math.hypot(d.vx, d.vy) > 0.01) inertia = { vx: d.vx, vy: d.vy };
    request();
  }
  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);
  canvas.addEventListener("pointerleave", (ev) => { if (ev.pointerType === "mouse" && !drag) { hoverId = null; hideTip(); canvas.classList.remove("over-point"); } });
  canvas.addEventListener("wheel", (ev) => {
    // in the stacked phone/tablet layout the wheel scrolls the page unless pinch-zooming
    if (narrow.matches && !ev.ctrlKey && !ev.metaKey) return;
    ev.preventDefault();
    inertia = null; spinning = false;
    if (anim) anim.z1 = null;
    zoom = clamp(zoom * Math.exp(-ev.deltaY * 0.0016), 0.7, 8);
    request();
  }, { passive: false });

  function onClick(ev) {
    const [x, y] = localXY(ev);
    if (state.game) {
      // quiz: a click on the globe drops (or moves) the player's pin until they've guessed
      if (state.game.showResults || state.game.revealed || state.game.round >= state.game.pool.length) return;
      if (Math.hypot(x - W / 2, y - H / 2) <= R * zoom) {
        const ll = proj.invert([x, y]);
        if (ll && Number.isFinite(ll[0]) && Number.isFinite(ll[1])) placeGuess(ll[1], ll[0]);
      }
      return;
    }
    const hp = hitAt(x, y);
    if (state.view === "form") {
      const r = R * zoom;
      if (Math.hypot(x - W / 2, y - H / 2) <= r) {
        const ll = proj.invert([x, y]);
        if (ll && Number.isFinite(ll[0]) && Number.isFinite(ll[1])) { setDraft(ll[1], ll[0], "globe"); return; }
      }
      return;
    }
    if (hp && hp.fan) { selectEvent(hp.e.id, { zoom: Math.max(zoom, 1.8) }); return; }
    if (hp) {
      // several events on this spot: open the one nearest the timeline's year and fan out the rest
      const stack = [...new Map(stackAt(x, y).map((s) => [s.e.id, s.e])).values()];
      if (stack.length > 1) {
        stack.sort((a, b) => Math.abs(a.year - state.year) - Math.abs(b.year - state.year) || dateOrder(a, b));
        const pick = stack[0];
        selectEvent(pick.id, { zoom: Math.max(zoom, 1.8) });
        openFan(pick, stack.sort(dateOrder).map((e) => e.id));
        return;
      }
      closeFan();
      selectEvent(hp.e.id, { zoom: Math.max(zoom, 1.8) });
    } else { closeFan(); if (state.view === "detail" || state.selectedId) closeDetail(); }
  }

  function flyTo(lng, lat, opts = {}) {
    if (pointers.size > 0) return;
    spinning = false; inertia = null;
    haltSpin();
    const from = [rot[0], rot[1]];
    const dx = ((((-lng - from[0]) % 360) + 540) % 360) - 180;
    const to = [from[0] + dx, clamp(-lat, -80, 80)];
    const dist = Math.hypot(dx, to[1] - from[1]);
    const zoomTo = opts.zoom && Math.abs(opts.zoom - zoom) > 0.01 ? clamp(opts.zoom, 0.7, 8) : null;
    if (reduceMotion.matches || (dist < 0.5 && zoomTo == null)) { rot[0] = to[0]; rot[1] = to[1]; if (zoomTo) zoom = zoomTo; request(); return; }
    anim = { t0: performance.now(), dur: clamp(450 + Math.max(dist * 6, zoomTo ? 300 : 0), 600, 1500), from, to, z0: zoom, z1: zoomTo };
    request();
  }
  function setZoom(z) {
    const keep = anim;
    inertia = null; spinning = false;
    anim = { t0: performance.now(), dur: reduceMotion.matches ? 1 : 350, from: [rot[0], rot[1]], to: keep ? keep.to : [rot[0], rot[1]], z0: zoom, z1: clamp(z, 0.7, 8) };
    request();
  }

  $("#zoomIn").addEventListener("click", () => setZoom(zoom * 1.5));
  $("#zoomOut").addEventListener("click", () => setZoom(zoom / 1.5));
  $("#resetView").addEventListener("click", () => setZoom(1));

  new ResizeObserver(resize).observe(wrap);
  resize();

  return {
    request, flyTo, angleTo, resize,
    stopSpin() { spinning = false; },
    isDetailed() { return detailed; },
    startIdleSpin() { if (!anim && !inertia && !pointers.size) { spinning = true; request(); } },
    isSpinning() { return spinning; },
    // deg per ms; ignored while someone is dragging the globe itself
    nudgeSpin(v) {
      if (pointers.size > 0) return;
      anim = null; inertia = null; spinning = false;
      spinTarget = clamp(v, -1.5, 1.5); spinAt = performance.now();
      request();
    },
    labelsShown() { return labelAlpha > 0.5; },
    spinSpeed() { return spinVel; },
    haltSpin,
    get farMatches() { return farMatches; },
    getView() { return { rot: [rot[0], rot[1]], zoom }; },
    getSize() { return { W, H, R }; },
    closeFan,
    fanPoints() { return fanHits.map((h) => ({ id: h.e.id, x: h.x, y: h.y })); },
    project(lng, lat) { return proj([lng, lat]); },
    setView(v) { if (v && Array.isArray(v.rot)) { rot[0] = +v.rot[0] || 0; rot[1] = clamp(+v.rot[1] || 0, -88, 88); } if (v && v.zoom) zoom = clamp(+v.zoom, 0.7, 8); spinning = false; request(); },
  };
})();
function hashId(s) { let x = 0; for (let i = 0; i < s.length; i++) x = (x * 31 + s.charCodeAt(i)) >>> 0; return x; }

// ---------- tooltip
const tip = $("#tip");
function showTip(e, cx, cy, below) {
  tip.replaceChildren(h("b", { text: e.title }), h("span", { text: [fmtDate(e), e.place].filter(Boolean).join(" · ") }));
  tip.hidden = false;
  const tw = tip.offsetWidth, th = tip.offsetHeight;
  let x = cx + 14, y = below ? cy + 16 : cy - th - 12;
  if (x + tw > window.innerWidth - 8) x = cx - tw - 14;
  if (y < 8) y = cy + 16;
  if (y + th > window.innerHeight - 8) y = cy - th - 12;
  tip.style.left = Math.max(8, x) + "px";
  tip.style.top = Math.max(8, y) + "px";
}
function hideTip() { tip.hidden = true; }

// ======================================================================
// Timeline
// ======================================================================
const timeline = (() => {
  const track = $("#tlTrack"), canvas = $("#tlCanvas"), ctx = canvas.getContext("2d");
  let W = 1, H = 88, dpr = 1, ticks = [];
  const PAD = 18, BASE = 58;
  let domain = [-2999, NOW_YEAR];
  let scrub = null, hoverMark = null;

  function updateDomain() {
    let min = -2999;
    for (const e of state.events) if (e.year < min) min = e.year;
    const lo = min < -2999 ? 1 - Math.ceil((1 - min) / 1000) * 1000 : -2999;
    let max = NOW_YEAR;
    for (const e of state.events) max = Math.max(max, e.year);
    domain = [lo, max];
    track.setAttribute("aria-valuemin", String(lo));
    track.setAttribute("aria-valuemax", String(max));
    layout();
  }
  function frac(y) {
    const [lo, hi] = domain, t = clamp((hi - y) / (hi - lo), 0, 1);
    return state.scale === "recent" ? 1 - Math.sqrt(t) : 1 - t;
  }
  const X = (y) => PAD + frac(y) * (W - 2 * PAD);
  function yearAtFrac(f) {
    const [lo, hi] = domain; f = clamp(f, 0, 1);
    const t = state.scale === "recent" ? (1 - f) * (1 - f) : 1 - f;
    return Math.round(hi - t * (hi - lo));
  }
  const yearAt = (px) => yearAtFrac((px - PAD) / (W - 2 * PAD));

  function tickLabel(y) { if (y <= 0) return `${1 - y} BC`; if (y < 1000) return `AD ${y}`; return String(y); }
  function layout() {
    const r = track.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    const [lo, hi] = domain, cand = [1];
    for (const s of [1000, 500, 250, 100, 50, 25, 10]) {
      if ((hi - lo) / s > 2000) continue;
      for (let y = s; y <= hi; y += s) cand.push(y);
      for (let b = s; 1 - b >= lo; b += s) cand.push(1 - b);
    }
    cand.push(lo);
    ticks = [];
    const seen = new Set();
    for (const y of cand) {
      if (seen.has(y)) continue; seen.add(y);
      const x = X(y);
      if (x < PAD - 1 || x > W - PAD + 1) continue;
      if (ticks.every((t) => Math.abs(t.x - x) >= 62)) ticks.push({ y, x });
    }
    ticks.sort((a, b) => a.x - b.x);
    draw();
  }
  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const [lo, hi] = domain;
    // period bands
    ctx.font = `600 9.5px ${FONT_BODY}`;
    ctx.textBaseline = "alphabetic";
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0.08em";
    ERAS.forEach((era, i) => {
      const a = Math.max(era[0], lo), b = Math.min(era[1], hi);
      if (b <= a) return;
      const x0 = X(a), x1 = X(b);
      if (i % 2 === 1) { ctx.fillStyle = C.band; ctx.fillRect(x0, 0, x1 - x0, BASE); }
      const label = era[2].toUpperCase(), lw = ctx.measureText(label).width;
      if (x1 - x0 > lw + 12) { ctx.fillStyle = C.muted; ctx.textAlign = "left"; ctx.fillText(label, x0 + 6, 12); }
    });
    if ("letterSpacing" in ctx) ctx.letterSpacing = "0px";
    // time window
    const xn = X(state.year);
    if (state.tol > 0) {
      const xa = X(state.year - state.tol), xb = X(state.year + state.tol);
      ctx.fillStyle = C.sandWash; ctx.fillRect(xa, 16, Math.max(2, xb - xa), BASE - 16);
    }
    // baseline
    ctx.fillStyle = C.line2; ctx.fillRect(PAD - 6, BASE, W - 2 * PAD + 12, 1);
    // events
    for (const e of state.events) {
      if (matchMap.has(e.id) || e.id === state.selectedId) continue;
      const x = X(e.year);
      ctx.globalAlpha = 0.55; ctx.fillStyle = C.dot;
      ctx.fillRect(x - 0.75, BASE - 14, 1.5, 14);
    }
    ctx.globalAlpha = 1;
    for (const { e } of matchList) {
      if (e.id === state.selectedId) continue;
      const x = X(e.year);
      ctx.fillStyle = C.ink;
      ctx.fillRect(x - 1.25, BASE - 28, 2.5, 28);
    }
    const sel = state.selectedId && byId(state.selectedId);
    if (sel) {
      const x = X(sel.year);
      ctx.fillStyle = C.ink;
      ctx.fillRect(x - 1.25, BASE - 32, 2.5, 32);
      ctx.beginPath(); ctx.arc(x, BASE - 35, 4.5, 0, TAU); ctx.fillStyle = C.rose; ctx.fill();
      ctx.lineWidth = 1.5; ctx.strokeStyle = C.ink; ctx.stroke();
    }
    // axis
    ctx.font = `11px ${FONT_MONO}`;
    ctx.textBaseline = "alphabetic";
    for (const t of ticks) {
      ctx.fillStyle = C.line2; ctx.fillRect(t.x - 0.5, BASE + 1, 1, 5);
      ctx.fillStyle = C.muted;
      const label = tickLabel(t.y), lw = ctx.measureText(label).width;
      let tx = t.x, align = "center";
      if (t.x - lw / 2 < 2) { tx = Math.max(2, t.x - 4); align = "left"; }
      else if (t.x + lw / 2 > W - 2) { tx = Math.min(W - 2, t.x + 4); align = "right"; }
      ctx.textAlign = align; ctx.fillText(label, tx, BASE + 19);
    }
    // needle
    ctx.fillStyle = C.ink; ctx.fillRect(xn - 1, 16, 2, BASE - 10);
    ctx.beginPath(); ctx.arc(xn, BASE, 8.5, 0, TAU); ctx.fillStyle = C.panel; ctx.fill();
    ctx.beginPath(); ctx.arc(xn, BASE, 7, 0, TAU); ctx.fillStyle = C.sand; ctx.fill();
    ctx.lineWidth = 1.5; ctx.strokeStyle = C.ink; ctx.stroke();
  }

  function markNear(px) {
    let best = null, bd = 7;
    for (const e of state.events) {
      const d = Math.abs(X(e.year) - px) - (matchMap.has(e.id) ? 1.5 : 0);
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }
  const localX = (ev) => ev.clientX - track.getBoundingClientRect().left;
  function beginScrub(s, ev) {
    s.pending = false;
    s.lx = ev.clientX; s.lt = performance.now(); s.v = 0;
    state.scrubbing = true;
    hideTip();
    stopPlay();
    onScrubStart();
    setYear(yearAt(localX(ev)), { settle: false });
  }
  track.addEventListener("pointerdown", (ev) => {
    if (ev.button !== 0 && ev.pointerType === "mouse") return;
    try { track.setPointerCapture(ev.pointerId); } catch (_) {}
    scrub = { x0: ev.clientX, y0: ev.clientY, moved: false, id: ev.pointerId, pending: true };
    // a mouse scrubs at once; a finger waits to see whether it is scrolling the page instead
    if (ev.pointerType === "mouse") beginScrub(scrub, ev);
  });
  track.addEventListener("pointermove", (ev) => {
    if (scrub && ev.pointerId === scrub.id) {
      const dx = Math.abs(ev.clientX - scrub.x0), dy = Math.abs(ev.clientY - scrub.y0);
      if (scrub.pending) { if (dx > 6 && dx > dy) { scrub.moved = true; beginScrub(scrub, ev); } return; }
      if (!scrub.moved && dx > 3) scrub.moved = true;
      setYear(yearAt(localX(ev)), { settle: false });
      // the faster the drag, the faster the globe turns (forward in time turns it the way the Earth spins)
      const t = performance.now(), v = (ev.clientX - scrub.lx) / clamp(t - scrub.lt, 16, 100);
      scrub.v = scrub.samples ? scrub.v * 0.5 + v * 0.5 : v * 0.5;
      scrub.samples = (scrub.samples || 0) + 1;
      scrub.lx = ev.clientX; scrub.lt = t;
      // a phone's timeline is short and fingers move it slowly, so touch drags spin three times as fast
      const boost = ev.pointerType === "touch" ? 3 : 1;
      if (!state.locked) globe.nudgeSpin(boost * (0.3 * scrub.v + 0.1 * scrub.v * Math.abs(scrub.v)));
      return;
    }
    if (ev.pointerType !== "mouse") return;
    const m = markNear(localX(ev));
    if (m) { hoverMark = m; const r = track.getBoundingClientRect(); showTip(m, r.left + X(m.year), r.top + BASE - 30); }
    else if (hoverMark) { hoverMark = null; hideTip(); }
  });
  function endScrub(ev) {
    if (!scrub || ev.pointerId !== scrub.id) return;
    const s = scrub; scrub = null;
    state.scrubbing = false;
    globe.request();
    if (ev.type === "pointercancel") { if (!s.pending) settleYear(); return; }
    if (!s.moved) {
      const m = markNear(localX(ev));
      if (m && state.view !== "form") { stopPlay(); selectEvent(m.id, { fly: true, setYear: true }); return; }
      if (s.pending) beginScrub(s, ev);
    }
    settleYear();
  }
  track.addEventListener("pointerup", endScrub);
  track.addEventListener("pointercancel", endScrub);
  track.addEventListener("pointerleave", () => { if (hoverMark) { hoverMark = null; hideTip(); } });
  track.addEventListener("keydown", (ev) => {
    const big = ev.shiftKey ? 10 : 1;
    let y = null;
    if (ev.key === "ArrowLeft" || ev.key === "ArrowDown") y = state.year - big;
    else if (ev.key === "ArrowRight" || ev.key === "ArrowUp") y = state.year + big;
    else if (ev.key === "PageDown") y = state.year - 100;
    else if (ev.key === "PageUp") y = state.year + 100;
    else if (ev.key === "Home") y = domain[0];
    else if (ev.key === "End") y = domain[1];
    if (y == null) return;
    ev.preventDefault();
    stopPlay();
    setYear(y);
  });
  new ResizeObserver(layout).observe(track);

  return {
    draw, layout, updateDomain, frac, yearAtFrac,
    get domain() { return domain; },
    setAria() {
      track.setAttribute("aria-valuenow", String(state.year));
      track.setAttribute("aria-valuetext", `${fmtYear(state.year)}, ${matchList.length} ${matchList.length === 1 ? "event" : "events"} in the window`);
    },
  };
})();

// ======================================================================
// Year control
// ======================================================================
const yearInput = $("#yearInput"), eraBtn = $("#eraBtn");
let lastTopMatch = null;
function setYear(y, opts = {}) {
  if (!opts.fromPlay) stopPlay();
  const [lo, hi] = timeline.domain;
  y = clamp(Math.round(y), lo, hi);
  if (y === state.year && !opts.force) { if (opts.settle !== false) settleYear(); return; }
  state.year = y;
  update();
  if (opts.settle !== false) settleYear();
}
function settleYear() {
  if (state.locked || !matchList.length) return;
  if (matchList.some((m) => globe.angleTo(m.e.lng, m.e.lat) < 1.1)) return;
  const top = matchList[0].e;
  globe.flyTo(top.lng, top.lat);
}
function renderYearReadout() {
  const d = toDisplay(state.year);
  if (document.activeElement !== yearInput) yearInput.value = String(d.n);
  eraBtn.textContent = d.era;
  eraBtn.setAttribute("aria-label", `${d.era}. Switch to ${d.era === "AD" ? "BC" : "AD"}`);
  timeline.setAria();
}
let yearAtFocus = null;
function commitYearInput() {
  if (yearInput.value.trim() === yearAtFocus) { renderYearReadout(); return; }
  const y = parseYear(yearInput.value, toDisplay(state.year).era);
  if (y == null || Number.isNaN(y)) { renderYearReadout(); return; }
  stopPlay();
  setYear(y, { force: true });
  renderYearReadout();
  yearAtFocus = yearInput.value.trim();
}
yearInput.addEventListener("focus", () => { yearAtFocus = yearInput.value.trim(); yearInput.select(); });
yearInput.addEventListener("keydown", (ev) => {
  if (ev.key === "Enter") { ev.preventDefault(); commitYearInput(); yearInput.blur(); }
  else if (ev.key === "Escape") { yearInput.value = String(toDisplay(state.year).n); yearAtFocus = yearInput.value; yearInput.blur(); }
  else if (ev.key === "ArrowUp" || ev.key === "ArrowDown") { ev.preventDefault(); setYear(state.year + (ev.key === "ArrowUp" ? 1 : -1) * (ev.shiftKey ? 10 : 1)); yearInput.value = String(toDisplay(state.year).n); }
});
yearInput.addEventListener("blur", commitYearInput);
eraBtn.addEventListener("click", () => {
  const d = toDisplay(state.year);
  stopPlay();
  setYear(fromDisplay(d.n, d.era === "AD" ? "BC" : "AD"));
});
document.querySelectorAll("[data-step]").forEach((b) => b.addEventListener("click", () => { stopPlay(); setYear(state.year + Number(b.dataset.step)); }));
function eventYears() { return [...new Set(state.events.map((e) => e.year))].sort((a, b) => a - b); }
// skipping to an event also turns the globe to it (the earliest one if several share the year), unless locked
function skipTo(y) {
  stopPlay();
  setYear(y, { settle: false });
  const e = state.events.filter((x) => x.year === y).sort(dateOrder)[0];
  if (e && !state.locked) globe.flyTo(e.lng, e.lat);
}
$("#prevEv").addEventListener("click", () => { const ys = eventYears().filter((y) => y < state.year); if (ys.length) skipTo(ys[ys.length - 1]); });
$("#nextEv").addEventListener("click", () => { const ys = eventYears().filter((y) => y > state.year); if (ys.length) skipTo(ys[0]); });

const tolSel = $("#tolSel");
tolSel.value = String(state.tol);
tolSel.addEventListener("change", () => { state.tol = Number(tolSel.value) || 0; savePrefs(); update(); settleYear(); });
document.querySelectorAll("[data-scale]").forEach((b) => b.addEventListener("click", () => {
  state.scale = b.dataset.scale; savePrefs();
  document.querySelectorAll("[data-scale]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.scale === state.scale)));
  timeline.layout();
  if (play) play.f = timeline.frac(state.year);
}));
document.querySelectorAll("[data-scale]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.scale === state.scale)));
// Lock keeps the globe still while time moves: no spin from dragging the timeline and no turning toward events
const lockBtn = $("#lockBtn"), lockShackle = $("#lockShackle");
function renderLock() {
  lockBtn.setAttribute("aria-pressed", String(state.locked));
  lockShackle.setAttribute("d", state.locked ? "M5.5 7V5a2.5 2.5 0 0 1 5 0v2" : "M5.5 7V5a2.5 2.5 0 0 1 5 0");
  lockBtn.title = state.locked ? "Globe locked: it stays still while you move through time" : "Lock the globe so it stays still while you move through time";
}
renderLock();
lockBtn.addEventListener("click", () => {
  state.locked = !state.locked;
  renderLock(); savePrefs();
  if (state.locked) globe.haltSpin(); else settleYear();
});

// play through time at a steady pace along the track
let play = null;
const PLAY_MS = 48000;
const playIcon = $("#playIcon"), playBtn = $("#playBtn");
function startPlay() {
  let f = timeline.frac(state.year);
  if (f >= 0.999) { f = 0; setYear(timeline.domain[0], { settle: false }); }
  play = { f, last: 0, raf: 0 };
  state.playing = true;
  globe.request();
  playIcon.setAttribute("d", "M4 3h3v10H4zM9 3h3v10H9z");
  playBtn.setAttribute("aria-label", "Pause");
  const step = (now) => {
    if (!play) return;
    if (play.last) {
      play.f += Math.min(64, now - play.last) / PLAY_MS;
      const y = timeline.yearAtFrac(play.f);
      if (y !== state.year) {
        setYear(y, { settle: false, fromPlay: true });
        const top = matchList[0] ? matchList[0].e.id : null;
        if (top && top !== lastTopMatch) lastTopMatch = top;
      }
      if (play.f >= 1) { stopPlay(); return; }
    }
    play.last = now;
    play.raf = requestAnimationFrame(step);
  };
  play.raf = requestAnimationFrame(step);
}
function stopPlay() {
  if (!play) return;
  cancelAnimationFrame(play.raf);
  play = null;
  state.playing = false;
  globe.request();
  playIcon.setAttribute("d", "M4.5 2.8 13 8l-8.5 5.2z");
  playBtn.setAttribute("aria-label", "Play through time");
}
playBtn.addEventListener("click", () => { if (play) stopPlay(); else startPlay(); });

// ======================================================================
// Storage: events are kept in this browser's localStorage
// ======================================================================
const canWrite = () => state.store === "local" || state.store === "cloud";
// signed-out visitors see this account's logbook, read-only (see firebase-config.js)
const SHOWCASE = typeof window.CHRONOGLOBE_SHOWCASE === "string" && window.CHRONOGLOBE_SHOWCASE ? window.CHRONOGLOBE_SHOWCASE : null;
const ONBOARD_PREFIX = "chronoglobe:start-chosen:";
const stamp = (e) => e.updatedAt || e.createdAt || 0;
// starter events for a first visit, so the globe and timeline have something to show.
// They carry an internal example flag (never shown) so removing one on a device doesn't bring it back from another.
const EXAMPLES = [
  { id: "ex-giza", title: "Great Pyramid of Giza completed", year: -2559, month: null, day: null, place: "Giza, Egypt", lat: 29.979, lng: 31.134, category: "culture", description: "Built as the tomb of the pharaoh Khufu. The date is approximate, around 2560 BC.", example: true, createdAt: 1792440000000 },
  { id: "ex-gutenberg", title: "Gutenberg Bible printed", year: 1455, month: null, day: null, place: "Mainz, Germany", lat: 49.993, lng: 8.247, category: "science", description: "The first major book printed in Europe with movable metal type.", example: true, createdAt: 1792440001000 },
  { id: "ex-apollo", title: "Apollo 11 launches to the Moon", year: 1969, month: 7, day: 16, place: "Cape Canaveral, USA", lat: 28.608, lng: -80.604, category: "exploration", description: "Launched from Kennedy Space Center. Armstrong and Aldrin walked on the Moon four days later, on 20 July.", example: true, createdAt: 1792440002000 },
  { id: "ex-constantinople", title: "Fall of Constantinople", year: 1453, month: 5, day: 29, place: "Istanbul (Constantinople), Turkey", lat: 41.008, lng: 28.978, category: "conflict", description: "Ottoman forces under Mehmed II captured the city, ending the Byzantine Empire.", example: true, createdAt: 1792440003000 },
  // a pair that surprises people by sharing a year
  { id: "ex-star-wars", title: "Star Wars opens in cinemas", year: 1977, month: 5, day: 25, place: "Hollywood, Los Angeles, USA", lat: 34.102, lng: -118.341, category: "culture", description: "George Lucas's space opera opened on 32 screens across the United States, including Mann's Chinese Theatre in Hollywood.", example: true, createdAt: 1792440004000 },
  { id: "ex-guillotine", title: "Last execution by guillotine in France", year: 1977, month: 9, day: 10, place: "Marseille, France", lat: 43.216, lng: 5.426, category: "politics", description: "Hamida Djandoubi was executed at Baumettes Prison, the last person put to death in France. Star Wars had been in cinemas for three and a half months. France abolished the death penalty in 1981.", example: true, createdAt: 1792440005000 },
];
// examples this browser has already been given, so ones added later reach existing logbooks once
// and anything removed stays removed; logbooks from before this was tracked had the first four
const SEEN_KEY = "chronoglobe:examples-seen:v1";
const FIRST_EXAMPLES = ["ex-giza", "ex-gutenberg", "ex-apollo", "ex-constantinople"];
function addNewExamples() {
  let seen;
  try { seen = JSON.parse(lsGet(SEEN_KEY) || "null"); } catch (_) { seen = null; }
  if (!Array.isArray(seen)) seen = FIRST_EXAMPLES;
  const fresh = EXAMPLES.filter((e) => !seen.includes(e.id));
  if (!fresh.length) return;
  const rows = readLocal();
  const have = new Set(rows.map((r) => r && r.id));
  for (const e of fresh) if (!have.has(e.id)) rows.push(e);
  if (lsSet(LOCAL_KEY, JSON.stringify(rows))) lsSet(SEEN_KEY, JSON.stringify(EXAMPLES.map((e) => e.id)));
}
function readLocal() { try { const a = JSON.parse(lsGet(LOCAL_KEY) || "[]"); return Array.isArray(a) ? a : []; } catch (_) { return []; } }
function writeLocal(rows) { if (!lsSet(LOCAL_KEY, JSON.stringify(rows))) throw { code: "local_blocked" }; }
// "ok", "full" (the site's quota is used up; reads still work) or "blocked" (storage turned off)
function probeStorage() {
  const k = "chronoglobe:probe";
  try { window.localStorage.setItem(k, "1"); window.localStorage.removeItem(k); return "ok"; }
  catch (err) { return err && (err.name === "QuotaExceededError" || err.name === "NS_ERROR_DOM_QUOTA_REACHED" || err.code === 22) ? "full" : "blocked"; }
}
// ask the browser not to clear this site's data when space runs low; Firefox asks the user, so only after a save
let persistAsked = false;
function keepStorage() {
  if (persistAsked) return;
  persistAsked = true;
  try {
    if (navigator.storage && navigator.storage.persisted && navigator.storage.persist) {
      navigator.storage.persisted().then((p) => (p ? null : navigator.storage.persist())).catch(() => {});
    }
  } catch (_) {}
}
function loadLocal() { state.events = readLocal().map((r) => normEvent(r && r.id, r)).filter(Boolean); }
function initStore() {
  const probe = probeStorage();
  state.store = probe === "ok" ? "local" : probe;
  if (probe === "ok") {
    if (lsGet(LOCAL_KEY) == null) {
      lsSet(LOCAL_KEY, JSON.stringify(EXAMPLES));
      lsSet(SEEN_KEY, JSON.stringify(EXAMPLES.map((e) => e.id)));
    } else addNewExamples();
  }
  loadLocal();
  renderChrome();
  eventsChanged();
  // another tab added, changed or deleted something
  if (!storageListening) {
    storageListening = true;
    window.addEventListener("storage", (ev) => {
      if (state.store !== "local" || (ev.key !== LOCAL_KEY && ev.key !== null)) return;
      loadLocal();
      eventsChanged();
    });
  }
}
let storageListening = false;
const newId = () => "ev-" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
async function putEvent(id, body) {
  if (state.store === "cloud") {
    // Firestore applies the change on this device at once and syncs it when it can
    const nid = id || newId();
    eventsCol().doc(nid).set(Object.assign({}, body, { id: nid })).catch(cloudWriteFailed);
    upsert(nid, body);
    return nid;
  }
  if (!canWrite()) throw { code: "local_blocked" };
  const rows = readLocal();
  const nid = id || newId();
  const row = Object.assign({}, body, { id: nid });
  const i = rows.findIndex((r) => r && r.id === nid);
  if (i >= 0) rows[i] = row; else rows.push(row);
  writeLocal(rows);
  upsert(nid, body);
  return nid;
}
async function removeEvent(id) {
  if (state.store === "cloud") {
    eventsCol().doc(id).delete().catch(cloudWriteFailed);
    state.events = state.events.filter((e) => e.id !== id);
    eventsChanged();
    return;
  }
  if (!canWrite()) throw { code: "local_blocked" };
  writeLocal(readLocal().filter((r) => r && r.id !== id));
  state.events = state.events.filter((e) => e.id !== id);
  eventsChanged();
}
function upsert(id, body) {
  const e = normEvent(id, body);
  if (!e) return;
  const i = state.events.findIndex((x) => x.id === id);
  if (i >= 0) state.events[i] = e; else state.events.push(e);
  eventsChanged();
}
function toRow(e) {
  return { id: e.id, title: e.title, year: e.year, month: e.month, day: e.day, place: e.place, lat: e.lat, lng: e.lng, category: e.category, description: e.description, example: e.example, createdAt: e.createdAt || Date.now(), updatedAt: e.updatedAt || 0 };
}
function describeError(err) {
  if (err && err.code === "local_blocked") {
    return probeStorage() === "full"
      ? "That wasn't saved because this site's storage is full. Export a backup, then free up space."
      : "That wasn't saved because this browser is blocking storage for this site.";
  }
  return "Something went wrong saving that. Try again.";
}
function handleWriteError(err) {
  if (!err || err.code !== "local_blocked") return;
  const probe = probeStorage();
  if (probe !== "ok") { state.store = probe; renderChrome(); renderView(); }
}

// ---------- backup files: the only way to copy events to another browser or device
function exportEvents() {
  const n = state.events.length;
  const data = { app: "chronoglobe", version: 1, exportedAt: new Date().toISOString(), events: state.events.slice().sort(dateOrder).map(toRow) };
  const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json" }));
  const a = h("a", { href: url, download: `chronoglobe-events-${new Date().toISOString().slice(0, 10)}.json` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60000);
  toast(`Backup ready: ${yrsWord(n, "event")}. Check your downloads.`);
}
function importEvents(file) {
  const reader = new FileReader();
  reader.onerror = () => toast("Couldn't read that file.");
  reader.onload = () => {
    let rows = null;
    try {
      const data = JSON.parse(String(reader.result));
      rows = Array.isArray(data) ? data : data && Array.isArray(data.events) ? data.events : null;
    } catch (_) { rows = null; }
    if (!rows) { toast("That file isn't a Chronoglobe backup."); return; }
    const incoming = rows.map((r) => normEvent(r && safeId(r.id) ? r.id : newId(), r)).filter(Boolean);
    if (!incoming.length) { toast("No events found in that file."); return; }
    // merge by id; when both sides have an event, keep whichever was edited last
    const current = state.store === "cloud" ? state.events.map(toRow) : readLocal().filter((r) => r && r.id);
    const merged = new Map(current.map((r) => [r.id, r]));
    const changed = [];
    let added = 0, updated = 0, kept = 0;
    for (const e of incoming) {
      const cur = merged.has(e.id) ? normEvent(e.id, merged.get(e.id)) : null;
      if (!cur) { added++; merged.set(e.id, toRow(e)); changed.push(toRow(e)); continue; }
      if (JSON.stringify(toRow(cur)) === JSON.stringify(toRow(e))) continue;
      if (stamp(cur) >= stamp(e)) { kept++; continue; }
      updated++; merged.set(e.id, toRow(e)); changed.push(toRow(e));
    }
    if (!added && !updated) {
      toast(kept ? `Nothing imported: the ${yrsWord(kept, "event")} here ${kept === 1 ? "is" : "are"} newer than the file's.` : "Everything in that file is already here.");
      return;
    }
    if (state.store === "cloud") {
      writeCloud(changed);
      state.events = [...merged.values()].map((r) => normEvent(r.id, r)).filter(Boolean);
    } else {
      try { writeLocal([...merged.values()]); } catch (err) { handleWriteError(err); toast(describeError(err)); return; }
      loadLocal();
    }
    eventsChanged();
    keepStorage();
    const parts = [];
    if (added) parts.push(`${yrsWord(added, "new event")}`);
    if (updated) parts.push(`updated ${updated}`);
    if (kept) parts.push(`kept ${kept} newer ${kept === 1 ? "version" : "versions"} already here`);
    toast(`Imported ${parts.join(", ")}`);
  };
  reader.readAsText(file);
}

// ======================================================================
// Sync: when firebase-config.js names a Firebase project, signing in with Google keeps
// the events in the account (Firestore users/<uid>/events/<id>), so every device that
// signs in sees the same logbook. Signed out, events stay in this browser as before.
// ======================================================================
const SIGNED_IN_KEY = "chronoglobe:signed-in";
const MERGED_PREFIX = "chronoglobe:merged:";
const cloud = { available: false, auth: null, db: null, user: null, unsub: null, seen: false, serverSeen: false, merged: false, pending: false, offline: false, failed: false };
let cloudWait = 0;
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const s = document.createElement("script");
    s.src = src;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error("Couldn't load " + src));
    document.head.append(s);
  });
}
async function initCloud() {
  const cfg = window.CHRONOGLOBE_FIREBASE;
  // Google sign-in needs a web address; opened from disk the app stays browser-only
  if (!cfg || typeof cfg !== "object" || !/^https?:$/.test(location.protocol)) { if (state.store === "connecting") initStore(); return; }
  try {
    // fetched only when sync is set up
    if (!window.firebase) for (const f of ["app", "auth", "firestore"]) await loadScript(`vendor/firebase/firebase-${f}-compat.js`);
    if (!firebase.apps || !firebase.apps.length) firebase.initializeApp(cfg);
    cloud.auth = firebase.auth();
    cloud.db = firebase.firestore();
    // keep a copy on this device so the logbook opens offline and offline changes sync later
    cloud.db.enablePersistence({ synchronizeTabs: true }).catch(() => {});
  } catch (err) {
    console.warn("Chronoglobe: sync is unavailable", err);
    if (state.store === "connecting") initStore();
    return;
  }
  cloud.available = true;
  renderChrome();
  renderView();
  cloud.auth.getRedirectResult().catch((err) => { if (err && err.code !== "auth/network-request-failed") toast(authMessage(err)); });
  cloud.auth.onAuthStateChanged((user) => { if (user) startCloud(user); else stopCloud(); });
}
function authMessage(err) {
  const code = (err && err.code) || "";
  if (code === "auth/unauthorized-domain") return "Sign-in isn't allowed from this address yet. Add it under Authentication, Settings, Authorized domains in Firebase.";
  if (code === "auth/operation-not-allowed") return "Google sign-in isn't turned on for this Firebase project yet.";
  if (code === "auth/network-request-failed") return "Couldn't reach Google. Check your connection and try again.";
  return "Sign-in didn't work. Try again.";
}
async function signIn() {
  if (!cloud.available) return;
  const provider = new firebase.auth.GoogleAuthProvider();
  provider.setCustomParameters({ prompt: "select_account" });
  try {
    await cloud.auth.signInWithPopup(provider);
  } catch (err) {
    const code = err && err.code;
    if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") return;
    // redirect sign-in can't work from github.io with a firebaseapp.com auth domain in today's browsers, so ask again instead
    if (code === "auth/popup-blocked") { toast("Your browser blocked the sign-in window. Tap Sign in again, or allow pop-ups for this site."); return; }
    toast(authMessage(err));
  }
}
function signOut() {
  stopCloud();
  if (cloud.auth) cloud.auth.signOut().catch(() => {});
}
const eventsCol = () => cloud.db.collection("users").doc(cloud.user.uid).collection("events");
function cloudWriteFailed(err) {
  toast(err && err.code === "permission-denied"
    ? "Your account refused that change. Check the Firestore rules in the Firebase console."
    : `That change couldn't be saved to your account (${(err && err.code) || "error"}). Reload and try again.`);
  cloud.failed = true;
  renderChrome();
}
function writeCloud(rows) {
  for (let i = 0; i < rows.length; i += 400) {
    const batch = cloud.db.batch();
    for (const r of rows.slice(i, i + 400)) batch.set(eventsCol().doc(r.id), r);
    batch.commit().catch(cloudWriteFailed);
  }
}
function startCloud(user) {
  if (cloud.user && cloud.user.uid === user.uid && cloud.unsub) return;
  if (cloud.unsub) { cloud.unsub(); cloud.unsub = null; }
  clearTimeout(cloudWait);
  Object.assign(cloud, { user, seen: false, serverSeen: false, merged: false, pending: false, offline: false, failed: false });
  lsSet(SIGNED_IN_KEY, "1");
  const reopen = quizSync.reopen;   // signed in from the score card: go back to it
  if (state.game) quitQuiz();
  state.store = "cloud";
  state.events = [];
  startQuizSync();
  if (reopen) startQuiz();
  if (state.loaded) eventsChanged(); else renderView();
  renderChrome();
  cloud.unsub = eventsCol().onSnapshot({ includeMetadataChanges: true }, (snap) => {
    if (snap.metadata.fromCache && !cloud.serverSeen && !snap.docs.length) return;
    cloud.pending = snap.metadata.hasPendingWrites;
    cloud.offline = snap.metadata.fromCache;
    if (!snap.metadata.fromCache) cloud.serverSeen = true;
    cloud.failed = false;
    state.events = snap.docs.map((d) => normEvent(d.id, d.data())).filter(Boolean);
    const first = !cloud.seen, wasLoaded = state.loaded;
    cloud.seen = true;
    renderChrome();
    eventsChanged();
    // open on the latest event, as a fresh load does, unless something is open
    if (first && wasLoaded && state.view === "list" && !state.selectedId && state.events.length) { chooseStart(); update(); }
    if (!cloud.merged && !snap.metadata.fromCache) { cloud.merged = true; mergeLocalIntoCloud(); }
  }, (err) => {
    cloud.failed = true;
    renderChrome();
    toast(err && err.code === "permission-denied"
      ? "The database didn't share your events. Check the Firestore rules in the Firebase console."
      : "Couldn't load your synced events. Reload to try again.");
  });
}
function stopCloud() {
  if (cloud.unsub) { cloud.unsub(); cloud.unsub = null; }
  clearTimeout(cloudWait);
  lsSet(SIGNED_IN_KEY, "");
  const wasCloud = state.store === "cloud" || state.store === "connecting";
  if (wasCloud && state.game) quitQuiz();
  stopQuizSync();
  cloud.user = null; cloud.seen = false;
  // back to the shared logbook if there is one, otherwise this browser's own
  $("#startCard").hidden = true;
  if (wasCloud) { if (SHOWCASE && cloud.available) startShowcase(); else initStore(); }
  else { renderChrome(); renderView(); }
}
// signed out with a shared logbook configured: show its events live, read-only
function startShowcase() {
  if (cloud.unsub) { cloud.unsub(); cloud.unsub = null; }
  clearTimeout(cloudWait);
  Object.assign(cloud, { seen: false, failed: false });
  state.store = "showcase";
  state.events = [];
  if (state.loaded) eventsChanged(); else renderView();
  renderChrome();
  cloud.unsub = cloud.db.collection("users").doc(SHOWCASE).collection("events").onSnapshot((snap) => {
    if (snap.metadata.fromCache && !snap.docs.length && !cloud.seen) return;
    state.events = snap.docs.map((d) => normEvent(d.id, d.data())).filter(Boolean);
    const first = !cloud.seen, wasLoaded = state.loaded;
    cloud.seen = true;
    renderChrome();
    eventsChanged();
    if (first && wasLoaded && state.view === "list" && !state.selectedId && state.events.length) { chooseStart(); update(); }
  }, (err) => {
    // not readable (rules not published yet, or offline with nothing cached): fall back to this browser
    console.warn("Chronoglobe: shared logbook unavailable", err && err.code);
    if (cloud.unsub) { cloud.unsub(); cloud.unsub = null; }
    if (state.store === "showcase") initStore();
  });
}
// A brand-new account (nothing in it, nothing brought from this browser) chooses once: copy the shared
// logbook's events to build on, or start with an empty one
async function offerStart() {
  const uid = cloud.user && cloud.user.uid;
  if (!SHOWCASE || !uid || uid === SHOWCASE || state.events.length || lsGet(ONBOARD_PREFIX + uid)) return;
  let shared;
  try { shared = (await cloud.db.collection("users").doc(SHOWCASE).collection("events").get()).docs.map((d) => normEvent(d.id, d.data())).filter(Boolean); }
  catch (_) { return; }
  if (!shared.length || !cloud.user || cloud.user.uid !== uid || state.events.length) return;
  const card = $("#startCard");
  const done = (msg) => { lsSet(ONBOARD_PREFIX + uid, "1"); card.hidden = true; if (msg) toast(msg); };
  const copy = h("button", { class: "btn primary", type: "button", text: `Copy ${yrsWord(shared.length, "event")}` });
  copy.addEventListener("click", async () => {
    copy.disabled = true; copy.textContent = "Copying…";
    try {
      const now = Date.now();
      for (let i = 0; i < shared.length; i += 400) {
        const batch = cloud.db.batch();
        for (const e of shared.slice(i, i + 400)) batch.set(eventsCol().doc(e.id), toRow(Object.assign({}, e, { example: false, updatedAt: now })));
        await batch.commit();
      }
      done(`Copied ${yrsWord(shared.length, "event")} to your logbook`);
    } catch (err) { copy.disabled = false; copy.textContent = `Copy ${yrsWord(shared.length, "event")}`; cloudWriteFailed(err); }
  });
  card.replaceChildren(
    h("span", { class: "g-round", text: "Welcome" }),
    h("h2", { class: "g-title", text: "Start your logbook" }),
    h("p", { class: "g-hint", text: `Copy the ${yrsWord(shared.length, "event")} you've been looking at, to edit and build on, or start with an empty logbook.` }),
    h("div", { class: "g-actions" }, copy, h("button", { class: "btn", type: "button", text: "Start fresh", onclick: () => done("Your logbook is ready. Add your first event.") })));
  card.hidden = false;
}
// the first time an account is used on this browser, its local events join the account
// (newer copy wins), then the browser's own list is emptied so nothing is added twice
// on each sign-in, events kept in this browser while signed out join the account (newer copy wins),
// then leave the browser's list so nothing is added twice. Example events join only a brand-new
// account, so examples removed on one device don't come back from another.
async function mergeLocalIntoCloud() {
  const uid = cloud.user && cloud.user.uid;
  if (!uid) return;
  const firstEver = !state.events.length && !lsGet(MERGED_PREFIX + uid);
  const have = new Map(state.events.map((e) => [e.id, e]));
  const local = readLocal().map((r) => normEvent(r && r.id, r)).filter(Boolean);
  const handled = new Set(local.map((e) => e.id));
  const up = local.filter((e) => ((firstEver && !SHOWCASE) || !e.example) && safeId(e.id))
    .filter((e) => { const c = have.get(e.id); return !c || stamp(e) > stamp(c); });
  try {
    for (let i = 0; i < up.length; i += 400) {
      const batch = cloud.db.batch();
      for (const e of up.slice(i, i + 400)) batch.set(eventsCol().doc(e.id), toRow(e));
      await batch.commit();
      if (!cloud.user || cloud.user.uid !== uid) return;   // signed out meanwhile: leave the browser's list alone
    }
  } catch (err) {
    cloud.merged = false;
    toast("Couldn't add this browser's events to your account. They're still in this browser and will be added next time you sign in.");
    return;
  }
  lsSet(MERGED_PREFIX + uid, "1");
  // re-read: only remove what this merge looked at, keeping anything added since
  lsSet(LOCAL_KEY, JSON.stringify(readLocal().filter((r) => !(r && handled.has(r.id)))));
  const n = up.filter((e) => !e.example).length;
  toast(n ? `Added ${yrsWord(n, "event")} from this browser to your account` : "Signed in. Your events sync between devices.");
  if (!up.length) offerStart();
}
// ids Firestore accepts as document names
function safeId(id) { return typeof id === "string" && id && id.length <= 80 && !id.includes("/") && id !== "." && id !== ".." && !/^__.*__$/.test(id); }

$("#importFile").addEventListener("change", (ev) => {
  const f = ev.target.files && ev.target.files[0];
  if (f) importEvents(f);
  ev.target.value = "";
});

// ======================================================================
// Rendering
// ======================================================================
let panelQueued = false;
function update() {
  recompute();
  renderYearReadout();
  timeline.draw();
  globe.request();
  renderHud();
  history.follow(state.year);
  if (!panelQueued) { panelQueued = true; requestAnimationFrame(() => { panelQueued = false; renderCounts(); if (listShown()) renderList(); if (state.view === "detail") refreshDetail(); }); }
}
function eventsChanged() {
  const first = !state.loaded;
  state.loaded = true;
  timeline.updateDomain();
  { const [lo, hi] = timeline.domain; state.year = clamp(state.year, lo, hi); }
  if (state.selectedId && !byId(state.selectedId)) { state.selectedId = null; if (state.view === "detail") state.view = "list"; }
  if (first && !state.restored) chooseStart();
  recompute();
  update();
  renderStats();
  renderChrome();
  renderView();
}
function chooseStart() {
  if (!state.events.length) return;
  const latest = state.events.reduce((a, b) => (b.createdAt > a.createdAt ? b : a));
  state.year = latest.year;
  globe.flyTo(latest.lng, latest.lat);
}
function renderChrome() {
  const sync = $("#sync");
  const labels = {
    connecting: ["Loading…", ""],
    local: ["Saved in this browser", "Events are stored in this browser on this device. Use Export backup to keep a copy or move them to another device."],
    blocked: ["Not saving", "This browser is blocking storage for this site, so new events can't be saved."],
    full: ["Storage full", "This site's storage is full, so changes can't be saved. Export a backup, then free up space."],
  };
  const email = cloud.user && cloud.user.email ? cloud.user.email : "your Google account";
  if (cloud.available) labels.local[1] = "Events are stored in this browser only. Sign in to keep them in your account and see them on your other devices.";
  labels.showcase = ["Shared logbook", "You're browsing a shared logbook. Sign in to keep your own."];
  labels.cloud = cloud.failed ? ["Not syncing", "Your synced events couldn't be loaded. Reload to try again."]
    : cloud.offline && (cloud.serverSeen || !navigator.onLine) ? ["Offline", "Changes are kept on this device and sync when you're back online."]
    : !cloud.serverSeen ? ["Connecting…", `Signed in as ${email}`]
    : cloud.pending ? ["Syncing…", `Saving to ${email}`]
    : ["Synced", `Signed in as ${email}. Events sync to every device where you sign in.`];
  const [t, title] = labels[state.store] || labels.connecting;
  sync.textContent = t; sync.title = title;
  sync.dataset.state = state.store !== "cloud" ? state.store : cloud.failed ? "blocked" : cloud.offline && (cloud.serverSeen || !navigator.onLine) ? "offline" : !cloud.serverSeen ? "connecting" : "local";
  $("#addBtn").hidden = !canWrite();
  renderGameBtn();
  $("#signInBtn").hidden = !(cloud.available && state.store !== "cloud" && state.store !== "connecting");
}
function renderStats() {
  const el = $("#stats");
  const n = state.events.length;
  if (!state.loaded) { el.textContent = "Loading your events…"; return; }
  if (!n) { el.textContent = "No events logged yet"; return; }
  let lo = Infinity, hi = -Infinity;
  for (const e of state.events) { lo = Math.min(lo, e.year); hi = Math.max(hi, e.year); }
  const parts = [h("b", { text: String(n) }), n === 1 ? " event logged" : " events logged"];
  if (n > 1 && lo !== hi) parts.push(`, ${fmtYear(lo)} to ${fmtYear(hi)}`);
  else parts.push(`, ${fmtYear(lo)}`);
  el.replaceChildren(...parts);
}
function renderCounts() {
  $("#countNow").textContent = String(matchList.length);
  $("#countAll").textContent = String(state.events.length);
}
function windowPhrase() { return state.tol === 0 ? `in ${fmtYear(state.year)}` : `within ±${yrs(state.tol)} of ${fmtYear(state.year)}`; }
function renderHud() {
  const el = $("#hudCount");
  if (!state.loaded) { el.textContent = ""; el.hidden = true; return; }
  el.hidden = false;
  const n = matchList.length;
  el.replaceChildren(n ? h("b", { text: `${n} ${n === 1 ? "event" : "events"}` }) : "No events", " " + windowPhrase());
}
function renderBordersNote() {
  const el = $("#hudBorders"), snap = history.current;
  el.hidden = !snap;
  if (snap) el.textContent = `Borders c. ${fmtYear(snap.year)}`;
}
function renderFar(far) {
  const btn = $("#hudFar");
  if (!far.length) { btn.hidden = true; return; }
  btn.hidden = false;
  btn.textContent = `${far.length} on the far side · Turn globe`;
}
// farMatches runs weakest to strongest, so turn toward the last (closest in time)
$("#hudFar").addEventListener("click", () => { const f = globe.farMatches, e = f[f.length - 1]; if (e) globe.flyTo(e.lng, e.lat); });

// on phones the details are a sheet over the page, so the list stays underneath
const listShown = () => state.view === "list" || (state.view === "detail" && narrow.matches);
function renderView() {
  $("#listView").hidden = !listShown();
  $("#detailView").hidden = state.view !== "detail";
  $("#formView").hidden = state.view !== "form";
  $("#pickHint").hidden = state.view !== "form";
  $("#globe").classList.toggle("picking", state.view === "form");
  const tabsLive = listShown();
  $("#tabNow").setAttribute("aria-selected", String(tabsLive && state.tab === "now"));
  $("#tabAll").setAttribute("aria-selected", String(tabsLive && state.tab === "all"));
  $("#tabNow").disabled = $("#tabAll").disabled = state.view === "form";
  $("#allTools").hidden = !(state.tab === "all" && state.events.length > 0);
  renderCounts();
  if (tabsLive) renderList();
  if (state.view === "detail") renderDetail();
  globe.request();
  timeline.draw();
}
function setTab(tab) {
  if (state.view === "form") return;
  state.tab = tab; state.view = "list"; state.selectedId = null; confirmDelete = false;
  renderView();
  if (tab === "all") scrollTimelineToYear();
  else $("#panelBody").scrollTop = 0;
}
// open the full timeline at the slider's year rather than at the top
function scrollTimelineToYear() {
  const body = $("#panelBody");
  if (narrow.matches) return;
  const mark = document.querySelector("#listItems .now-mark");
  if (!mark) { body.scrollTop = 0; return; }
  const prev = mark.previousElementSibling;
  const anchor = prev && prev.classList.contains("grp") ? prev : mark;
  body.scrollTop += anchor.getBoundingClientRect().top - body.getBoundingClientRect().top - 8;
}
function closeDetail(opts = {}) {
  if (state.view === "form") return;
  globe.closeFan();
  state.selectedId = null; confirmDelete = false;
  if (state.view === "detail") state.view = "list";
  renderView();
  if (opts.focus) (state.tab === "all" ? $("#tabAll") : $("#tabNow")).focus({ preventScroll: true });
}
$("#tabNow").addEventListener("click", () => setTab("now"));
$("#tabAll").addEventListener("click", () => setTab("all"));
$("#search").addEventListener("input", (ev) => { state.query = ev.target.value; renderList(); });
const catFilter = $("#catFilter"), fCat = $("#fCat");
for (const [k, label] of CATEGORIES) { catFilter.append(h("option", { value: k, text: label })); fCat.append(h("option", { value: k, text: label })); }
catFilter.addEventListener("change", () => { state.cat = catFilter.value; renderList(); });

function offText(e, d) {
  if (d === 0) return "Same year";
  return `${d} yr${d === 1 ? "" : "s"} ${e.year > state.year ? "later" : "earlier"}`;
}
function eventRow(e, opts) {
  const d = matchMap.get(e.id);
  const isMatch = d != null;
  const mk = h("span", { class: "mk" });
  if (isMatch) mk.style.setProperty("--s", String(0.45 + 0.55 * strength(d)));
  let tail = null;
  if (opts.showOffset && isMatch) tail = h("span", { class: "off" + (d === 0 ? " exact" : ""), text: offText(e, d) });
  const sub = [fmtDayMonth(e), e.place, e.category ? CAT_LABEL[e.category] : ""].filter(Boolean).join(" · ");
  return h("button", {
    class: "ev" + (isMatch ? " is-match" : ""), type: "button", "aria-current": String(e.id === state.selectedId), "data-year": String(e.year), "data-id": e.id,
    // in Full timeline a click only turns the globe to the event; a double-click (or Enter) opens it
    title: state.tab === "all" ? "Click to show on the globe, double-click to open" : null,
    onclick: () => { if (state.tab === "all") peekEvent(e); else selectEvent(e.id, { fly: true }); },
    ondblclick: () => { if (state.tab === "all") selectEvent(e.id, { fly: true }); },
    onkeydown: (ev) => { if (ev.key === "Enter" && state.tab === "all") { ev.preventDefault(); selectEvent(e.id, { fly: true }); } },
  }, mk, h("span", { class: "y", text: fmtYear(e.year) }), h("span", { class: "b" }, h("span", { class: "t", text: e.title }), sub ? h("span", { class: "p", text: sub }) : null), tail);
}
function renderList() {
  const box = $("#listItems");
  $("#allTools").hidden = !(state.tab === "all" && state.events.length > 0);
  const out = [];
  if (!state.loaded) { box.replaceChildren(h("p", { class: "list-head", text: "Loading your events…" })); return; }
  if (!state.events.length) { box.replaceChildren(emptyState()); return; }
  if (state.tab === "now") {
    const n = matchList.length;
    out.push(h("p", { class: "list-head" }, n ? h("b", { text: `${n} ${n === 1 ? "event" : "events"}` }) : "Nothing", " " + windowPhrase()));
    if (!n) {
      const ys = eventYears(), prev = ys.filter((y) => y < state.year).pop(), next = ys.find((y) => y > state.year);
      const row = h("div", { class: "jump-row" });
      if (prev != null) row.append(h("button", { class: "btn", type: "button", text: `← ${fmtYear(prev)}`, title: "Jump to the previous event", onclick: () => setYear(prev) }));
      if (next != null) row.append(h("button", { class: "btn", type: "button", text: `${fmtYear(next)} →`, title: "Jump to the next event", onclick: () => setYear(next) }));
      const wider = [1, 5, 10, 25, 50, 100].find((t) => t > state.tol);
      if (wider) row.append(h("button", { class: "btn ghost", type: "button", text: `Widen to ±${yrs(wider)}`, onclick: () => { state.tol = wider; tolSel.value = String(wider); savePrefs(); update(); settleYear(); } }));
      out.push(row);
    }
    for (const m of matchList) out.push(eventRow(m.e, { showOffset: true }));
  } else {
    const q = state.query.trim().toLowerCase();
    const list = state.events.filter((e) => (!state.cat || e.category === state.cat) &&
      (!q || e.title.toLowerCase().includes(q) || e.place.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || fmtDate(e).toLowerCase().includes(q)))
      .sort((a, b) => dateOrder(a, b) || a.title.localeCompare(b.title));
    if (!list.length) out.push(h("p", { class: "list-head", text: "No events match that search." }));
    else {
      // events hang off a vertical spine, grouped by century, with a marker where the slider's year falls
      const spine = h("div", { class: "spine" });
      const now = () => h("div", { class: "now-mark", "aria-hidden": "true" }, h("span", { class: "now-line" }), h("span", { class: "now-year", text: fmtYear(state.year) }), h("span", { class: "now-line" }));
      let key = null, placed = false;
      for (const e of list) {
        const k = periodKey(e.year);
        const due = !placed && e.year >= state.year;
        if (due && k !== periodKey(state.year)) { spine.append(now()); placed = true; }
        if (k !== key) { key = k; spine.append(h("h3", { class: "grp", text: periodLabel(e.year) })); }
        if (!placed && due) { spine.append(now()); placed = true; }
        spine.append(eventRow(e, { showOffset: false }));
      }
      if (!placed) spine.append(now());
      out.push(spine);
    }
    out.push(dataTools());
  }
  box.replaceChildren(...out);
  // as the year moves, keep the marker in view (desktop, where the sidebar scrolls on its own)
  if (state.tab === "all" && listYear !== state.year && !narrow.matches) {
    const m = box.querySelector(".now-mark");
    if (m && listYear !== null) m.scrollIntoView({ block: "nearest" });
  }
  listYear = state.tab === "all" ? state.year : null;
}
let listYear = null;
function emptyState() {
  if (state.store === "showcase") {
    return h("div", { class: "empty" }, cloud.seen ? h("h3", { text: "The shared logbook is empty" }) : h("p", { text: "Loading the shared logbook…" }),
      h("div", { class: "row" }, h("button", { class: "btn primary", type: "button", text: "Sign in to start your own", onclick: signIn })));
  }
  if (state.store === "cloud") {
    const out = cloud.failed
      ? [h("h3", { text: "Couldn't load your synced events" }), h("p", { text: "Reload the page to try again, or sign out to use this browser on its own." })]
      : !cloud.seen ? [h("p", { text: "Loading your synced events…" })]
      : [h("h3", { text: "Your logbook is empty" }), h("p", { text: "Add an event and it will appear on every device where you sign in." })];
    return h("div", { class: "empty" }, ...out, h("div", { class: "row" },
      !cloud.failed && cloud.seen ? h("button", { class: "btn primary", type: "button", text: "Add your first event", onclick: () => openForm(null) }) : null,
      h("button", { class: "btn ghost", type: "button", text: "Sign out", onclick: signOut })));
  }
  const offerSignIn = cloud.available && state.store !== "cloud";
  if (state.store === "blocked") {
    return h("div", { class: "empty" },
      h("h3", { text: "This browser isn't saving" }),
      h("p", { text: "Storage is turned off for this site, so events can't be kept. Allow site data in your browser settings, then reload." }));
  }
  if (state.store === "full") {
    return h("div", { class: "empty" },
      h("h3", { text: "Storage is full" }),
      h("p", { text: "This site's storage is used up, so events can't be saved. Other pages on the same site may be using the space." }));
  }
  return h("div", { class: "empty" },
    h("h3", { text: "Your logbook is empty" }),
    h("p", { text: offerSignIn
      ? "Sign in to see the events you've synced from your other devices, or add one here."
      : "Each event you add becomes a point on the globe and a mark on the timeline. Drag the timeline to see which events line up with a year." }),
    h("div", { class: "row" },
      offerSignIn ? h("button", { class: "btn primary", type: "button", text: "Sign in to sync", onclick: signIn }) : null,
      h("button", { class: offerSignIn ? "btn" : "btn primary", type: "button", text: "Add your first event", onclick: () => openForm(null) }),
      h("button", { class: "btn", type: "button", text: "Import a backup", onclick: () => $("#importFile").click() })));
}
function dataTools() {
  const email = cloud.user && cloud.user.email ? cloud.user.email : "your Google account";
  const text = state.store === "showcase"
    ? "This is a shared logbook, so it can't be changed here. Sign in to keep your own: you can copy these events to start from."
    : state.store === "cloud"
    ? `Events are saved to ${email} and sync to every device where you sign in. Export a backup now and then to keep a copy of your own.`
    : state.store !== "local"
      ? "Changes can't be saved right now. Export a backup to keep a copy of your events."
      : cloud.available
        ? "Events are saved in this browser only. Sign in to keep them in your account and see them on your other devices."
        : "Events are saved in this browser on this device, and browsers can clear them (Safari does after 7 days without a visit). Export a backup now and then to keep a copy or move them to another device.";
  return h("div", { class: "data-tools" },
    h("p", { text }),
    h("div", { class: "row" },
      h("button", { class: "btn", type: "button", text: "Export backup", onclick: exportEvents }),
      canWrite() ? h("button", { class: "btn", type: "button", text: "Import backup", onclick: () => $("#importFile").click() }) : null,
      state.store === "cloud" ? h("button", { class: "btn ghost", type: "button", text: "Sign out", onclick: signOut }) : null,
      cloud.available && (state.store === "local" || state.store === "showcase") ? h("button", { class: "btn ghost", type: "button", text: "Sign in to sync", onclick: signIn }) : null));
}

// ---------- selection & detail
// Full timeline single click: light the event up, move the timeline to it and turn the globe,
// but stay on the list rather than opening its details
function peekEvent(e) {
  stopPlay();
  state.selectedId = e.id;
  setYear(e.year, { settle: false, force: true });
  globe.flyTo(e.lng, e.lat);
  // the list re-renders with the new year; keep keyboard focus on the same row
  requestAnimationFrame(() => {
    const row = document.querySelector(`#listItems .ev[data-id="${CSS.escape(e.id)}"]`);
    if (row) row.focus({ preventScroll: true });
  });
}
function selectEvent(id, opts = {}) {
  const e = byId(id);
  if (!e) return;
  state.selectedId = id;
  // picking an event anywhere moves the timeline to its year
  stopPlay();
  setYear(e.year, { settle: false });
  if (opts.fly !== false) globe.flyTo(e.lng, e.lat, { zoom: opts.zoom });
  state.view = "detail";
  confirmDelete = false;
  renderView();
  if (!narrow.matches) $("#panelBody").scrollTop = 0;
  const t = $("#detailView .d-title");
  if (t) t.focus({ preventScroll: true });
}
let confirmDelete = false, detailMatch = null;
function refreshDetail() {
  const e = state.selectedId && byId(state.selectedId);
  if (!e || matchMap.has(e.id) !== detailMatch) renderDetail();
}
function renderDetail() {
  const box = $("#detailView");
  const e = state.selectedId && byId(state.selectedId);
  if (!e) { state.view = "list"; renderView(); return; }
  const writable = canWrite();
  const d = matchMap.get(e.id);
  detailMatch = d != null;
  const meta = h("dl", { class: "d-meta" });
  const add = (k, v) => meta.append(h("dt", { text: k }), h("dd", null, v));
  add("When", h("span", null, fmtDate(e), h("span", { class: "mono", text: `  ${yearsAgo(e.year)}` })));
  if (e.place) add("Where", e.place);
  // which state the place belonged to at the time, from the nearest border map
  const then = h("span", { class: "then", text: "…" });
  add("Then", then);
  history.forYear(e.year).then(async (snap) => {
    if (snap) await history.loadDetailFor(snap);
    if (!snap) { then.closest("dd").previousElementSibling.remove(); then.closest("dd").remove(); return; }
    const f = history.polityAt(snap, e.lng, e.lat), p = f && f.properties;
    then.replaceChildren(p ? p.NAME + (p.SUBJECTO && p.SUBJECTO !== p.NAME ? ` (under ${p.SUBJECTO})` : "") : "No mapped state",
      h("span", { class: "mono then-src", text: `  map c. ${fmtYear(snap.year)}` }));
  });
  add("Location", h("span", { class: "mono", text: fmtCoord(e.lat, e.lng) }));
  const kids = [
    h("div", { class: "d-top" },
      h("button", { class: "btn ghost", type: "button", text: narrow.matches ? "Close" : "← Back", onclick: () => closeDetail({ focus: true }) }),
      null),
    h("div", null,
      h("div", { class: "d-year", text: fmtDate(e) }),
      h("h2", { class: "d-title", tabindex: "-1", text: e.title })),
  ];
  if (e.category) kids.push(h("span", { class: "d-cat", text: CAT_LABEL[e.category] }));
  kids.push(meta);
  kids.push(e.description ? h("p", { class: "d-notes", text: e.description }) : h("p", { class: "d-notes", text: writable ? "No description yet. Choose Edit to add one." : "No description." }));
  const sameYear = state.events.filter((x) => x.year === e.year && x.id !== e.id).sort((a, b) => dateOrder(a, b) || a.title.localeCompare(b.title));
  if (sameYear.length) {
    kids.push(h("section", { class: "same-year", "aria-label": `Other events in ${fmtYear(e.year)}` },
      h("h3", { text: `Also in ${fmtYear(e.year)}` }),
      sameYear.map((x) => h("button", { type: "button", text: x.title, onclick: () => selectEvent(x.id, { fly: true }) }))));
  }
  // other events within 25 km of this one
  const near = state.events.filter((x) => x.id !== e.id && d3.geoDistance([x.lng, x.lat], [e.lng, e.lat]) * 6371 <= 25).sort(dateOrder);
  if (near.length) {
    kids.push(h("section", { class: "same-year", "aria-label": "Other events at this place" },
      h("h3", { text: `Also here${e.place ? ": " + e.place.split(",")[0] : ""}` }),
      near.map((x) => h("button", { type: "button", onclick: () => selectEvent(x.id, { fly: true }) },
        h("span", { class: "sy-year", text: fmtYear(x.year) }), x.title))));
  }
  if (d == null) kids.push(h("div", { class: "d-actions" }, h("button", { class: "btn", type: "button", text: `Move timeline to ${fmtYear(e.year)}`, onclick: () => setYear(e.year) })));
  if (writable) {
    if (!confirmDelete) {
      kids.push(h("div", { class: "d-actions" },
        h("button", { class: "btn", type: "button", text: "Edit", onclick: () => openForm(e.id) }),
        h("button", { class: "btn danger", type: "button", text: "Delete", onclick: () => { confirmDelete = true; renderDetail(); } })));
    } else {
      const go = h("button", { class: "btn danger-solid", type: "button", text: "Delete event" });
      go.addEventListener("click", async () => {
        go.disabled = true;
        try { await removeEvent(e.id); closeDetail({ focus: true }); toast("Event deleted"); }
        catch (err) { handleWriteError(err); go.disabled = false; toast(describeError(err)); }
      });
      kids.push(h("div", { class: "confirm" }, h("span", { text: `Delete “${e.title}”? This can't be undone.` }),
        h("div", { class: "row" }, go, h("button", { class: "btn", type: "button", text: "Cancel", onclick: () => { confirmDelete = false; renderDetail(); } }))));
    }
  }
  box.replaceChildren(h("div", { class: "detail" }, ...kids));
}

// ---------- add / edit form
const F = {
  title: $("#fTitle"), year: $("#fYear"), era: $("#fEra"), day: $("#fDay"), month: $("#fMonth"), place: $("#fPlace"),
  lat: $("#fLat"), lng: $("#fLng"), cat: $("#fCat"), desc: $("#fDesc"),
  err: $("#formErr"), save: $("#fSave"), locText: $("#fLocText"), heading: $("#formTitle"),
};
(() => {
  const dl = $("#placeList"), names = new Set();
  for (const p of PLACES) names.add(p.name);
  for (const c of COUNTRIES) names.add(c.name);
  dl.append(...[...names].sort((a, b) => a.localeCompare(b)).map((n) => h("option", { value: n })));
  MONTHS.forEach((m, i) => F.month.append(h("option", { value: String(i + 1), text: m })));
})();
// Save stays off until everything but the day and month is filled in
function formComplete() {
  const y = parseYear(F.year.value, F.era.value);
  return !!(F.title.value.trim() && y != null && !Number.isNaN(y) && F.place.value.trim() && state.draft && F.cat.value && F.desc.value.trim());
}
function updateSave() { if (F.save.textContent !== "Saving…") F.save.disabled = !formComplete(); }
$("#formView").addEventListener("input", updateSave);
$("#formView").addEventListener("change", updateSave);
function openForm(id) {
  stopPlay();
  const e = id ? byId(id) : null;
  state.editingId = e ? e.id : null;
  F.heading.textContent = e ? "Edit event" : "Add an event";
  F.save.textContent = e ? "Save changes" : "Save event";
  F.title.value = e ? e.title : "";
  const d = toDisplay(e ? e.year : state.year);
  F.year.value = e ? String(d.n) : "";
  F.era.value = d.era;
  F.month.value = e && e.month ? String(e.month) : "";
  F.day.value = e && e.day ? String(e.day) : "";
  F.place.value = e ? e.place : "";
  F.cat.value = e ? e.category : "";
  F.desc.value = e ? e.description : "";
  state.placeAuto = !e || !e.place;
  state.draft = e ? { lat: e.lat, lng: e.lng } : null;
  F.err.hidden = true;
  state.view = "form";
  renderView();
  renderDraft();
  $("#panelBody").scrollTop = 0;
  F.title.focus({ preventScroll: true });
  if (narrow.matches) $("#formView").scrollIntoView({ block: "start", behavior: reduceMotion.matches ? "auto" : "smooth" });
  updateSave();
}
function closeForm() {
  state.view = state.editingId && byId(state.editingId) ? "detail" : "list";
  state.editingId = null; state.draft = null;
  renderView();
}
function setDraft(lat, lng, source) {
  state.draft = { lat: clamp(lat, -90, 90), lng: ((lng + 540) % 360) - 180 };
  if ((source === "globe" || source === "inputs") && (state.placeAuto || !F.place.value.trim())) {
    F.place.value = describeLocation(state.draft.lng, state.draft.lat);
    state.placeAuto = true;
  }
  if (source !== "inputs") { F.lat.value = state.draft.lat.toFixed(3); F.lng.value = state.draft.lng.toFixed(3); }
  if (source === "place") globe.flyTo(state.draft.lng, state.draft.lat);
  F.err.hidden = true;
  renderDraft();
}
function renderDraft() {
  if (state.draft) {
    F.locText.className = "loc-text";
    F.locText.textContent = `Pinned at ${fmtCoord(state.draft.lat, state.draft.lng)}. Click the globe again to move it.`;
    if (document.activeElement !== F.lat) F.lat.value = state.draft.lat.toFixed(3);
    if (document.activeElement !== F.lng) F.lng.value = state.draft.lng.toFixed(3);
  } else {
    F.locText.className = "loc-text none";
    F.locText.textContent = "No location yet. Click the globe or pick a place above.";
    F.lat.value = ""; F.lng.value = "";
  }
  globe.request();
  updateSave();
}
function tryPlace() {
  const p = PLACE_INDEX.get(F.place.value.trim().toLowerCase());
  if (p) { state.placeAuto = false; setDraft(p.lat, p.lng, "place"); }
}
F.place.addEventListener("input", () => { state.placeAuto = false; tryPlace(); });
F.place.addEventListener("change", tryPlace);
// one coordinate as typed or pasted: "51.5074", "-0.1278", "51,5", "51.5° N", "0.12 W"
function parseCoord(text, axis) {
  const m = String(text || "").trim().toUpperCase().replace(/(\d),(\d)/g, "$1.$2").match(/^([+-]?\d+(?:\.\d+)?)\s*°?\s*([NSEW])?$/);
  if (!m) return NaN;
  let v = parseFloat(m[1]);
  if (m[2]) {
    if ((axis === "lat") !== (m[2] === "N" || m[2] === "S")) return NaN;
    if (m[2] === "S" || m[2] === "W") v = -Math.abs(v);
  }
  return v;
}
let coordFly = 0;
function coordsTyped(ev) {
  // a pasted pair ("51.5074, -0.1278" or "51.5° N, 0.12° W") is split across both boxes
  const COORD = "([+-]?\\d+(?:\\.\\d+)?\\s*°?\\s*[NSEWnsew]?)";
  const pair = ev.target.value.match(new RegExp("^\\s*" + COORD + "\\s*[,;\\s]\\s*" + COORD + "\\s*$"));
  if (pair && Number.isFinite(parseCoord(pair[1], "lat")) && Number.isFinite(parseCoord(pair[2], "lng"))) {
    F.lat.value = pair[1].trim(); F.lng.value = pair[2].trim();
  }
  const lat = parseCoord(F.lat.value, "lat"), lng = parseCoord(F.lng.value, "lng");
  if (!Number.isFinite(lat) || !Number.isFinite(lng) || Math.abs(lat) > 90 || Math.abs(lng) > 180) return;
  const typed = [F.lat.value, F.lng.value];
  setDraft(lat, lng, "inputs");
  [F.lat.value, F.lng.value] = typed;   // keep what was typed rather than the rounded copy
  clearTimeout(coordFly);
  coordFly = setTimeout(() => { if (state.draft) globe.flyTo(state.draft.lng, state.draft.lat); }, 450);
}
for (const inp of [F.lat, F.lng]) inp.addEventListener("input", coordsTyped);
$("#formBack").addEventListener("click", closeForm);
$("#formCancel").addEventListener("click", closeForm);
$("#addBtn").addEventListener("click", () => openForm(null));
function formError(msg, field) { F.err.textContent = msg; F.err.hidden = false; if (field) field.focus(); }
$("#formView").addEventListener("submit", async (ev) => {
  ev.preventDefault();
  const title = F.title.value.trim();
  if (!title) return formError("Give the event a title.", F.title);
  const year = parseYear(F.year.value, F.era.value);
  if (year == null || Number.isNaN(year)) return formError("Enter the year as a number, such as 1066 or 44 BC.", F.year);
  if (year > NOW_YEAR) return formError(`That year is in the future. Enter ${NOW_YEAR} or earlier.`, F.year);
  const month = F.month.value ? Number(F.month.value) : null;
  let day = null;
  if (F.day.value.trim()) {
    if (!month) return formError("Pick a month to go with the day, or clear the day.", F.month);
    day = Number(F.day.value.trim());
    if (!Number.isInteger(day) || day < 1 || day > MONTH_DAYS[month - 1]) return formError(`${MONTHS[month - 1]} has days 1 to ${MONTH_DAYS[month - 1]}.`, F.day);
  }
  if (!state.draft) return formError("Choose where it happened: click the globe or pick a place.", F.place);
  const prev = state.editingId ? byId(state.editingId) : null;
  const body = {
    title, year, month, day, place: F.place.value.trim().slice(0, 120),
    lat: Math.round(state.draft.lat * 1000) / 1000, lng: Math.round(state.draft.lng * 1000) / 1000,
    category: F.cat.value || "", description: F.desc.value.trim().slice(0, 4000),
    example: false, createdAt: prev ? prev.createdAt : Date.now(), updatedAt: Date.now(),
  };
  F.save.disabled = true; F.save.textContent = "Saving…";
  try {
    const id = await putEvent(state.editingId, body);
    state.editingId = null; state.draft = null;
    state.selectedId = id;
    setYear(year, { settle: false });
    globe.flyTo(body.lng, body.lat);
    state.view = "detail";
    renderView();
    toast(prev ? "Changes saved" : "Event added");
    keepStorage();
  } catch (err) {
    handleWriteError(err);
    formError(describeError(err));
  } finally {
    F.save.textContent = state.editingId ? "Save changes" : "Save event";
    updateSave();
  }
});

function onScrubStart() {
  globe.closeFan();
  if (state.view === "detail") { state.view = "list"; state.tab = "now"; state.selectedId = null; confirmDelete = false; renderView(); }
}

// ======================================================================
// Daily quiz: guess where and when events happened. One quiz a day, the same for everyone: its events
// always come from the shared logbook (or, with none set up, from this logbook). Once it's finished
// only that day's score is shown until the next day.
// ======================================================================
const QUIZ_ROUNDS = 5;
// The record: { day, ids: the day's events, results: one per answered round, done, name: what the
// scoreboard calls you, history: { day: { score, rounds } } for every finished quiz }. It's kept in this browser (one per account, plus one for signed out) and,
// when signed in, in the account at users/<uid>/quiz/daily so it follows you between devices.
// Version 2 scores each event out of 200. Version 1 used 10,000 and is converted when it's read; it
// had its own storage key, so a page still running the old version can't overwrite the new record.
const QUIZ_VERSION = 2, QUIZ_KEY = "chronoglobe:quiz:v2", OLD_QUIZ_KEY = "chronoglobe:quiz:v1";
const quizMem = new Map();   // stands in when the browser won't store it
const quizSync = { unsub: null, ready: true, waiters: [], reopen: false };
const quizKey = () => (cloud.user ? `${QUIZ_KEY}:${cloud.user.uid}` : QUIZ_KEY);
const quizDoc = () => cloud.db.collection("users").doc(cloud.user.uid).collection("quiz").doc("daily");
// the local calendar day, so the quiz changes at the player's own midnight
function dayKey(offset = 0) {
  const d = new Date(); d.setDate(d.getDate() + offset);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function normQuiz(r) {
  if (!r || typeof r !== "object") return null;
  const scale = (n) => (r.v === QUIZ_VERSION ? n : Math.round(n / 50));
  const history = {};
  for (const [d, x] of Object.entries(r.history || {})) {
    if (/^\d{4}-\d\d-\d\d$/.test(d) && x && Number.isFinite(x.score) && x.rounds >= 1) history[d] = { score: scale(x.score), rounds: x.rounds };
  }
  const extra = typeof r.name === "string" ? { history, name: cleanName(r.name) } : { history };
  const results = !Array.isArray(r.results) ? null : r.results.map((x) => { const place = scale(x.place), time = scale(x.time); return Object.assign({}, x, { place, time, total: place + time }); });
  // a day beyond tomorrow comes from a wrong clock and would block every quiz until then
  const ok = typeof r.day === "string" && r.day <= dayKey(1) && Array.isArray(r.ids) && results;
  return ok ? logScore({ v: QUIZ_VERSION, day: r.day, ids: r.ids.map(String), results, done: !!r.done, ...extra }) : { v: QUIZ_VERSION, day: "", ids: [], results: [], done: false, ...extra };
}
// a finished quiz goes into the history, which is all that's left of it once the next one starts
function logScore(rec) {
  if (rec.done && rec.results.length) rec.history = Object.assign({}, rec.history, { [rec.day]: { score: quizTotal(rec), rounds: rec.results.length } });
  return rec;
}
function readQuiz(key = quizKey()) {
  let raw = quizMem.get(key);
  if (raw == null) raw = lsGet(key);
  if (raw == null) raw = lsGet(key.replace(QUIZ_KEY, OLD_QUIZ_KEY));
  try { return normQuiz(JSON.parse(raw || "null")); } catch (_) { return null; }
}
function keepQuiz(rec, key = quizKey()) {
  const raw = JSON.stringify(rec);
  if (lsSet(key, raw)) quizMem.delete(key); else quizMem.set(key, raw);
}
function saveQuiz(rec) {
  logScore(rec);
  keepQuiz(rec);
  if (state.store === "cloud") pushQuiz(rec);
  renderGameBtn();
}
// if the account refuses it (rules not published yet), the copy in this browser still counts
function pushQuiz(rec) { quizDoc().set(rec).catch((err) => console.warn("Chronoglobe: the quiz isn't syncing", err && err.code)); }
// is a's quiz further on than b's? a later day, or more rounds answered on the same day
const quizAhead = (a, b) => a.day > b.day || (a.day === b.day && (a.done !== b.done ? a.done : a.results.length > b.results.length));
function mergeQuiz(mine, theirs) {
  if (!mine || !theirs) return mine || theirs;
  const [first, other] = quizAhead(mine, theirs) ? [mine, theirs] : [theirs, mine];
  const name = first.name != null ? first.name : other.name;
  return Object.assign({}, first, { history: Object.assign({}, other.history, first.history) }, name != null ? { name } : {});
}
function startQuizSync() {
  stopQuizSync();
  // a quiz played signed out in this browser joins the account, like events do
  const own = readQuiz(QUIZ_KEY);
  if (own) { keepQuiz(mergeQuiz(own, readQuiz())); quizMem.delete(QUIZ_KEY); lsSet(QUIZ_KEY, ""); }
  quizSync.ready = false;
  quizSync.unsub = quizDoc().onSnapshot((snap) => {
    if (!snap.exists && snap.metadata.fromCache) return;
    const mine = readQuiz(), theirs = snap.exists ? normQuiz(snap.data()) : null;
    const rec = mergeQuiz(mine, theirs);
    if (rec) keepQuiz(rec);
    if (mine && (!theirs || quizAhead(mine, theirs) || Object.keys(mine.history).some((d) => !theirs.history[d]))) pushQuiz(rec);
    quizIsReady();
    quizChanged();
  }, (err) => { console.warn("Chronoglobe: the quiz isn't syncing", err && err.code); quizIsReady(); });
}
function stopQuizSync() {
  if (quizSync.unsub) { quizSync.unsub(); quizSync.unsub = null; }
  quizIsReady();
}
function quizIsReady() { quizSync.ready = true; quizSync.waiters.splice(0).forEach((f) => f()); }
// the record changed on another device or in another tab
function quizChanged() {
  renderGameBtn();
  const g = state.game, rec = readQuiz();
  if (g && rec && rec.day === g.day && rec.results.length > g.results.length) openQuiz();
}
const quizDone = () => { const r = readQuiz(); return !!(r && r.done && r.day >= dayKey()); };
function renderGameBtn() {
  const done = quizDone();
  $("#gameBtnLabel").textContent = done ? "Today's score" : "Daily quiz";
  $("#gameBtn").title = done ? "See how you did today. The next quiz is tomorrow." : "Guess where and when events happened. A new quiz every day, the same for everyone.";
}
// ---------- scoreboard: scores/<day>/players/<uid> = { name, score, rounds, at }
// Everyone who finishes the day's quiz while signed in can add their score, under a name they choose
// (never their Google name without them confirming it). Later days are added by themselves.
const BOARD_MAX = 50, NAME_MAX = 20;
const board = { unsub: null, day: "", rows: null, failed: false, editing: false };
const cleanName = (v) => [...String(v || "").replace(/\s+/g, " ").replace(/\p{C}/gu, "").trim()].slice(0, NAME_MAX).join("").trim();
const playersCol = (day) => cloud.db.collection("scores").doc(day).collection("players");
const quizTotal = (rec) => rec.results.reduce((sum, r) => sum + r.total, 0);
async function postScore(rec) {
  if (state.store !== "cloud" || !rec || !rec.done || !rec.name) return;
  await playersCol(rec.day).doc(cloud.user.uid).set({ name: rec.name, score: quizTotal(rec), rounds: rec.results.length, at: Date.now() });
}
function openBoard(day) {
  closeBoard();
  if (!cloud.db) return;
  board.day = day;
  // in case it didn't get through when the quiz was finished
  const rec = readQuiz();
  if (rec && rec.day === day) postScore(rec).catch(() => {});
  board.unsub = playersCol(day).orderBy("score", "desc").limit(BOARD_MAX).onSnapshot((snap) => {
    if (snap.metadata.fromCache && !snap.docs.length) return;
    board.failed = false;
    board.rows = snap.docs.map((d) => { const r = d.data(); return { id: d.id, name: cleanName(r.name) || "Player", score: Number(r.score) || 0, at: Number(r.at) || 0 }; })
      .sort((a, b) => b.score - a.score || a.at - b.at);
    renderBoard();
    if (!$("#boardMe").contains(document.activeElement)) renderBoardMe();
  }, (err) => { console.warn("Chronoglobe: the scoreboard is unavailable", err && err.code); board.failed = true; renderBoard(); renderBoardMe(); });
  renderBoard(); renderBoardMe();
}
function closeBoard() {
  if (board.unsub) board.unsub();
  Object.assign(board, { unsub: null, day: "", rows: null, failed: false, editing: false });
}
function renderBoard() {
  const list = $("#boardList");
  if (!list) return;
  if (!board.rows || !board.rows.length) {
    list.replaceChildren(h("p", { class: "g-hint", text: board.failed ? "The scoreboard can't be loaded right now." : board.rows ? "No scores yet. Be the first." : "Loading the scoreboard…" }));
    return;
  }
  const uid = cloud.user && cloud.user.uid;
  const row = (r, rank) => h("li", { class: "g-row g-rank" + (r.id === uid ? " g-me" : "") },
    h("i", { text: rank }), h("span", { class: "g-name", text: r.id === uid ? `${r.name} (you)` : r.name }), h("b", { text: fmtNum(r.score) }));
  // equal scores share a place
  const items = board.rows.map((r) => row(r, String(board.rows.findIndex((x) => x.score === r.score) + 1)));
  const rec = readQuiz();
  if (uid && rec && rec.name && rec.done && rec.day === board.day && board.rows.length >= BOARD_MAX && !board.rows.some((r) => r.id === uid)) items.push(row({ id: uid, name: rec.name, score: quizTotal(rec) }, "–"));
  list.replaceChildren(h("ol", { class: "g-rows" }, items));
}
// the player's own part: sign in, choose a name, or change it
function renderBoardMe() {
  const me = $("#boardMe");
  if (!me) return;
  if (board.failed) { me.replaceChildren(); return; }
  if (state.store !== "cloud") {
    me.replaceChildren(h("div", { class: "g-join" }, h("span", { class: "g-hint", text: "Sign in to add your score." }),
      h("button", { class: "btn", type: "button", text: "Sign in", onclick: () => { quizSync.reopen = true; signIn(); } })));
    return;
  }
  const rec = readQuiz(), uid = cloud.user.uid;
  if (!rec || rec.day !== board.day || !rec.done) { me.replaceChildren(); return; }
  if (rec.name && !board.editing) {
    me.replaceChildren(h("div", { class: "g-join" }, h("span", { class: "g-hint", text: `You're on the board as ${rec.name}.` }),
      h("button", { class: "btn ghost", type: "button", text: "Change name", onclick: () => { board.editing = true; renderBoardMe(); $("#boardName").focus(); } }),
      h("button", { class: "btn ghost", type: "button", text: "Remove me", onclick: () => {
        rec.name = ""; saveQuiz(rec); renderBoardMe();
        playersCol(board.day).doc(uid).delete().catch(() => toast("Your score couldn't be removed. Try again."));
      } })));
    return;
  }
  const input = h("input", { id: "boardName", maxlength: String(NAME_MAX), autocomplete: "nickname", "aria-label": "Name on the scoreboard", placeholder: "Your name",
    value: rec.name || cleanName((cloud.user.displayName || "").split(" ")[0]) });
  const add = h("button", { class: "btn primary", type: "submit", text: rec.name ? "Save name" : "Add my score" });
  const sync = () => { add.disabled = !cleanName(input.value); };
  input.addEventListener("input", sync); sync();
  me.replaceChildren(h("form", { class: "g-join", onsubmit: async (ev) => {
    ev.preventDefault();
    const name = cleanName(input.value), cur = readQuiz();
    if (!name || !cur || cur.day !== board.day) return;
    add.disabled = true;
    try {
      await postScore(Object.assign({}, cur, { name }));
      cur.name = name; saveQuiz(cur); board.editing = false;
      renderBoard(); renderBoardMe();
    } catch (err) {
      console.warn("Chronoglobe: score not added", err && err.code);
      toast("Your score couldn't be added. Try again later.");
      sync();
    }
  } }, input, add), h("p", { class: "g-hint", text: "Everyone who plays can see this name and your score." }));
}
// The events quizzes are drawn from. Read fresh rather than taken from the list on screen, which may
// be an old copy kept on this device and would give this player a different quiz.
const quizPool = { day: "", events: null };
async function loadQuizPool() {
  if (!SHOWCASE) { quizPool.events = state.events; return; }
  if (quizPool.events && quizPool.day === dayKey()) return;
  if (!cloud.db) throw new Error("not connected");
  const snap = await Promise.race([
    cloud.db.collection("users").doc(SHOWCASE).collection("events").get(),
    new Promise((_, no) => setTimeout(() => no(new Error("timed out")), 10000))]);
  Object.assign(quizPool, { day: dayKey(), events: snap.docs.map((d) => normEvent(d.id, d.data())).filter(Boolean) });
}
const quizEvent = (id) => (quizPool.events || []).find((e) => e.id === id) || null;
// The day's events, worked out from the date and the logbook alone so every player gets the same ones.
// It replays the days since quizzes began: each takes events not asked yet, then those asked longest
// ago. An event can only be in quizzes for days that began, everywhere on Earth, after it was added, so
// adding one can't change a quiz people are already playing.
const QUIZ_EPOCH = "2026-12-22", DAY_MS = 86400000;
function pickQuiz(day, events) {
  const mix = (str) => {
    let x = 2166136261;
    for (let i = 0; i < str.length; i++) x = Math.imul(x ^ str.charCodeAt(i), 16777619);
    x = Math.imul(x ^ (x >>> 16), 2246822507); x = Math.imul(x ^ (x >>> 13), 3266489909);
    return (x ^ (x >>> 16)) >>> 0;
  };
  // the shuffle is fixed, so deleting an event moves the rest up by one instead of reordering them all
  const all = events.map((e) => ({ id: e.id, added: e.createdAt || 0, last: -1, k: mix(`${QUIZ_EPOCH}:${e.id}`) }))
    .sort((a, b) => a.k - b.k || (a.id < b.id ? -1 : 1));
  const end = Date.parse(day);
  let picked = [];
  for (let t = Math.min(Date.parse(QUIZ_EPOCH), end); t <= end; t += DAY_MS) {
    const inTime = all.filter((e) => e.added < t - 14 * 3600000);   // the earliest time zone is UTC+14
    picked = (inTime.length >= QUIZ_ROUNDS ? inTime : all.slice()).sort((a, b) => a.last - b.last).slice(0, QUIZ_ROUNDS);
    for (const e of picked) e.last = t;
  }
  return picked.map((e) => e.id);
}
// Both halves fall off gently for near misses and reach exactly 0 at a limit: (1 - off/limit)²
const falloff = (off, limit) => Math.round(100 * Math.pow(Math.max(0, 1 - off / limit), 2));
// up to 100 for the place: 100 km = 96, 500 km = 81, 1,000 km = 64, 2,000 km = 36, 3,500 km = 9,
// 5,000 km or more = 0
const placePoints = (km) => falloff(km, 5000);
// up to 100 for the year, with more leeway the longer ago it was: the limit is 50 years + 25% of
// the event's age (62 years for 1977, about 680 for 480 BC)
const timePoints = (off, year) => falloff(off, 50 + 0.25 * Math.max(0, NOW_YEAR - year));
const fmtNum = (n) => n.toLocaleString("en");
let quizOpening = false;
async function startQuiz() {
  if (quizOpening) return;
  if (state.store === "connecting") { toast("Still loading. Try again in a moment."); return; }
  quizOpening = true;
  $("#gameBtn").setAttribute("aria-busy", "true");
  try {
    // signed in: hear from the account first, in case today's quiz was played on another device
    if (!quizSync.ready) await new Promise((r) => { quizSync.waiters.push(r); setTimeout(r, 3000); });
    if (!quizDone()) await loadQuizPool();
  } catch (err) {
    console.warn("Chronoglobe: couldn't load the quiz", err && (err.code || err.message));
    toast("Couldn't load today's quiz. Check your connection and try again.");
    return;
  } finally {
    quizOpening = false;
    $("#gameBtn").removeAttribute("aria-busy");
  }
  openQuiz();
}
function openQuiz() {
  let rec = readQuiz();
  if (!rec || rec.day < dayKey()) rec = { v: QUIZ_VERSION, day: dayKey(), ids: [], results: [], done: false, history: rec ? rec.history : {}, ...(rec && rec.name != null ? { name: rec.name } : {}) };
  if (!rec.done) {
    // drop unanswered events that have been deleted since the quiz was set
    rec.ids = rec.ids.filter((id, i) => i < rec.results.length || quizEvent(id));
    if (!rec.ids.length) rec.ids = pickQuiz(rec.day, quizPool.events || []);
    if (!rec.ids.length) {
      toast(SHOWCASE ? "There's no quiz today. Try again tomorrow." : "Add a few events first, then the quiz can test you on them.");
      if (state.game) quitQuiz();
      return;
    }
    rec.done = rec.results.length >= rec.ids.length;
    saveQuiz(rec);
  }
  stopPlay();
  closeBoard();
  if (state.view === "form") closeForm();
  closeDetail();
  state.game = { day: rec.day, pool: rec.ids.map(quizEvent), round: rec.results.length, results: rec.results.slice(), guess: null, revealed: false };
  document.body.classList.add("gaming");
  hideTip();
  const v = globe.getView();
  globe.flyTo(-v.rot[0], -v.rot[1], { zoom: 1 });
  renderQuiz();
  globe.request();
}
function quitQuiz() {
  state.game = null;
  closeBoard();
  quizSync.reopen = false;
  document.body.classList.remove("gaming");
  $("#gameCard").hidden = true; $("#gamePop").hidden = true;
  renderView(); update(); globe.request();
}
function placeGuess(lat, lng) {
  const g = state.game;
  g.guess = { lat, lng };
  renderQuiz();
  globe.request();
  const input = $("#gYear");
  if (input) input.focus({ preventScroll: true });
}
function submitGuess() {
  const g = state.game, e = g.pool[g.round];
  const y = parseYear($("#gYear").value, $("#gEra").value);
  if (y == null || Number.isNaN(y) || y > NOW_YEAR) {
    const err = $("#gErr"); err.hidden = false;
    err.textContent = y > NOW_YEAR ? `That's in the future. Enter ${NOW_YEAR} or earlier.` : "Enter a year, like 1066 or 44 BC.";
    return;
  }
  const km = Math.round(d3.geoDistance([g.guess.lng, g.guess.lat], [e.lng, e.lat]) * 6371);
  const off = Math.abs(y - e.year);
  const r = { id: e.id, title: e.title, guessYear: y, km, off, place: placePoints(km), time: timePoints(off, e.year) };
  r.total = r.place + r.time;
  g.results.push(r);
  // an answer counts at once, so reloading or leaving can't undo it
  const rec = readQuiz();
  if (rec && rec.day === g.day) {
    rec.results = g.results.slice();
    rec.done = g.results.length >= g.pool.length;
    saveQuiz(rec);
    // already on the scoreboard on an earlier day: this score joins it without asking again
    postScore(rec).catch(() => {});
  }
  g.revealed = true;
  renderQuiz();   // first, so the result tag can be measured
  frameReveal();
}
// The result tag sits on one side of the real spot: the side facing away from the guess, so the line
// between the two pins runs the other way and the tag never covers it.
const POP_GAP = 18, POP_MARGIN = 12;
function popRect(side, ax, ay, tw, th) {
  if (side === "above") return [ax - tw / 2, ay - POP_GAP - th, ax + tw / 2, ay - POP_GAP];
  if (side === "below") return [ax - tw / 2, ay + POP_GAP, ax + tw / 2, ay + POP_GAP + th];
  if (side === "left") return [ax - POP_GAP - tw, ay - th / 2, ax - POP_GAP, ay + th / 2];
  return [ax + POP_GAP, ay - th / 2, ax + POP_GAP + tw, ay + th / 2];
}
// slide a tag along the edge it's attached by (sideways above or below the pin, up or down beside it)
// so it lines up with an area; the arrow still points at the pin
function slide(r, side, area) {
  const i = side === "above" || side === "below" ? 0 : 1;
  const a = area[i] - r[i], b = area[i + 2] - r[i + 2], d = clamp(0, Math.min(a, b), Math.max(a, b));
  const out = r.slice(); out[i] += d; out[i + 2] += d;
  return out;
}
// the two sides that face away from the guess: one up or down, one left or right
const awaySides = (gx, gy, ax, ay) => [ay <= gy ? "above" : "below", ax >= gx ? "right" : "left"];
// the free part of the globe view: everything below the round card
function freeArea() {
  const { W, H } = globe.getSize(), card = $("#gameCard");
  const top = card.hidden ? 0 : card.offsetTop + card.offsetHeight;
  return [POP_MARGIN, top + POP_MARGIN, W - POP_MARGIN, H - POP_MARGIN];
}
const popSize = () => { const pop = $("#gamePop"); return [pop.offsetWidth || 240, pop.offsetHeight || 110]; };
// Zoom in as far as the guess, the real spot and the tag all fit in the free area (with room to
// spare, so there's some map around them), then centre on them.
function frameReveal() {
  const g = state.game, e = g.pool[g.round];
  const a = [g.guess.lng, g.guess.lat], b = [e.lng, e.lat], mid = d3.geoInterpolate(a, b)(0.5);
  const { W, H, R } = globe.getSize(), [tw, th] = popSize(), free = freeArea();
  const fw = Math.min(free[2] - free[0], Math.max(tw, (free[2] - free[0]) * 0.9)), fh = (free[3] - free[1]) * 0.9;
  const proj = d3.geoOrthographic().translate([W / 2, H / 2]);
  // the box around both pins and the tag on a given side, at a given zoom and centre
  const box = (z, side, c = mid) => {
    proj.rotate([-c[0], -c[1]]).scale(R * z);
    const [gx, gy] = proj(a), [ax, ay] = proj(b), m = 36;
    const pins = [Math.min(gx, ax) - m, Math.min(gy, ay) - m, Math.max(gx, ax) + m, Math.max(gy, ay) + m];
    const t = slide(popRect(side, ax, ay, tw, th), side, pins);
    return [Math.min(pins[0], t[0]), Math.min(pins[1], t[1]), Math.max(pins[2], t[2]), Math.max(pins[3], t[3])];
  };
  const fits = (bx) => bx[2] - bx[0] <= fw && bx[3] - bx[1] <= fh;
  proj.rotate([-mid[0], -mid[1]]).scale(R);
  const [gx, gy] = proj(a), [ax, ay] = proj(b);
  let best = null;
  for (const side of awaySides(gx, gy, ax, ay)) {
    let lo = 1, hi = 8;
    if (!fits(box(lo, side))) { if (!best) best = { side, z: 1 }; continue; }
    for (let i = 0; i < 18; i++) { const z = (lo + hi) / 2; if (fits(box(z, side))) lo = z; else hi = z; }
    if (!best || lo > best.z + 0.02) best = { side, z: lo };
  }
  g.side = best.side;
  // turn the globe until the middle of that box sits in the middle of the free area
  let c = mid;
  for (let i = 0; i < 4; i++) {
    const bx = box(best.z, best.side, c);
    const dx = (bx[0] + bx[2]) / 2 - (free[0] + free[2]) / 2, dy = (bx[1] + bx[3]) / 2 - (free[1] + free[3]) / 2;
    if (Math.abs(dx) + Math.abs(dy) < 2) break;
    const n = proj.invert([W / 2 + dx, H / 2 + dy]);
    if (!n || !Number.isFinite(n[0]) || d3.geoDistance(n, mid) > 0.8) break;
    c = n;
  }
  globe.flyTo(c[0], c[1], { zoom: best.z });
}
function nextRound() {
  const g = state.game;
  g.round++; g.guess = null; g.revealed = false; g.side = null;
  const v = globe.getView();
  globe.flyTo(-v.rot[0], -v.rot[1], { zoom: 1 });
  renderQuiz();
  globe.request();
}
function renderQuiz() {
  const g = state.game, card = $("#gameCard"), pop = $("#gamePop");
  if (!g) { card.hidden = true; pop.hidden = true; return; }
  card.hidden = false;
  if (g.showResults) { renderResults(card); pop.hidden = true; return; }
  const n = g.pool.length;
  if (g.round >= n) {
    const total = g.results.reduce((s, r) => s + r.total, 0);
    const today = g.day >= dayKey();
    card.replaceChildren(
      h("span", { class: "g-round", text: `${today ? "Today's score" : "Your score"} · ${fmtDay(g.day)}` }),
      h("span", { class: "g-score", text: `${fmtNum(total)}` }),
      h("p", { class: "g-hint", text: `out of ${fmtNum(n * 200)}` }),
      h("div", { class: "g-scroll" },
      cloud.db ? h("section", { class: "g-board", "aria-label": "Scoreboard" }, h("h3", { class: "g-sub", text: "Scoreboard" }), h("div", { id: "boardList", "aria-live": "polite" }), h("div", { id: "boardMe" })) : null,
      h("h3", { class: "g-sub", text: "Your rounds" }),
      h("div", { class: "g-rows" }, g.results.map((r) => h("div", { class: "g-row" },
        h("span", null, h("span", { text: r.title }), 
          h("span", { class: "g-split" }, h("span", { text: `Place: ${fmtNum(r.km)} km out` }), h("span", { text: fmtNum(r.place) })),
          h("span", { class: "g-split" }, h("span", { text: `Year: ${r.off ? `${yrs(r.off)} out` : "spot on"}` }), h("span", { text: fmtNum(r.time) }))),
        h("b", { text: fmtNum(r.total) }))))),
      h("p", { class: "g-hint", text: today ? "The next quiz is tomorrow." : "A new daily quiz is ready." }),
      h("div", { class: "g-actions" },
        h("button", { class: "btn primary", type: "button", text: "Back to logbook", onclick: quitQuiz }),
        h("button", { class: "btn", type: "button", text: "Past results", onclick: () => showResults(true) })));
    openBoard(g.day);
    pop.hidden = true;
    return;
  }
  const e = g.pool[g.round], last = g.round === n - 1;
  card.replaceChildren(...[
    h("span", { class: "g-round", text: `Round ${g.round + 1} of ${n}` }),
    h("h2", { class: "g-title", text: e.title }),
    g.revealed && e.description ? h("p", { class: "g-desc", text: e.description }) : null,
    g.revealed ? null : h("p", { class: "g-hint", text: g.guess ? "Enter the year, or click the globe again to move your pin." : "Where did it happen? Click the globe." }),
    h("div", { class: "g-actions" },
      g.revealed ? h("button", { class: "btn primary", type: "button", text: last ? "See your score" : "Next round", onclick: nextRound }) : null,
      g.revealed && last ? null : h("button", { class: "btn ghost", type: "button", text: "Finish later", onclick: quitQuiz }),
      g.revealed ? null : h("button", { class: "btn ghost", type: "button", text: "Past results", onclick: () => showResults(true) }))].filter(Boolean));
  if (!g.guess) { pop.hidden = true; return; }
  pop.hidden = false;
  if (!g.revealed) {
    const keep = $("#gYear") ? [$("#gYear").value, $("#gEra").value] : ["", "AD"];
    const era = h("select", { id: "gEra", "aria-label": "Era" }, h("option", { value: "AD", text: "AD" }), h("option", { value: "BC", text: "BC" }));
    era.value = keep[1];
    const year = h("input", { id: "gYear", inputmode: "numeric", autocomplete: "off", placeholder: "Year", value: keep[0],
      onkeydown: (ev) => { if (ev.key === "Enter") { ev.preventDefault(); submitGuess(); } } });
    pop.replaceChildren(h("span", { class: "g-lbl", text: "When did it happen?" }),
      h("div", { class: "g-in" }, year, era, h("button", { class: "btn primary", type: "button", text: "Guess", onclick: submitGuess })),
      h("p", { class: "g-err", id: "gErr", hidden: true }));
  } else {
    const r = g.results[g.results.length - 1];
    pop.replaceChildren(
      h("p", { class: "g-res" }, h("b", { text: fmtDate(e) }), e.place ? ` · ${e.place}` : ""),
      h("p", { class: "g-res" }, `You guessed ${fmtYear(r.guessYear)}: `, h("b", { text: `${fmtNum(r.km)} km away` }), " and ", h("b", { text: r.off ? `${yrs(r.off)} out` : "the exact year" }), "."),
      h("div", { class: "g-pts" }, h("span", { text: `Place ${fmtNum(r.place)}` }), h("span", { text: `Year ${fmtNum(r.time)}` }), h("strong", { text: fmtNum(r.total) })));
  }
  positionGamePop();
}
const fmtDay = (day) => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-GB", { day: "numeric", month: "long", ...(y !== NOW_YEAR ? { year: "numeric" } : {}) });
};
// ---------- past results: every finished quiz, newest first, with the average
function showResults(on) {
  if (!state.game) return;
  closeBoard();
  state.game.showResults = on;
  renderQuiz();
  globe.request();
}
function renderResults(card) {
  const g = state.game, rec = readQuiz(), history = (rec && rec.history) || {}, days = Object.keys(history).sort().reverse();
  const back = h("div", { class: "g-actions" },
    h("button", { class: "btn primary", type: "button", text: g.round >= g.pool.length ? "Back to score" : "Back to quiz", onclick: () => showResults(false) }));
  if (!days.length) {
    card.replaceChildren(h("span", { class: "g-round", text: "Your results" }), h("p", { class: "g-hint", text: "Finish a daily quiz and your score will be kept here." }), back);
    return;
  }
  const scores = days.map((d) => history[d].score), stat = (label, value) => h("div", null, h("dt", { text: label }), h("dd", { text: value }));
  card.replaceChildren(
    h("span", { class: "g-round", text: "Your results" }),
    h("dl", { class: "g-stats" },
      stat("Average", fmtNum(Math.round(scores.reduce((a, b) => a + b, 0) / scores.length))),
      stat("Best", fmtNum(Math.max(...scores))),
      stat("Played", fmtNum(days.length))),
    h("div", { class: "g-scroll" }, h("ol", { class: "g-rows" }, days.map((d) => h("li", { class: "g-row g-day" },
      h("span", { text: fmtDay(d) }),
      h("i", { class: "g-bar", "aria-hidden": "true" }, h("i", { style: `width: ${clamp(history[d].score / (history[d].rounds * 2), 0, 100)}%` })),
      h("b", { text: fmtNum(history[d].score) }))))),
    back);
}
// keep the popup on its pin (the guess while guessing, the real spot once revealed)
function positionGamePop() {
  const g = state.game, pop = $("#gamePop");
  if (!g || pop.hidden) return;
  const e = g.pool[g.round];
  const p = g.revealed && e ? { lng: e.lng, lat: e.lat } : g.guess;
  if (!p) return;
  const visible = globe.angleTo(p.lng, p.lat) < HALF_PI - 0.01;
  pop.style.visibility = visible ? "visible" : "hidden";
  if (!visible) return;
  const [x, y] = globe.project(p.lng, p.lat), [tw, th] = popSize(), free = freeArea();
  let line = [], options = ["above", "below"];
  if (g.revealed && g.guess) {
    // keep the tag off the line: prefer the side it's on, then the sides facing away from the guess
    const from = [g.guess.lng, g.guess.lat], [gx, gy] = globe.project(from[0], from[1]);
    line = d3.range(0, 1.0001, 1 / 24).map(d3.geoInterpolate(from, [p.lng, p.lat]))
      .filter((q) => globe.angleTo(q[0], q[1]) < HALF_PI).map((q) => globe.project(q[0], q[1]));
    options = [...new Set([g.side, ...awaySides(gx, gy, x, y), "above", "below", "left", "right"].filter(Boolean))];
  }
  const hits = (r) => line.filter(([lx, ly]) => lx > r[0] - 6 && lx < r[2] + 6 && ly > r[1] - 6 && ly < r[3] + 6).length;
  let side = null, r = null;
  for (const sd of options) {
    const t = slide(popRect(sd, x, y, tw, th), sd, free), i = sd === "above" || sd === "below" ? 0 : 1;
    const inside = t[0] >= free[0] - 1 && t[2] <= free[2] + 1 && t[1] >= free[1] - 1 && t[3] <= free[3] + 1;
    const reaches = [x, y][i] >= t[i] + 14 && [x, y][i] <= t[i + 2] - 14;   // the arrow still meets the pin
    if (inside && reaches && !hits(t)) { side = sd; r = t; break; }
  }
  if (side) { if (g.revealed) g.side = side; }
  else {
    // no room beside the pin: dock at the foot or the top of the free area, whichever is clearer of the line
    const cx = (free[0] + free[2]) / 2, foot = free[3] - 44;   // above the zoom buttons
    const at = (top) => [cx - tw / 2, top, cx + tw / 2, top + th];
    const low = at(Math.max(free[1], foot - th)), high = at(free[1]);
    side = "docked"; r = hits(high) < hits(low) ? high : low;
  }
  pop.style.left = r[0] + "px"; pop.style.top = r[1] + "px";
  pop.style.setProperty("--at", (side === "left" || side === "right" ? y - r[1] : x - r[0]) + "px");
  if (pop.dataset.side !== side) pop.dataset.side = side;
}
$("#gameBtn").addEventListener("click", startQuiz);
window.addEventListener("storage", (ev) => { if (ev.key === quizKey()) quizChanged(); });
// a page left open overnight offers the new day's quiz
setInterval(renderGameBtn, 60000);
document.addEventListener("visibilitychange", () => { if (!document.hidden) renderGameBtn(); });
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && state.game) quitQuiz(); });

// ---------- toast
let toastTimer = 0;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg; t.hidden = false;
  const live = $("#toastLive");
  live.textContent = "";
  requestAnimationFrame(() => { live.textContent = msg; });
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { t.hidden = true; }, 2600);
}

narrow.addEventListener("change", () => renderView());
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { timeline.layout(); globe.request(); });

// after a minute with no input, the globe turns slowly on its own (not while locked, playing or adding an event)
const IDLE_MS = 60000;
let idleTimer = 0;
function resetIdle() {
  globe.stopSpin();
  clearTimeout(idleTimer);
  idleTimer = setTimeout(() => {
    if (state.locked || play || state.scrubbing || state.view === "form" || state.game || document.hidden) { resetIdle(); return; }
    globe.startIdleSpin();
  }, IDLE_MS);
}
for (const type of ["pointerdown", "wheel", "keydown"]) window.addEventListener(type, resetIdle, { capture: true, passive: true });
document.addEventListener("visibilitychange", () => { if (!document.hidden) resetIdle(); });
resetIdle();

// read-only hooks for the end-to-end tests
window.__chronoglobe = Object.freeze({ pickQuiz, flyTo: (lng, lat) => globe.flyTo(lng, lat), quiz: () => state.game && { round: state.game.round, rounds: state.game.pool.length, revealed: state.game.revealed, results: state.game.results.map((r) => r.total), guess: state.game.guess, side: state.game.side || null, e: state.game.pool[state.game.round] || null }, fan: () => globe.fanPoints(), project: (lng, lat) => globe.project(lng, lat), idleSpinning: () => globe.isSpinning(), view: () => globe.getView(), labelsShown: () => globe.labelsShown(), spin: () => globe.spinSpeed(), fading: () => afterglow.size });

// ---------- boot
renderChrome(); renderStats(); renderView(); update();
$("#signInBtn").addEventListener("click", signIn);
// signed in on this device before: wait for the account's events instead of flashing this browser's own
if (window.CHRONOGLOBE_FIREBASE && (lsGet(SIGNED_IN_KEY) === "1" || SHOWCASE) && /^https?:$/.test(location.protocol)) {
  cloudWait = setTimeout(() => { if (state.store === "connecting") initStore(); }, 10000);
} else initStore();
initCloud();
})();
