// Usage (from the repo root): npm i --no-save puppeteer-core && node scripts/pins/collect.mjs && PIN_START=2026-12-06 node scripts/pins/render.mjs

// Render 1000x1500 Pinterest pins and a Pinterest bulk-upload CSV.
import puppeteer from 'puppeteer-core';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SITE = process.cwd(); // run from the repo root
const START = process.env.PIN_START || '2026-12-12'; // first publish day
const TMP = `${(await import('node:os')).tmpdir()}/dhruva-pin.html`;
const OUT = `${SITE}/public/images/pins`;
const B = 'https://www.dhruvahospitals.com';
mkdirSync(OUT, { recursive: true });

const pages = JSON.parse(readFileSync(new URL('./pindata.json', import.meta.url)));
const catByImage = {
  'pregnancy-consultation.jpg': ['Pregnancy & delivery', 'Pregnancy & Delivery Tips'],
  'paediatrician-checking-baby.jpg': ['Newborn care', 'Newborn Baby Care'],
  'paediatrician-examining-baby.jpg': ['Children’s health', 'Child Health Tips for Parents'],
  'gynaecologist-consultation-desk.jpg': ['Women’s health', 'Women’s Health, Periods & PCOD'],
  'dr-mounika-reddy-holding-baby.jpg': ['Fertility & IVF', 'Fertility & IVF Guide'],
  'doctor-explaining-x-ray.jpg': ['General health', 'General Health Tips'],
};
const SERVICES_BOARD = 'Dhruva Hospitals Kadapa: Our Services';
const INSIDE_BOARD = 'Inside Dhruva Hospitals, Kadapa';

const pins = pages.map((p) => {
  const slug = p.url.split('/').pop();
  const file = p.image.split('/').pop();
  const [label, board] = p.kind === 'blog' ? catByImage[file] : ['Services in Kadapa', SERVICES_BOARD];
  return {
    name: `${p.kind}-${slug}`, photo: p.image.replace(B, ''), label, board,
    heading: p.h1, title: p.title, description: p.description, link: p.url,
  };
});

// Real photos of the hospital, linking to the page that shows them.
const real = [
  ['dhruva-hospitals-kadapa-signboard-mobile.jpg', 'Dhruva Hospitals, Kadapa', 'Mother, child & IVF hospital at Sandhya Circle', 'Dhruva Hospitals Kadapa: 24/7 Mother, Child & IVF Hospital', '/'],
  ['dhruva-hospitals-kadapa-building.jpg', 'Find us', 'Dhruva Hospitals, beside Raithu Bazar, Sandhya Circle, Kadapa', 'How to Reach Dhruva Hospitals, Sandhya Circle, Kadapa', '/contact'],
  ['dhruva-hospitals-kadapa-team.jpg', 'Our team', 'Meet the doctors and staff of Dhruva Hospitals, Kadapa', 'Meet the Team at Dhruva Hospitals, Kadapa', '/about'],
  ['gallery/dhruva-hospitals-reception.jpg', 'Our hospital', 'Reception at Dhruva Hospitals, Kadapa', 'Reception and Facilities at Dhruva Hospitals, Kadapa', '/facilities'],
  ['gallery/dhruva-hospitals-entrance.jpg', 'Our hospital', 'Entrance and signboard of Dhruva Hospitals, Kadapa', 'Dhruva Hospitals Kadapa: Entrance and Directions', '/contact'],
  ['gallery/paediatric-ward.jpg', 'Children’s care', 'The paediatric ward at Dhruva Hospitals, Kadapa', 'Paediatric Ward at Dhruva Hospitals, Kadapa', '/services/paediatrics'],
  ['gallery/paediatric-consultation.jpg', 'Children’s care', 'A child’s check-up at Dhruva Hospitals, Kadapa', 'Child Specialist Consultation in Kadapa', '/services/paediatrics'],
  ['gallery/consultation-room.jpg', 'Our hospital', 'Consultation room at Dhruva Hospitals, Kadapa', 'Consultation Rooms at Dhruva Hospitals, Kadapa', '/facilities'],
  ['doctors/dr-sudarshan-reddy-at-dhruva-hospitals.jpg', 'Our doctors', 'Dr. Sudarshan Reddy K, Paediatrician & Neonatologist', 'Dr. Sudarshan Reddy K: Paediatrician & Neonatologist in Kadapa', '/doctors/dr-sudarshan-reddy'],
  ['doctors/dr-mounika-reddy-at-dhruva-hospitals.jpg', 'Our doctors', 'Dr. S Mounika Reddy, IVF Specialist & Laparoscopic Surgeon', 'Dr. S Mounika Reddy: Gynaecologist & IVF Specialist in Kadapa', '/doctors/dr-mounika-reddy'],
].map(([photo, label, heading, title, path]) => ({
  name: `hospital-${photo.split('/').pop().replace('.jpg', '')}`, photo: `/images/${photo}`, label, board: INSIDE_BOARD,
  heading, title, link: B + path,
  description: `${heading}. Pregnancy and delivery, Level III NICU, children’s care, gynaecology and IVF at Dhruva Hospitals, Sandhya Circle, Kadapa.`,
}));

const all = [...pins, ...real];
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const font = `file://${SITE}/styles/fonts/plus-jakarta-sans-latin.woff2`;
const html = (p) => `<!doctype html><html><head><style>
@font-face{font-family:J;src:url(${font}) format('woff2');font-weight:200 800}
*{margin:0;box-sizing:border-box}body{width:1000px;height:1500px;font-family:J,sans-serif;background:#0A2650;overflow:hidden}
.ph{height:820px;background:url(file://${SITE}/public${p.photo}) center 25%/cover;position:relative}
.chip{position:absolute;left:48px;top:48px;background:#fff;color:#123E7D;font-weight:700;font-size:28px;padding:12px 24px;border-radius:999px}
.pn{height:520px;padding:48px 56px 0;color:#fff;display:flex;flex-direction:column}
h1{font-size:${p.heading.length > 70 ? 54 : p.heading.length > 45 ? 62 : 70}px;line-height:1.12;font-weight:800;letter-spacing:-.02em}
.more{margin-top:auto;margin-bottom:40px;font-size:30px;font-weight:600;color:#B7CDEE}
.ft{height:160px;background:#fff;display:flex;align-items:center;justify-content:space-between;padding:0 56px}
.ft img{height:84px}.ft div{text-align:right;color:#0A2650;font-size:26px;line-height:1.35;font-weight:600}.ft b{color:#C82F2F;font-weight:800}
</style></head><body><div class="ph"><span class="chip">${esc(p.label)}</span></div>
<div class="pn"><h1>${esc(p.heading)}</h1><div class="more">Read more at dhruvahospitals.com →</div></div>
<div class="ft"><img src="file://${SITE}/public/images/logo.png"><div>Sandhya Circle, Kadapa<br><b>24/7 Emergency 90368 52311</b></div></div></body></html>`;

const browser = await puppeteer.launch({ executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--allow-file-access-from-files'] });
const page = await browser.newPage();
await page.setViewport({ width: 1000, height: 1500 });
for (const p of all) {
  writeFileSync(TMP, html(p));
  await page.goto('file://' + TMP, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  // Fail loudly if the heading overflows its panel.
  const over = await page.evaluate(() => document.querySelector('h1').getBoundingClientRect().bottom > 1260);
  if (over) console.log('OVERFLOW', p.name);
  await page.screenshot({ path: `${OUT}/${p.name}.jpg`, type: 'jpeg', quality: 80 });
}
await browser.close();

// Pinterest bulk-upload CSV: one pin per day per board family, starting tomorrow 10:00 IST (04:30 UTC).
const q = (s) => `"${String(s ?? '').replace(/"/g, '""')}"`;
const rows = [['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']];
// Interleave so boards alternate, 3 pins a day.
const order = [...real.slice(0, 3), ...pins.filter((p) => p.board === SERVICES_BOARD), ...pins.filter((p) => p.board !== SERVICES_BOARD), ...real.slice(3)];
const start = new Date(`${START}T10:00:00Z`); // written as IST wall-clock times
order.forEach((p, i) => {
  const d = new Date(start.getTime() + Math.floor(i / 3) * 86400000 + (i % 3) * 4 * 3600000);
  const where = p.description.includes('Sandhya Circle, Kadapa') ? '' : ' Dhruva Hospitals, Sandhya Circle, Kadapa.';
  const desc = `${p.description}${where} 24/7 emergency: 90368 52311.`.slice(0, 500);
  rows.push([p.title.slice(0, 100), `${B}/images/pins/${p.name}.jpg`, p.board, '', desc, p.link, d.toISOString().slice(0, 19), '']);
});
writeFileSync(`${SITE}/docs/pinterest-pins.csv`, rows.map((r) => r.map(q).join(',')).join('\n') + '\n');
console.log('pins:', all.length, 'last publish:', rows.at(-1)[6]);
