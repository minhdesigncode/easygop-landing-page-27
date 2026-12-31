// Homepage hero: people walk in from the edges, each leaving a coloured crayon line behind them.
(() => {
  const svg = document.querySelector('#walkers');
  if (!svg) return;
  const NS = 'http://www.w3.org/2000/svg';
  const at = (x, y, cls, d, extra = '') => `<g transform="translate(${x} ${y})"><path class="${cls}" ${extra} d="${d}"/></g>`;
  const LEG = 'M-3.6 0C-4.4 13-3 26-4.2 40.4C-1 41.4 4 41.4 7.6 41C7.4 38.4 4.4 37.2 1.8 36.2C2.8 25 4.4 12 4 0Z';
  const ARM = 'M-2.4 0C-4.4 10-3.8 20-2.2 29.4C-.6 32.6 2.6 32.2 3 29C2 20 3.4 10 2.6 0';
  const legs = (a = '', b = '', y = -41.5) => at(-1.5, y, `leg b ${b}`, LEG) + at(2.5, y, `leg a ${a}`, LEG);
  const armB = (x = 1, y = -75, c = '') => at(x, y, `arm b ${c}`, ARM), armA = (x = -1, y = -75, c = '') => at(x, y, `arm a ${c}`, ARM);
  const face = (x, y, r = 6.4) => `<ellipse cx="${x}" cy="${y}" rx="${r * .92}" ry="${r * 1.08}"/>`;

  // Each figure faces right, feet at 0,0, about 100 units tall
  const FIGURES = {
    conicalHat: armB(2) + legs() +
      '<path d="M-6-78C-9.4-62-7-50-12.6-20C-9-18-5-18.4-1.6-19.4L.6-44L3.4-18.6C7-17.6 10.6-18.6 13.6-20.4C8.6-46 8.8-64 6-78C2-80.4-3-80-6-78Z"/>' +
      '<path class="ink" d="M-5.6-92C-8.6-82-8-72-6.4-66C-3.6-66-1.6-70-1.6-76Z"/>' + face(1.4, -87) +
      '<path d="M-15.4-90.6C-9-95-3-101 1.4-105.4C6-100.6 11.4-95 17.4-91C8-88.6-6-88.4-15.4-90.6Z"/><path class="thin" d="M-9-93.6C-1-92 6-92 11.6-94M-3.6-98.4C0-97.6 4-97.6 6.6-98.8"/>' + armA(0),
    cane: legs('ink', 'ink', -41) +
      '<path d="M-10-41C-13.6-58-10-73 3-79.4C10.6-75 11-58 9-40.6C3-39-4-39-10-41Z"/>' + face(10, -86.4) +
      '<path class="ink" d="M4.4-88C3.6-93.6 8-96 12-94.4C8.4-92.6 7-90.6 6.6-86.4Z"/><path class="thin" d="M11.4-87.4h4.4"/>' +
      '<g transform="translate(3 -72)"><g class="arm c"><path d="M-2.4 0C-1 8 4 13 14.6 15.6C17.6 16 18.4 12.8 15.8 11.6C8.6 9 4.6 5.6 2.8-.6"/><path class="line" d="M12.4 11C15 8.6 19.4 9.4 19.6 13.6C20 30 21 52 22.6 71.6"/></g></g>',
    motherBaby: armB(3) + legs() +
      '<path class="ink" d="M-1-97C-10.6-96-10-82-11.6-68C-7-65-2-67-1-72L3-82Z"/>' +
      '<path d="M-6.4-77.4C-9.6-60-10-44-12.6-30C-5-26.6 6-26.6 12-30.4C10.4-46 9.4-62 6.6-77.4C2-80-3-79.6-6.4-77.4Z"/>' + face(2, -87.6) + '<path class="ink" d="M-4.6-88C-4.6-97 5-98.4 8-92C3.4-93-.6-91.4-2.4-86Z"/>' +
      '<path d="M4.6-70C12-73.6 18.4-68.6 17.6-60C16.6-52.4 8.6-49.6 3-54C.4-59 1-66 4.6-70Z"/><circle cx="13" cy="-70.6" r="4.4"/>' +
      '<path d="M-3-74C-6-64-3.4-56 4-52.6C8-51 13-51.6 15.6-54C16.6-57 13-58 10-57.4C4-57 1.6-62 2.4-72"/>',
    wheelchair: '<path d="M-9-38C-11.6-52-9.6-66-2.4-71.4C5-69 7.6-56 7.4-39.6C2-37-4-36.6-9-38Z"/>' + face(1.4, -80) +
      '<path class="ink" d="M-5-79.4C-6.4-88 1-91 7-86.6C2.6-86.4-1-84-2-77.4Z"/>' +
      '<path class="ink" d="M-3-42C6-44.6 16-44 22-42C25-34 25.6-24 26-14.6L20.6-14C20-22 18.6-29 16.6-34.4C9-33.6 2-33.6-3-35Z"/><path d="M20-14.4C24-15 30-14 32.6-11.4C28.6-9.6 23-9.8 19.6-10.6Z"/>' +
      '<path class="line" d="M-20-63C-16-64-13.4-63-13-59L-11.6-33.4L18-31.6L24.6-9.6"/>' +
      '<g transform="translate(-4 -19.4)"><g class="wheel"><circle r="19" class="open"/><path class="thin" d="M0-19V19M-19 0H19M-13.4-13.4L13.4 13.4M-13.4 13.4L13.4-13.4"/></g></g><g transform="translate(22 -6.6)"><circle r="6.4"/><g class="wheel"><path class="thin" d="M0-6.4V6.4M-6.4 0H6.4"/></g></g>' +
      '<g transform="translate(-1 -65)"><path class="push" d="M-2.4 0C-6 9-6 17-1.6 24.6C.4 28 4.4 26.6 3.4 23C.4 16 .6 9 2.6 1"/></g>',
    shoulders: armB(4, -76) + legs('ink', 'ink') +
      '<path d="M-8.6-77C-10-64-9.8-52-9.8-40C-3-38.4 5-38.4 10.4-40C10.8-53 10.8-66 9-77C3-80.4-3-80-8.6-77Z"/>' +
      '<path d="M-6.4-99C-8-108-6-116 .4-118.6C7-116 8-108 7-99C3-96.6-3-96.6-6.4-99Z"/><circle cx="1.8" cy="-124.4" r="5.6"/><path class="ink" d="M-3.8-124C-4-131.4 3-133 7-128.6C3-128.6-.8-127.4-1.6-122.6Z"/>' +
      face(1.8, -88.4, 7) + '<path class="ink" d="M-4.8-86.6C-7-95-2-97.4 3-96.8C7-96.4 9-94 8.6-92C4-93-.4-92-1.6-85.6Z"/>' +
      '<path d="M-7.4-94C-9.6-86-9-78-7.6-70.6C-5.6-69-2-69.4-.6-71C-2.6-76-3.6-83-3.4-90Z"/><path class="ink" d="M-8-72C-8.4-68-7.4-66.6-4-66.4L1.4-67C1.6-69.4 0-70.6-1.4-71.6Z"/>' +
      '<path d="M7-73.6C11-70 12.6-62 9.4-56C4-55-2-58-5.6-63.6C-5-66.4-2.6-67-1-65.4C1.6-62.6 4-61.4 6.4-61.4"/>',
    headscarf: armB(2) + legs() +
      '<path d="M-6.4-74C-9-56-11-36-14-17C-5-13.6 7-13.6 14.6-17.4C11-37 9.6-56 7-74Z"/>' +
      '<path class="ink" d="M-1.6-98C-11-97-10.6-84-12.6-68C-6-61.6 6-61.4 11-67.4C9-76 10.6-86 7.6-93C5.6-97 2-98.6-1.6-98Z"/><ellipse class="bare" cx="4" cy="-87.4" rx="4.8" ry="6.4"/><path class="fold" d="M-1-75C3-72.6 6.4-72.6 9.4-74"/>' + armA(-2, -66) +
      '<path class="line" d="M-7-50C-9-42-9-38-8-34"/><path d="M-15-34.6L-1.4-35L-.4-23.6L-15.6-23Z"/>',
    backpack: armB(2) + legs() +
      '<path class="ink" d="M-7-76C-16-77-19-70-18.6-60C-18.4-52-15-49.4-8-50.4Z"/>' +
      '<path d="M-7-77C-8.6-66-8.6-56-8.4-46C-3-44.4 4-44.4 8.6-46C9-57 8.6-68 7-77C2.6-80-2.6-80-7-77Z"/><path class="ink" d="M-8.6-46.4C-3-45 4-45 8.8-46.4C9.6-39 9.8-33 9.6-27.4L2.6-27L.4-36L-2-27L-8.6-27.4C-9.4-34-9.4-40-8.6-46.4Z"/>' +
      face(1.4, -87) + '<path class="ink" d="M-5.4-86C-8-95-1-99 5-96.6C9-95.6 9-92 7.6-90.4C3-92.4-1-90-1.6-84.6Z"/><path class="thin" d="M-3.4-78C-1-70-1.4-62-4-55"/>' + armA(1),
    crutch: '<path class="line" d="M9-66L16.6-65M12.6-65.6L17.4 0M11.4-47L16-47.4"/>' + at(-2, -41.5, 'leg b ink', LEG) +
      '<g transform="translate(3 -41.5)"><g class="leg a stiff"><path d="M-3.6 0C-4 6-4 10-4 14L4.4 14C4.4 9 4.2 4 4 0Z"/><path d="M-5.4 13.6C-5.8 22-5.6 31-5.4 39.6C0 40.8 6 40.6 10.4 39.4C10.4 35.6 8 34 5.4 33.4C5.8 26 5.8 20 5.6 13.4Z"/><path class="thin" d="M-5.4 20L5.6 18.6M-5.6 27L5.4 25.6"/></g></g>' +
      '<path d="M-7-77C-9-64-9.4-52-10-40C-3-38 5-38 10-40C10-53 9.4-66 7-77C2.6-80-2.6-80-7-77Z"/>' + face(1.4, -87) + '<path class="ink" d="M-1-97C-8-96-8.6-88-7.4-80C-5-78.4-3-79-2.4-82C-2-87 1-90 7.6-90C7.4-95.6 3-98-1-97ZM-7-93C-12-95-14-90-12-86C-10-84-8-85-7-87Z"/>' +
      '<path d="M-2.6-74C-4-64-1-56 6-50C9-47.6 13-47.4 14.6-49.4C15-52 12-53.6 10-55C5-59 2.6-64 2.6-73"/>',
  };

  // Where each person comes from and stops: [figure, colour, path on wide screens, path on narrow screens]
  const PEOPLE = [
    ['motherBaby', 'coral', 'M-500 250C-260 420-20 440 130 380C230 340 282 290 296 214', 'M-420 60C-200 260 20 300 78 158'],
    ['conicalHat', 'green', 'M330-420C330-120 380 150 548 180', 'M150-360C120-60 130 190 190 250'],
    ['shoulders', 'blue', 'M1330-420C1330-80 1200 170 908 186', 'M640-60C560 130 420 270 318 166'],
    ['wheelchair', 'violet', 'M1960 60C1700 60 1560 330 1400 350C1280 364 1206 330 1176 262', null],
    ['headscarf', 'green', 'M1960 420C1700 640 1420 700 1270 640C1190 606 1160 570 1158 506', 'M700 700C560 1000 350 960 316 806'],
    ['cane', 'coral', 'M1420 1240C1440 900 1250 690 898 742', 'M330 1320C390 1080 330 900 204 912'],
    ['backpack', 'violet', 'M-60 1240C-40 960 240 700 540 740', null],
    ['crutch', 'blue', 'M-500 800C-220 560 150 700 226 600C262 552 266 520 268 484', 'M-420 1000C-200 760 40 960 80 806'],
  ];
  // Faint line drawing behind the people: sun, clouds, a hospital and a city street
  const scene = (small) => {
    let seed = 11;
    const r = (a) => ((seed = (seed * 16807) % 2147483647) / 2147483647 - .5) * 2 * a, n = (v) => +v.toFixed(1);
    const line = (a, b, c, d, w = 1.3) => `M${n(a + r(w))} ${n(b + r(w))}Q${n((a + c) / 2 + r(w * 1.6))} ${n((b + d) / 2 + r(w * 1.6))} ${n(c + r(w))} ${n(d + r(w))}`;
    const rect = (x, y, w, h) => line(x, y + h, x, y) + line(x - 1, y, x + w + 1, y) + line(x + w, y, x + w, y + h);
    const panes = (x, y, cols, rows, gx, gy, w = 7, h = 9) => { let d = ''; for (let i = 0; i < rows; i++) for (let k = 0; k < cols; k++) if (r(1) > -.75) d += `M${n(x + k * gx + r(.8))} ${n(y + i * gy + r(.8))}h${w}v${h}h${-w}z`; return d; };
    const cross = (x, y, s) => `M${x - s} ${y - s * 3}h${s * 2}v${s * 2}h${s * 2}v${s * 2}h${-s * 2}v${s * 2}h${-s * 2}v${-s * 2}h${-s * 2}v${-s * 2}h${s * 2}z`;
    // every drawing stands on y = 0 and grows upwards
    const art = {
      hospital: rect(0, -118, 92, 118) + rect(92, -78, 70, 78) + rect(-46, -64, 46, 64) + rect(26, -150, 40, 32) + cross(46, -134, 3.6) + panes(12, -104, 5, 4, 15, 20) + panes(104, -66, 4, 2, 14, 20) + panes(-38, -52, 3, 2, 13, 20) + line(34, 0, 34, -24) + line(34, -24, 58, -24) + line(58, -24, 58, 0) + line(46, -24, 46, 0) + line(24, -30, 68, -30),
      tower: rect(0, -196, 56, 196) + line(28, -196, 28, -226) + panes(9, -184, 3, 9, 15, 20),
      slab: rect(0, -138, 74, 138) + line(0, -128, 74, -128) + panes(10, -118, 4, 6, 15, 19, 8, 8),
      stepped: rect(0, -112, 60, 112) + rect(10, -152, 40, 40) + rect(20, -176, 20, 24) + panes(9, -102, 3, 5, 17, 19) + panes(17, -144, 2, 2, 15, 17),
      tubes: rect(0, -92, 32, 92) + rect(32, -116, 30, 116) + rect(62, -78, 34, 78) + panes(7, -82, 2, 2, 11, 26, 7, 12) + panes(39, -106, 2, 3, 10, 27, 6, 12) + panes(69, -68, 2, 2, 12, 26, 8, 11) + line(-3, -58, 34, -58) + line(32, -80, 65, -80) + line(60, -44, 99, -44) + rect(9, -20, 14, 20) + rect(40, -20, 14, 20) + rect(72, -20, 14, 20),
      house: rect(0, -26, 48, 26) + line(-6, -25, 24, -47) + line(24, -47, 54, -25) + rect(19, -15, 10, 15) + panes(5, -20, 1, 1, 9, 9, 8, 8) + panes(35, -20, 1, 1, 9, 9, 8, 8),
      tree: line(0, 0, 0, -20) + 'M-2-16C-16-14-19-28-10-33C-12-45 6-50 11-39C22-38 21-20 8-18C5-15 0-15-2-16Z',
      palm: 'M0 0C3-20 1-38 6-56M6-56C-4-66-15-63-20-54M6-56C-2-70-12-74-20-70M6-56C6-70 12-77 21-76M6-56C15-66 26-63 29-53M6-56C14-58 21-52 22-44',
      van: 'M0-6V-26C0-28 1-29 3-29H32C34-29 35-28 36-26L43-17H50C52-17 53-15 53-13V-6H48M38-6H16M6-6H0' + cross(17, -18, 2) + 'M37-25V-17H43M6-6a5 5 0 1 0 10 0a5 5 0 1 0-10 0M38-6a5 5 0 1 0 10 0a5 5 0 1 0-10 0',
      cloud: 'M0 0C-14-1-13-16 1-16C4-31 26-32 31-20C40-28 55-20 51-9C62-9 62 1 52 1C36 2 14 1 0 0Z',
      sun: 'M0-34C20-35 35-19 34 1C34 21 18 35-1 34C-21 34-35 18-34-1C-34-20-19-34 1-34' + [...Array(12)].map((_, i) => { const a = i * Math.PI / 6, k = 54 + (i % 2) * 9; return line(Math.cos(a) * 43, Math.sin(a) * 43, Math.cos(a) * k, Math.sin(a) * k, .9); }).join(''),
    };
    const put = small
      ? [['sun', 252, 92, .56], ['cloud', 20, 34, .9], ['cloud', 318, 52, .8], ['tower', -14, 790, .42], ['tubes', 22, 790, .6], ['palm', 104, 790, .7], ['hospital', 150, 790, .55], ['tree', 262, 790, .8], ['slab', 284, 790, .55], ['stepped', 332, 790, .55], ['tower', 372, 790, .45]]
      : [['sun', 728, 112, 1.15], ['cloud', 62, 122, 1.5], ['cloud', 1318, 128, 1.4], ['cloud', 1030, 66, .9], ['cloud', -260, 190, 1.4], ['cloud', 1610, 210, 1.4],
        ['tower', -420, 650, 1], ['tubes', -340, 650, 1.1], ['slab', -210, 650, 1.1], ['palm', -108, 650, 1.1], ['stepped', -70, 650, 1.1], ['tower', 8, 650, 1.05], ['hospital', 118, 650, 1.2], ['van', 326, 650, 1], ['tree', 402, 650, 1.1], ['house', 436, 650, 1.05], ['palm', 512, 650, .95], ['house', 566, 650, .9], ['tree', 640, 650, .9], ['tree', 668, 650, .7], ['house', 700, 650, 1], ['tree', 782, 650, 1], ['house', 812, 650, .95], ['palm', 886, 650, 1], ['house', 930, 650, 1.05], ['tree', 1010, 650, 1.1],
        ['tubes', 1050, 650, 1.15], ['slab', 1180, 650, 1.15], ['palm', 1286, 650, 1.1], ['stepped', 1326, 650, 1.15], ['tower', 1408, 650, 1], ['tubes', 1480, 650, 1.1], ['slab', 1600, 650, 1], ['tree', 1700, 650, 1.2], ['tower', 1730, 650, 1.1]];
    const y = small ? 790 : 650, ground = small ? [[-300, 60], [74, 380], [392, 700]] : [[-560, 96], [112, 700], [716, 1300], [1312, 2000]];
    return ground.map(([a, b]) => `<path stroke-width="1.5" d="${line(a, y, b, y, 1)}"/>`).join('') + put.map(([k, x, b, s]) => `<path transform="translate(${x} ${b}) scale(${s})" stroke-width="${n(1.5 / s)}" d="${art[k]}"/>`).join('');
  };

  const SPEED = { wide: 330, narrow: 240 }; // units per second, figures walk at one pace
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, narrow = matchMedia('(max-width:1000px)');

  const COLORS = ['coral', 'violet', 'blue', 'green'];
  svg.innerHTML = '<defs>' + COLORS.map((c) => `<pattern id="wax-${c}" width="160" height="160" patternUnits="userSpaceOnUse"><rect width="160" height="160" fill="var(--${c})"/><image href="assets/wax-grain.png" width="160" height="160"/></pattern><pattern id="dust-${c}" width="160" height="160" patternUnits="userSpaceOnUse"><rect width="160" height="160" fill="var(--${c})"/><image href="assets/wax-dust.png" width="160" height="160"/></pattern>`).join('') + '</defs><g class="scene"></g><g></g><g class="people"></g>';
  const [sceneLayer, trailLayer, peopleLayer] = svg.querySelectorAll(':scope>g');
  const add = (parent, name, attrs, html) => { const n = document.createElementNS(NS, name); for (const k in attrs) n.setAttribute(k, attrs[k]); if (html) n.innerHTML = html; parent.append(n); return n; };

  let people = [], frame, began;
  const place = (p, len) => {
    const pt = p.path.getPointAtLength(len), done = len >= p.length;
    const near = p.path.getPointAtLength(Math.max(0, len - 20)), flat = Math.abs(pt.x - near.x) / 20;
    const shown = Math.max(0, len - (12 + 20 * flat) * p.scale);
    p.lines.forEach((l) => l.setAttribute('stroke-dasharray', `${shown} ${p.length + 99}`));
    const ahead = p.path.getPointAtLength(Math.min(p.length, len + 6)), back = p.path.getPointAtLength(Math.max(0, len - 6));
    const dx = ahead.x - back.x;
    if (Math.abs(dx) > 3) p.side = Math.sign(dx);
    if (done) p.side = pt.x < p.middle ? 1 : -1; // everyone ends up facing the words
    const step = len / (p.scale * 9), swing = done ? 0 : 1, bob = swing * Math.abs(Math.sin(step)) * 2.4;
    p.node.setAttribute('transform', `translate(${pt.x.toFixed(1)} ${(pt.y - bob).toFixed(1)}) scale(${p.side * p.scale} ${p.scale})`);
    const turn = (list, a) => list.forEach((n) => n.setAttribute('transform', `rotate(${a.toFixed(1)})`));
    const s = Math.sin(step);
    turn(p.a, swing ? s * 24 : -7); turn(p.b, swing ? -s * 24 : 7);
    turn(p.armA, swing ? -s * 20 : 5); turn(p.armB, swing ? s * 20 : -6);
    turn(p.cane, swing ? s * 7 : 0); turn(p.push, swing ? s * 14 : 0); turn(p.stiff, swing ? s * 10 : 4);
    turn(p.wheels, (len / (19 * p.scale)) * 57.3);
  };
  const build = () => {
    const small = narrow.matches;
    svg.setAttribute('viewBox', small ? '0 0 390 960' : '0 0 1440 800');
    trailLayer.innerHTML = peopleLayer.innerHTML = '';
    sceneLayer.innerHTML = scene(small);
    sceneLayer.querySelectorAll('path').forEach((n, i) => { n.setAttribute('pathLength', 1); n.style.transitionDelay = `${i * 45}ms`; });
    people = PEOPLE.filter((p) => !small || p[3]).map(([fig, color, wide, tight], i) => {
      const d = small ? tight : wide, w = small ? 7 : 11;
      const dust = add(trailLayer, 'path', { d, stroke: `url(#dust-${color})`, 'stroke-width': w + 3 }), path = add(trailLayer, 'path', { d, stroke: `url(#wax-${color})`, 'stroke-width': w });
      const node = add(peopleLayer, 'g', {}, FIGURES[fig]), all = (q) => [...node.querySelectorAll(q)];
      const p = { path, node, lines: [dust, path], length: path.getTotalLength(), scale: small ? .78 : 1.2, side: 1, middle: small ? 195 : 720, delay: i * 260,
        a: all('.leg.a:not(.stiff)'), b: all('.leg.b'), armA: all('.arm.a'), armB: all('.arm.b'), cane: all('.arm.c'), push: all('.push'), stiff: all('.stiff'), wheels: all('.wheel') };
      p.time = p.length / (small ? SPEED.narrow : SPEED.wide) * 1000;
      return p;
    });
  };
  const show = (now) => {
    began ??= now;
    let busy = false;
    people.forEach((p) => {
      const t = Math.min(1, Math.max(0, (now - began - p.delay) / p.time));
      if (t < 1) busy = true;
      place(p, t >= 1 ? p.length : p.length * (1 - (1 - t) ** 1.5));
    });
    frame = busy ? requestAnimationFrame(show) : 0;
  };
  const finish = () => { cancelAnimationFrame(frame); people.forEach((p) => place(p, p.length)); };
  const reset = () => { cancelAnimationFrame(frame); began = undefined; people.forEach((p) => place(p, 0)); };

  build();
  if (calm) { finish(); svg.classList.add('drawn'); } else {
    reset();
    let away = true; // play each time the section comes back into view after leaving it completely
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) { away = true; reset(); svg.classList.remove('drawn'); }
      else if (away && e.intersectionRatio >= .3) { away = false; svg.classList.add('drawn'); frame = requestAnimationFrame(show); }
    }, { threshold: [0, .3] }).observe(svg);
  }
  narrow.addEventListener('change', () => { build(); finish(); svg.classList.add('drawn'); });
})();
