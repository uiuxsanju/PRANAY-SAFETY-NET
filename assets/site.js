'use strict';
const PHONE = '919014460935';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const waLink = text => 'https://wa.me/' + PHONE + '?text=' + encodeURIComponent(text);

const icons = {
  phone: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M6 3H4a2 2 0 0 0-2 2C3 14 10 21 19 22a2 2 0 0 0 2-2v-3l-5-2-2 2a19 19 0 0 1-7-7l2-2-2-5Z"/>',
  wa: '<path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" d="M4.1 17.4A10 10 0 1 1 7 20.2L2 21.6Z"/><path fill="currentColor" d="M8 6.5c-.8.1-1.7 1.2-1.7 2.6 0 2 2.6 5.7 5.6 7 2.4 1.1 4 1.1 5.2-.4.3-.4.5-1.6.2-1.8l-2.7-1.3c-.6-.2-1 1-1.6 1.4-.7.3-3.2-1.8-3.7-2.9-.3-.5.9-1.2.9-1.7L9 6.7q-.3-.3-1-.2Z"/>'
};
$$('i[data-icon]').forEach(el => el.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true">' + icons[el.dataset.icon] + '</svg>');
$$('[data-wa]').forEach(a => a.href = waLink('Hello Pranay Safety Net, I would like to know more about ' + a.dataset.wa + '.'));

// name, photo, short text, what we check
const services = [
  ['Balcony safety nets', 'balcony', 'Mesh cut to the shape of your balcony, including corners and side openings.', 'Tell us about railings, planters and any existing grills. We’ll review the edges and suggest a mesh and fixing layout that suits the opening.'],
  ['Invisible grills', 'grill', 'Slim vertical steel cables for balconies and windows with a clear view.', 'Compare cable spacing and frame finishes on site. We check the mounting surfaces and discuss access for cleaning and window operation.'],
  ['Pigeon and bird nets', 'pigeon', 'Netting for ledges, utility areas and other places where birds roost.', 'Show us the ledges, pipes and AC units around the opening. We plan coverage around them while allowing access for servicing.'],
  ['Pet safety nets', 'pet', 'Custom mesh for balconies, windows and utility spaces in homes with pets.', 'Tell us about your pet, the openings and any chewing or climbing habits so we can discuss suitable materials and maintenance.'],
  ['Staircase safety nets', 'staircase', 'Shaped panels for stair rails, open landings and indoor stairwells.', 'We check the slope of the stairs, the gaps between rails and which sections need to stay clear for handrail access.'],
  ['Mosquito screens', 'mosquito', 'Fine insect mesh for openable windows, doors and ventilation panels.', 'Let us know whether your windows slide or swing. We measure the frame and discuss fixed or removable mesh and handle clearance.'],
  ['Duct area nets', 'duct', 'Made-to-measure panels for open shafts and apartment utility ducts.', 'We review the shaft edges, service pipes and maintenance access with your building representative before planning the layout.'],
  ['Cricket practice nets', 'cricket', 'Side and overhead nets for practice pitches, academies and box cricket.', 'Share the pitch length, available height and support locations. We’ll discuss side panels, roof netting and entry points.'],
  ['Sports and turf nets', 'turf', 'Perimeter and overhead netting for turfs, courts and school grounds.', 'Tell us the sport and the size of the playing area. We’ll review the posts, entry points and clearances for lights and equipment.']
];
$('#list').innerHTML = services.map(([name, pic, short, more], i) => `<details class="svc" name="service"${i ? '' : ' open'}>
<summary><h3>${name}</h3><p>${short}</p><img src="assets/${pic}.webp" width="492" height="331" loading="lazy" alt=""></summary>
<div class="open"><img src="assets/${pic}.webp" width="492" height="331" loading="lazy" alt="${name}"><div><p class="short">${short}</p><p>${more}</p><button class="btn" data-request="quote" data-service="${i}">Get a quote</button></div></div></details>`).join('');

// To add real work photos: put the file in assets/ and add a line here. true = wide.
const gallery = [
  ['Invisible grill on a long balcony', 'invisible-grill.webp', true],
  ['Bird netting on a ledge', 'pigeon.webp'],
  ['Cricket practice cage', 'cricket.webp'],
  ['Balcony safety net', 'balcony-net.webp', true],
  ['Staircase net', 'staircase.webp'],
  ['Balcony net for a pet', 'pet.webp'],
  ['Turf perimeter net', 'turf.webp'],
  ['Duct area net', 'duct.webp']
];
$('#strip').innerHTML = gallery.map(([name, file, wide], i) => `<button data-photo="${i}"${wide ? ' class="wide"' : ''}><img src="assets/${file}" loading="lazy" alt="">${name}</button>`).join('');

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
<text x="${x + pw / 2}" y="${B + 54}" text-anchor="middle">${W} ft</text><text transform="translate(${x - 34} ${y + ph / 2})rotate(-90)" text-anchor="middle">${H} ft</text>`;
  $('#wOut').textContent = W + ' ft'; $('#hOut').textContent = H + ' ft';
  $('#area').textContent = 'About ' + area() + ' sq ft';
}
w.oninput = h.oninput = draw; draw();
$$('[data-kind]').forEach(b => b.onclick = () => { kind = b.dataset.kind; $$('[data-kind]').forEach(o => o.setAttribute('aria-pressed', o === b)); draw(); });
$('#sendSize').onclick = () => request('quote', kind === 'net' ? 0 : 1, `Opening about ${w.value} ft wide x ${h.value} ft high (${area()} sq ft)`);

// Dialogs
const modal = $('#modal'), content = $('#content');
function show(html, viewer) {
  modal.classList.toggle('viewer', !!viewer); content.innerHTML = html;
  if (!modal.open) modal.showModal(); modal.scrollTop = 0;
}
let at = 0;
function photo(i) {
  at = (i + gallery.length) % gallery.length;
  show(`<img src="assets/${gallery[at][1]}" alt="${gallery[at][0]}"><div class="move"><button data-move="-1">Previous</button><strong id="dialogTitle" aria-live="polite">${gallery[at][0]}</strong><button data-move="1">Next</button></div>`, true);
}
function request(type, i = -1, size = '') {
  const visit = type === 'visit';
  show(`<div class="inside"><h2 id="dialogTitle">${visit ? 'Book a site visit' : 'Get a quote'}</h2><p>${visit ? 'Your visit is confirmed only after we agree on a time.' : 'We’ll prepare a WhatsApp message. You can add a photo there.'}</p>
<form><label for="service">Service</label><select id="service">${services.map(([n], j) => `<option${i === j ? ' selected' : ''}>${n}</option>`).join('')}<option${i < 0 ? ' selected' : ''}>Help me choose</option></select>
<label for="city">City and locality</label><input id="city" maxlength="100" required pattern=".*\\S.*" autocomplete="address-level2">
${visit ? '<label for="day">Preferred date</label><input type="date" id="day" required>' : ''}
<label for="more">Size or other details (optional)</label><input id="more" maxlength="350" value="${size}">
<button class="btn accent">Review message</button></form></div>`);
  if (visit) { const d = new Date(); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); $('#day').min = d.toISOString().slice(0, 10); }
  $('#content form').onsubmit = e => {
    e.preventDefault();
    const lines = ['Hello Pranay Safety Net, ' + (visit ? 'I would like to request a site visit.' : 'could you give me a quote?'), 'Service: ' + $('#service').value, 'Location: ' + $('#city').value.trim()];
    if (visit) lines.push('Preferred date: ' + $('#day').value);
    if ($('#more').value.trim()) lines.push($('#more').value.trim());
    const form = content.firstElementChild;
    show(`<div class="inside"><h2 id="dialogTitle">Review your message</h2><p>Open WhatsApp and tap Send to complete your enquiry.</p><label for="draft">Message</label><textarea id="draft" rows="6"></textarea><a class="btn accent" id="send" target="_blank" rel="noopener noreferrer">Open WhatsApp</a><div class="links"><button class="text" id="copy">Copy message</button><button class="text" id="back">Edit details</button></div></div>`);
    const draft = $('#draft'), sync = () => $('#send').href = waLink(draft.value);
    draft.value = lines.join('\n'); sync(); draft.oninput = sync;
    $('#copy').onclick = async () => { try { await navigator.clipboard.writeText(draft.value); $('#copy').textContent = 'Copied'; } catch { draft.select(); $('#copy').textContent = 'Press Copy on your device'; } };
    $('#back').onclick = () => { content.replaceChildren(form); $('#service').focus(); };
  };
}

// Menu and clicks
const burger = $('.burger'), nav = $('#links');
function menu(open) { nav.classList.toggle('show', open); burger.setAttribute('aria-expanded', open); burger.textContent = open ? 'Close' : 'Menu'; }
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
const links = $$('#links a');
const spy = () => { let id = ''; links.forEach(a => { if ($(a.hash).getBoundingClientRect().top < 160) id = a.hash; }); links.forEach(a => a.classList.toggle('on', a.hash === id)); };
addEventListener('scroll', spy, { passive: true }); spy();
