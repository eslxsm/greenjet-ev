const models = [
  { key: "lark", name: "GreenJet Lark", badge: "Classic Comfort", line: "Elegant Styling, Premium Round LED Headlamp",
    img: "assets/lark.webp", bg: "linear-gradient(135deg,#1f3b36 0%,#3f6f66 55%,#9cc7b8 100%)",
    stats: [["200 KG", "Max Load"], ["60/72 V", "Voltage"], ["12\"", "Wheels"]] },
  { key: "zyro", name: "GreenJet Zyro", badge: "Bold Design", line: "Chrome Accents with LED Projector Headlamp",
    img: "assets/zyro.webp", bg: "linear-gradient(135deg,#0d3440 0%,#1d6a77 55%,#8fd3d6 100%)",
    stats: [["200 KG", "Max Load"], ["60/72 V", "Voltage"], ["12\"", "Wheels"]] },
  { key: "bharat", name: "GreenJet Bharat", badge: "Sporty Rider", line: "Sharp, Agile and Built for Indian Roads",
    img: "assets/bharat.webp", bg: "linear-gradient(135deg,#2a1212 0%,#6e2a2a 55%,#d9a0a0 100%)",
    stats: [["185 KG", "Max Load"], ["48–72 V", "Voltage"], ["12\"/10\"", "Wheels"]] },
  { key: "spark", name: "GreenJet Spark", badge: "Urban Commuter", line: "Compact, Light and Easy in City Traffic",
    img: "assets/spark.webp", bg: "linear-gradient(135deg,#0f1f4a 0%,#2b4fa8 55%,#a7c0f2 100%)",
    stats: [["200 KG", "Max Load"], ["48–72 V", "Voltage"], ["10\"", "Wheels"]] }
];

const specs = {
  lark: { "Dimensions (H×L×W)": "1150 × 1920 × 710 mm", "Max Load": "200 kg", "Tyres (F/R)": "12\" / 12\"", "Voltage": "60V / 72V", "Headlamp": "LED", "Colours": "Dark Green, Misty Grey, Sky Blue, Pista Green" },
  zyro: { "Dimensions (H×L×W)": "1150 × 1920 × 710 mm", "Max Load": "200 kg", "Tyres (F/R)": "12\" / 12\"", "Voltage": "60V / 72V", "Headlamp": "LED / Projector", "Colours": "Misty Grey, Sky Blue, Pista Green, Cherry Red, Dark Green" },
  bharat: { "Dimensions (H×L×W)": "1130 × 1880 × 690 mm", "Max Load": "185 kg", "Tyres (F/R)": "12\" / 10\"", "Voltage": "48V / 60V / 72V", "Headlamp": "LED", "Colours": "White, Blue, Misty Grey, Green, Red, Sky Blue" },
  spark: { "Dimensions (H×L×W)": "1130 × 1880 × 690 mm", "Max Load": "200 kg", "Tyres (F/R)": "10\" / 10\"", "Voltage": "48V / 60V / 72V", "Headlamp": "LED", "Colours": "Pink, Misty Grey, Sky Blue, Pista Green" }
};
const common = { "Ground Clearance": "170 mm", "Seat Height": "770 mm", "Weight (w/o battery)": "54.6 kg", "Brakes": "Front Disc / Rear Drum", "Suspension": "Telescopic / Hydraulic", "Motor": "Hub Motor", "Battery": "Lead / LNMC / LMFP / LFP", "Body": "Complete ABS" };

const $ = s => document.querySelector(s);

// HERO
$("#slides").innerHTML = models.map((m, i) => `
  <div class="slide ${i === 0 ? "on" : ""}" style="background:${m.bg}">
    <div class="wrap slide-in">
      <div class="s-text">
        <span class="badge"><i></i>${m.badge}</span>
        <h1>${m.name}</h1>
        <p>${m.line}</p>
        <div class="s-stats">${m.stats.slice(0, 2).map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>
        <button class="btn lime" onclick="openSpec('${m.key}')">View Specifications</button>
      </div>
      <img src="${m.img}" alt="${m.name}">
    </div>
  </div>`).join("");
$("#dots").innerHTML = models.map((_, i) => `<button class="${i === 0 ? "on" : ""}" data-i="${i}"></button>`).join("");
let cur = 0, timer;
function go(i) {
  cur = (i + models.length) % models.length;
  document.querySelectorAll(".slide").forEach((s, j) => s.classList.toggle("on", j === cur));
  document.querySelectorAll(".dots button").forEach((d, j) => d.classList.toggle("on", j === cur));
  clearInterval(timer); timer = setInterval(() => go(cur + 1), 5000);
}
$("#prev").onclick = () => go(cur - 1);
$("#next").onclick = () => go(cur + 1);
document.querySelectorAll(".dots button").forEach(d => d.onclick = () => go(+d.dataset.i));
go(0);

// CARDS
$("#cards").innerHTML = models.map(m => `
  <div class="card">
    <div class="cimg"><img src="${m.img}" alt="${m.name}"></div>
    <div class="cstats">${m.stats.map(s => `<div><b>${s[0]}</b><span>${s[1]}</span></div>`).join("")}</div>
    <h3>${m.name}</h3>
    <p>${m.line}</p>
    <button class="btn" onclick="openSpec('${m.key}')">Explore</button>
  </div>`).join("");

// SPEC MODAL
const modal = document.createElement("div");
modal.className = "modal";
modal.innerHTML = `<div class="mbox"><button class="mx" aria-label="Close">×</button><div class="mgrid"><img id="mimg"><div><h3 id="mname"></h3><table id="mtab"></table><a href="#contact" class="btn" id="mcta">Book a Test Ride</a></div></div></div>`;
document.body.appendChild(modal);
window.openSpec = key => {
  const m = models.find(x => x.key === key);
  $("#mimg").src = m.img; $("#mname").textContent = m.name;
  $("#mtab").innerHTML = Object.entries({ ...specs[key], ...common }).map(([k, v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join("");
  modal.classList.add("on");
};
modal.addEventListener("click", e => { if (e.target === modal || e.target.classList.contains("mx") || e.target.id === "mcta") modal.classList.remove("on"); });

// MENU
$("#burger").onclick = () => $("#menu").classList.toggle("open");
document.querySelectorAll("#menu a").forEach(a => a.onclick = () => $("#menu").classList.remove("open"));

// FORM
$("#form").addEventListener("submit", e => { e.preventDefault(); $("#ok").style.display = "block"; e.target.reset(); });

// REVEAL
const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .1 });
document.querySelectorAll(".card,.adv-item,.pcard,.why-grid>div,.bcard,details,.big").forEach(el => { el.classList.add("rv"); io.observe(el); });
