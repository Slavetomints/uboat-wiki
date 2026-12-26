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
  patrol() {
    const b = by(D.boats, F.boat.value), T = by(D.travel, F.travel.value), out = num('out') ?? 0, days = num('days') ?? 0, tonnes = b.tank / 1000 * (num('fuel') ?? 0) / 100;
    const burn = g => D.fuel.gears[g].litres * D.fuel.tonnes_per_litre, use = eaten(num('crew') ?? 1, num('kinds') ?? 1, F.cook.checked);
    const plan = g => { const h = out / b.diesel_kmh[g], leg = h * burn(g), wait = days * 24 * T.speed * burn(+F.slow.value - 1); return { h: h / T.speed, leg, wait, left: tonnes - leg * 2 - wait, days: h * 2 / T.speed / 24 + days }; };
    const g = +F.gear.value - 1, me = plan(g), food = me.days * use, slots = Math.ceil(food / D.food.stack);
    return facts([['Whole trip', `${fmt(me.days, 1)} days`, `${time(me.h)} each way`], ['Fuel', `${fmt(tonnes - me.left, 1)} t`, `of ${fmt(tonnes, 1)} t`], ['Fuel left at home', me.left >= 0 ? `${fmt(me.left, 1)} t` : 'Not enough', me.left >= 0 ? `${pct(me.left / tonnes)} of what you took` : `${fmt(-me.left, 1)} t short`], ['Food', fmt(Math.ceil(food)), `${slots} slot${slots === 1 ? '' : 's'}`]])
      + table(['Gear there and back', 'Each way', 'Fuel both ways', 'Fuel left at home'], [0, 1, 2, 3, 4].map(i => { const x = plan(i); return [i + 1, time(x.h), `${fmt(x.leg * 2, 1)} t`, x.left >= 0 ? `${fmt(x.left, 1)} t` : `${fmt(-x.left, 1)} t short`]; }), g);
  },
  food() {
    const crew = num('crew') ?? 1, days = num('days') ?? 1, kinds = num('kinds') ?? 1, cook = F.cook.checked, a = eaten(crew, kinds, cook), need = Math.ceil(a * days), slots = Math.max(cook ? kinds : 1, Math.ceil(need / D.food.stack)), have = num('have');
    return facts([['Food to take', fmt(need), `${slots} slot${slots === 1 ? '' : 's'}`], ['Eaten a day', fmt(a, 1)], have !== null ? ['What you have lasts', time(have / a * 24)] : null, have !== null ? [have >= need ? 'Spare' : 'Missing', fmt(Math.abs(have - need))] : null])
      + (cook ? table(['Kinds served', 'Eaten a day', 'For the trip'], [1, 2, 3, 4, 6, 9, 13].map(k => [k, fmt(eaten(crew, k, true), 1), fmt(Math.ceil(eaten(crew, k, true) * days))]), [1, 2, 3, 4, 6, 9, 13].indexOf(kinds)) : '');
  },
  guns() {
    const G = D.guns;
    if (F.at.value === 'ship') {
      const odds = G.odds[F.ship.value][F.shell.value][F.physics.value][F.where.value], hit = (num('hit') ?? 100) / 100, fire = n => Math.ceil(n / hit), takes = n => clock(fire(n) * G.reload);
      const need = p => { const i = odds.findIndex(o => o[0] >= p); return i < 0 ? null : G.counts[i]; }, half = need(50), most = need(90), say = n => n === null ? `More than ${G.counts.at(-1)}` : n === G.counts[0] ? `${n} or fewer` : `About ${n}`;
      const row = n => n === null ? '' : `${fire(n)} shells, ${takes(n)}`;
      return facts([['Hits for even odds', say(half), row(half)], ['Hits for 90%', say(most), row(most)]])
        + table(['Hits', 'Shells fired', 'Firing for', 'Sinks', 'Usual time to sink'], G.counts.map((n, i) => [n, fire(n), takes(n), pct(odds[i][0] / 100), odds[i][1] ? time(odds[i][1] / 60) : '']));
    }
    const a = by(G.planes, F.aircraft.value), g = by(G.flak, F.gun.value), hits = x => { const d = x.damage / a.guard; return [Math.ceil(G.wing / (2 * d)), Math.ceil(G.wing / d)]; }, say = ([lo, hi]) => lo === hi ? `${lo}` : `${lo} to ${hi}`, burst = g.magazine * g.gap;
    return facts([['Direct hits on one wing', say(hits(by(G.small, F.ammo.value)))], ['Real shells in a magazine', fmt(Math.floor(g.magazine / g.every)), `${g.magazine} if you aim yourself`], ['One magazine lasts', `${fmt(burst, 1)} s`, `${fmt(g.reload, 1)} s to reload`]])
      + table(['Aircraft', ...G.small.map(x => `${x.name} hits`)], G.planes.map(p => [p.name, ...G.small.map(x => { const d = x.damage / p.guard; return say([Math.ceil(G.wing / (2 * d)), Math.ceil(G.wing / d)]); })]), G.planes.indexOf(a));
  },
  identify() {
    const len = num('metres'), off = +F.off.value / 100, hit = D.looks.filter(s => (F.funnels.value === '' || s.funnels === +F.funnels.value) && (!F.type.value || s.category === F.type.value) && (!F.flag.value || s.flags.some(f => f[0] === F.flag.value)) && (len === null || Math.abs(s.length - len) <= len * off));
    if (len !== null) hit.sort((a, b) => Math.abs(a.length - len) - Math.abs(b.length - len)); else hit.sort((a, b) => a.length - b.length);
    if (!hit.length) return '<p class="note">No ship matches all of that. Set one of them back to any.</p>';
    const at = form.dataset.root;
    return `<p class="note">${hit.length} ${hit.length === 1 ? 'ship matches' : 'ships match'}</p><ul class="cards ships models found">${hit.map(s => `<li><a href="${at}ships/${s.id}/"><span class="art">${s.pic ? `<img src="${at}assets/img/renders/${s.id}-side.webp" alt="" width="${s.pic[0]}" height="${s.pic[1]}" loading="lazy">` : ''}</span><span class="name">${s.name}</span><span class="about">${s.category}, ${s.funnels ? `${s.funnels} funnel${s.funnels > 1 ? 's' : ''}` : 'no funnel'}</span><span class="about">${s.grt ? `${s.grt.replace(' - ', ' to ')} GRT` : `${s.tons ? `${fmt(s.tons)} t` : 'Tonnage not in the files'}`}, ${fmt(s.length)} m long${s.mast ? `, mast ${fmt(s.mast, 1)} m` : ''}</span></a></li>`).join('')}</ul>`;
  },
  realism() {
    const R = D.realism, got = R.settings.map(s => ({ s, p: s.options.find(o => o.id === F[s.id].value).points, top: Math.max(...s.options.map(o => o.points)) })), sum = got.reduce((a, x) => a + x.p, 0), score = p => Math.round(Math.min(1, p / R.full) * 100), me = score(sum);
    const enough = [...Array(200).keys()].map(i => i / 4).find(p => score(p) >= R.need), left = got.filter(x => x.p < x.top).sort((a, b) => (b.top - b.p) - (a.top - a.p));
    document.getElementById('more').innerHTML = left.length ? table(['Points you are leaving out', 'You get', 'Most it gives'], left.map(x => [x.s.name, fmt(x.p, 2), fmt(x.top, 2)])) : '';
    return facts([['Realism', `${me}%`], ['Ace of the Depths', me >= R.need ? 'Yes' : 'No', me >= R.need ? `${fmt(sum - enough, 2)} points to spare` : `${fmt(enough - sum, 2)} points short of ${R.need}%`], ['Points', `${fmt(sum, 2)} of ${R.full}`]]);
  },
  research() {
    const R = D.projects, all = R.groups.flatMap(g => g.items), c = by(R.starts, F.campaign.value), at = d => d ? Date.parse(d) : -Infinity, now = Date.parse(F.start.value || c.date), DAY = 864e5, ticked = k => all.filter(p => F[k + p.id].checked).map(p => p.id);
    const done = new Set([...(now >= at(c.date) ? c.done : []), ...ticked('d-')]), want = ticked('w-'), need = new Set(), add = id => { if (done.has(id) || need.has(id)) return; by(all, id).needs.forEach(add); need.add(id); };
    want.forEach(add);
    const have = want.filter(id => done.has(id)).map(id => by(all, id).name), known = have.length ? `<p class="note">Already finished: ${have.join(', ')}</p>` : '';
    if (!need.size) return known || '<p class="note">Tick the projects you want finished. What they need first is added for you.</p>';
    const total = need.size, slots = Array(+F.slots.value).fill(now), end = {}, late = new Set(), rows = [], rate = 1 + (F.expert.checked ? R.expert : 0), say = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
    const behind = id => by(all, id).days + Math.max(0, ...[...need].filter(n => by(all, n).needs.includes(id)).map(behind));
    while (need.size) {
      let best = null;
      for (const id of need) {
        const p = by(all, id); if (p.needs.some(n => need.has(n))) continue;
        const free = Math.max(Math.min(...slots), ...p.needs.map(n => end[n] ?? now), at(p.opens)), date = at(p.date), slow = p.days * DAY / rate, wait = Math.max(free, date), early = F.timing.value === 'early' && date > free && free + slow / R.early < wait + slow;
        const x = { p, early, s: early ? free : wait, e: early ? free + slow / R.early : wait + slow, cost: p.reputation + (early ? 1 + Math.floor(Math.floor((date - free) / DAY) / 365) : 0), no: p.needs.some(n => late.has(n)) || !!p.closes && (early ? free : wait) > at(p.closes), rank: behind(id) };
        if (!best || x.s < best.s || (x.s === best.s && x.rank > best.rank)) best = x;
      }
      need.delete(best.p.id); if (best.no) late.add(best.p.id); else { slots[slots.indexOf(Math.min(...slots))] = best.e; end[best.p.id] = best.e; } rows.push(best);
    }
    const ok = rows.filter(x => !x.no), last = Math.max(now, ...ok.map(x => x.e)), root = form.dataset.root;
    return known + facts([['All finished', ok.length ? say(last) : 'Never', ok.length ? `${fmt((last - now) / DAY)} days from now` : 'Too late for these'], ['Reputation', fmt(ok.reduce((a, x) => a + x.cost, 0)), rows.some(x => x.early) ? `${fmt(ok.reduce((a, x) => a + x.cost - x.p.reputation, 0))} of it for starting early` : ''], ['Projects', total, total > want.length - have.length ? `${total - want.length + have.length} needed first` : '']])
      + table(['Project', 'Officer', 'Start', 'Finished', 'Reputation'], rows.map(x => [`<a href="${root}headquarters/${x.p.id}/">${x.p.name}</a>`, x.p.officer === 'Any' ? 'Any officer' : x.p.officer, x.no ? 'Too late' : `${say(x.s)}${x.early ? ', early' : ''}`, x.no ? '' : say(x.e), x.no ? '' : x.cost]));
  },
  officers() {
    const O = D.officers, n = O.n, root = form.dataset.root, link = (id, at = 'crew') => { const s = by(at === 'crew' ? O.skills : O.rewards, id); return `<a href="${root}${at}/${id}/">${s.name}</a>`; }, got = id => F[`r-${id}`].checked, more = x => `+${fmt((x - 1) * 100)}%`, less = x => `${fmt((x - 1) * 100)}%`;
    const DO = { supporter: 'The first time stress hits 100% on an assignment does nothing', management: `Leads ${n.management_sailors} more sailor`, navigator: `Navigation quality up to ${n.navigator_percent}%`, salvager: `Makes a replacement part from ${n.scrap_per_part} scrap`, 'engine-specialist': 'Less smoke while at the diesel engines', 'medical-coordinator': 'Sailors with the officer can treat the wounded',
      cook: 'Raises discipline in the galley', connections: 'Fits every class a project asks for', specialist: `Projects ${n.specialist_percent}% faster`, tough: `${fmt(n.tough_health)} more health`, runner: `Walks and runs ${n.runner_percent}% faster`, merchant: `Goods and upgrades ${n.merchant_percent}% cheaper, once per crew`, diverskill: `Lasts ${n.diver_air} times as long without air`, linguist: 'Speaks most languages', 'english-speaker': 'Speaks English', 'spanish-speaker': 'Speaks Spanish', 'portuguese-speaker': 'Speaks Portuguese' };
    let out = '', points = 0, spent = 0, crew = 0, over = 0;
    for (let i = 1; i <= 7; i++) {
      const f = k => F[`o${i}-${k}`], role = f('role').value; for (const k of ['level', 'sailors', 'personal']) f(k).parentElement.hidden = !role;
      if (!role) continue; crew++;
      const level = +f('level').value, L = by(O.levels.map(l => ({ ...l, id: l.level })), level), mine = O.skills.filter(s => s.role === role && f(s.id).checked), has = id => mine.some(s => s.id === id), own = f('personal').value, room = O.lead[role] + (has('management') ? n.management_sailors : 0), men = Math.min(+f('sailors').value, room), rows = [], add = (what, much, where) => rows.push([what, much, where ?? '']), CS = 'Command station';
      points += level - 1; spent += mine.length; const bad = [];
      if (mine.length > level - 1) { over++; bad.push(`${mine.length - level + 1} skill${mine.length - level > 0 ? 's' : ''} too many for level ${level}`); }
      if (level < O.advanced && mine.some(s => s.tier === 'Advanced')) { over++; bad.push(`advanced skills need level ${O.advanced}`); }
      if (+f('sailors').value > room) bad.push(`leads ${room} sailors at most`);
      if (role === 'Leader') {
        const aim = (has('focus') ? n.focus_aim_percent : 0) + (got('bullseye') ? n.bullseye.aim : 0), steady = (has('focus') ? n.focus_steady_percent : 0) + (got('bullseye') ? n.bullseye.steady : 0), noise = (has('iron-fist') ? 1 - (n.fist_noise_percent + n.fist_sailor_percent * men) / 100 : 1) * (got('silent-run') ? 1 + n.silent.noise / 100 : 1);
        if (aim) { add('Tracking a target', `+${aim}%`, 'Periscope and UZO'); add('Sway taken out of the view', `+${steady}%`, 'Periscope and UZO'); }
        if (has('gunner')) add('Gun spread and recoil', less(n.gunner), 'Guns');
        if (noise < 1) add('Crew noise', less(noise), CS);
        if (has('leader-personal-skills')) add('Stress growth', `-${n.personal_stress_percent + n.personal_sailor_percent * men}%`, CS);
      } else if (men || role === 'Engineer') { if (men) add('Damage to equipment', `-${(has('thrifty') ? n.thrifty_percent : n.engineer_percent) * men}%`, CS); }
      if (role === 'Engineer') {
        const fix = (has('handyman') ? n.handyman_speed : 1) * (got('a-matter-of-survival') ? 1 + n.survival.repair / 100 : 1), load = (has('torpedo-mechanic') ? n.torpedo_mechanic_speed : 1) * (got('quick-loading') ? 1 + n.quick.loading / 100 : 1);
        if (fix > 1) add('Repair speed', more(fix), 'Repairs'); if (load > 1) add('Torpedo loading speed', more(load), 'Torpedo rooms');
        if (has('thrifty')) add('Scrap from major repairs', 'Yes', 'Repairs');
        if (has('thorough')) add('Torpedoes stay maintained', more(n.thorough_time), 'Torpedo rooms'); if (got('torpedo-crisis-veteran')) add('Duds in torpedoes the officer maintains', `${n.crisis.duds}%`, 'Torpedo rooms');
        if (has('pyrotechnic')) { add('Torpedo damage', `+${n.pyrotechnic_percent}%`, CS); add('Scuttles ships without explosives', 'Yes', 'Boarding'); }
      }
      if (role === 'Radioman') {
        const h = has('sensitive-hearing'), p = has('propeller-recognition'), R = got('remote-patrols-experience'), loud = (h ? n.hear_loud : 1) * (p ? n.prop_loud : 1) * (R ? 1 + n.remote.loud / 100 : 1), back = (h ? n.hear_back : 1) * (p ? n.prop_back : 1) * (R ? 1 + n.remote.background / 100 : 1), HY = 'Hydrophone';
        if (h) add('Hydrophone range', more(n.hear_range), HY); if (R) add('Range for distant groups', `+${n.remote.range}%`, HY); if (loud > 1) { add('Propellers', `${more(loud)} louder`, HY); add('Background noise', less(back), HY); }
        if (p) add('Tells speed and type', 'Yes', HY); if (has('radio-usage-practice')) { add('Receiving speed', more(n.radio_receive), 'Radio'); add('Time to send', less(n.radio_send), 'Radio'); } if (R) add('Radio range', `+${n.remote.radio}%`, 'Radio');
        add('Treating with a medkit', `×${has('medical-training') ? n.medkit_trained : n.medkit_radioman}`, 'Wounded'); if (has('medical-training')) add('Treats without a medkit', 'Yes', 'Wounded');
      }
      for (const s of [...mine.map(s => s.id), own]) if (DO[s]) add(link(s), DO[s]);
      out += `<h2>Officer ${i}, ${role}</h2>${bad.length ? `<p class="note">Not possible: ${bad.join(', ')}.</p>` : ''}` + facts([['Skill points', `${mine.length} of ${level - 1}`], ['XP to get here', fmt(L.xp)], ['Health', fmt(L.health + (own === 'tough' ? n.tough_health : 0), 2)]]) + (rows.length ? table(['What', 'Change', 'Where'], rows) : '');
    }
    return crew ? facts([['Officers', crew], ['Skill points', `${spent} of ${points}`, over ? 'Some picks are not possible' : '']]) + out : '<p class="note">Pick a class for at least one officer.</p>';
  },
  depth() {
    const W = D.flood, b = by(W.boats, F.boat.value), d = num('depth'), m = num('minutes'); if (d === null || m === null) return '<p class="note">Fill in the depth and the time.</p>';
    const ticks = d < W.shallow ? 0 : m * 60 / W.tick, chance = p => { const over = 1 + Math.max(0, d - p.y) * W.per_m - p.atm; return over > 0 ? Math.min(1, (over * W.scale * (1 - p.tough)) ** 3) : 0; }, any = list => 1 - list.reduce((a, p) => a * (1 - chance(p)) ** ticks, 1);
    const leaks = b.parts.filter(p => p.leaks), odds = any(leaks), left = b.gauge - d, st = W.stress.findLast(s => d >= s.below), say = x => x === 0 ? 'None' : pct(x);
    return facts([['Hull', left < 0 ? `Fails after ${W.crush_seconds} s` : `${fmt(left)} m left`, `Limit ${b.gauge} m on your gauge`], ['Pressure outside', `${fmt(1 + d * W.per_m, 1)} atm`], ['Chance of a leak', say(odds), odds ? `in ${fmt(m)} minutes, one or more` : `Starts at about ${b.leaks_from} m`], ['Stress', !st ? 'No effect' : st.times > 1 ? `Grows ×${st.times}` : 'Grows', st && st.times > 1 ? 'compared with 25 to 100 m' : '']])
      + table(['Depth charge', 'In use from', 'Reaches', 'At this depth'], W.charges.map(c => [c.name, c.date.slice(0, 4), `${c.to} m`, d <= c.to ? 'Can hurt you' : 'Out of reach']))
      + (odds ? table(['Part', 'Chance to break in that time'], [...new Set(b.parts.map(p => p.name))].map(n => { const l = b.parts.filter(p => p.name === n); return [l.length > 1 ? `${n} (${l.length})` : n, say(any(l))]; })) : '');
  },
  flooding() {
    const W = D.flood, b = by(W.boats, F.boat.value), q = new URLSearchParams(location.search);
    if (form.dataset.of !== b.id) { const old = F.room.value || q.get('room'); F.room.replaceChildren(...b.rooms.map(r => new Option(r.name, r.id))); if (b.rooms.some(r => r.id === old)) F.room.value = old; form.dataset.of = b.id; }
    const R = by(b.rooms, F.room.value), d = num('depth'), small = num('small') ?? 0, big = num('big') ?? 0, engineer = F.who.value === 'engineer'; for (const k of ['handyman', 'survival']) F[k].parentElement.hidden = !engineer;
    if (d === null || !(small + big)) return '<p class="note">Fill in the depth and at least one leak.</p>';
    const size = small * W.small + big * W.big, k = W.open * W.damage[+F.damage.value] * (F.plugged.checked ? W.plugged : 1) * size, flow = (deep, air) => Math.max(0, 1 + deep * W.per_m + W.extra - air) * k * 1000, pump = deep => F.pump.checked && R.pump ? W.pump * R.pump * Math.max(0, 1 - deep / R.pump_to) : 0;
    const most = R.m3 * (1 - 1 / (1 + d * W.per_m)); let w = 0, half = Infinity, end = Infinity, t = 0; const DT = 1, LONG = 6 * 3600;
    const step = () => { const air = R.m3 / (R.m3 - w); w = Math.min(most, Math.max(0, w + (flow(d, air) - pump(d)) * DT / 1000)); t += DT; };
    const speed = W[F.who.value] * (engineer && F.handyman.checked ? W.handyman : 1) * (engineer && F.survival.checked ? W.survival : 1) * (F.alarm.checked ? W.alarm : 1), fix = W.repair / speed; let wet = null;
    while (t < LONG) { step(); if (wet === null && t >= fix) wet = w; if (half === Infinity && w >= R.m3 / 2) half = t; if (end === Infinity && w >= most * .98) end = t; }
    const into = flow(d, 1), out = pump(d); let hold = null; if (F.pump.checked && R.pump) { let a = 0, z = R.pump_to; for (let i = 0; i < 40; i++) { const x = (a + z) / 2; pump(x) >= flow(x, 1) ? a = x : z = x; } hold = pump(0) >= flow(0, 1) ? a : 0; }
    const say = s => s === Infinity ? 'Never' : s < 3600 ? clock(s) : time(s / 3600);
    return facts([['Water coming in', `${fmt(into * 60)} l/min`, small + big > 1 ? `from ${small + big} leaks together` : ''], ['Pump takes out', `${fmt(out * 60)} l/min`, !R.pump ? 'Not connected to this compartment' : F.pump.checked && !out ? `Stops at ${fmt(R.pump_to)} m` : ''], hold === null ? null : ['Pump keeps up down to', hold ? `${fmt(hold)} m` : 'No depth'], out >= into ? ['Water level', 'Stays dry', 'The pump keeps up'] : ['Half full in', say(half)], out >= into ? null : ['Stops filling in', say(end), end === Infinity ? '' : `${fmt(most / R.m3 * 100)}% full, the rest is squeezed air`], ['One repair takes', clock(fix), out >= into ? '' : `${fmt(wet * 1000)} l come in meanwhile`], small + big > 1 ? ['All repairs, one person', clock(fix * (small + big)), `${small + big} replacement parts`] : null]);
  },
  loadout() {
    const L = D.loadout, b = by(L.boats, F.boat.value), e = +F.economy.value, off = F.merchant.checked ? 1 - L.merchant : 1, buy = p => Math.ceil(p[e] * off), sell = p => Math.ceil(p[e] * L.sell), root = form.dataset.root;
    const q = new URLSearchParams(location.search), fresh = form.dataset.of !== b.id, rows = []; let cost = 0, hours = 0; const wait = [];
    const project = x => { if (x.project && !wait.includes(x.project)) wait.push(x.project); };
    for (const [key, kind] of L.kinds) {
      const s = b.slots.find(x => x.kind === kind), box = form.querySelector(`[data-kind="${kind}"]`), now = F[`${key}-now`], to = F[key]; box.hidden = !s; if (!s) continue;
      if (fresh) {
        const old = to.value || q.get(key), was = now.value || q.get(`${key}-now`), names = s.options.map(o => new Option(o.name, o.id));
        now.replaceChildren(...(s.standard ? [] : [new Option('Nothing', '')]), ...names.map(o => o.cloneNode(true))); to.replaceChildren(new Option('Keep it', ''), ...names);
        now.value = !form.dataset.of && s.options.some(o => o.id === was) ? was : s.standard ?? ''; to.value = s.options.some(o => o.id === old) ? old : '';
      }
      const a = by(s.options, now.value), n = by(s.options, to.value); if (!n || n === a) continue;
      const back = a ? sell(a.price) : 0, h = Math.max(n.price[0], L.install_from) * L.install_seconds / 3600; cost += buy(n.price) - back; hours += h; project(n);
      rows.push([`<a href="${root}upgrades/${n.id}/">${n.name}</a>`, fmt(buy(n.price)), back ? fmt(back) : '', fmt(buy(n.price) - back), time(h)]);
    }
    form.dataset.of = b.id;
    let count = 0, kg = 0; const load = [];
    for (const t of L.torpedoes) { const n = num(`t-${t.id}`) ?? 0; if (!n) continue; count += n; kg += n * t.mass; cost += n * buy(t.price); project(t); load.push([`<a href="${root}torpedoes/${t.id}/">${t.name}</a>`, n, fmt(n * buy(t.price)), `${fmt(n * t.mass / 1000, 1)} t`]); }
    if (!rows.length && !count) return '<p class="note">Pick upgrades and torpedoes to see what they cost.</p>';
    const loading = count * L.load_hours, dates = wait.map(id => [id, ...L.dates[id]]).sort((x, y) => x[2] < y[2] ? -1 : 1);
    return facts([cost < 0 ? ['You get back', fmt(-cost)] : ['Cost', fmt(cost)], ['Time in port', time(Math.max(hours, loading)), hours && loading ? 'Fitting and loading run side by side' : ''], ['Torpedoes', `${count} of ${b.torpedoes}`, count > b.torpedoes ? `${count - b.torpedoes} too many` : count ? `${fmt(kg / 1000, 1)} t` : '']])
      + (rows.length ? table(['Upgrade', 'Price', 'Old one gives back', 'You pay', 'Time to fit'], rows) : '') + (load.length ? table(['Torpedo', 'Number', 'Cost', 'Weight'], load) : '')
      + (dates.length ? table(['Project needed', 'Its date'], dates.map(([id, n, d]) => [`<a href="${root}headquarters/${id}/">${n}</a>`, new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })])) : '');
  },
  compare() {
    const kind = F.kind.value, K = D.compare[kind], q = new URLSearchParams(location.search), root = form.dataset.root, taken = [];
    ['a', 'b', 'c', 'd'].forEach((n, i) => {
      const s = F[n]; if (s.dataset.of === kind) return; const ask = q.get(n);
      s.replaceChildren(...(i > 1 ? [new Option('None', '')] : []), ...K.items.map(x => new Option(x.name, x.id)));
      s.value = K.items.some(x => x.id === ask) ? ask : i > 1 ? '' : K.items.find(x => !taken.includes(x.id) && x.id !== q.get('b')).id; taken.push(s.value); s.dataset.of = kind;
    });
    const picked = ['a', 'b', 'c', 'd'].map(n => by(K.items, F[n].value)).filter(Boolean), say = (v, u) => v === null || v === '' ? '' : typeof v === 'number' ? `${fmt(v, 2)}${u ? (u === '%' || u === '°' ? '' : ' ') + u : ''}` : `${v}${u ? ` ${u}` : ''}`;
    const rows = K.rows.map(([k, u], i) => [k, picked.map(x => say(x.v[i], u))]).filter(r => r[1].some(Boolean));
    return `<div class="scroll"><table class="data versus"><thead><tr><th></th>${picked.map(x => `<th>${x.pic ? `<img src="${root}assets/img/renders/${x.pic}.webp" alt="" loading="lazy">` : ''}<a href="${root}${K.at}/${x.id}/">${x.name}</a></th>`).join('')}</tr></thead><tbody>${rows.map(([k, v]) => `<tr${v.every(x => x === v[0]) ? ' class="same"' : ''}><th scope="row">${k}</th>${v.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  },
  intercept() {
    const d = num('distance'), v = (num('speed') ?? 0) * 1.852, s = (num('own') ?? 0) * 1.852, b = num('bearing'), c = num('course');
    if (d === null || b === null || c === null) return '<p class="note">Fill in the bearing, distance and course.</p>';
    const P = [d * Math.sin(b * rad), d * Math.cos(b * rad)], V = [v * Math.sin(c * rad), v * Math.cos(c * rad)], A = v * v - s * s, B = 2 * (P[0] * V[0] + P[1] * V[1]), bow = Math.acos(Math.max(-1, Math.min(1, -(B / 2) / (d * v || 1)))) / rad;
    const roots = Math.abs(A) < 1e-9 ? [-d * d / B] : B * B < 4 * A * d * d ? [] : [-1, 1].map(k => (-B + k * Math.sqrt(B * B - 4 * A * d * d)) / (2 * A)), t = Math.min(...roots.filter(x => x > 0 && Number.isFinite(x)));
    const slowest = v ? (bow < 90 ? v * Math.sin(bow * rad) : v) : 0;
    if (!Number.isFinite(t)) return facts([['Meeting', 'Not possible', 'It is too fast at this angle'], ['Slowest speed that works', `${bow < 90 ? '' : 'over '}${fmt(slowest / 1.852, 1)} knots`]]);
    const M = [P[0] + V[0] * t, P[1] + V[1] * t], steer = (Math.atan2(M[0], M[1]) / rad + 360) % 360;
    return facts([['Steer', `${fmt(steer) % 360}°`], ['Meet in', time(t)], ['You travel', `${fmt(s * t, 1)} km`], ['Target travels', `${fmt(v * t, 1)} km`], ['Slowest speed that works', bow < 90 || !v ? `${fmt(slowest / 1.852, 1)} knots` : `over ${fmt(slowest / 1.852, 1)} knots`]]) + meeting(P, M, c, steer);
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

// Food the whole crew eats in a day.
function eaten(crew, kinds, cook) { return D.food.a_day * crew * (cook ? Math.sqrt(kinds) : D.food.no_cook); }
// The meeting from above, north up.
function meeting(P, M, course, steer) {
  const pts = [[0, 0], P, M].map(([x, y]) => [x, -y]), xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), mid = [(Math.max(...xs) + Math.min(...xs)) / 2, (Math.max(...ys) + Math.min(...ys)) / 2];
  const k = 1 / Math.max((Math.max(...xs) - Math.min(...xs)) / 320, (Math.max(...ys) - Math.min(...ys)) / 250, 1e-9), [u, t, m] = pts.map(p => [200 + (p[0] - mid[0]) * k, 165 + (p[1] - mid[1]) * k]);
  const l = (p, q, cls) => `<line class="${cls}" x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}"/>`, hull = (p, r, cls) => `<path class="${cls}" d="M0-15C5-8 5 6 3 15H-3C-5 6-5-8 0-15Z" transform="translate(${p.map(n => n.toFixed(1))})rotate(${r.toFixed(1)})"/>`;
  return `<figure class="shot"><svg viewBox="0 0 400 330" role="img" aria-label="The meeting from above, north up: steer ${fmt(steer)} degrees">${l(u, t, 'look')}${l(t, m, 'course')}${l(u, m, 'track')}${hull(t, course, 'target')}${hull(m, course, 'target later')}${hull(u, steer, 'us')}</svg><figcaption><span class="key look">Line to the target</span><span class="key course">Target's course</span><span class="key track">Your course</span></figcaption></figure>`;
}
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
  for (const i of F) if (i.name && !i.disabled && !i.closest('[hidden]') && !(i.type === 'checkbox' && !i.checked && !i.defaultChecked) && !(i.type === 'number' && i.value === '0' && i.defaultValue === '0')) p.set(i.name, i.type === 'checkbox' ? +i.checked : i.value);
  return `${location.pathname}?${p}`;
}
const boat = F.boat, crew = F.crew;
F.campaign?.addEventListener('change', () => { F.start.value = by(D.projects.starts, F.campaign.value).date; });
boat?.addEventListener('change', () => { if (crew) crew.value = by(D.boats, boat.value).crew; });
const level = (id, list) => { const i = document.getElementById(id); if (!i) return; const put = () => { for (const [k, v] of Object.entries(D.realism.presets[list].find(p => p.id === i.value)?.set ?? {})) F[k].value = v; }; i.addEventListener('change', put); if (!location.search) put(); };
level('simulation', 'simulation'); level('crew-level', 'crew');
read();
if (F.campaign && !new URLSearchParams(location.search).has('start')) F.start.value = by(D.projects.starts, F.campaign.value).date;
if (crew && !new URLSearchParams(location.search).has('crew')) crew.value = by(D.boats, boat.value).crew;
run();
let wait;
form.addEventListener('input', () => { run(); clearTimeout(wait); wait = setTimeout(() => history.replaceState(null, '', address()), 300); });
const share = document.getElementById('share'); share.parentElement.hidden = !navigator.clipboard;
share.addEventListener('click', () => navigator.clipboard.writeText(new URL(address(), location.href).href).then(() => { share.textContent = 'Copied'; setTimeout(() => share.textContent = 'Copy link to this result', 1500); }, () => {}));
