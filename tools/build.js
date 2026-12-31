'use strict';
// Writes the services, gallery and business data into index.html, then makes the Telugu page (te/index.html) from it.
// Edit index.html, assets/data.js or assets/te.js, then run: node tools/build.js
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const SITE = 'https://pranay-safety-net.vercel.app';
const { services, gallery, TE } = vm.runInNewContext(read('assets/te.js') + read('assets/data.js').replace("'use strict';", '') + ';({ services, gallery, TE })');
const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const unesc = s => s.replace(/&lt;/g, '<').replace(/&quot;/g, '"').replace(/&amp;/g, '&');

// Width and height from a WebP file, so the page does not jump while images load
function size(file) {
  const b = fs.readFileSync(path.join(root, 'assets', file));
  if (b.toString('latin1', 12, 16) !== 'VP8 ') throw Error(file + ': save it as a plain lossy WebP');
  return `width="${b.readUInt16LE(26) & 16383}" height="${b.readUInt16LE(28) & 16383}"`;
}

const list = services.map(([name, pic, short, more], i) => `<details class="svc" name="service"${i ? '' : ' open'}>
<summary><h3>${esc(name)}</h3><p>${esc(short)}</p><img src="/assets/${pic}.webp" ${size(pic + '.webp')} loading="lazy" alt=""></summary>
<div class="open"><img src="/assets/${pic}.webp" ${size(pic + '.webp')} loading="lazy" alt="${esc(name)}"><div><p class="short">${esc(short)}</p><p>${esc(more)}</p><button class="btn" data-request="quote" data-service="${i}">Get a quote</button></div></div></details>`).join('\n');

const strip = gallery.map(([name, file, wide], i) => `<button data-photo="${i}"${wide ? ' class="wide"' : ''}><img src="/assets/${file}" ${size(file)} loading="lazy" alt="${esc(name)}"><span aria-hidden="true">${esc(name)}</span></button>`).join('\n');

// Facts only: add address, areaServed and openingHours here once the owner confirms them
const schema = lang => {
  const te = s => lang === 'te' ? TE[s] : s;
  return '<script type="application/ld+json">' + JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'Pranay Safety Net', inLanguage: ['en-IN', 'te-IN'], publisher: { '@id': SITE + '/#business' } },
      {
        '@type': 'HomeAndConstructionBusiness', '@id': SITE + '/#business', name: 'Pranay Safety Net', alternateName: 'ప్రణయ్ సేఫ్టీ నెట్',
        url: SITE + '/', telephone: '+91 90144 60935', image: SITE + '/assets/share.jpg', logo: SITE + '/assets/logo.svg',
        makesOffer: services.map(([name, , short]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: te(name), description: te(short) } }))
      }
    ]
  }).replace(/</g, '\\u003c') + '</script>';
};
const fill = (html, name, body) => {
  const re = new RegExp(`<!-- ${name} -->[\\s\\S]*?<!-- /${name} -->`);
  if (!re.test(html)) throw Error('Missing marker: ' + name);
  return html.replace(re, () => `<!-- ${name} -->${body}<!-- /${name} -->`);
};

let en = fill(fill(fill(read('index.html'), 'services', '\n' + list + '\n'), 'gallery', '\n' + strip + '\n'), 'schema', schema('en'));
fs.writeFileSync(path.join(root, 'index.html'), en);

// Telugu page
const missing = new Set();
const tr = s => { const k = unesc(s.trim()); if (TE[k]) return s.replace(s.trim(), () => esc(TE[k])); if (/[a-z]{3}/i.test(k) && !/^(https?:|Pranay Safety Net\.in|© )/.test(k)) missing.add(k); return s; };
let te = fill(en, 'schema', '')
  .replace(/<script>[\s\S]*?<\/script>\n/, '')
  .replace(/<!-- \/?(services|gallery) -->/g, '')
  .replace(/>([^<>]*[^<>\s][^<>]*)</g, (_, s) => '>' + tr(s) + '<')
  .replace(/ (alt|aria-label)="([^"]+)"/g, (_, a, s) => ` ${a}="${tr(s)}"`)
  .replace(/(<meta (?:name="description"|property="og:(?:title|description|site_name|image:alt)") content=")([^"]+)/g, (_, a, s) => a + tr(s));
const swap = (from, to) => { if (!te.includes(from)) throw Error('Not found: ' + from); te = te.replace(from, () => to); };
swap('<html lang="en-IN">', '<html lang="te">');
swap(`<link rel="canonical" href="${SITE}/">`, `<link rel="canonical" href="${SITE}/te/">`);
swap(`property="og:url" content="${SITE}/"`, `property="og:url" content="${SITE}/te/"`);
swap('content="en_IN"', 'content="te_IN"');
swap('<a class="lang" id="lang" lang="te" hreflang="te" href="/te/">తెలుగు</a>', '<a class="lang" id="lang" lang="en" hreflang="en" href="/">English</a>');
swap('<link rel="preload" href="/assets/mona-sans.woff2"', '<link rel="preload" href="/assets/anek-telugu.woff2"');
swap('<!-- schema --><!-- /schema -->', schema('te'));
fs.mkdirSync(path.join(root, 'te'), { recursive: true });
fs.writeFileSync(path.join(root, 'te/index.html'), te);
if (missing.size) { console.error('No Telugu text in assets/te.js for:\n- ' + [...missing].join('\n- ')); process.exitCode = 1; }
