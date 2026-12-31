'use strict';
const PHONE = '919014460935';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const waLink = text => 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text);

const icons = {
  phone: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M6 3H4a2 2 0 0 0-2 2C3 14 10 21 19 22a2 2 0 0 0 2-2v-3l-5-2-2 2a19 19 0 0 1-7-7l2-2-2-5Z"/>',
  wa: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4.1 17.4A10 10 0 1 1 7 20.2L2 21.6Z"/><path fill="currentColor" d="M8 6.5c-.8.1-1.7 1.2-1.7 2.6 0 2 2.6 5.7 5.6 7 2.4 1.1 4 1.1 5.2-.4.3-.4.5-1.6.2-1.8l-2.7-1.3c-.6-.2-1 1-1.6 1.4-.7.3-3.2-1.8-3.7-2.9-.3-.5.9-1.2.9-1.7L9 6.7q-.3-.3-1-.2Z"/>'
};
$$('i[data-icon]').forEach(el => el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[el.dataset.icon] + '</svg>');

// The page itself is already in one language (/ or /te/); this covers text added by the script
const lang = document.documentElement.lang === 'te' ? 'te' : 'en';
const t = (s, v = {}) => { const out = lang === 'te' && TE[s] || s; return out.replace(/{(\w+)}/g, (_, k) => v[k]); };

// Size planner
const w = $('#w'), h = $('#h');
let kind = 'net';
const area = () => Math.round(w.value * h.value);
function draw() {
  const W = +w.value, H = +h.value, s = Math.min(600 / W, 370 / H), pw = W * s, ph = H * s;
  const x = 60 + (600 - pw) / 2, y = 20 + (370 - ph) / 2, R = x + pw, B = y + ph;
  let mesh = '';
  if (kind === 'net') { const g = Math.max(9, s * .32); for (let d = -ph; d < pw; d += g) mesh += `M${x + d} ${y}l${ph} ${ph}M${x + d} ${B}l${ph} ${-ph}`; }
  else { const g = Math.max(7, s * .3); for (let d = g; d < pw; d += g) mesh += `M${x + d} ${y}v${ph}`; }
  const rail = B - Math.min(3.3 * s, ph * .55);
  let posts = ''; const step = pw / Math.max(2, Math.round(W / 3));
  for (let d = 0; d <= pw + 1; d += step) posts += `M${x + d} ${rail}V${B}`;
  $('#drawing').innerHTML = `<defs><clipPath id="hole"><path d="M${x} ${y}H${R}V${B}H${x}Z"/></clipPath><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#6fa9d8"/><stop offset="1" stop-color="#dcebf2"/></linearGradient></defs>
<g clip-path="url(#hole)"><rect x="${x}" y="${y}" width="${pw}" height="${ph}" fill="url(#sky)"/>
<path fill="#8fb3bd" d="M${x} ${B - ph * .42}q${pw * .22} ${-ph * .2} ${pw * .45} ${-ph * .03}t${pw * .55} ${-ph * .06}V${B}H${x}Z"/>
<path fill="#3f7356" d="M${x} ${B - ph * .24}q${pw * .12} ${-ph * .14} ${pw * .26} ${-ph * .02}t${pw * .3} ${-ph * .02}t${pw * .44} ${-ph * .04}V${B}H${x}Z"/>
<path d="${posts}M${x} ${rail}H${R}" stroke="#101c38" stroke-width="6" fill="none"/>
<path d="${mesh}" stroke="#fff" stroke-width="${kind === 'net' ? 1.4 : 2}" fill="none"/></g>
<path d="M${x} ${y}H${R}V${B}H${x}Z" fill="none" stroke="#fff" stroke-width="5"/>
<path d="M${x} ${B + 22}H${R}M${x} ${B + 14}v16M${R} ${B + 14}v16M${x - 22} ${y}V${B}M${x - 30} ${y}h16M${x - 30} ${B}h16" stroke="#ff6200" stroke-width="2" fill="none"/>
<text x="${x + pw / 2}" y="${B + 54}" text-anchor="middle">${t('{n} ft', { n: W })}</text><text transform="translate(${x - 34} ${y + ph / 2})rotate(-90)" text-anchor="middle">${t('{n} ft', { n: H })}</text>`;
  $('#wOut').textContent = t('{n} ft', { n: W }); $('#hOut').textContent = t('{n} ft', { n: H });
  $('#area').textContent = t('About {n} sq ft', { n: area() });
}
w.oninput = h.oninput = draw;
$$('[data-kind]').forEach(b => b.onclick = () => { kind = b.dataset.kind; $$('[data-kind]').forEach(o => o.setAttribute('aria-pressed', o === b)); draw(); });
$('#sendSize').onclick = () => request('quote', kind === 'net' ? 0 : 1, t('Opening about {w} ft wide x {h} ft high ({n} sq ft)', { w: w.value, h: h.value, n: area() }));

// Dialogs
const modal = $('#modal'), content = $('#content');
function show(html, viewer) {
  modal.classList.toggle('viewer', !!viewer); content.innerHTML = html;
  if (!modal.open) modal.showModal(); modal.scrollTop = 0;
}
let at = 0;
function photo(i) {
  at = (i + gallery.length) % gallery.length;
  show(`<img src="/assets/${gallery[at][1]}" alt="${t(gallery[at][0])}"><div class="move"><button data-move="-1">${t('Previous')}</button><strong id="dialogTitle" aria-live="polite">${t(gallery[at][0])}</strong><button data-move="1">${t('Next')}</button></div>`, true);
}
function request(type, i = -1, size = '') {
  const visit = type === 'visit';
  show(`<div class="inside"><h2 id="dialogTitle">${t(visit ? 'Book a site visit' : 'Get a quote')}</h2><p>${t(visit ? 'Your visit is confirmed only after we agree on a time.' : 'We’ll prepare a WhatsApp message. You can add a photo there.')}</p>
<form><label for="service">${t('Service')}</label><select id="service">${services.map(([n], j) => `<option${i === j ? ' selected' : ''}>${t(n)}</option>`).join('')}<option${i < 0 ? ' selected' : ''}>${t('Help me choose')}</option></select>
<label for="city">${t('City and locality')}</label><input id="city" maxlength="100" required pattern=".*\\S.*" autocomplete="address-level2">
${visit ? `<label for="day">${t('Preferred date')}</label><input type="date" id="day" required>` : ''}
<label for="more">${t('Size or other details (optional)')}</label><input id="more" maxlength="350" value="${size}">
<button class="btn accent">${t('Review message')}</button></form></div>`);
  if (visit) { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); $('#day').min = d.toISOString().slice(0, 10); }
  $('#content form').onsubmit = e => {
    e.preventDefault();
    const lines = [t(visit ? 'Hello Pranay Safety Net, I would like to request a site visit.' : 'Hello Pranay Safety Net, could you give me a quote?'), t('Service') + ': ' + $('#service').value, t('Location') + ': ' + $('#city').value.trim()];
    if (visit) lines.push(t('Preferred date') + ': ' + $('#day').value);
    if ($('#more').value.trim()) lines.push($('#more').value.trim());
    const form = content.firstElementChild;
    show(`<div class="inside"><h2 id="dialogTitle">${t('Review your message')}</h2><p>${t('Open WhatsApp and tap Send to complete your enquiry.')}</p><label for="draft">${t('Message')}</label><textarea id="draft" rows="6"></textarea><a class="btn accent" id="send" target="_blank" rel="noopener noreferrer">${t('Open WhatsApp')}</a><div class="links"><button class="text" id="copy">${t('Copy message')}</button><button class="text" id="back">${t('Edit details')}</button></div></div>`);
    const draft = $('#draft'), sync = () => $('#send').href = waLink(draft.value);
    draft.value = lines.join('\n'); sync(); draft.oninput = sync;
    $('#copy').onclick = async () => { try { await navigator.clipboard.writeText(draft.value); $('#copy').textContent = t('Copied'); } catch { draft.select(); $('#copy').textContent = t('Press Copy on your device'); } };
    $('#back').onclick = () => { content.replaceChildren(form); $('#service').focus(); };
  };
}

// Menu and clicks
const burger = $('.burger'), nav = $('#links');
function menu(open) { nav.classList.toggle('show', open); burger.setAttribute('aria-expanded', open); burger.textContent = t(open ? 'Close' : 'Menu'); }
document.addEventListener('click', e => {
  if (e.target === modal) return modal.close();
  const el = e.target.closest('button,a');
  if (el === burger) return menu(!nav.classList.contains('show'));
  menu(false);
  if (!el) return;
  const d = el.dataset;
  if ('close' in d) modal.close();
  if (d.request) request(d.request, d.service === undefined ? -1 : +d.service);
  if (d.photo) photo(+d.photo);
  if (d.move) photo(at + +d.move);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') menu(false);
  if (modal.open && modal.classList.contains('viewer') && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) photo(at + (e.key === 'ArrowRight' ? 1 : -1));
});

$$('[data-wa]').forEach(a => a.href = waLink(t('Hello Pranay Safety Net, I would like to know more about ' + a.dataset.wa + '.')));
draw();

const links = $$('#links a');
const spy = () => { let id = ''; links.forEach(a => { if ($(a.hash).getBoundingClientRect().top < 160) id = a.hash; }); links.forEach(a => a.classList.toggle('on', a.hash === id)); };
addEventListener('scroll', spy, { passive: true }); spy();

// Remember the language picked with the header link
$('#lang').addEventListener('click', () => { try { localStorage.setItem('lang', lang === 'te' ? 'en' : 'te'); } catch {} });
