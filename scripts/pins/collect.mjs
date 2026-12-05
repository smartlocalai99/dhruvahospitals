// Collect title, description, photo and section for every English blog post and service page from the live site.
import { writeFileSync } from 'node:fs';
const B = 'https://www.dhruvahospitals.com';
const sm = await (await fetch(B + '/sitemap.xml')).text();
const urls = [...sm.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]).filter((u) => /\/(blog|services)\/[^/]+$/.test(u) && !u.includes('/te/'));
const dec = (s) => s.replace(/&amp;/g, '&').replace(/&#x27;|&#39;/g, "'").replace(/&quot;/g, '"').replace(/&lt;/g, '<').replace(/&gt;/g, '>');
const meta = (h, k) => { const m = h.match(new RegExp(`<meta[^>]+(?:property|name)="${k}"[^>]+content="([^"]*)"`)); return m ? dec(m[1]) : ''; };
const out = [];
for (const url of urls) {
  const h = await (await fetch(url)).text();
  const h1 = dec((h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [, ''])[1].replace(/<[^>]+>/g, '').trim());
  const crumbs = [...h.matchAll(/"@type":"ListItem","position":\d+,"name":"([^"]+)"/g)].map((m) => dec(m[1]));
  const ld = [...h.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((m) => { try { return JSON.parse(m[1]); } catch { return {}; } });
  const post = ld.find((x) => x['@type'] === 'BlogPosting');
  out.push({
    url, kind: url.includes('/blog/') ? 'blog' : 'service', h1,
    title: meta(h, 'og:title').replace(/ \| Dhruva Hospitals$/, ''),
    description: meta(h, 'description'),
    image: meta(h, 'og:image'), imageAlt: meta(h, 'og:image:alt'),
    section: post?.articleSection || crumbs[1] || '', crumbs,
  });
}
writeFileSync(new URL('./pindata.json', import.meta.url), JSON.stringify(out, null, 1));
console.log(out.length, 'pages');
const secs = {}; out.forEach((o) => (secs[o.kind + ': ' + o.section] = (secs[o.kind + ': ' + o.section] || 0) + 1));
console.log(secs);
console.log(out.slice(0, 2), out.find((o) => o.kind === 'service'));
