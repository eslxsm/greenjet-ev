const C = {
  "Dark Green": "#0b5e2e", "Misty Grey": "#7a7a7a", "Sky Blue": "#78aefc",
  "Pista Green": "#45c3c3", "Cherry Red": "#d63a0e", "White": "#ffffff",
  "Blue": "#2a5bd7", "Green": "#2a8248", "Red": "#d9441e", "Aqua Blue": "#18dcd4", "Pink": "#ef98a0"
};

const common = {
  "Ground Clearance": "170 mm",
  "Body Type": "Complete ABS Body",
  "Seat Height": "770 mm",
  "Weight (without battery)": "54.6 kg",
  "Brakes (F/R)": "Front Disc / Rear Drum",
  "Battery Type": "Lead / LNMC / LMFP / LFP",
  "Suspension (F/R)": "Telescopic / Hydraulic",
  "Motor": "Hub Motor",
  "Charging Time": "Lead 6–8 hrs · Lithium 3–5 hrs"
};

const models = {
  lark: {
    name: "Lark", tag: "Classic, elegant styling with a premium round LED headlamp.",
    img: "assets/lark.jpg", brochure: "assets/lark-brochure.jpg",
    colours: ["Dark Green", "Misty Grey", "Sky Blue", "Pista Green"],
    specs: { "Dimensions (H×L×W)": "1150 × 1920 × 710 mm", "Max Load": "200 kg", "Tyre Size (F/R)": "12\" / 12\"", "Voltage": "60V / 72V", "Headlamp": "LED" }
  },
  zyro: {
    name: "Zyro", tag: "Bold, chrome-accented design with an LED projector headlamp.",
    img: "assets/zyro.jpg", brochure: "assets/zyro-brochure.jpg",
    colours: ["Misty Grey", "Sky Blue", "Pista Green", "Cherry Red", "Dark Green"],
    specs: { "Dimensions (H×L×W)": "1150 × 1920 × 710 mm", "Max Load": "200 kg", "Tyre Size (F/R)": "12\" / 12\"", "Voltage": "60V / 72V", "Headlamp": "LED / Projector" }
  },
  bharat: {
    name: "Bharat", tag: "Sporty and agile, built for everyday Indian roads.",
    img: "assets/bharat.jpg", brochure: "assets/bharat-brochure.jpg",
    colours: ["White", "Blue", "Misty Grey", "Green", "Red", "Sky Blue"],
    specs: { "Dimensions (H×L×W)": "1130 × 1880 × 690 mm", "Max Load": "185 kg", "Tyre Size (F/R)": "12\" / 10\"", "Voltage": "48V / 60V / 72V", "Headlamp": "LED" }
  },
  spark: {
    name: "Spark", tag: "Compact, light and easy to handle in city traffic.",
    img: "assets/spark.jpg", brochure: "assets/spark-brochure.jpg",
    colours: ["Pink", "Misty Grey", "Sky Blue", "Pista Green"],
    specs: { "Dimensions (H×L×W)": "1130 × 1880 × 690 mm", "Max Load": "200 kg", "Tyre Size (F/R)": "10\" / 10\"", "Voltage": "48V / 60V / 72V", "Headlamp": "LED" }
  }
};

const $ = (s) => document.querySelector(s);

function show(key) {
  const m = models[key];
  const box = $("#model");
  box.classList.add("fade");
  setTimeout(() => {
    $("#m-img").src = m.img; $("#m-img").alt = "GreenJet " + m.name;
    $("#m-name").textContent = m.name;
    $("#m-tag").textContent = m.tag;
    $("#m-brochure").href = m.brochure;
    $("#m-colours").innerHTML = m.colours.map(c =>
      `<span class="sw"><i style="background:${C[c]}"></i>${c}</span>`).join("");
    const rows = Object.assign({}, m.specs, common);
    $("#m-specs").innerHTML = Object.entries(rows).map(([k, v]) =>
      `<tr><th>${k}</th><td>${v}</td></tr>`).join("");
    box.classList.remove("fade");
  }, 150);
  document.querySelectorAll(".tab").forEach(t => t.classList.toggle("active", t.dataset.model === key));
}

document.querySelectorAll(".tab").forEach(t => t.addEventListener("click", () => show(t.dataset.model)));
document.querySelectorAll(".card").forEach(c => c.addEventListener("click", () => {
  show(c.dataset.model);
  $("#tabs").scrollIntoView({ behavior: "smooth", block: "start" });
}));
show("lark");

// mobile menu
$("#burger").addEventListener("click", () => $("#links").classList.toggle("open"));
document.querySelectorAll("#links a").forEach(a => a.addEventListener("click", () => $("#links").classList.remove("open")));

// nav shadow
window.addEventListener("scroll", () => $("#nav").classList.toggle("scrolled", scrollY > 20));

// form
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  $("#ok").style.display = "block";
  e.target.reset();
});

// reveal on scroll
const io = new IntersectionObserver((es) => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".head, .feat, .card, .gallery img, .about-grid > *, .dealer-box").forEach(el => {
  el.classList.add("reveal"); io.observe(el);
});
