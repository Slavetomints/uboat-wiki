(() => {
'use strict';
const root = document.getElementById('map'), D = JSON.parse(document.getElementById('map-data').textContent), canvas = root.querySelector('canvas'), g = canvas.getContext('2d');
const F = root.querySelector('form').elements, card = root.querySelector('.map-card'), at = root.querySelector('.map-at'), routeText = root.querySelector('.map-route'), layers = root.querySelector('.map-layers').elements;
const pics = document.currentScript.src.replace(/map\.js.*/, 'img/map/'), site = document.currentScript.src.replace(/assets\/map\.js.*/, '');
const colours = { port: '#e8c767', closed: '#8f8a6a', air: '#e58a63', town: '#d9d6c4', aa: '#e58a63', mines: '#ff7b6b', net: '#ff7b6b', radio: '#9fd0dc' };
const words = { port: 'Port', closed: 'Port, closed at the start of the war', air: 'Air base', town: 'Town', aa: 'Anti-aircraft platform', mines: 'Minefield', net: 'Anti-submarine net', radio: 'Radio station' };
const fmt = (x, d = 0) => x.toLocaleString('en-US', { maximumFractionDigits: d });
// x and y run 0 to 1 and 0 to 0.5 across the world, z is the width of the whole world in pixels
const X = lon => (lon + 180) / 360, Y = lat => (90 - lat) / 360, lonOf = x => x * 360 - 180, latOf = y => 90 - y * 360;
const FULL = 12288, top = D.grid.filter(q => q.n.length === 2), kids = {}, named = new Map();
for (const q of D.grid) { named.set(q.n, q); if (q.n.length > 2) (kids[q.n.slice(0, -1)] ??= []).push(q); }
let W = 0, H = 0, view = { x: X(-15), y: Y(50), z: 2600 }, route = [], picked = null, target = null, waiting = false;

const split = q => q.kids ??= kids[q.n] ?? Array.from({ length: 9 }, (_, i) => { const [t, l, b, r] = q.b, h = (t - b) / 3, w = (r - l) / 3, c = i % 3, y = (i - c) / 3; return { n: q.n + (i + 1), b: [t - y * h, l + c * w, t - (y + 1) * h, l + (c + 1) * w] }; });
const inside = (q, lat, lon) => lat <= q.b[0] && lat >= q.b[2] && lon >= q.b[1] && lon <= q.b[3];
function inShape(q, lat, lon) {
  if (!q.c) return inside(q, lat, lon);
  let hit = false; for (let i = 0, j = q.c.length - 1; i < q.c.length; j = i++) { const [a, b] = q.c[i], [c, d] = q.c[j]; if ((a > lat) !== (c > lat) && lon < (d - b) * (lat - a) / (c - a) + b) hit = !hit; } return hit;
}
function squareAt(lat, lon, digits) { let q = top.find(s => inShape(s, lat, lon)); for (let i = 0; q && i < digits; i++) { const n = split(q).find(s => inShape(s, lat, lon)); if (!n) break; q = n; } return q; }
function find(name) { name = name.toUpperCase().replace(/[^A-ZÄÖÜ0-9]/g, ''); let q = named.get(name.slice(0, 2)); for (let i = 3; q && i <= name.length; i++) q = split(q).find(s => s.n === name.slice(0, i)); return q; }
const spaced = n => n.length > 2 ? `${n.slice(0, 2)} ${n.slice(2)}` : n;
const place = (lat, lon) => `${Math.abs(lat).toFixed(2)}° ${lat < 0 ? 'S' : 'N'}, ${Math.abs(lon).toFixed(2)}° ${lon < 0 ? 'W' : 'E'}`;

const px = x => (x - view.x) * view.z + W / 2, py = y => (y - view.y) * view.z + H / 2;
const under = (sx, sy) => [latOf((sy - H / 2) / view.z + view.y), lonOf((sx - W / 2) / view.z + view.x)];
const images = {};
function picture(name) { let i = images[name]; if (!i) { i = images[name] = new Image(); i.onload = draw; i.src = `${pics}${name}.webp`; } return i.complete && i.naturalWidth ? i : null; }
function hold() {
  view.z = Math.min(FULL * 12, Math.max(W, H * 2, view.z)); const w = W / 2 / view.z, h = H / 2 / view.z;
  view.x = Math.min(1 - w, Math.max(w, view.x)); view.y = Math.min(.5 - h, Math.max(h, view.y));
}
function draw() { if (!waiting) { waiting = true; requestAnimationFrame(paint); } }
function outline(q) { g.beginPath(); if (q.c) { q.c.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](px(X(b)), py(Y(a)))); g.closePath(); } else { const [t, l, b, r] = q.b; g.rect(px(X(l)), py(Y(t)), (r - l) / 360 * view.z, (t - b) / 360 * view.z); } }
const seen = q => px(X(q.b[3])) > 0 && px(X(q.b[1])) < W && py(Y(q.b[2])) > 0 && py(Y(q.b[0])) < H;
function gridOf(list, depth) {
  for (const q of list) {
    if (!seen(q)) continue;
    const w = (q.b[3] - q.b[1]) / 360 * view.z;
    if (depth < 4 && w > 330) gridOf(split(q), depth + 1);
    outline(q); g.lineWidth = depth ? 1 : 1.5; g.strokeStyle = depth ? 'rgba(232,230,214,.28)' : 'rgba(232,230,214,.55)'; g.stroke();
    if (w > 42 && w <= 330) { g.fillStyle = 'rgba(232,230,214,.8)'; g.fillText(spaced(q.n), px(X(q.b[1])) + 5, py(Y(q.b[0])) + 14); }
  }
}
function visible() { return D.places.filter(p => ['mines', 'net', 'radio'].includes(p.k) ? layers.hidden.checked : layers[p.k === 'closed' ? 'port' : p.k].checked && (p.k !== 'town' && p.k !== 'aa' || view.z > (p.k === 'aa' ? 30000 : 3500))); }
function paint() {
  waiting = false; const r = devicePixelRatio || 1; g.setTransform(r, 0, 0, r, 0, 0); g.fillStyle = '#0a0a2e'; g.fillRect(0, 0, W, H); g.imageSmoothingEnabled = true;
  const world = picture('world'); if (world) g.drawImage(world, px(0), py(0), view.z, view.z / 2);
  if (view.z * r > 3600) { const s = view.z / 12; for (let y = 0; y < 6; y++) for (let x = 0; x < 12; x++) { const a = px(x / 12), b = py(y / 12); if (a > W || b > H || a + s < 0 || b + s < 0) continue; const i = picture(`${y}-${x}`); if (i) g.drawImage(i, a, b, s + .6, s + .6); } }
  g.font = '600 13px "Frank Ruhl Libre", serif'; g.textBaseline = 'alphabetic';
  const goal = D.objectives.find(o => o.id === F.objective.value);
  if (goal) for (const n of goal.squares) { const q = find(n); outline(q); g.fillStyle = 'rgba(232,199,103,.28)'; g.fill(); }
  if (layers.grid.checked) gridOf(top, 0);
  if (goal) for (const n of goal.squares) { outline(find(n)); g.lineWidth = 2; g.strokeStyle = '#e8c767'; g.stroke(); }
  if (target) { outline(target); g.lineWidth = 3; g.strokeStyle = '#fff'; g.stroke(); }
  if (route.length) { g.beginPath(); route.forEach(([a, b], i) => g[i ? 'lineTo' : 'moveTo'](px(X(b)), py(Y(a)))); g.lineWidth = 5; g.strokeStyle = 'rgba(0,0,0,.6)'; g.stroke(); g.lineWidth = 2.5; g.strokeStyle = '#ffdf7a'; g.stroke(); for (const [a, b] of route) { g.beginPath(); g.arc(px(X(b)), py(Y(a)), 5, 0, 7); g.fillStyle = '#ffdf7a'; g.fill(); } }
  const used = [], names = []; g.lineWidth = 3; g.strokeStyle = 'rgba(12,14,10,.85)'; g.lineJoin = 'round';
  for (const p of visible()) {
    const x = px(X(p.lon)), y = py(Y(p.lat)); if (x < -20 || y < -20 || x > W + 20 || y > H + 20) continue;
    const s = p === picked ? 9 : p.k === 'port' || p.k === 'closed' ? 6.5 : 5; g.beginPath(); if (p.k === 'port' || p.k === 'closed') g.arc(x, y, s, 0, 7); else if (p.k === 'air') { g.moveTo(x, y - s - 1); g.lineTo(x + s + 1, y + s); g.lineTo(x - s - 1, y + s); g.closePath(); } else g.rect(x - s + 1, y - s + 1, s * 2 - 2, s * 2 - 2);
    g.stroke(); g.fillStyle = colours[p.k]; g.fill();
    used.push([x - s, y - s, x + s, y + s]); if (view.z > 5200 || p === picked) names[p === picked ? 'unshift' : 'push']([p, x, y, used.at(-1)]);
  }
  for (const [p, x, y, own] of names) { const w = g.measureText(p.name).width, b = [x + 9, y - 8, x + 12 + w, y + 8]; if (p !== picked && used.some(u => u !== own && u[0] < b[2] && u[2] > b[0] && u[1] < b[3] && u[3] > b[1])) continue; used.push(b); g.strokeText(p.name, x + 11, y + 4.5); g.fillStyle = '#f1eedd'; g.fillText(p.name, x + 11, y + 4.5); }
  if (target) { const x = px(X(target.b[1])) + 5, y = py(Y(target.b[0])) - 6; g.strokeText(spaced(target.n), x, y); g.fillStyle = '#fff'; g.fillText(spaced(target.n), x, y);
  }
}
function show(p) {
  picked = p; card.hidden = !p; if (p) { card.replaceChildren(); const add = (tag, text) => { const e = document.createElement(tag); e.textContent = text; card.append(e); return e; };
    add('b', p.name); add('p', `${words[p.k]}, ${p.sq ? spaced(p.sq) : 'off the grid'}`); add('p', place(p.lat, p.lon)); if (p.held) add('p', `Held by ${p.held.map(h => h.replace(/\d{4}-\d\d-\d\d/, d => new Date(`${d}T00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }))).join(', then ')}`); if (p.id) add('a', 'Open the port page').href = `${site}ports/${p.id}/`; } draw();
}
const km = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]) * D.km_per_degree;
function measured() {
  const on = F.ruler.getAttribute('aria-pressed') === 'true'; routeText.hidden = !on; if (!on) return;
  const total = route.slice(1).reduce((s, p, i) => s + km(route[i], p), 0); routeText.replaceChildren(route.length < 2 ? 'Click the map to add points.' : `${fmt(total)} km, ${fmt(total / 1.852)} nautical miles. `);
  if (route.length > 1) { const a = document.createElement('a'); a.href = `${site}calculators/fuel-and-range/?distance=${Math.round(total)}`; a.textContent = 'Fuel for this trip'; routeText.append(a); const b = document.createElement('a'); b.href = `${site}calculators/patrol-planner/?out=${Math.round(total)}`; b.textContent = 'Plan a patrol'; routeText.append(' ', b); }
  if (route.length) { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'Undo'; b.onclick = () => { route.pop(); measured(); save(); draw(); }; routeText.append(' ', b); }
}
let later; function save() { clearTimeout(later); later = setTimeout(() => { const [a, b] = [latOf(view.y), lonOf(view.x)], p = new URLSearchParams({ at: `${a.toFixed(2)},${b.toFixed(2)},${Math.round(view.z)}` }); if (F.objective.value) p.set('objective', F.objective.value); if (picked?.id) p.set('port', picked.id); if (target) p.set('square', target.n); if (route.length) p.set('route', route.map(r => r.map(v => v.toFixed(2)).join(',')).join(';')); history.replaceState(null, '', `${location.pathname}?${p}`); }, 300); }
function zoom(k, sx = W / 2, sy = H / 2) { const [a, b] = under(sx, sy); view.z *= k; hold(); view.x = X(b) - (sx - W / 2) / view.z; view.y = Y(a) - (sy - H / 2) / view.z; hold(); draw(); save(); }
function fit(boxes) { const t = Math.max(...boxes.map(b => b[0])), l = Math.min(...boxes.map(b => b[1])), b = Math.min(...boxes.map(b => b[2])), r = Math.max(...boxes.map(b => b[3])); view = { x: X((l + r) / 2), y: Y((t + b) / 2), z: Math.min(W / (r - l), H / (t - b)) * 360 * .8 }; hold(); draw(); }

const fingers = new Map(); let moved = 0;
const spot = e => { const b = canvas.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
canvas.addEventListener('pointerdown', e => { canvas.setPointerCapture(e.pointerId); if (!fingers.size) moved = 0; fingers.set(e.pointerId, spot(e)); });
canvas.addEventListener('pointermove', e => {
  const p = spot(e), was = fingers.get(e.pointerId), [lat, lon] = under(...p), q = squareAt(lat, lon, view.z > 40000 ? 4 : view.z > 9000 ? 3 : 2); at.textContent = `${q ? `${spaced(q.n)}, ` : ''}${place(lat, lon)}`;
  if (!was) return; const other = [...fingers].find(([id]) => id !== e.pointerId)?.[1]; fingers.set(e.pointerId, p); moved += Math.hypot(p[0] - was[0], p[1] - was[1]);
  if (other) { const d = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]); zoom(d(p, other) / Math.max(1, d(was, other)), (p[0] + other[0]) / 2, (p[1] + other[1]) / 2); moved = 99; } else { view.x -= (p[0] - was[0]) / view.z; view.y -= (p[1] - was[1]) / view.z; hold(); draw(); save(); }
});
const lift = e => { const mine = fingers.delete(e.pointerId); if (!mine || fingers.size || moved > 6 || e.type === 'pointercancel') return; const s = spot(e);
  if (F.ruler.getAttribute('aria-pressed') === 'true') { route.push(under(...s)); measured(); save(); draw(); return; }
  const near = visible().map(p => [Math.hypot(px(X(p.lon)) - s[0], py(Y(p.lat)) - s[1]), p]).sort((a, b) => a[0] - b[0])[0]; show(near && near[0] < 18 ? near[1] : null); save(); };
canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift);
canvas.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(-e.deltaY * (e.deltaMode ? .05 : .0018)), ...spot(e)); }, { passive: false });
canvas.addEventListener('keydown', e => { const m = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (m) { view.x += m[0] * 80 / view.z; view.y += m[1] * 80 / view.z; hold(); draw(); save(); } else if (e.key === '+' || e.key === '=') zoom(1.6); else if (e.key === '-') zoom(.625); else return; e.preventDefault(); });
root.querySelectorAll('[data-zoom]').forEach(b => b.addEventListener('click', () => zoom(+b.dataset.zoom)));
F.ruler.addEventListener('click', () => { const on = F.ruler.getAttribute('aria-pressed') !== 'true'; F.ruler.setAttribute('aria-pressed', on); F.ruler.textContent = on ? 'Stop measuring' : 'Measure a route'; if (!on) route = []; show(null); measured(); save(); draw(); });
F.square.addEventListener('input', () => { target = find(F.square.value) ?? null; if (target && target.n.length !== F.square.value.toUpperCase().replace(/[^A-ZÄÖÜ0-9]/g, '').length) target = null; F.square.setCustomValidity(F.square.value && !target && F.square.value.trim().length > 1 ? 'No such square' : ''); if (target) fit([target.b]); else draw(); save(); });
F.objective.addEventListener('change', () => { const o = D.objectives.find(x => x.id === F.objective.value); if (o) fit(o.squares.map(n => find(n).b)); draw(); save(); });
root.querySelector('.map-layers').addEventListener('change', draw);

root.hidden = false;
const size = () => { const b = canvas.parentElement.getBoundingClientRect(), r = devicePixelRatio || 1; W = b.width; H = b.height; canvas.width = W * r; canvas.height = H * r; hold(); draw(); };
size(); new ResizeObserver(size).observe(canvas.parentElement);
const Q = new URLSearchParams(location.search), three = (Q.get('at') ?? '').split(',').map(Number);
if (Q.has('objective') && D.objectives.some(o => o.id === Q.get('objective'))) { F.objective.value = Q.get('objective'); fit(D.objectives.find(o => o.id === F.objective.value).squares.map(n => find(n).b)); }
if (Q.has('square')) { target = find(Q.get('square')) ?? null; if (target) { F.square.value = spaced(target.n); fit([target.b]); } }
const wanted = D.places.find(p => p.id && p.id === Q.get('port')); if (wanted) { view = { x: X(wanted.lon), y: Y(wanted.lat), z: 9000 }; show(wanted); }
if (Q.has('route')) { route = Q.get('route').split(';').map(r => r.split(',').map(Number)).filter(r => r.length === 2 && r.every(Number.isFinite)); if (route.length) { F.ruler.setAttribute('aria-pressed', 'true'); F.ruler.textContent = 'Stop measuring'; measured(); if (!Q.has('at')) fit([[Math.max(...route.map(r => r[0])), Math.min(...route.map(r => r[1])), Math.min(...route.map(r => r[0])) - .5, Math.max(...route.map(r => r[1])) + .5]]); } }
if (three.length === 3 && three.every(Number.isFinite)) view = { x: X(three[1]), y: Y(three[0]), z: three[2] };
hold(); draw(); document.fonts?.ready.then(draw);
})();
