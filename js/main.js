document.documentElement.classList.add('js');
const $ = (s) => document.querySelector(s);

// Menu
const menu = $('.menu-btn'), nav = $('#nav');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', open);
  menu.textContent = open ? 'Close' : 'Menu';
});

// Header shadow once the page is scrolled
const header = $('.site-header');
const onScroll = () => header.classList.toggle('scrolled', scrollY > 4);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

// Values mosaic: reveal the tiles once
const mosaic = $('#mosaic');
if (mosaic) new IntersectionObserver(([e], o) => { if (e.isIntersecting) { mosaic.classList.add('in'); o.disconnect(); } }, { threshold: 0.15 }).observe(mosaic);

// Timeline: play once when it comes into view
const timeline = $('.milestones');
if (timeline) {
  const seen = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    seen.disconnect();
    timeline.classList.add('in');
    setTimeout(() => timeline.classList.add('done'), 2700);
  }, { rootMargin: '0px 0px -30% 0px' });
  seen.observe(timeline.querySelector('ol'));
}

// Hero tiles: flip by themselves in turn while on screen. Mouse over holds them; a tap holds the tapped tile for a while.
const kv = $('#kv');
if (kv) {
  const tiles = [...kv.querySelectorAll('.tile')];
  const order = [0, 6, 5, 1, 9, 4, 2, 10, 8, 3, 7]; // keyword and photo by turns, never two neighbours in a row
  const STEP = 1400, OPEN = 2; // ms between flips, tiles open at once
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let timer, next = 0, open = [], seen = false, held = false;
  const step = () => {
    const t = tiles[order[next++ % order.length]];
    t.classList.add('on');
    open.push(t);
    if (open.length > OPEN) open.shift().classList.remove('on');
  };
  const run = (wait) => {
    clearTimeout(timer);
    if (calm || !seen || held || document.hidden) return;
    timer = setTimeout(() => { step(); run(STEP); }, wait);
  };
  const clear = () => { open = []; tiles.forEach((t) => t.classList.remove('on')); };
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(900); }, { threshold: 0.3 }).observe(kv);
  document.addEventListener('visibilitychange', () => run(900));
  kv.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') { held = true; clear(); run(); } });
  kv.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { held = false; run(900); } });
  kv.addEventListener('click', (e) => {
    const t = e.target.closest('.tile');
    if (!t || matchMedia('(hover:hover)').matches) return;
    const was = t.classList.contains('on');
    clear();
    if (!was) { t.classList.add('on'); open = [t]; }
    run(5000);
  });
}

// Homepage only: map and partner logos
if ($('#map')) {
// Coverage. `box` and `boxSmall` are where the figures card sits on the map (map units), desktop and mobile.
const COUNTRIES = [
  { id: 'i', name: 'Indonesia', since: 2025, color: 'var(--green)', hospitals: 148, box: [770, 240], boxSmall: [560, 50], programs: 'Means testing, copayment support',
    cities: [['Jakarta', 298, 684, -44, 54], ['Semarang', 382, 703, -46, -18], ['Surabaya', 437, 709, 6, -22]] },
  { id: 'p', name: 'Philippines', since: 2024, color: 'var(--blue)', hospitals: 259, box: [790, 60], boxSmall: [0, 30], programs: 'Means testing',
    cities: [['Manila', 632, 193, -84, 6], ['Cebu', 701, 294, 40, 6], ['Davao', 741, 371, 22, 6]] },
  { id: 'v', name: 'Vietnam', since: 2024, color: 'var(--coral)', hospitals: 46, box: [530, 110], boxSmall: [400, 40], programs: 'Means testing',
    cities: [['Hanoi', 274, 41, 34, 6], ['Da Nang', 330, 158, 34, 6], ['Ho Chi Minh City', 294, 283, 56, 24]] },
];
// Dot grid built from Natural Earth geography (public domain): v, i, p = active countries, n = neighbours
const GRID = '14n9v12n13.n/15n8v11n/16n9v4.n/16n8v4.n/18n5v27.p/18n3v6.4n/17n4v5.4n19.p/19n2v5.3n19.p/20n2v26.3p/.20n2v24.4p/22n2v23.5p/4n2.16n3v21.5p/.2n3.17n3v20.4p/6.18n3v20.3p/7.17n3v20.4p/7.17n3v21.4p/7.17n4v19.8p/8.3n.12n4v20.7p/7.3n4.10n4v20.4p.4p/8.2n5.7n6v18.2p2.p.2p.2p/8.2n6.5n6v19.p3.3p.3p/8.2n6.3n7v19.p4.3p2.p/8.n8.7v21.2p3.4p.2p/8.n10.4v21.p6.4p.p/8.n10.3v21.p8.2p.p.p/7.3n9.v2.v19.p10.p.4p/7.4n40.8p/9.2n39.3p.5p14.n/10.2n38.p3.5p/11.3n27.n8.p3.3p/11.4n25.3n5.2p5.2p/2.i8.5n23.6n/2.5i4.6n20.7n/3.5i4.5n19.3n3i2n15.i/4.5i3.5n8.i9.4n4i16.i/5.5i3.4n17.4n5i/3.i2.5i2.4n14.7n5i13.i5.i/5.i.7i.3n13.6n7i17.2i/5.i2.7i.2n9.i2n.2ni2n8i11.2i3.3i/5.2i.11i8.18i2.6i.2i4.3i/6.i2.8i9.17i3.9i5.3i/7.i2.9i8.16i3.i13.2i3.3i/7.i2.7i.i8.16i3.i5.i7.2i6.3i4.i/8.i2.8i8.15i4.2i.4i13.7i2.2i/8.i3.7i.2i4.i.13i4.6i.2i.3i2.2i3.i2.5i2.6i/9.i2.8i.i7.12i4.5i7.i11.4i3.8i/10.i2.10i.2i3.11i4.4i.2i11.3i3.6i2.9i/11.i.9i10.2i.6i4.6i7.9i3.15i/14.8i15.3i6.2i.4i13.i3.i.13i/15.6i25.2i.4i21.11i/17.4i25.2i2.3i24.8i/14.i3.3i25.2i2.2i18.i2.i5.6i/21.4i22.i24.2i6.5i/20.6i4.2i40.2i7.4i/22.15i25.i5.i12.4i/24.13i20.2i5.i2.i11.6i/30.9i.5i2.2i2.5i5.i4.i12.3i.2i/39.6i.5i5.3n25.i/45.2i7.2i/46.3i4.3i';
const PITCH = 13, R = 4.6, NS = 'http://www.w3.org/2000/svg';
const map = $('#map'), list = $('#countries'), popup = $('#popup');
const el = (n, a, p) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };

const paths = { v: '', i: '', p: '', n: '' };
GRID.split('/').forEach((row, y) => {
  let x = 0;
  for (const [, n, c] of row.matchAll(/(\d*)([.vipn])/g)) {
    const len = +n || 1;
    if (c !== '.') for (let k = 0; k < len; k++) paths[c] += `M${(x + k) * PITCH + 6 - R} ${y * PITCH + 6}a${R} ${R} 0 1 0 ${2 * R} 0a${R} ${R} 0 1 0 ${-2 * R} 0z`;
    x += len;
  }
});
el('path', { d: paths.n, class: 'near' }, map);
for (const c of COUNTRIES) {
  c.land = el('path', { d: paths[c.id], class: 'land', style: `fill:${c.color}` }, map);
  c.land.addEventListener('mouseenter', () => select(c));
  c.land.addEventListener('click', () => select(c));
  c.btn = document.createElement('button');
  c.btn.type = 'button';
  c.btn.style.setProperty('--c', c.color);
  c.btn.innerHTML = `<i aria-hidden="true"></i>${c.name}<small><span class="sr">, </span>${c.hospitals}<span class="sr"> hospitals</span></small>`;
  c.btn.addEventListener('mouseenter', () => select(c));
  c.btn.addEventListener('click', () => select(c));
  list.append(c.btn);
}
const pins = el('g', { 'pointer-events': 'none' }, map);
const pin = (t, x, y, dx, dy) => { el('circle', { cx: x, cy: y, r: 7, class: 'pin' }, pins); el('text', { x: x + dx, y: y + dy }, pins).textContent = t; };
let active;
// Move the card next to the active country and keep it inside the map
const small = matchMedia('(max-width:1000px)');
function place() {
  const k = map.clientWidth / 1118, [x, y] = small.matches ? active.boxSmall : active.box;
  const left = Math.max(0, Math.min(x * k, map.clientWidth - popup.offsetWidth));
  popup.style.transform = `translate(${left}px, ${y * k}px)`;
}
addEventListener('resize', () => active && place());
function select(c) {
  if (c === active) return;
  active = c;
  for (const o of COUNTRIES) { o.land.classList.toggle('on', o === c); o.btn.setAttribute('aria-pressed', o === c); }
  pins.replaceChildren();
  pin('Singapore HQ', 226, 506, 6, -20);
  c.cities.forEach((a) => pin(...a));
  popup.innerHTML = `<p class="label">${c.name}, since ${c.since}</p><h3>${c.hospitals} hospitals</h3><p>${c.programs}</p><p>${c.cities.map((a) => a[0]).join(', ')}</p>`;
  place();
}
select(COUNTRIES[0]);

// Partner logos: repeat the set so the loop has no gap. Screen readers hear each name once.
const box = $('#marquee'), track = box.querySelector('.track'), moving = document.createElement('div');
moving.className = 'moving';
box.append(moving);
moving.append(track);
for (let i = 1; i < 8; i++) { const t = track.cloneNode(true); t.setAttribute('aria-hidden', 'true'); moving.append(t); }
}
