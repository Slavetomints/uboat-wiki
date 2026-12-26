const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const { index: indexUrl, base } = document.currentScript.dataset;

// search
const q = $('#q'), hits = $('#hits');
let index, loading, failed = false, at = -1;
const load = () => loading ??= fetch(indexUrl)
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(data => {
    failed = false;
    for (const x of data) { x.names = [x.t, ...(x.a ?? [])].map(plain); x.words = x.names.flatMap(n => n.split(' ')); x.text = plain(x.d ?? ''); }
    index = data;
  }, () => { loading = null; failed = true; });
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

// letters to change to get from a to b, or Infinity past the limit. A swap of two neighbours counts as one.
function typos(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return Infinity;
  let before = [], row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
    }
    before = row; row = next;
  }
  return row[b.length] <= limit ? row[b.length] : Infinity;
}
function wordScore(x, w) {
  const limit = w.length > 6 ? 2 : w.length > 3 ? 1 : 0;
  let best = 0;
  for (const y of x.words) {
    if (y === w) return 100;
    if (y.startsWith(w)) best = Math.max(best, 80);
    else if (w.length > 2 && y.includes(w)) best = Math.max(best, 50);
    else if (limit && best < 40) {
      const n = Math.min(typos(w, y, limit), typos(w, y.slice(0, w.length), limit));
      if (n <= limit) best = Math.max(best, 40 - 10 * n);
    }
  }
  return best || (w.length > 2 && ` ${x.text}`.includes(` ${w}`) ? 10 : 0);
}
function find(text) {
  const want = plain(text), words = want.split(' ');
  if (!want) return [];
  return index.map(x => {
    const each = words.map(w => wordScore(x, w));
    if (each.includes(0)) return [0, x];
    const whole = x.names[0] === want ? 300 : x.names.includes(want) ? 200 : x.names[0].startsWith(want) ? 100 : 0;
    return [whole + each.reduce((a, b) => a + b) / each.length, x];
  }).filter(r => r[0]).sort((a, b) => b[0] - a[0] || a[1].t.length - b[1].t.length).map(r => r[1]);
}

const resultsUrl = text => `${base}search/#q=${encodeURIComponent(text)}`;
const options = () => $$('[role=option]', hits);
function mark(i) {
  const all = options();
  at = all.length ? (i + all.length) % all.length : -1;
  all.forEach((o, n) => o.setAttribute('aria-selected', n === at));
  if (at < 0) q.removeAttribute('aria-activedescendant'); else { q.setAttribute('aria-activedescendant', all[at].id); all[at].scrollIntoView({ block: 'nearest' }); }
}
function closeHits() { hits.hidden = true; at = -1; q.setAttribute('aria-expanded', 'false'); q.removeAttribute('aria-activedescendant'); }
function row(url, text, kind, i) {
  const li = document.createElement('li'), a = document.createElement('a');
  li.id = `hit${i}`; li.setAttribute('role', 'option'); li.setAttribute('aria-selected', 'false');
  a.href = url; a.tabIndex = -1; a.append(text);
  if (kind) { const k = document.createElement('small'); k.textContent = kind; a.append(k); }
  li.append(a); return li;
}
function showHits() {
  const v = q.value.trim();
  if (!v || (!index && !failed)) return closeHits();
  const found = index ? find(v) : [];
  const rows = found.slice(0, 8).map((x, i) => row(x.u, x.t, x.k, i));
  if (found.length > 8) rows.push(row(resultsUrl(v), `All ${found.length} results`, '', 8));
  if (!rows.length) { const li = document.createElement('li'), p = document.createElement('p'); p.textContent = index ? 'No match.' : 'Search did not load.'; li.append(p); rows.push(li); }
  hits.replaceChildren(...rows);
  hits.hidden = false; at = -1; q.setAttribute('aria-expanded', 'true'); q.removeAttribute('aria-activedescendant');
}
const search = () => load().then(showHits);
q.addEventListener('focus', search);
q.addEventListener('input', search);
q.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
    if (hits.hidden) return;
    e.preventDefault(); mark(e.key === 'ArrowDown' ? at + 1 : at < 0 ? -1 : at - 1);
  }
  if (e.key === 'Escape') closeHits();
});
$('.search').addEventListener('submit', e => {
  e.preventDefault();
  const go = hits.hidden ? null : options()[Math.max(at, 0)];
  if (go) $('a', go).click(); else if (q.value.trim()) location.href = resultsUrl(q.value.trim());
});
document.addEventListener('click', e => { if (!e.target.closest('.search') || e.target.closest('#hits a')) closeHits(); });
$('.search').addEventListener('focusout', e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) closeHits(); });
document.addEventListener('keydown', e => {
  if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input,select,textarea,[contenteditable]') || $('dialog[open]')) return;
  e.preventDefault(); q.focus();
});

// search results page. The words stay after the # so they are never sent to a server.
const results = $('#results');
if (results) {
  const box = $('#bigq'), found = $('#found');
  const show = () => load().then(() => {
    const text = new URLSearchParams(location.hash.slice(1)).get('q') ?? '';
    if (document.activeElement !== box) box.value = text;
    const list = index && text ? find(text) : [];
    found.textContent = !index ? 'Search did not load. Reload the page to try again.' : !text ? '' : `${list.length} ${list.length === 1 ? 'result' : 'results'} for "${text}"`;
    results.replaceChildren(...list.map(x => {
      const li = document.createElement('li'), a = document.createElement('a'), k = document.createElement('small'), p = document.createElement('p');
      a.href = x.u; a.textContent = x.t; k.textContent = x.k; p.textContent = x.d ?? '';
      li.append(a, ' ', k, p); return li;
    }));
  });
  $('#bigsearch').addEventListener('submit', e => { e.preventDefault(); location.hash = `q=${encodeURIComponent(box.value.trim())}`; });
  addEventListener('hashchange', show);
  show();
}

// random page
for (const random of $$('.random')) random.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  load().then(() => {
    const pool = (index ?? []).filter(x => !x.u.includes('#') && x.u !== location.pathname && !['Site', 'Category', 'Section'].includes(x.k));
    location.href = pool.length ? pool[Math.floor(Math.random() * pool.length)].u : e.target.href;
  });
});

// copy the link of a heading
document.addEventListener('click', e => {
  const a = e.target.closest('.anchor');
  if (!a || !navigator.clipboard || e.ctrlKey || e.metaKey || e.shiftKey) return;
  navigator.clipboard.writeText(a.href).then(() => { a.classList.add('copied'); setTimeout(() => a.classList.remove('copied'), 1500); }, () => {});
});

// link previews
{
  const card = document.createElement('div');
  card.className = 'card'; card.id = 'card'; card.setAttribute('role', 'tooltip'); card.hidden = true;
  document.body.append(card);
  let link, timer;
  const close = () => { clearTimeout(timer); card.hidden = true; link?.removeAttribute('aria-describedby'); link = null; };
  const later = () => { clearTimeout(timer); timer = setTimeout(close, 250); };
  const open = a => {
    clearTimeout(timer);
    if (a === link && !card.hidden) return;
    timer = setTimeout(() => load().then(() => {
      const x = index?.find(y => y.u === a.pathname && !a.hash) ?? index?.find(y => y.u === a.pathname + a.hash);
      if (!x?.d || !(a.matches(':hover') || a === document.activeElement)) return;
      close(); link = a;
      const text = document.createElement('div'), b = document.createElement('strong');
      b.textContent = x.t; text.append(b, x.d); card.replaceChildren(text);
      if (x.i) { const img = document.createElement('img'); img.src = x.i; img.alt = ''; if (x.k === 'Ship') img.className = 'ink'; card.prepend(img); }
      card.hidden = false; a.setAttribute('aria-describedby', 'card');
      const r = a.getClientRects()[0], w = card.offsetWidth, h = card.offsetHeight;
      card.style.left = `${scrollX + Math.max(8, Math.min(r.left, document.documentElement.clientWidth - w - 8))}px`;
      card.style.top = `${scrollY + (r.bottom + h + 10 > innerHeight && r.top > h + 10 ? r.top - h - 6 : r.bottom + 6)}px`;
    }), 350);
  };
  const wanted = t => {
    const a = t.closest?.('main a[href]');
    return a && a.origin === location.origin && a.pathname !== location.pathname && !a.closest('.crumb,.fix,.tabs') && !$('img', a) ? a : null;
  };
  document.addEventListener('pointerover', e => {
    if (e.pointerType === 'touch') return;
    if (card.contains(e.target)) return clearTimeout(timer);
    const a = wanted(e.target);
    if (a) open(a); else later();
  });
  document.addEventListener('focusin', e => { const a = wanted(e.target); if (a?.matches(':focus-visible')) open(a); else close(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
}

// sortable tables, blanks always last
for (const table of $$('table.sortable')) $$('th', table).forEach((th, i) => {
  const b = document.createElement('button');
  b.append(...th.childNodes); th.append(b);
  b.addEventListener('click', () => {
    const num = th.classList.contains('n');
    const dir = th.ariaSort ? (th.ariaSort === 'ascending' ? -1 : 1) : (num ? -1 : 1);
    $$('th', table).forEach(x => x.removeAttribute('aria-sort'));
    th.setAttribute('aria-sort', dir > 0 ? 'ascending' : 'descending');
    const val = r => { const c = r.cells[i]; return (c.dataset.v ?? c.textContent).trim(); };
    const body = table.tBodies[0];
    body.append(...[...body.rows].sort((x, y) => {
      const a = val(x), z = val(y);
      if (!a || !z) return !a - !z;
      return dir * (num ? a - z : a.localeCompare(z));
    }));
  });
});

// depth gauge: the needle and the table follow the slider
for (const g of $$('.gauge')) {
  const slider = $('input', g), needle = $('.needle', g), { perDegree, start, stop } = g.dataset;
  const show = () => {
    const depth = +slider.value;
    needle.style.rotate = `${+start + Math.min(depth, +stop) / perDegree}deg`;
    $('output', g).textContent = `${depth} m`;
    for (const r of $$('[data-below]', g)) r.classList.toggle('hit', depth > +r.dataset.below);
    for (const r of $$('[data-to]', g)) r.classList.toggle('hit', depth <= +r.dataset.to);
    for (const r of $$('tr', g)) r.cells[1].textContent = r.classList.contains('hit') ? r.dataset.yes : r.dataset.no;
  };
  slider.addEventListener('input', show); show();
}
