/* ============================================================
   MONSTER CLIMATE — hand-drawn SVG diagrams & charts
   ============================================================ */
const DC = { pink: '#FF2E88', purple: '#A855F7', acid: '#B9FF2E', cyan: '#22E0D6', warn: '#FFC53D',
             good: '#3DDC7F', bad: '#FF5470', dim: '#6B5A80', blue: '#4DC6FF', orange: '#FF8A3D', red: '#FF4D5E', ink: '#F4ECFA', grid: '#2A1D3A' };
const svgWrap = (w, h, inner) => `<svg class="dia" style="max-width:${w}px" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;
const svgT = (x, y, s, cls, extra) => `<text x="${x}" y="${y}" class="${cls || 'cap'}" ${extra || ''}>${s}</text>`;
const badge = (x, y, txt) => `<circle cx="${x}" cy="${y}" r="13" fill="#FFC53D"/><text x="${x}" y="${y + 0.5}" class="lbl">${txt}</text>`;
const arrowHead = (id, col) => `<marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${col}"/></marker>`;

/* ---------- CO2 vs temperature, past 400 000 years (ice-core shape) ---------- */
const CO2_KEYS = [[400,262],[392,240],[375,228],[355,205],[340,186],[333,200],[325,296],[318,252],[300,242],[285,214],[268,200],[252,190],[243,282],[236,246],[220,240],[203,232],[186,201],[165,196],[150,190],[138,184],[129,292],[120,250],[105,232],[85,222],[68,196],[50,214],[30,192],[20,184],[12,240],[9,268],[0,282]];
function co2At(k) {
  for (let i = 0; i < CO2_KEYS.length - 1; i++) {
    const [a, va] = CO2_KEYS[i], [b, vb] = CO2_KEYS[i + 1];
    if (k <= a && k >= b) return va + (vb - va) * (a - k) / (a - b);
  }
  return 282;
}
function co2Chart(showToday) {
  const W = 560, H = 290, x0 = 52, x1 = 508, y0 = 40, y1 = 240;
  const X = k => x1 - (k / 400) * (x1 - x0);
  const Yc = p => y1 - (p - 170) / (showToday ? 260 : 130) * (y1 - y0);         /* 170–300 ppm (or to 430) */
  const Yt = t => y1 - (t + 10) / (showToday ? 30 : 15) * (y1 - y0);            /* -10 … +5 °C */
  let c = '', t = '';
  for (let k = 400; k >= 0; k -= 1.5) {
    const n1 = Math.sin(k * 1.7) * 4 + Math.sin(k * 0.53) * 3, n2 = Math.sin(k * 2.3 + 1) * 0.7;
    const p = co2At(k) + n1, tt = (co2At(k) - 280) * 0.095 + 0.6 + n2;
    c += `${c ? 'L' : 'M'}${X(k).toFixed(1)},${Yc(p).toFixed(1)}`;
    t += `${t ? 'L' : 'M'}${X(k).toFixed(1)},${Yt(tt).toFixed(1)}`;
  }
  let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#0F0918" stroke="${DC.grid}"/>`;
  for (let k = 0; k <= 400; k += 50) s += `<line x1="${X(k)}" y1="${y0}" x2="${X(k)}" y2="${y1}" stroke="${DC.grid}"/>` + svgT(X(k), y1 + 16, k ? (k * 1000).toLocaleString('en-US').replace(/,/g, ' ') : '0', 'cap mid', 'style="font-size:11px"');
  const ppmTicks = showToday ? [180, 220, 260, 300, 340, 380, 420] : [180, 200, 220, 240, 260, 280, 300];
  ppmTicks.forEach(p => { s += svgT(x0 - 6, Yc(p) + 4, p, 'cap end', `style="font-size:11px;fill:${DC.pink}"`); });
  (showToday ? [-8, -4, 0, 4, 8, 12, 16, 20] : [-8, -6, -4, -2, 0, 2, 4]).filter(v => Yt(v) >= y0 - 1).forEach(v => { s += svgT(x1 + 6, Yt(v) + 4, v, 'cap start', `style="font-size:11px;fill:${DC.cyan}"`); });
  s += `<path d="${t}" fill="none" stroke="${DC.cyan}" stroke-width="1.6" opacity=".85"/><path d="${c}" fill="none" stroke="${DC.pink}" stroke-width="2"/>`;
  if (showToday) {
    s += `<line x1="${X(0)}" y1="${Yc(282)}" x2="${X(0)}" y2="${Yc(420)}" stroke="${DC.warn}" stroke-width="3"/>` + `<circle cx="${X(0)}" cy="${Yc(420)}" r="5" fill="${DC.warn}"/>` +
      svgT(X(0) - 8, Yc(420) + 4, 'today: over 400 ppm', 'cap end', `style="fill:${DC.warn};font-weight:700"`);
  }
  s += svgT(W / 2, 22, 'Carbon Dioxide vs Temperature: past 400 000 years', 'nm mid') +
    svgT(W / 2, H - 14, 'Years before present', 'cap mid') +
    `<text transform="translate(14 ${(y0 + y1) / 2}) rotate(-90)" class="cap mid" style="fill:${DC.pink}">CO&#8322; (parts per million)</text>` +
    `<text transform="translate(${W - 8} ${(y0 + y1) / 2}) rotate(90)" class="cap mid" style="fill:${DC.cyan}">Temperature change (&#176;C)</text>`;
  return svgWrap(W, H, s);
}

/* ---------- climatograph: data = { t:[12 temps], p:[12 precip] } ---------- */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function climatograph(d, name) {
  const W = 520, H = 280, x0 = 48, x1 = 472, y0 = 36, y1 = 232, bw = (x1 - x0) / 12;
  const pMax = 250, tMin = -30, tMax = 40;
  const Yp = p => y1 - p / pMax * (y1 - y0), Yt = t => y1 - (t - tMin) / (tMax - tMin) * (y1 - y0);
  let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#0F0918" stroke="${DC.grid}"/>`;
  for (let t = -30; t <= 40; t += 10) s += `<line x1="${x0}" y1="${Yt(t)}" x2="${x1}" y2="${Yt(t)}" stroke="${DC.grid}"/>` + svgT(x1 + 6, Yt(t) + 4, t, 'cap start', `style="font-size:11px;fill:${DC.red}"`);
  for (let p = 0; p <= 250; p += 50) s += svgT(x0 - 6, Yp(p) + 4, p, 'cap end', `style="font-size:11px;fill:${DC.blue}"`);
  s += `<line x1="${x0}" y1="${Yt(0)}" x2="${x1}" y2="${Yt(0)}" stroke="${DC.dim}" stroke-width="1.5" stroke-dasharray="4 3"/>`;
  d.p.forEach((p, i) => { s += `<rect x="${x0 + i * bw + 5}" y="${Yp(p)}" width="${bw - 10}" height="${y1 - Yp(p)}" fill="${DC.blue}" opacity=".75"/>`; });
  s += `<polyline points="${d.t.map((t, i) => `${x0 + (i + .5) * bw},${Yt(t)}`).join(' ')}" fill="none" stroke="${DC.red}" stroke-width="3"/>`;
  d.t.forEach((t, i) => { s += `<circle cx="${x0 + (i + .5) * bw}" cy="${Yt(t)}" r="3.5" fill="${DC.red}"/>`; });
  MONTHS.forEach((m, i) => { s += svgT(x0 + (i + .5) * bw, y1 + 16, m[0], 'cap mid', 'style="font-size:11px"'); });
  s += svgT(W / 2, 22, name ? `Climatograph: ${name}` : 'Climatograph', 'nm mid') +
    `<text transform="translate(14 ${(y0 + y1) / 2}) rotate(-90)" class="cap mid" style="fill:${DC.blue}">Precipitation (mm)</text>` +
    `<text transform="translate(${W - 8} ${(y0 + y1) / 2}) rotate(90)" class="cap mid" style="fill:${DC.red}">Temperature (&#176;C)</text>` +
    svgT(W / 2, H - 12, 'Month', 'cap mid');
  return svgWrap(W, H, s);
}

/* ---------- greenhouse effect ---------- */
function greenhouseDiagram() {
  let s = `<defs>${arrowHead('ay', DC.warn)}${arrowHead('ar', DC.red)}${arrowHead('ad', DC.dim)}</defs>`;
  s += `<circle cx="60" cy="52" r="34" fill="${DC.warn}"/>` + svgT(60, 57, 'SUN', 'cap mid', 'style="fill:#13060F;font-weight:800"');
  s += `<rect x="0" y="92" width="520" height="46" fill="${DC.purple}" opacity=".18"/>` + svgT(508, 120, 'greenhouse gases', 'cap end', `style="fill:${DC.purple};font-weight:700"`);
  s += `<path d="M0,230 Q260,200 520,230 L520,260 L0,260 Z" fill="#2F7D4A"/>` + svgT(260, 248, 'Earth\'s surface absorbs energy', 'cap mid', 'style="fill:#F4ECFA;font-weight:700"');
  s += `<line x1="90" y1="80" x2="190" y2="210" stroke="${DC.warn}" stroke-width="4" marker-end="url(#ay)"/>` + svgT(162, 150, '1 sunlight in', 'cap start', `style="fill:${DC.warn}"`);
  s += `<line x1="250" y1="210" x2="250" y2="64" stroke="${DC.dim}" stroke-width="3" stroke-dasharray="6 4" marker-end="url(#ad)"/>` + svgT(258, 60, 'some escapes to space', 'cap start');
  s += `<path d="M330,210 L380,112 L430,206" fill="none" stroke="${DC.red}" stroke-width="4" marker-end="url(#ar)"/>` + svgT(442, 182, '2 heat', 'cap start', `style="fill:${DC.red}"`) + svgT(442, 198, 'radiated', 'cap start', `style="fill:${DC.red}"`) + svgT(352, 88, '3 trapped &amp; sent back down', 'cap start', `style="fill:${DC.red}"`);
  return svgWrap(520, 260, s);
}

/* ---------- Earth's tilt ---------- */
function tiltDiagram() {
  let s = `<circle cx="160" cy="130" r="78" fill="#2C6FB7"/><path d="M110,90 q30,-20 60,0 q20,25 -10,45 q-30,10 -50,-15z" fill="#3E9A57"/><path d="M180,150 q25,-5 30,20 q-15,25 -40,10z" fill="#3E9A57"/>` +
    `<line x1="82" y1="130" x2="238" y2="130" stroke="#F4ECFA" stroke-dasharray="5 4"/>` + svgT(244, 134, 'equator', 'cap start') +
    `<line x1="160" y1="22" x2="160" y2="238" stroke="${DC.dim}" stroke-width="2" stroke-dasharray="4 4"/>` +
    `<line x1="117" y1="30" x2="203" y2="230" stroke="${DC.warn}" stroke-width="3"/>` +
    `<path d="M160,52 A78,78 0 0 0 147,53" stroke="${DC.warn}" fill="none"/>` + svgT(58, 40, '23.5&#176;', 'numbig', 'style="fill:#FFC53D"');
  s += svgT(320, 70, 'Tilted TOWARD Sun = summer', 'cap start', `style="fill:${DC.warn}"`) + svgT(320, 100, 'Tilted AWAY = winter', 'cap start', `style="fill:${DC.blue}"`) +
    svgT(320, 140, 'Obliquity changes 22.1&#176;&ndash;24.5&#176;', 'cap start') + svgT(320, 164, 'Bigger tilt = more extreme seasons', 'cap start');
  return svgWrap(560, 250, s);
}

/* ---------- mountain / rain shadow. windFromLeft: wind direction; L = {wet:'A',dry:'B'} ---------- */
function rainShadow(windFromLeft, L) {
  let s = `<defs>${arrowHead('aw', DC.blue)}${arrowHead('ad2', DC.orange)}</defs>` +
    `<path d="M40,230 L230,60 L300,90 L470,230 Z" fill="#6B4E3D"/><path d="M200,88 L230,60 L262,74 L240,92 Z" fill="#F4ECFA"/>` +
    `<line x1="0" y1="230" x2="520" y2="230" stroke="#3E9A57" stroke-width="6"/>`;
  const up = `<path d="M30,215 Q120,190 190,95" fill="none" stroke="${DC.blue}" stroke-width="4" marker-end="url(#aw)"/>`;
  const cloud = `<ellipse cx="170" cy="58" rx="56" ry="22" fill="#cfc6dd"/>` + [100, 130, 160].map(x => `<line x1="${x}" y1="90" x2="${x - 8}" y2="120" stroke="${DC.blue}" stroke-width="2"/>`).join('');
  const down = `<path d="M290,70 Q380,120 470,205" fill="none" stroke="${DC.orange}" stroke-width="4" marker-end="url(#ad2)"/>`;
  s += `<g ${windFromLeft ? '' : 'transform="translate(520 0) scale(-1 1)"'}>${up}${cloud}${down}</g>`;
  const wet = windFromLeft ? 90 : 430, dry = windFromLeft ? 420 : 100;
  s += badge(wet, 252, L.wet) + badge(dry, 252, L.dry) + svgT(windFromLeft ? 14 : 506, 200, 'wind &rarr;'.replace('&rarr;', windFromLeft ? '&rarr;' : '&larr;'), windFromLeft ? 'cap start' : 'cap end');
  return svgWrap(520, 272, s);
}

/* ---------- tree-ring cross-section. widths: inner → outer; marks: {index: letter} ---------- */
function treeRings(widths, marks) {
  const cx = 150, cy = 140; let r = 6, s = '', radii = [];
  widths.forEach(w => { r += w; radii.push(r); });
  const scale = 118 / r; radii = radii.map(x => x * scale);
  for (let i = radii.length - 1; i >= 0; i--) s += `<circle cx="${cx}" cy="${cy}" r="${radii[i]}" fill="${i % 2 ? '#E8C08A' : '#9A6633'}" stroke="#4A2E14" stroke-width="1.2"/>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${6 * scale}" fill="#5A3A1E"/>`;
  Object.keys(marks).forEach((i, n) => {
    const ro = radii[i], ri = i > 0 ? radii[i - 1] : 6 * scale, mid = (ro + ri) / 2, ang = -0.5 + n * 0.9;
    const px = cx + mid * Math.cos(ang), py = cy + mid * Math.sin(ang);
    s += `<line x1="${px}" y1="${py}" x2="${330}" y2="${70 + n * 70}" stroke="#F4ECFA" stroke-width="1.4"/><circle cx="${px}" cy="${py}" r="3" fill="#F4ECFA"/>` + badge(342, 70 + n * 70, marks[i]);
  });
  s += svgT(380, 236, 'centre = oldest', 'cap start') + svgT(380, 256, 'outside = newest', 'cap start');
  return svgWrap(520, 280, s);
}

/* ---------- satellite orbits ---------- */
function orbitDiagram() {
  let s = `<circle cx="260" cy="140" r="62" fill="#2C6FB7"/><path d="M225,110 q30,-20 55,5 q10,30 -20,40 q-30,0 -35,-45z" fill="#3E9A57"/>` +
    `<ellipse cx="260" cy="140" rx="180" ry="40" fill="none" stroke="${DC.cyan}" stroke-width="2.5" stroke-dasharray="7 5"/>` +
    `<ellipse cx="260" cy="140" rx="34" ry="118" fill="none" stroke="${DC.pink}" stroke-width="2.5" stroke-dasharray="7 5"/>` +
    `<rect x="432" y="132" width="16" height="16" fill="${DC.cyan}"/>` + `<rect x="252" y="14" width="16" height="16" fill="${DC.pink}"/>` +
    svgT(456, 176, 'geostationary:', 'cap end', `style="fill:${DC.cyan};font-weight:700"`) + svgT(456, 194, 'same spot, above equator', 'cap end') +
    svgT(282, 22, 'polar orbiting: over the poles,', 'cap start', `style="fill:${DC.pink};font-weight:700"`) + svgT(282, 40, 'whole planet in ~6 hours', 'cap start');
  return svgWrap(520, 270, s);
}

/* ---------- loop (feedback) as HTML ---------- */
function loop(items, colour) {
  return `<div class="chain loop" style="--cc:${colour || DC.cyan}">` + items.map((t, i) =>
    `${i ? '<span class="carrow">&rarr;</span>' : ''}<span class="clink">${t}</span>`).join('') + '<span class="carrow">&#8635; repeat</span></div>';
}
function chain(items, colour) {
  return `<div class="chain" style="--cc:${colour || DC.cyan}">` + items.map((t, i) =>
    `${i ? '<span class="carrow">&rarr;</span>' : ''}<span class="clink">${t}</span>`).join('') + '</div>';
}
