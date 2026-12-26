const form = document.getElementById('calc'), answer = document.getElementById('answer'), D = JSON.parse(document.getElementById('calc-data').textContent);
const F = form.elements, by = (list, id) => list.find(x => x.id === id);
const num = name => { const i = F[name], v = i.valueAsNumber; return Number.isFinite(v) ? Math.min(Math.max(v, +i.min), +i.max) : null; };
const fmt = (x, d = 0) => x.toLocaleString('en-US', { maximumFractionDigits: d });
const pct = x => x > 0 && x < .01 ? 'under 1%' : x < 1 && x > .99 ? 'over 99%' : `${Math.round(x * 100)}%`;
const time = h => !Number.isFinite(h) ? 'No limit' : h >= 48 ? `${fmt(h / 24, 1)} days` : h >= 1 ? `${Math.floor(Math.round(h * 60) / 60)} h ${Math.round(h * 60) % 60} min` : `${Math.max(1, Math.round(h * 60))} min`;
const clock = s => s < 60 ? `${Math.round(s)} s` : `${Math.floor(Math.round(s) / 60)} min ${Math.round(s) % 60} s`;
const facts = rows => `<dl class="facts">${rows.filter(Boolean).map(([k, v, n]) => `<div><dt>${k}</dt><dd>${v}${n ? `<small>${n}</small>` : ''}</dd></div>`).join('')}</dl>`;
const table = (head, rows, mark) => `<div class="scroll"><table class="data"><thead><tr>${head.map((h, i) => `<th${i ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r, n) => `<tr${n === mark ? ' class="this"' : ''}>${r.map((c, i) => `<td${i ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
const rad = Math.PI / 180, clamp = x => Math.min(1, Math.max(0, x)), between = (a, b, x) => clamp((x - a) / (b - a));

const calcs = {
  torpedo() {
    const s = by(D.ships, F.ship.value), t = by(D.torpedoes, F.torpedo.value), m = F.maintained.checked ? 1 : 0, odds = s.hits[F.physics.value][F.where.value];
    let fail;
    if (F.pistol.value === 'magnetic') {
      const k = m ? D.maintained : 1, checks = Math.max(0, Math.floor((num('range') - t.arming) / D.check_m));
      fail = 1 - (1 - t.early[0] / 100 * k) * (1 - t.early[1] / 100 * k) ** checks * (1 - t.fail / 100);
    } else {
      const d = t.duds, level = F.flaws.value, bad = level === 'simple' ? 0 : between(t.good, t.bad, num('angle') ?? 0);
      fail = level === 'simple' ? d.simple[m] / 100 : (d[`${level}_good`][m] * (1 - bad) + d[`${level}_bad`][m] * bad) / 100;
    }
    const need = p => { const i = odds.findIndex(o => o[0] >= p); return i < 0 ? 'More than 4' : i + 1; };
    const fired = n => { let p = 0; for (let k = 1; k <= n; k++) { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); p += c * (1 - fail) ** k * fail ** (n - k) * odds[k - 1][0] / 100; } return p; };
    return facts([['Hits for even odds', need(50)], ['Hits for 90%', need(90)], ['Chance one torpedo fails', pct(fail)]])
      + table(['Torpedoes', 'Sinks if all of them hit and go off', 'Usual time to sink', 'Sinks counting failures'], [1, 2, 3, 4].map(n => [n, pct(odds[n - 1][0] / 100), odds[n - 1][1] ? time(odds[n - 1][1] / 60) : '', pct(fired(n))]));
  },
  aiming() {
    const t = by(D.torpedoes, F.torpedo.value);
    if (F.setting.dataset.of !== t.id) { const old = F.setting.value; F.setting.replaceChildren(...t.settings.map(s => new Option(`${s.speed_kn} knots, ${fmt(s.range)} m`, s.speed_kn))); F.setting.dataset.of = t.id; if (t.settings.some(s => `${s.speed_kn}` === old)) F.setting.value = old; }
    const set = t.settings.find(s => `${s.speed_kn}` === F.setting.value) ?? t.settings[0], v = (num('speed') ?? 0) / (F.unit.value === 'kmh' ? 1.852 : 1), R = num('range'), bow = num('bow');
    if (R === null || bow === null) return '<p class="note">Fill in the range and the angle on the bow.</p>';
    const x = v * Math.sin(bow * rad) / set.speed_kn, lead = Math.asin(Math.min(1, x)) / rad, apex = 180 - bow - lead;
    const straight = bow === 0 || bow === 180, closing = set.speed_kn - v * Math.cos((180 - bow) * rad);
    if (x >= 1 || (straight ? closing <= 0 : apex <= 0)) return '<p class="note">No shot. The target outruns this torpedo at that angle.</p>';
    const run = straight ? R * set.speed_kn / (bow === 0 ? set.speed_kn + v : closing) : R * Math.sin(bow * rad) / Math.sin(apex * rad);
    const off = Math.abs(90 - apex), side = F.side.value === 'starboard' ? 'right' : 'left', best = 90 - Math.atan(v / set.speed_kn) / rad;
    const state = off <= t.good ? 'Good angle' : off >= t.bad ? 'Bad angle' : 'Could go either way';
    return facts([['Aim ahead of the target', `${fmt(lead, 1)}° ${lead < .05 ? '' : `to the ${side}`}`], ['Torpedo runs for', clock(run / (set.speed_kn * .514444))], ['Torpedo travels', `${fmt(run)} m`, run > set.range ? 'Too far, it runs out first' : run < t.arming ? 'Too close, it is not armed yet' : ''], ['Degrees off a square hit', `${fmt(off)}°`, `${state} for the impact pistol`], ['Square hit at', `${fmt(best)}° on the bow`]]) + shot({ v, R, bow, lead, run, apex, set, m: side === 'left' ? -1 : 1 });
  },
  fuel() {
    const b = by(D.boats, F.boat.value), g = +F.gear.value - 1, tonnes = b.tank / 1000 * (num('fuel') ?? 0) / 100, go = num('distance'), T = by(D.travel, F.travel.value);
    const of = i => { const use = D.fuel.gears[i].litres * D.fuel.tonnes_per_litre, h = tonnes / use; return { kmh: b.diesel_kmh[i], h: h / T.speed, km: h * b.diesel_kmh[i], perDay: use * 24 * T.speed, need: go / b.diesel_kmh[i] * use }; };
    const all = [0, 1, 2, 3, 4].map(of), me = all[g], best = all.reduce((a, x, i) => x.km > all[a].km ? i : a, 0);
    return facts([['Fuel', `${fmt(tonnes, 1)} t`], ['Distance', `${fmt(me.km)} km`, `${fmt(me.km / 1.852)} nautical miles`], ['Time', time(me.h)], ['There and back', `${fmt(me.km / 2)} km out`], ['Goes furthest in', `Gear ${best + 1}`],
      go ? ['Fuel for the trip', `${fmt(me.need, 1)} t`, me.need > tonnes ? `${fmt(me.need - tonnes, 1)} t short` : `${fmt(tonnes - me.need, 1)} t left, ${time(go / me.kmh / T.speed)} at sea`] : null])
      + table(['Gear', 'Speed', 'Fuel a day', 'Distance', 'Time', ...(go ? ['Trip uses'] : [])], all.map((x, i) => [i + 1, `${fmt(x.kmh, 1)} km/h`, `${fmt(x.perDay, 2)} t`, `${fmt(x.km)} km`, time(x.h), ...(go ? [`${fmt(x.need, 1)} t`] : [])]), g);
  },
  battery() {
    const b = by(D.boats, F.boat.value), E = D.energy, A = D.air, g = +F.gear.value, size = 1 + E.batteries[+F.cells.value].extra, left = (num('battery') ?? 0) / 100, vent = F.vent.checked, T = by(D.travel, F.travel.value);
    const other = E.gyro + (vent ? E.ventilation : 0), drain = i => ((i ? E.motor * E.motor_times * E.gears[i - 1].power * T.motor_speed : 0) + other) * E.scale * 3600;
    const lasts = i => left * size / drain(i);
    let air = (num('air') ?? 0) / 100, store = A.store, s = 0; const use = (num('crew') ?? 1) * T.person * (F.silent.checked ? A.silent : 1);
    while (air > 0 && s < 30 * 86400) { const back = vent ? A.ventilation * store / A.store : 0; store -= back * 10; air = Math.min(1, air + (back - use) * 10); s += 10; }
    const airH = s >= 30 * 86400 ? Infinity : s / 3600, h = lasts(g), first = Math.min(airH, h), kmh = i => i ? b.motor_under_kmh[i - 1] : 0, went = (i, h) => kmh(i) * h * T.motor_speed;
    const rows = [0, 1, 2, 3, 4, 5].map(i => { const t = Math.min(lasts(i), airH); return [i || 'Stopped', i ? `${fmt(kmh(i), 1)} km/h` : '', time(lasts(i)), `${fmt(went(i, t), 1)} km`]; });
    const missing = (1 - left) * size, full = (amps) => missing / ((amps / b.battery_ah * T.speed - other) * E.scale * 3600);
    const back = missing <= 0 ? '' : '<h2>Recharging on the diesels</h2>' + table(['Gear', 'Time to full', 'Extra fuel'], [['Stopped, charging', E.stopped_amps, E.stopped_litres], ...D.fuel.gears.map((x, i) => [i + 1, x.charge_amps, x.charge_litres])].map(([n, a, l]) => a / b.battery_ah * T.speed > other ? [n, time(full(a)), `${fmt(full(a) * T.speed * l * D.fuel.tonnes_per_litre, 2)} t`] : [n, 'Does not charge', '']));
    return facts([['Time under', time(first), airH < h ? 'Air runs out first' : 'Battery runs out first'], ['Air', time(airH)], ['Battery', time(h)], ['Distance', `${fmt(went(g, first), 1)} km`]]) + table(['Gear', 'Speed', 'Battery lasts', 'Distance before air or battery ends'], rows, g) + back;
  },
  detection() {
    const S = D.spot, b = by(D.boats, F.boat.value), plane = by(S.aircraft, F.watcher.value), w = plane ?? by(S.ships, F.watcher.value), at = F.at.value, hard = +F.hard.value, alarmed = F.alarmed.checked;
    if (form.dataset.watcher !== w.id) { if (form.dataset.watcher || !new URLSearchParams(location.search).has('device')) F.device.value = w.device ?? ''; form.dataset.watcher = w.id; }
    F.device.disabled = !!plane;
    const g = +F.gear.value, diesel = at === 'surface' && F.engine.value === 'diesel', gear = g ? (diesel ? D.fuel : D.energy).gears[g - 1].power : 0, kmh = g ? (diesel ? b.diesel_kmh : at === 'surface' ? b.motor_kmh : b.motor_under_kmh)[g - 1] : 0;
    const deck = at === 'surface' ? 0 : at === 'periscope' ? 0 : Math.max(0, num('depth') - b.keel), fade = Math.exp(-S.fade * deck);
    const shown = at === 'surface' ? 1 : fade >= .0035 ? (1 - S.bias) * Math.min(1, fade + .004) : 0;
    const light = S.light[+F.light.value].v, weather = light * S.sky[+F.sky.value].v * S.fog[+F.fog.value].v, scope = at === 'periscope' && F.scope.value !== '' ? S.periscopes[+F.scope.value].v : 0;
    let seen = (b.hull * shown + scope + (diesel ? gear * b.smoke * S.smoke : 0)) * weather;
    if (plane) seen = Math.max(0, (seen - .02) / .98);
    const sight = w.sight * S.sight[hard] * (alarmed ? 1 : .7 + (light === 1 ? .3 : 0));
    const churn = g ? Math.max(0, 1 - Math.exp((.084 * deck + 2.85 - kmh / 3.6) * .2)) * S.cavitation * b.cavitation : 0;
    const noise = (gear * (diesel ? b.diesel_noise : b.motor_noise) + S.crew * (F.silent.checked ? S.crew_silent : 1) + (F.vent.checked ? S.ventilation : 0) + S.gyro + (at === 'surface' ? 0 : S.planes) + churn);
    const sea = +F.sea.value, heard = noise * Math.min(S.surface_noise + (1 - shown) * (1 - S.surface_noise), between(S.sea_hear[0], S.sea_hear[1], sea)), echo = Math.min(1 - shown, between(S.sea_ping[0], S.sea_ping[1], sea)) * b.sonar;
    const dev = plane ? null : by(S.devices, F.device.value), d = num('distance') ?? 1000;
    const curve = (far, max) => { const f = far > 0 ? 1 - d / far : 0; return f > 0 ? f * (f * f * .45 + f * .55) * max : 0; };
    const minute = p => 1 - (1 - p) ** (plane ? 20 : 12), rows = [['Lookouts', sight * seen, minute(curve(sight * seen, 1))]];
    if (dev) {
      const ear = dev.plain ? Math.max(0, heard > 0 ? heard ** Math.log10(2) - 1 / 32 : 0) : heard, far = dev.hydrophone * S.hear[hard] * ear;
      rows.push(['Hydrophone', far, minute(curve(far, S.hear_max[hard]) * (alarmed ? 1 : dev.plain ? .6 : .65))]);
      if (dev.sonar) { const reach = dev.sonar * S.hear[hard] * echo, near = .25 + clamp((d - dev.dead) / dev.dead) * .75; rows.push(['Sonar', reach, minute(curve(reach * near, S.ping_max[hard]) * dev.chance * (alarmed ? 1 : .4))]); }
    }
    const any = 1 - rows.reduce((p, r) => p * (1 - r[2]), 1), top = rows.reduce((a, r) => r[1] > a[1] ? r : a);
    return facts([[`Noticed within a minute at ${fmt(d)} m`, pct(any)], ['Nothing notices you beyond', `${fmt(Math.ceil(top[1] / 10) * 10)} m`, top[1] ? top[0] : ''], ['Your speed', `${fmt(kmh, 1)} km/h`, churn > 0 ? 'Fast enough for propeller noise' : '']]) + table(['How', 'Out to', `Chance in a minute at ${fmt(d)} m`], rows.map(r => [r[0], r[1] > 0 ? `${fmt(Math.round(r[1] / 10) * 10)} m` : 'Never', pct(r[2])]));
  }
};

// The shot from above. You are at the bottom, the target crosses in front of you.
function shot({ v, R, bow, lead, run, apex, set, m }) {
  const T = [0, -R], a = lead * rad * m, H = [Math.sin(a) * run, -Math.cos(a) * run], pts = [[0, 0], T, H];
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), size = Math.max(Math.max(...ys) - Math.min(...ys), (Math.max(...xs) - Math.min(...xs)) * .8, 1), k = 250 / size;
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2, P = p => [200 + (p[0] - cx) * k, 165 + (p[1] - cy) * k], [u, t, h] = pts.map(P);
  // course of the target: bow degrees away from the line back to you
  const c = bow * rad * m, dir = [-Math.sin(-c), Math.cos(c)], turn = Math.atan2(dir[0], -dir[1]) / rad, hull = (p, r, cls) => `<path class="${cls}" d="M0-15C5-8 5 6 3 15H-3C-5 6-5-8 0-15Z" transform="translate(${p.map(n => n.toFixed(1))})rotate(${r.toFixed(1)})"/>`;
  const l = (p, q, cls) => `<line class="${cls}" x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/>`;
  return `<figure class="shot"><svg viewBox="0 0 400 330" role="img" aria-label="The shot from above: aim ${fmt(lead, 1)} degrees ahead, the torpedo runs ${fmt(run)} metres">${l(u, t, 'look')}${l(t, h, 'course')}${l(u, h, 'track')}${hull(t, turn, 'target')}${hull(h, turn, 'target later')}${hull(u, 0, 'us')}</svg><figcaption><span class="key look">Line to the target</span><span class="key course">Target's course</span><span class="key track">Torpedo</span></figcaption></figure>`;
}

function read() {
  for (const [k, v] of new URLSearchParams(location.search)) {
    const i = F[k]; if (!i || !i.name) continue;
    if (i.type === 'checkbox') i.checked = v === '1';
    else if (i.tagName === 'SELECT') { if ([...i.options].some(o => o.value === v)) i.value = v; else if (k === 'setting') { i.replaceChildren(new Option(v, v)); i.value = v; } } else i.value = v;
  }
}
function run() {
  for (const l of form.querySelectorAll('[data-if]')) { const [k, v] = l.dataset.if.split('='); l.hidden = F[k].value !== v; }
  answer.innerHTML = calcs[form.dataset.calc]();
}
function address() {
  const p = new URLSearchParams();
  for (const i of F) if (i.name && !i.disabled && !i.closest('[hidden]')) p.set(i.name, i.type === 'checkbox' ? +i.checked : i.value);
  return `${location.pathname}?${p}`;
}
const boat = F.boat, crew = F.crew;
boat?.addEventListener('change', () => { if (crew) crew.value = by(D.boats, boat.value).crew; });
read();
if (crew && !new URLSearchParams(location.search).has('crew')) crew.value = by(D.boats, boat.value).crew;
run();
let wait;
form.addEventListener('input', () => { run(); clearTimeout(wait); wait = setTimeout(() => history.replaceState(null, '', address()), 300); });
const share = document.getElementById('share'); share.parentElement.hidden = !navigator.clipboard;
share.addEventListener('click', () => navigator.clipboard.writeText(new URL(address(), location.href).href).then(() => { share.textContent = 'Copied'; setTimeout(() => share.textContent = 'Copy link to this result', 1500); }, () => {}));
