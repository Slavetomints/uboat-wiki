// Pointing at a station in the list marks it on the picture, and the other way round. A link with #id does the same.
(() => {
'use strict';
const all = [...document.querySelectorAll('.spot, .spots li')], mark = id => all.forEach(e => e.classList.toggle('on', e.dataset.id === id));
let kept = '';
for (const e of all) { for (const on of ['mouseenter', 'focusin']) e.addEventListener(on, () => mark(e.dataset.id)); for (const off of ['mouseleave', 'focusout']) e.addEventListener(off, () => mark(kept)); }
function jump() { kept = decodeURIComponent(location.hash.slice(1)); mark(kept); const s = document.querySelector('.spot.on'); if (!s) return; const box = s.closest('.cutaway'); box.scrollLeft = s.offsetLeft - box.clientWidth / 2; box.scrollIntoView({ block: 'center' }); }
addEventListener('hashchange', jump); if (location.hash) addEventListener('load', jump);
})();
