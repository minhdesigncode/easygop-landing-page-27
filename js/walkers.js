// Homepage hero: people walk along a street, each with a coloured shadow that falls away from the sun.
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

  // [figure, shadow colour, lane]. Lane 0 is the far side and walks right, lane 1 is the near side and walks left.
  const PEOPLE = [
    ['motherBaby', 'coral', 0], ['backpack', 'blue', 0], ['cane', 'violet', 0], ['conicalHat', 'green', 0],
    ['shoulders', 'blue', 1], ['wheelchair', 'violet', 1], ['headscarf', 'green', 1], ['crutch', 'coral', 1],
  ];
  const NARROW_SKIPS = ['backpack', 'wheelchair'];

  // Heights are in drawing units; `sun` is the x the shadows lean away from
  const STREET = {
    wide: { ground: 650, middle: 716, lanes: [688, 744], scale: 1.2, speed: 52, sun: 720 },
    narrow: { ground: 640, middle: 688, lanes: [666, 712], scale: .8, speed: 34, sun: 195 },
  };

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
      ? [['sun', 195, 62, .6], ['cloud', 20, 34, .9], ['cloud', 306, 70, .8], ['tower', -14, STREET.narrow.ground, .42], ['tubes', 22, STREET.narrow.ground, .6], ['palm', 104, STREET.narrow.ground, .7], ['hospital', 150, STREET.narrow.ground, .55], ['tree', 262, STREET.narrow.ground, .8], ['slab', 284, STREET.narrow.ground, .55], ['stepped', 332, STREET.narrow.ground, .55], ['tower', 372, STREET.narrow.ground, .45]]
      : [['sun', 720, 104, 1.1], ['cloud', 62, 122, 1.5], ['cloud', 1318, 128, 1.4], ['cloud', 1030, 66, .9], ['cloud', -260, 190, 1.4], ['cloud', 1610, 210, 1.4],
        ['tower', -420, STREET.wide.ground, 1], ['tubes', -340, STREET.wide.ground, 1.1], ['slab', -210, STREET.wide.ground, 1.1], ['palm', -108, STREET.wide.ground, 1.1], ['stepped', -70, STREET.wide.ground, 1.1], ['tower', 8, STREET.wide.ground, 1.05], ['hospital', 118, STREET.wide.ground, 1.2], ['van', 326, STREET.wide.ground, 1], ['tree', 402, STREET.wide.ground, 1.1], ['house', 436, STREET.wide.ground, 1.05], ['palm', 512, STREET.wide.ground, .95], ['house', 566, STREET.wide.ground, .9], ['tree', 640, STREET.wide.ground, .9], ['tree', 668, STREET.wide.ground, .7], ['house', 700, STREET.wide.ground, 1], ['tree', 782, STREET.wide.ground, 1], ['house', 812, STREET.wide.ground, .95], ['palm', 886, STREET.wide.ground, 1], ['house', 930, STREET.wide.ground, 1.05], ['tree', 1010, STREET.wide.ground, 1.1],
        ['tubes', 1050, STREET.wide.ground, 1.15], ['slab', 1180, STREET.wide.ground, 1.15], ['palm', 1286, STREET.wide.ground, 1.1], ['stepped', 1326, STREET.wide.ground, 1.15], ['tower', 1408, STREET.wide.ground, 1], ['tubes', 1480, STREET.wide.ground, 1.1], ['slab', 1600, STREET.wide.ground, 1], ['tree', 1700, STREET.wide.ground, 1.2], ['tower', 1730, STREET.wide.ground, 1.1]];
    const y = small ? STREET.narrow.ground : STREET.wide.ground, ends = small ? [-300, 700] : [-700, 2140];
    const ground = [[ends[0], ends[1], y]];
    for (let x = ends[0]; x < ends[1]; x += small ? 58 : 96) ground.push([x, x + (small ? 26 : 44), small ? STREET.narrow.middle : STREET.wide.middle]);
    return ground.map(([a, b, h]) => `<path stroke-width="1.5" d="${line(a, h, b, h, 1)}"/>`).join('') + put.map(([k, x, b, s]) => `<path class="${k}" transform="translate(${x} ${b}) scale(${s})" stroke-width="${n(1.5 / s)}" d="${art[k]}"/>`).join('');
  };

  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, narrow = matchMedia('(max-width:1000px)');

  const COLORS = ['coral', 'violet', 'blue', 'green'];
  svg.innerHTML = '<defs>' + COLORS.map((c) => `<pattern id="wax-${c}" width="160" height="160" patternUnits="userSpaceOnUse"><rect width="160" height="160" fill="var(--${c})"/><image href="assets/wax-grain.png" width="160" height="160"/></pattern>`).join('') + '</defs><g class="scene"></g><g class="shadows"></g><g class="people"></g>';
  const [sceneLayer, shadowLayer, peopleLayer] = svg.querySelectorAll(':scope>g');
  const add = (parent, attrs, html) => { const n = document.createElementNS(NS, 'g'); for (const k in attrs) n.setAttribute(k, attrs[k]); n.innerHTML = html; parent.append(n); return n; };

  let people = [], clouds = [], clock = 0, street, half, frame, last, walked = 0;
  const measure = () => {
    const [, , w, h] = svg.getAttribute('viewBox').split(' ').map(Number), scale = Math.min(svg.clientWidth / w, svg.clientHeight / h) || 1;
    half = Math.max(w, svg.clientWidth / scale) / 2 + 90 * street.scale; // people turn up just outside the visible edges
  };
  const place = (p) => {
    const span = half * 2, side = p.lane ? -1 : 1, s = street.scale;
    const x = street.sun - half + (((p.slot * span + side * walked) % span) + span) % span, y = street.lanes[p.lane];
    const step = walked / (s * 9) + p.slot * 9, swing = Math.sin(step), bob = p.wheels.length ? 0 : Math.abs(swing) * 1.8 * s;
    const lean = (x - street.sun) / half * 1.1;
    p.body.setAttribute('transform', `translate(${x.toFixed(1)} ${(y - bob).toFixed(1)}) scale(${side * s} ${s})`);
    p.shadow.setAttribute('transform', `matrix(${side * s} 0 ${(-lean * s).toFixed(3)} ${-.42 * s} ${x.toFixed(1)} ${y})`);
    const turn = (list, a) => list.forEach((n) => n.setAttribute('transform', `rotate(${a.toFixed(1)})`));
    turn(p.a, swing * 22); turn(p.b, -swing * 22); turn(p.armA, -swing * 18); turn(p.armB, swing * 18);
    turn(p.cane, swing * 7); turn(p.push, swing * 14); turn(p.stiff, swing * 9);
    turn(p.wheels, (walked / (19 * s)) * 57.3);
  };
  const drift = (c, i) => { // clouds float to the right, each at its own pace, and come back on the other side
    const span = half * 2 + 160, x = street.sun - span / 2 + (((c.x - street.sun + span / 2 + clock * c.pace) % span) + span) % span;
    c.node.setAttribute('transform', `translate(${x.toFixed(1)} ${(c.y + Math.sin(clock * .7 + i * 1.9) * 5 * c.size).toFixed(1)}) scale(${c.size})`);
  };
  const draw = () => { people.forEach(place); clouds.forEach(drift); };
  const build = () => {
    const small = narrow.matches;
    street = small ? STREET.narrow : STREET.wide;
    svg.setAttribute('viewBox', small ? '0 0 390 780' : '0 0 1440 800');
    shadowLayer.innerHTML = peopleLayer.innerHTML = '';
    sceneLayer.innerHTML = scene(small);
    sceneLayer.querySelectorAll('path').forEach((n, i) => { n.setAttribute('pathLength', 1); n.style.transitionDelay = `${Math.min(i, 40) * 35}ms`; });
    clouds = [...sceneLayer.querySelectorAll('.cloud')].map((node, i) => {
      const [x, y, size] = node.getAttribute('transform').match(/-?[\d.]+/g).map(Number);
      return { node, x, y, size, pace: (small ? 7 : 13) + (i % 3) * (small ? 3 : 6) };
    });
    const cast = PEOPLE.filter(([f]) => !small || !NARROW_SKIPS.includes(f));
    people = cast.map(([fig, color, lane], i) => {
      const mates = cast.filter((c) => c[2] === lane), body = add(peopleLayer, {}, FIGURES[fig]), shadow = add(shadowLayer, { style: `--wax:url(#wax-${color})` }, FIGURES[fig]);
      const all = (q) => [body, shadow].flatMap((n) => [...n.querySelectorAll(q)]);
      return { body, shadow, lane, slot: (mates.indexOf(cast[i]) + (lane ? .62 : .12)) / mates.length,
        a: all('.leg.a:not(.stiff)'), b: all('.leg.b'), armA: all('.arm.a'), armB: all('.arm.b'), cane: all('.arm.c'), push: all('.push'), stiff: all('.stiff'), wheels: all('.wheel') };
    });
    measure();
    draw();
  };
  const walk = (now) => {
    const dt = Math.min(now - (last ?? now), 60) / 1000;
    clock += dt;
    walked += dt * street.speed;
    last = now;
    draw();
    frame = requestAnimationFrame(walk);
  };

  build();
  new ResizeObserver(() => { measure(); draw(); }).observe(svg);
  narrow.addEventListener('change', build);
  if (calm) svg.classList.add('drawn');
  else new IntersectionObserver(([e]) => { // only move while on screen
    cancelAnimationFrame(frame);
    last = undefined;
    if (e.isIntersecting) { svg.classList.add('drawn'); frame = requestAnimationFrame(walk); }
  }).observe(svg);
})();
