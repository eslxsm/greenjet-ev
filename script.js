/* ---------- Icons (stroke line icons, 24px grid) ---------- */
const I = {
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  whatsapp: '<path d="M3 21l1.6-4.7A8.5 8.5 0 1 1 7.8 19.6z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.3-2-1-1 .8c-1-.4-1.6-1-2-2l.8-1-1-2z"/>',
  disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M12 5.5v.01M18.5 12h-.01M12 18.5v-.01M5.5 12h.01M16.6 7.4h-.01M16.6 16.6h-.01M7.4 16.6h.01M7.4 7.4h.01"/>',
  shock: '<path d="M12 2v3M12 19v3"/><rect x="8" y="5" width="8" height="14" rx="2"/><path d="M8 9.5l8 1.5M8 13l8 1.5"/>',
  reverse: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  modes: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  usb: '<path d="M12 2v14"/><path d="m8 6 4-4 4 4"/><circle cx="12" cy="19" r="3"/><path d="M7 11v2l5 3M17 9v3l-5 3"/>',
  display: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M6 14l3.5-4 3 2.5L17 8"/><path d="M8 22h8M12 18v4"/>',
  cruise: '<path d="M3.3 19a10 10 0 1 1 17.4 0"/><path d="m12 14 4.5-4.5"/><circle cx="12" cy="14" r="1.6"/>',
  remote: '<rect x="7" y="2" width="10" height="20" rx="3"/><circle cx="12" cy="8" r="2"/><path d="M12 14h.01M12 17.5h.01"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m11.5 11.5 9-9M16 7l3 3M19 4l2 2"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9.5 17V7h3.5a3 3 0 0 1 0 6H9.5"/>',
  led: '<path d="M9 18h6M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V16h8v-1.3A7 7 0 0 0 12 2z"/>',
  battery: '<rect x="2" y="7" width="17" height="10" rx="2"/><path d="M22 11v2"/><path d="m11 9-2 3h3l-2 3"/>',
  plug: '<path d="M12 22v-4M9 8V2M15 8V2M17 8v4a5 5 0 0 1-10 0V8z"/>',
  weight: '<circle cx="12" cy="5" r="2.5"/><path d="M6.5 8h11l2.5 13H4z"/>',
  idcard: '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M14 10h4M14 14h4M5 16c.6-1.2 1.7-2 3-2s2.4.8 3 2"/>',
  rupee: '<path d="M6 3h12M6 8h12M6 13l8.5 8M6 13h3a5 5 0 0 0 0-10"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6 2.4-.5 4.9-2 5.9-3"/>',
  wrench: '<path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.8-3.8a6 6 0 0 1-7.9 7.9l-6.9 6.9a2.1 2.1 0 0 1-3-3l6.9-6.9a6 6 0 0 1 7.9-7.9z"/>',
  bolt: '<path d="M13 2 4 14h8l-1 8 9-12h-8z"/>',
  tyre: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="4"/><path d="M12 2v6M12 16v6M2 12h6M16 12h6"/>',
  frame: '<path d="M3 17 9 7h6l6 10"/><path d="M9 7l3 10h9M3 17h9"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  sparkle: '<path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z"/>'
};
const svg = (n, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;
const paintIcons = (root = document) => root.querySelectorAll("i[data-i]").forEach(el => { el.outerHTML = svg(el.dataset.i); });

/* ---------- Data (from GreenJet spec sheets) ---------- */
const COLORS = {
  "Dark Green": "#0f5132", "Misty Grey": "#8a8f94", "Sky Blue": "#7fb3ff", "Pista Green": "#4cc9c0",
  "Cherry Red": "#c8261b", "White": "#f5f5f5", "Blue": "#2457d6", "Green": "#2e8b57", "Red": "#d33a2c", "Pink": "#f19bb0",
  "Peacock Green": "#0e6e5f", "Grey": "#7d8084", "Black": "#1c1f1e"
};
const M = [
  { key: "lark", name: "Lark", tag: "Timeless styling. Effortless electric.", glow: "#5fbf9a",
    desc: "A classic family scooter with a premium round LED headlamp, a 12-inch wheel set and a roomy floorboard. Comfortable every day, elegant everywhere.",
    colors: ["Dark Green", "Misty Grey", "Sky Blue", "Pista Green"],
    dim: "1150 × 1920 × 710", load: 200, tyre: "12\" / 12\"", volt: "60V / 72V", lamp: "LED", weight: "69 kg", brakes: "Disc / Drum" },
  { key: "zyro", name: "Zyro", tag: "Bold lines. Brighter nights.", glow: "#38c6c6",
    desc: "Sharp, chrome-accented design with an LED projector headlamp. Zyro turns heads on every street and carries up to 200 kg.",
    colors: ["Misty Grey", "Sky Blue", "Pista Green", "Cherry Red", "Dark Green"],
    dim: "1150 × 1920 × 710", load: 200, tyre: "12\" / 12\"", volt: "60V / 72V", lamp: "LED / Projector", weight: "69 kg", brakes: "Disc / Drum" },
  { key: "bharat", name: "Bharat", tag: "Sporty. Agile. Made for India.", glow: "#e0524a",
    desc: "A sporty scooter with aggressive styling, a parking switch and voltage options from 48V to 72V, built for India's roads.",
    colors: ["White", "Blue", "Misty Grey", "Green", "Red", "Sky Blue"],
    dim: "1130 × 1880 × 690", load: 185, tyre: "12\" / 10\"", volt: "48V / 60V / 72V", lamp: "LED", weight: "62 kg", brakes: "Disc / Drum" },
  { key: "spark", name: "Spark", tag: "Compact. Light. City-smart.", glow: "#4f7dff",
    desc: "Nimble and easy to handle, Spark is the ideal city commuter, with a parking switch, cruise control and Eco, City and Sports modes.",
    colors: ["Pink", "Misty Grey", "Sky Blue", "Pista Green"],
    dim: "1130 × 1880 × 690", load: 200, tyre: "10\" / 10\"", volt: "48V / 60V / 72V", lamp: "LED", weight: "62 kg", brakes: "Disc / Drum" },
  { key: "sport", name: "Sport", tag: "Sharp looks. Sporty heart.", glow: "#9aa7b8",
    desc: "Sharp, sporty styling with a bold LED headlamp, a choice of 10- or 12-inch front wheel and voltage options from 48V to 72V. Made for riders who like to stand out.",
    colors: ["Peacock Green", "Pista Green", "Red", "Grey", "Blue"],
    dim: "1130 × 1880 × 690", load: 185, tyre: "10/12\" / 10\"", volt: "48V / 60V / 72V", lamp: "LED", weight: "62 kg", brakes: "Disc / Drum" },
  { key: "yak", name: "Yak", tag: "Built to carry. Built to earn.", glow: "#2bd46b",
    desc: "A heavy-duty utility e-scooter with a front basket, a long cargo carrier and disc brakes at both ends. It carries up to 350 kg, ideal for deliveries, shops and small businesses.",
    colors: ["Black"],
    dim: "1150 × 1920 × 710", load: 350, tyre: "12\" / 12\"", volt: "60V / 72V", lamp: "LED", weight: "85.6 kg", brakes: "Disc / Disc" }
];
const FEATURES = [
  ["disc", "Front Disc / Rear Drum", "Reliable stopping power in stop-and-go traffic."],
  ["shock", "Heavy Shock Absorbers", "Telescopic front, hydraulic rear: smooth on rough roads."],
  ["reverse", "Reverse Switch", "Back out of tight parking spots without effort."],
  ["shield", "Anti-Theft Alarm", "Alarm and central locking keep your scooter safe."],
  ["modes", "Eco · City · Sports", "Three ride modes: go for range or performance."],
  ["usb", "USB Charging Port", "Keep your phone charged on the move."],
  ["display", "Digital Display", "A full-colour digital speedometer at a glance."],
  ["cruise", "Cruise Control", "Hold your speed for relaxed riding."],
  ["remote", "Remote Control", "Lock, unlock and find your scooter in a click."],
  ["key", "Keyless Entry", "No more fumbling for keys."],
  ["parking", "Parking Switch", "Stops the scooter moving when parked."],
  ["led", "LED Lighting", "Efficient LED headlamp and indicators."]
];
const WHY = [
  ["idcard", "No Licence. No RTO.", "Non-RTO models need no driving licence, number plate or insurance."],
  ["rupee", "Pennies per km", "Charge from a home socket and save thousands on petrol every year."],
  ["battery", "Your battery, your choice", "Lead Acid, LNMC, LMFP or LFP, at 48V, 60V or 72V depending on the model."],
  ["wrench", "Low maintenance", "No engine oil, no clutch, no tune-ups. Fewer moving parts mean fewer repairs."]
];
const FAQ = [
  ["Do I need a driving licence to ride a GreenJet?", "No. All GreenJet models are Non-RTO low-speed electric scooters, so you need no driving licence, number plate or insurance."],
  ["How long does charging take?", "A lead-acid battery charges fully in about 6–8 hours. A lithium (NMC) battery takes about 3–5 hours. Any standard home socket works."],
  ["Which battery options are available?", "Choose from Lead Acid, LNMC, LMFP and LFP batteries. Operating voltage is 60V/72V on Lark, Zyro and Yak, and 48V/60V/72V on Bharat, Spark and Sport."],
  ["How much weight can it carry?", "Lark, Zyro and Spark carry up to 200 kg, and Bharat and Sport up to 185 kg. The Yak utility scooter carries up to 350 kg, built for deliveries and business use."],
  ["What colours are available?", "Colours vary by model and include Dark Green, Misty Grey, Sky Blue, Pista Green, Cherry Red, Peacock Green, White, Blue, Red, Grey and Pink. Check each model above."],
  ["How do I become a GreenJet dealer?", "Tap 'Apply for Dealership' or send us a WhatsApp message on 93454 21117. Our team will share the partnership details."]
];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

/* ---------- Hero ---------- */
let hi = 0, hTimer;
$("#hSwitch").innerHTML = M.map((m, i) => `
  <button class="hs" data-i="${i}">
    <img src="assets/${m.key}.webp" alt="">
    <span><small>GreenJet</small>${m.name}</span>
    <em class="bar"><em></em></em>
  </button>`).join("");
function hero(i, user) {
  hi = (i + M.length) % M.length;
  const m = M[hi], img = $("#hImg");
  img.classList.remove("in"); $(".hero-copy").classList.remove("in");
  setTimeout(() => {
    img.src = `assets/${m.key}.webp`; img.alt = `GreenJet ${m.name} electric scooter`;
    $("#hName").textContent = m.name; $("#hTag").textContent = m.tag;
    $("#hExplore").textContent = `Explore ${m.name}`; $("#hExplore").dataset.model = m.key;
    $("#hStats").innerHTML = [
      [m.load + " kg", "Max load"], [m.volt, "Voltage"], [m.tyre, "Tyres F / R"]
    ].map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("");
    $("#heroGlow").style.setProperty("--glow", m.glow);
    img.classList.add("in"); $(".hero-copy").classList.add("in");
  }, user === undefined ? 0 : 280);
  $$(".hs").forEach((b, j) => { b.classList.toggle("on", j === hi); });
  clearTimeout(hTimer); hTimer = setTimeout(() => hero(hi + 1, false), 6000);
}
$$(".hs").forEach(b => b.onclick = () => hero(+b.dataset.i, true));

hero(0);

/* ---------- Ribbon ---------- */
const rib = ["No Licence Needed", "No Number Plate", "No Insurance", "Charge at Home", "Up to 350 kg Load", "Eco · City · Sports Modes", "Zero Emissions"];
$("#ribbon").innerHTML = [...rib, ...rib, ...rib, ...rib].map(t => `<span>${t}</span>${svg("sparkle", "sp")}`).join("");

/* ---------- Models ---------- */
$("#mTabs").innerHTML = M.map(m => `<button data-k="${m.key}">${m.name}</button>`).join("");
function model(k) {
  const m = M.find(x => x.key === k);
  const p = $("#mPanel"); p.classList.add("swap");
  setTimeout(() => {
    $("#mImg").src = `assets/${m.key}.webp`; $("#mImg").alt = `GreenJet ${m.name}`;
    $("#mName").textContent = `GreenJet ${m.name}`; $("#mDesc").textContent = m.desc;
    $("#mSw").innerHTML = m.colors.map((c, i) => `<button class="sw ${i ? "" : "on"}" style="--c:${COLORS[c]}" data-c="${c}" aria-label="${c}"></button>`).join("");
    $("#mColor").textContent = m.colors[0];
    $$("#mSw .sw").forEach(s => s.onclick = () => { $$("#mSw .sw").forEach(x => x.classList.remove("on")); s.classList.add("on"); $("#mColor").textContent = s.dataset.c; });
    $("#mSpecs").innerHTML = [
      ["weight", m.load + " kg", "Max load"], ["battery", m.volt, "Voltage"], ["tyre", m.tyre, "Tyres F / R"],
      ["led", m.lamp, "Headlamp"], ["weight", m.weight, "Weight (w/o battery)"], ["disc", m.brakes, "Brakes F / R"]
    ].map(s => `<div class="spec">${svg(s[0])}<div><b>${s[1]}</b><span>${s[2]}</span></div></div>`).join("");
    p.classList.remove("swap");
  }, 220);
  $$("#mTabs button").forEach(b => b.classList.toggle("on", b.dataset.k === k));
  const tabs = $("#mTabs"), act = tabs.querySelector(".on");
  if (act && tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: act.offsetLeft - (tabs.clientWidth - act.offsetWidth) / 2, behavior: "smooth" });
}
const showPanel = () => { const off = 92 + $("#mTabs").offsetHeight + 20; const y = $("#mPanel").getBoundingClientRect().top + scrollY - off; if (Math.abs(scrollY - y) > 40) scrollTo({ top: y, behavior: "smooth" }); };
$$("#mTabs button").forEach(b => b.onclick = () => { model(b.dataset.k); showPanel(); });
$("#hExplore").onclick = e => { e.preventDefault(); model($("#hExplore").dataset.model || "lark"); showPanel(); };
$$("[data-model]").forEach(a => a.addEventListener("click", e => { e.preventDefault(); model(a.dataset.model); showPanel(); }));
model("lark");

/* ---------- Features / Why / FAQ ---------- */
$("#fGrid").innerHTML = FEATURES.map((f, i) => `<div class="feat"><span class="num">${String(i + 1).padStart(2, "0")}</span><div class="fic">${svg(f[0])}</div><h4>${f[1]}</h4><p>${f[2]}</p></div>`).join("");
$("#whyCards").innerHTML = WHY.map(w => `<div class="wcard"><div class="wic">${svg(w[0])}</div><h4>${w[1]}</h4><p>${w[2]}</p></div>`).join("");
$("#faqList").innerHTML = FAQ.map((q, i) => `<div class="qa ${i ? "" : "open"}"><button class="q">${q[0]}${svg("plus", "pl")}</button><div class="a"><p>${q[1]}</p></div></div>`).join("");
$$(".qa .q").forEach(b => b.onclick = () => b.parentElement.classList.toggle("open"));

/* ---------- Compare ---------- */
const rows = [
  ["Dimensions H×L×W (mm)", m => m.dim], ["Max load", m => m.load + " kg"], ["Tyres (F / R)", m => m.tyre],
  ["Voltage", m => m.volt], ["Headlamp", m => m.lamp], ["Ground clearance", () => "170 mm"], ["Seat height", () => "770 mm"],
  ["Weight (without battery)", m => m.weight], ["Brakes (F / R)", m => m.brakes], ["Parking switch", m => (m.key === "bharat" || m.key === "spark") ? "✓" : "—"],
  ["Colours", m => `<span class="dots">${m.colors.map(c => `<i style="background:${COLORS[c]}" title="${c}"></i>`).join("")}</span>`]
];
$("#cTable").innerHTML = `<thead><tr><th></th>${M.map(m => `<th><img src="assets/${m.key}.webp" alt=""><span>${m.name}</span></th>`).join("")}</tr></thead>
<tbody>${rows.map(r => `<tr><td>${r[0]}</td>${M.map(m => `<td>${r[1](m)}</td>`).join("")}</tr>`).join("")}</tbody>`;

/* ---------- Form → WhatsApp ---------- */
$$("[data-interest]").forEach(a => a.addEventListener("click", () => { $("#interest").value = a.dataset.interest; }));
$("#form").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = `Hello GreenJet EV!%0A%0AName: ${f.get("name")}%0APhone: ${f.get("phone")}%0ACity: ${f.get("city") || "-"}%0AInterested in: ${f.get("interest")}`;
  window.open(`https://wa.me/919345421117?text=${msg.replace(/ /g, "%20")}`, "_blank");
});

/* ---------- Nav ---------- */
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("solid", scrollY > 40);
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#burger").onclick = () => document.body.classList.toggle("menu-open");
$$("#menu a").forEach(a => a.onclick = () => document.body.classList.remove("menu-open"));

/* ---------- Reveal + counters ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); io.unobserve(e.target);
  const n = e.target.querySelector("[data-count]");
  if (n) { const end = +n.dataset.count, t0 = performance.now(); const tick = t => { const p = Math.min(1, (t - t0) / 1200); n.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
}), { threshold: .15 });
$$(".sec-head, .mpanel, .feat, .dcard, .ngrid > div, .ctable-wrap, .why-copy, .wcard, .qa, .dealer-box, .contact-copy, .form").forEach(el => { el.classList.add("rv"); io.observe(el); });

paintIcons();
