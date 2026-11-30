// Single source of truth: company details + product catalogue (from the printed catalogue).
// Edit here and every page updates. A null spec shows "On request".
const COMPANY = {
  name: 'National Refractories',
  tagline: 'Save Environment for a Better Tomorrow',
  whatsapp: '917733993366', // number that receives WhatsApp enquiries (digits only, with country code)
  phones: [
    { name: 'Shahil Sherasiya', tel: '+917733993366', show: '+91 77339 93366' },
    { name: 'Yusuf Sherasiya', tel: '+919925985144', show: '+91 99259 85144' }
  ],
  email: 'nationalrefractories2021@gmail.com',
  web: 'www.nationalrefractories.com',
  address: 'At. Sindhavadar, Opp. HP Petrol Pump, Wankaner – Kuvadva High Way, Ta. Wankaner, Di. Morbi – 363621, Gujarat'
};

const CATEGORIES = {
  alumina: { label: 'Alumina Products', icon: 'bi-gem', blurb: 'Fused, tabular, calcined and dense alumina from 57% to 98% Al₂O₃.' },
  grog: { label: 'Grog Products', icon: 'bi-bricks', blurb: 'Castable, brick and AMC grog in standard fractions.' },
  insulating: { label: 'Insulating Materials', icon: 'bi-thermometer-sun', blurb: 'Insulator grog for insulating refractory applications.' },
  minerals: { label: 'Mineral Products', icon: 'bi-layers', blurb: 'IREL-make sillimanite sand.' }
};

const F = '0–1, 1–3, 3–5 mm';
const PRODUCTS = [
  { slug: 'wfa', name: 'WFA', full: 'White Fused Alumina', cat: 'alumina', al: '95–98%', fe: '0.50% Max.', ap: '8% Max.', bd: '3.4 g/cc', fraction: F,
    desc: 'High purity White Fused Alumina manufactured for superior abrasion resistance, high refractoriness and excellent chemical stability. Ideal for a wide range of refractory and industrial applications.' },
  { slug: 'wta', name: 'WTA', full: 'White Tabular Alumina', cat: 'alumina', al: '94–98%', fe: '0.50% Max.', ap: '10% Max.', bd: '3.3 g/cc', fraction: F,
    desc: 'High purity White Tabular Alumina manufactured for superior refractoriness, excellent thermal stability and high chemical resistance. Ideal for high performance refractory applications.' },
  { slug: 'calcined-spent-alumina', name: 'Calcined Spent Alumina', cat: 'alumina', al: '90–94%', fe: '0.50% Max.', ap: null, bd: null, fraction: null,
    desc: 'High purity calcined alumina manufactured through a controlled calcination process, ensuring excellent chemical stability, high refractoriness and low impurity content for various industrial applications.' },
  { slug: 'nr-90', name: 'NR 90%', cat: 'alumina', al: '88–94%', fe: '0.50% Max.', ap: '10% Max.', bd: '3.3 g/cc', fraction: F,
    desc: 'High alumina grade with 88–94% Al₂O₃ and low Fe₂O₃, ideal for a wide range of refractory and industrial applications.' },
  { slug: 'dense-alumina-85', name: 'Dense Alumina 85%', cat: 'alumina', al: '80–84%', fe: '1% Max.', ap: '10% Max.', bd: '3.2 g/cc', fraction: F,
    desc: 'High performance dense alumina with excellent purity and bulk density, suitable for a wide range of refractory applications.' },
  { slug: 'dense-alumina-60', name: 'Dense Alumina 60%', cat: 'alumina', al: '57–60%', fe: '1.0% Max.', ap: '5% Max.', bd: '3.1–3.2 g/cc', fraction: F,
    desc: 'High quality dense alumina with consistent chemical composition and excellent physical properties, suitable for a wide range of refractory applications.' },
  { slug: 'castable-grog-70', name: 'Castable Grog 70%', cat: 'grog', al: '65–70%', fe: '2.5% Max.', ap: '15% Max.', bd: '2.7 g/cc', fraction: F,
    desc: 'High quality castable grog made from selected raw materials, offering excellent strength, durability and thermal shock resistance for demanding refractory applications.' },
  { slug: 'nr-60-brick-grog', name: 'NR 60% Brick Grog', cat: 'grog', al: '56–60%', fe: '3.50% Max.', ap: '15% Max.', bd: '2.5–2.6 g/cc', fraction: F,
    desc: 'High quality brick grog manufactured from selected raw materials, ensuring reliable performance, low porosity and excellent durability in refractory applications.' },
  { slug: 'brick-grog-40', name: 'Brick Grog 40%', cat: 'grog', al: '40–42%', fe: '3.0% Max.', ap: '15% Max.', bd: '2.3–2.4 g/cc', fraction: F,
    desc: 'High quality Brick Grog 40% manufactured for excellent refractoriness, high strength and consistent performance in various refractory applications.' },
  { slug: 'amc-grog', name: 'AMC Grog', cat: 'grog', al: '67–70%', fe: '1.30% Max.', ap: null, bd: null, fraction: F, c2: '10%',
    desc: 'High quality calcined and crushed grog, specially designed for superior performance in various refractory applications.' },
  { slug: 'insulator-grog-40-45', name: 'Insulator Grog 40–45%', cat: 'insulating', al: '40–45%', fe: '1.30% Max.', ap: '5% Max.', bd: '2.7–2.9 g/cc', fraction: F,
    desc: 'High quality Insulator Grog manufactured for excellent thermal insulation, low density and high performance in insulating refractory applications.' },
  { slug: 'insulator-grog-20-25', name: 'Insulator Grog 20–25%', cat: 'insulating', al: '20–25%', fe: '1.3% Max.', ap: '5% Max.', bd: '2.4 g/cc', fraction: F,
    desc: 'High quality Insulator Grog manufactured for excellent thermal insulation, low density and high performance in insulating refractory applications.' },
  { slug: 'sillimanite-sand', name: 'Sillimanite Sand (IREL Make)', cat: 'minerals', al: '57–60%', fe: '0.50% Max.', ap: null, bd: null, fraction: null,
    desc: 'High purity sillimanite sand manufactured by IREL, known for excellent refractoriness, thermal stability and consistent quality for superior performance in refractory applications.' }
];
PRODUCTS.forEach(p => { p.img = 'img/products/' + p.slug + '.jpg'; });
