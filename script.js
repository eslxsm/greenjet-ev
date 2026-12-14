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
const paintIcons = (root = document) => root.querySelectorAll("i[data-i]").forEach(el => { el.outerHTML = svg(el.dataset.i, el.className); });

/* ---------- Data: injected at build time from data.json ---------- */
const GJ = window.GJ || { colors: {}, models: [], faq: [] };
const COLORS = GJ.colors, M = GJ.models;
const FEATURES = GJ.features;
const WHY = [
  ["idcard", "No Licence. No RTO.", "Non-RTO models need no driving licence, number plate or insurance."],
  ["rupee", "Paise per km", "Charge from a home socket and save thousands on petrol every year."],
  ["battery", "Your battery, your choice", "Lead Acid, LNMC, LMFP or LFP, at 48V, 60V or 72V depending on the model."],
  ["wrench", "Low maintenance", "No engine oil, no clutch, no tune-ups. Fewer moving parts mean fewer repairs."]
];

const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const B = GJ.base || "";  // site path prefix ("" on its own domain)
const img = k => `${B}/assets/${k}.webp`;
const page = k => `${B}/${k}/`;

/* ---------- Hero (home) ---------- */
if ($("#hSwitch")) {
  let hi = 0, hTimer;
  const stage = $("#top");
  $("#hSwitch").innerHTML = M.map((m, i) => `
    <button class="hs" data-i="${i}" aria-label="Show GreenJet ${esc(m.name)}">
      <img src="${img(m.key)}" alt="" width="44" height="44" loading="lazy">
      <span><small>GreenJet</small>${esc(m.name)}</span>
      <em class="bar"><em></em></em>
    </button>`).join("");
  const hero = (i, user) => {
    hi = (i + M.length) % M.length;
    const m = M[hi], im = $("#hImg"), info = $(".nh-model"), tags = $("#hStats");
    if (user !== undefined) [im, info, tags].forEach(x => x.classList.add("out"));
    setTimeout(() => {
      im.src = img(m.key); im.alt = `GreenJet ${m.name} electric scooter`;
      $("#hName").textContent = m.name; $("#hTag").textContent = m.tag;
      const ex = $("#hExplore"); ex.href = page(m.key); ex.setAttribute("aria-label", `Explore GreenJet ${m.name}`);
      tags.innerHTML = [[m.load + " kg", "Max load"], [m.volt, "Voltage"], [m.tyre, "Tyres F / R"]]
        .map((s, k) => `<li class="t${k + 1}"><b>${esc(s[0])}</b><span>${s[1]}</span></li>`).join("");
      $("#hDots").innerHTML = m.colors.map(c => `<i style="background:${esc(COLORS[c])}" title="${esc(c)}"></i>`).join("");
      stage.style.setProperty("--glow", m.glow);
      [im, info, tags].forEach(x => x.classList.remove("out"));
    }, user === undefined ? 0 : 280);
    $$(".hs").forEach((b, j) => b.classList.toggle("on", j === hi));
    clearTimeout(hTimer); hTimer = setTimeout(() => hero(hi + 1, false), 6000);
  };
  $$(".hs").forEach(b => b.onclick = () => hero(+b.dataset.i, true));
  hero(0);
}

/* ---------- Quick match (home) ---------- */
if ($("#matchChips")) {
  const USES = [
    ["family", "Family trips", "lark", "A roomy floorboard, 12-inch wheels and a 200 kg load: room for two riders and the shopping."],
    ["city", "Daily commute", "spark", "Light and nimble, with cruise control, a parking switch and Eco, City and Sports modes."],
    ["style", "Turning heads", "zyro", "Sharp, chrome-accented styling with an LED projector headlamp."],
    ["sporty", "Sporty looks", "bharat", "Aggressive styling, a parking switch and voltage options from 48V to 72V."],
    ["bold", "Something different", "sport", "Bold looks with a choice of 10- or 12-inch front wheel and up to 72V."],
    ["cargo", "Deliveries & business", "yak", "Carries up to 350 kg, with a front basket, a long cargo carrier and disc brakes at both ends."]
  ];
  $("#matchChips").innerHTML = USES.map((u, i) => `<button type="button" data-u="${i}" aria-pressed="false">${esc(u[1])}</button>`).join("");
  const pick = i => {
    const u = USES[i], m = M.find(x => x.key === u[2]), box = $("#matchResult");
    $$("#matchChips button").forEach(b => { const on = +b.dataset.u === i; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    box.classList.add("out");
    setTimeout(() => {
      box.style.setProperty("--glow", m.glow);
      box.innerHTML = `<div class="mr-img"><img src="${img(m.key)}" alt="GreenJet ${esc(m.name)} electric scooter" width="${m.img[0]}" height="${m.img[1]}" loading="lazy"></div>
        <div class="mr-body"><span class="mr-for">Best for ${esc(u[1].toLowerCase())}</span><h3><small>GreenJet</small> ${esc(m.name)}</h3><p>${esc(u[3])}</p>
        <div class="mr-specs"><span>${m.load} kg load</span><span>${esc(m.volt)}</span><span>${esc(m.tyre)} tyres</span></div>
        <div class="mr-btns"><a class="btn btn-dark btn-sm" href="${page(m.key)}">View details</a><a class="btn btn-line btn-sm" href="${B}/test-ride/?model=${m.key}">Book a test ride</a></div></div>`;
      box.classList.remove("out");
    }, 200);
  };
  $$("#matchChips button").forEach(b => b.onclick = () => pick(+b.dataset.u));
  pick(0);
}

/* ---------- Savings calculator (home) ---------- */
if ($("#calc")) {
  const rupee = n => "₹" + Math.round(n).toLocaleString("en-IN");
  const num = (id, d) => { const v = parseFloat($(id).value); return isFinite(v) && v > 0 ? v : d; };
  const calc = () => {
    const km = num("#km", 30) * 30, pp = num("#pp", 101), pm = num("#pm", 45), ep = num("#ep", 8);
    const petrol = km / pm * pp, ev = km / 100 * 3 * ep, save = Math.max(0, petrol - ev);
    $("#kmOut").textContent = $("#km").value + " km";
    $("#saveYear").textContent = rupee(save * 12);
    $("#costP").textContent = rupee(petrol); $("#costE").textContent = rupee(ev);
    $("#barP").style.width = "100%"; $("#barE").style.width = Math.max(3, ev / petrol * 100) + "%";
  };
  $("#calc").addEventListener("input", calc);
  $("#calc").addEventListener("submit", e => e.preventDefault());
  calc();
}

/* ---------- Ribbon ---------- */
if ($("#ribbon")) {
  const rib = ["No Licence Needed", "2-Year Warranty", "8 Years in EV", "Charge at Home", "Up to 350 kg Load", "No Number Plate", "Zero Emissions"];
  $("#ribbon").innerHTML = [...rib, ...rib, ...rib, ...rib].map(t => `<span>${t}</span>${svg("sparkle", "sp")}`).join("");
}

/* ---------- Colour swatches (shared) ---------- */
const swatches = (box, colors, label) => {
  box.innerHTML = colors.map((c, i) => `<button class="sw ${i ? "" : "on"}" style="--c:${COLORS[c]}" data-c="${esc(c)}" aria-label="${esc(c)}" aria-pressed="${!i}"></button>`).join("");
  label.textContent = colors[0];
  box.querySelectorAll(".sw").forEach(s => s.onclick = () => {
    box.querySelectorAll(".sw").forEach(x => { x.classList.remove("on"); x.setAttribute("aria-pressed", "false"); });
    s.classList.add("on"); s.setAttribute("aria-pressed", "true"); label.textContent = s.dataset.c;
  });
};

/* ---------- Model explorer (home) ---------- */
if ($("#mTabs")) {
  $("#mTabs").innerHTML = M.map(m => `<button data-k="${m.key}">GreenJet ${esc(m.name)}</button>`).join("");
  const model = k => {
    const m = M.find(x => x.key === k);
    const p = $("#mPanel"); p.classList.add("swap");
    setTimeout(() => {
      $("#mImg").src = img(m.key); $("#mImg").alt = `GreenJet ${m.name} electric scooter`;
      $("#mName").textContent = `GreenJet ${m.name}`; $("#mDesc").textContent = m.desc;
      $("#mMore").href = page(m.key); $("#mMore").textContent = `Full GreenJet ${m.name} details`;
      swatches($("#mSw"), m.colors, $("#mColor"));
      $("#mSpecs").innerHTML = [
        ["weight", m.load + " kg", "Max load"], ["battery", m.volt, "Voltage"], ["tyre", m.tyre, "Tyres F / R"],
        ["led", m.lamp, "Headlamp"], ["weight", m.weight, "Weight (w/o battery)"], ["disc", m.brakes, "Brakes F / R"]
      ].filter(s => s[1]).map(s => `<div class="spec">${svg(s[0])}<div><b>${esc(s[1])}</b><span>${s[2]}</span></div></div>`).join("");
      p.classList.remove("swap");
    }, 220);
    $$("#mTabs button").forEach(b => b.classList.toggle("on", b.dataset.k === k));
    const tabs = $("#mTabs"), act = tabs.querySelector(".on");
    if (act && tabs.scrollWidth > tabs.clientWidth) tabs.scrollTo({ left: act.offsetLeft - (tabs.clientWidth - act.offsetWidth) / 2, behavior: "smooth" });
  };
  const showPanel = () => { const off = 92 + $("#mTabs").offsetHeight + 20; const y = $("#mPanel").getBoundingClientRect().top + scrollY - off; if (Math.abs(scrollY - y) > 40) scrollTo({ top: y, behavior: "smooth" }); };
  $$("#mTabs button").forEach(b => b.onclick = () => { model(b.dataset.k); showPanel(); });
  model("lark");
}

/* ---------- Model page swatches ---------- */
if ($("#pSw") && document.body.dataset.model) {
  swatches($("#pSw"), M.find(m => m.key === document.body.dataset.model).colors, $("#pColor"));
}

/* ---------- Features / Why / FAQ ---------- */
if ($("#fGrid")) $("#fGrid").innerHTML = FEATURES.map((f, i) => `<div class="feat"><span class="num">${String(i + 1).padStart(2, "0")}</span><div class="fic">${svg(f[0])}</div><h3 class="h4">${f[1]}</h3><p>${f[2]}</p></div>`).join("");
if ($("#whyCards")) $("#whyCards").innerHTML = WHY.map(w => `<div class="wcard"><div class="wic">${svg(w[0])}</div><h3 class="h4">${w[1]}</h3><p>${w[2]}</p></div>`).join("");
$$(".qa .q").forEach(b => b.onclick = () => { const o = b.parentElement.classList.toggle("open"); b.setAttribute("aria-expanded", o); });

/* ---------- Compare (home) ---------- */
if ($("#cTable") && !$("#cTable").children.length) {
  const rows = [
    ["Size H×L×W (mm)", m => esc(m.dim)], ["Max load", m => m.load + " kg"], ["Tyres F / R", m => esc(m.tyre)],
    ["Voltage", m => esc(m.volt)], ["Headlamp", m => esc(m.lamp)], ["Brakes F / R", m => esc(m.brakes)],
    ["Weight (no battery)", m => m.weight ? esc(m.weight) : "—"], ["Parking switch", m => m.parking ? "✓" : "—"],
    ["Colours", m => `<span class="dots">${m.colors.map(c => `<i style="background:${esc(COLORS[c])}" title="${esc(c)}"></i>`).join("")}</span>`]
  ];
  $("#cTable").innerHTML = `<thead><tr><th scope="col"><span class="sr-only">Specification</span></th>${M.map(m => `<th scope="col"><a href="${page(m.key)}"><img src="${img(m.key)}" alt="GreenJet ${esc(m.name)}" width="80" height="52" loading="lazy"><span><small>GreenJet</small> ${esc(m.name)}</span></a></th>`).join("")}</tr></thead>
  <tbody>${rows.map(r => `<tr><th scope="row">${r[0]}</th>${M.map(m => `<td>${r[1](m)}</td>`).join("")}</tr>`).join("")}</tbody>`;
}

/* ---------- Compare page: head to head ---------- */
if ($("#h2h")) {
  const sels = [...$$(".h2h-sel")];
  const asked = (new URLSearchParams(location.search).get("m") || "").split(",").filter(k => M.some(m => m.key === k));
  [...new Set([...asked, "lark", "spark", "yak", "zyro"])].slice(0, 3).forEach((k, i) => { sels[i].value = k; });
  const dots = m => `<span class="dots">${m.colors.map(c => `<i style="background:${esc(COLORS[c])}" title="${esc(c)}"></i>`).join("")}</span><small>${m.colors.length} colour${m.colors.length > 1 ? "s" : ""}</small>`;
  const ROWS = [
    ["Type", m => esc(m.type)],
    ["Max load", m => m.load + " kg", m => m.load, "max", "Most load"],
    ["Weight (no battery)", m => m.weight ? esc(m.weight) : "—", m => m.weight ? parseFloat(m.weight) : null, "min", "Lightest"],
    ["Voltage", m => esc(m.volt)],
    ["Tyres F / R", m => esc(m.tyre)],
    ["Brakes F / R", m => esc(m.brakes), m => m.brakes.split("Disc").length - 1, "max", "Dual disc"],
    ["Headlamp", m => esc(m.lamp)],
    ["Size H×L×W (mm)", m => esc(m.dim)],
    ["Parking switch", m => m.parking ? "Yes" : "No", m => m.parking ? 1 : 0, "max", ""],
    ["Colours", dots, m => m.colors.length, "max", "Most colours"]
  ];
  const render = () => {
    const ms = sels.map(s => M.find(m => m.key === s.value));
    $$(".h2h-card").forEach((c, i) => {
      const m = ms[i];
      c.style.setProperty("--glow", m.glow);
      c.innerHTML = `<div class="h2h-img"><img src="${img(m.key)}" alt="GreenJet ${esc(m.name)} electric scooter" width="${m.img[0]}" height="${m.img[1]}"></div>
        <small>GreenJet</small><h3>${esc(m.name)}</h3><p>${esc(m.tag)}</p>
        <div class="h2h-btns"><a class="btn btn-dark btn-sm" href="${page(m.key)}">Details</a><a class="btn btn-line btn-sm" href="${B}/test-ride/?model=${m.key}">Test ride</a></div>`;
    });
    $("#h2hRows").innerHTML = ROWS.map(([label, show, score, dir, badge]) => {
      const texts = ms.map(show), same = ms.every(m => show(m) === show(ms[0]));
      let best = null;
      if (score && !same) {
        const vals = ms.map(score).filter(v => v !== null);
        if (vals.length) best = dir === "max" ? Math.max(...vals) : Math.min(...vals);
      }
      return `<div class="h2h-row${same ? " same" : ""}"><div class="h2h-lab">${label}</div>${ms.map((m, i) => {
        const win = best !== null && score(m) === best;
        return `<div class="h2h-v${win ? " win" : ""}"><span>${texts[i]}</span>${win && badge ? `<em>${badge}</em>` : ""}</div>`;
      }).join("")}</div>`;
    }).join("");
  };
  sels.forEach(s => s.addEventListener("change", render));
  $("#h2hDiff").addEventListener("change", e => $("#h2h").classList.toggle("diff-only", e.target.checked));
  render();
}

/* ---------- Enquiry form → WhatsApp (input is URL-encoded, never injected into the page) ---------- */
if ($("#interest")) $$("[data-interest]").forEach(a => a.addEventListener("click", () => { $("#interest").value = a.dataset.interest; }));
const clean = v => String(v || "").replace(/[\u0000-\u001f\u007f]/g, " ").trim().slice(0, 120);
$$("form[data-wa]").forEach(form => form.addEventListener("submit", e => {
  e.preventDefault();
  const lines = [...form.querySelectorAll("input[name], select[name], textarea[name]")].map(el => {
    const label = el.labels && el.labels[0] ? el.labels[0].querySelector("span").textContent : el.name;
    return `${label}: ${clean(el.value) || "-"}`;
  });
  const text = `Hello GreenJet EV!\n${form.dataset.wa}\n\n${lines.join("\n")}`;
  window.open(`https://wa.me/${GJ.company.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
}));

/* ---------- Test-ride page: preselect model from ?model=, no past dates ---------- */
if ($("#trModel")) {
  const k = new URLSearchParams(location.search).get("model");
  const opt = k && $("#trModel").querySelector(`option[data-k="${CSS.escape(k)}"]`);
  if (opt) opt.selected = true;
  const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  $("#trDate").min = d.toISOString().slice(0, 10);
}

/* ---------- Nav ---------- */
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("solid", scrollY > 40 || document.body.classList.contains("sub"));
addEventListener("scroll", onScroll, { passive: true }); onScroll();
$("#burger").onclick = () => { const o = document.body.classList.toggle("menu-open"); $("#burger").setAttribute("aria-expanded", o); };
$$("#menu a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("menu-open")));

/* ---------- Clean URLs: in-page links scroll without adding #section to the address ---------- */
const goTo = id => { const t = document.getElementById(id); if (t) { t.scrollIntoView({ behavior: "smooth" }); return true; } return false; };
$$('a[href^="#"], a[href^="/#"]').forEach(a => a.addEventListener("click", e => {
  const id = a.getAttribute("href").split("#")[1];
  if (id && goTo(id)) { e.preventDefault(); history.replaceState(null, "", location.pathname); }
}));
if (location.hash) {
  const id = location.hash.slice(1);
  history.replaceState(null, "", location.pathname);
  addEventListener("load", () => setTimeout(() => goTo(id), 60));
}

/* ---------- Reveal + counters ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in"); io.unobserve(e.target);
  const n = e.target.querySelector("[data-count]");
  if (n) { const end = +n.dataset.count, t0 = performance.now(); const tick = t => { const p = Math.min(1, (t - t0) / 1200); n.textContent = Math.round(end * (1 - Math.pow(1 - p, 3))); if (p < 1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }
}), { threshold: .15 });
$$(".sec-head, .mpanel, .feat, .dcard, .ngrid > div, .ctable-wrap, .why-copy, .wcard, .qa, .dealer-box, .contact-copy, .form, .ptable, .ocard").forEach(el => { el.classList.add("rv"); io.observe(el); });

paintIcons();
