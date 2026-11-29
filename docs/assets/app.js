// Seasonal Flow client: region preference, current-term detection, live
// dates, and the Seasonal Plate. Everything works without it; this script
// keeps the "now" accurate between builds.
import { currentTerm, occurrence, termStarts, formatRange, formatDay, sunLongitudeAt } from './astro.js';

const html = document.documentElement;
const lang = html.dataset.lang || 'en';
const store = {
  get(k) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

// ---- Region ----
function guessRegion() {
  let tz = '';
  try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { /* ignore */ }
  const nav = (navigator.language || '').toLowerCase();
  if (/^asia\/(shanghai|chongqing|harbin|urumqi)/i.test(tz) || nav === 'zh-cn' || nav === 'zh') return 'cn';
  if (tz === 'Europe/London' || nav === 'en-gb') return 'uk';
  if (/^america\//i.test(tz) || nav === 'en-us') return 'us';
  return html.dataset.region;
}
const region = store.get('sf-region') || guessRegion();
html.dataset.region = region;
const select = document.getElementById('region-select');
if (select) {
  select.value = region;
  select.addEventListener('change', () => {
    html.dataset.region = select.value;
    store.set('sf-region', select.value);
  });
}

document.querySelectorAll('[data-lang-link]').forEach((a) =>
  a.addEventListener('click', () => store.set('sf-lang', a.dataset.langLink)));

// ---- Current term ----
const now = new Date();
const cur = currentTerm(now);
const SEASON_OF = (i) => ['spring', 'summer', 'autumn', 'winter'][Math.floor(i / 6)];

if (!('fixed' in html.dataset)) html.dataset.season = SEASON_OF(cur.index);

// Reveal the block for the current term (home, wellbeing).
const blocks = [...document.querySelectorAll('[data-term-block]')];
if (blocks.length) {
  let shown = null;
  for (const el of blocks) {
    const match = el.dataset.termBlock.split(' ').map(Number).includes(cur.index);
    el.hidden = !match;
    if (match) shown = el;
  }
  // The home page ships one wheel; move it into the visible hero.
  const holder = document.querySelector('[data-wheel-holder]');
  const side = shown && shown.querySelector('.hero-side');
  if (holder && side && !side.contains(holder)) side.appendChild(holder);
}

document.querySelectorAll('.seg').forEach((seg) => {
  const i = Number(seg.dataset.seg);
  seg.classList.toggle('is-now', i === cur.index);
  if (!('fixed' in html.dataset)) seg.classList.toggle('is-active', i === cur.index);
});
const sunLon = sunLongitudeAt(now);
document.querySelectorAll('[data-sun]').forEach((g) => g.setAttribute('transform', `rotate(${(sunLon - 90).toFixed(2)} 160 160)`));

// Live dates.
document.querySelectorAll('[data-range]').forEach((el) => {
  const r = occurrence(Number(el.dataset.range), now);
  el.textContent = formatRange(r.start, r.end, lang);
});
const starts = termStarts(now.getUTCFullYear());
document.querySelectorAll('[data-start]').forEach((el) => { el.textContent = formatDay(starts[Number(el.dataset.start)], lang); });
document.querySelectorAll('[data-term-row]').forEach((el) => el.classList.toggle('is-now', Number(el.dataset.termRow) === cur.index));
document.querySelectorAll('[data-term-link]').forEach((el) => el.classList.toggle('is-now', Number(el.dataset.termLink) === cur.index));

const NAMES = ['立春', '雨水', '惊蛰', '春分', '清明', '谷雨', '立夏', '小满', '芒种', '夏至', '小暑', '大暑', '立秋', '处暑', '白露', '秋分', '寒露', '霜降', '立冬', '小雪', '大雪', '冬至', '小寒', '大寒'];
document.querySelectorAll('[data-progress]').forEach((el) => {
  const day = 86400000;
  const total = Math.round((cur.end - cur.start) / day);
  const done = Math.min(total, Math.floor((now - cur.start) / day) + 1);
  const left = Math.max(1, Math.ceil((cur.end - now) / day));
  const next = NAMES[(cur.index + 1) % 24];
  el.innerHTML = `<span class="progress-bar" style="--p:${(done / total).toFixed(3)}"></span>` +
    (lang === 'zh' ? `第${done}天 / 共${total}天 · 距${next}还有${left}天` : `Day ${done} of ${total} · ${left} day${left > 1 ? 's' : ''} until ${next}`);
});

// ---- Seasonal Plate ----
document.querySelectorAll('[data-plate]').forEach((plate) => {
  const buttons = [...plate.querySelectorAll('.plate-btn')];
  const show = (id) => {
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.getAttribute('aria-controls') === id)));
    plate.querySelectorAll('.plate-panel').forEach((p) => { p.hidden = p.id !== id; });
    plate.querySelectorAll('[data-plate-target]').forEach((s) => s.classList.toggle('is-on', s.dataset.plateTarget === id));
  };
  buttons.forEach((b) => b.addEventListener('click', () => show(b.getAttribute('aria-controls'))));
  plate.querySelectorAll('[data-plate-target]').forEach((s) => s.addEventListener('click', () => show(s.dataset.plateTarget)));
  show(buttons[0].getAttribute('aria-controls'));
});
