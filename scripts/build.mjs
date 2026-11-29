// Builds the static site into docs/.  Run: node scripts/build.mjs
import { mkdirSync, writeFileSync, copyFileSync, rmSync, readdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import { TERMS, SEASONS, termById } from '../src/data/terms.js';
import { INGREDIENTS, PANTRY, PLATE_GROUPS, ingredientById } from '../src/data/ingredients.js';
import { RECIPES, DIETARY, DIFFICULTY, recipeById } from '../src/data/recipes.js';
import { REGIONS, REGION_IDS, REFERENCE_VALUES, NUTRIENT_NAMES } from '../src/data/regions.js';
import { LEARN, APPROACH } from '../src/data/learn.js';
import { UI, LANGS, tr } from '../src/i18n.js';
import { termLongitude, currentTerm, occurrence, termStarts, formatRange, formatDay, chinaDate } from '../src/astro.js';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const OUT = join(ROOT, 'docs');
const NOW = new Date();
const CURRENT = currentTerm(NOW);

// Load full guides for terms that have one.
const GUIDES = {};
for (const term of TERMS.filter((x) => x.guide)) {
  GUIDES[term.id] = (await import(`../src/data/guides/${term.id}.js`)).default;
}
const GUIDED = TERMS.filter((x) => GUIDES[x.id]).map((x) => termById[x.id]);

// ---------- helpers ----------
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const T = (v, lang, vars) => esc(tr(v, lang, vars));
const other = (lang) => (lang === 'en' ? 'zh' : 'en');
const htmlLang = { en: 'en', zh: 'zh-Hans' };
const defaultRegion = { en: 'uk', zh: 'cn' };

// Render one fragment per region; CSS shows the active region's.
const byRegion = (fn, tag = 'span') =>
  REGION_IDS.map((r) => `<${tag} class="rg rg-${r}">${fn(r)}</${tag}>`).join('');

// Nearest guided term at or before `index` in the cycle (falls back to any).
function nearestGuide(index) {
  for (let k = 0; k < 24; k++) {
    const id = TERMS[(index - k + 24) % 24].id;
    if (GUIDES[id]) return termById[id];
  }
}

// Months the term occupies (for "in season now" badges).
function termMonths(index) {
  const r = occurrence(index, NOW);
  const a = +chinaDate(r.start).slice(5, 7);
  const b = +chinaDate(new Date(r.end.getTime() - 86400000)).slice(5, 7);
  return a === b ? [a] : [a, b];
}

function inLocalSeason(ing, region, months) {
  return ing.availability[region].months.some((m) => months.includes(m));
}

// ---------- page shell ----------
function page({ lang, path, title, description, season, body, termId, fixed = false }) {
  const depth = path.split('/').filter(Boolean).length; // "en/terms/x/" -> 3
  const root = '../'.repeat(depth);
  const altPath = path.replace(/^(en|zh)\//, `${other(lang)}/`);
  const navItems = [
    ['', 'home'], ['ingredients/', 'nutrition'], ['recipes/', 'recipes'], ['wellbeing/', 'wellbeing'], ['terms/', 'terms'], ['learn/', 'learn'],
  ];
  const section = path.split('/')[1] || '';
  const nav = navItems.map(([p, key]) => {
    const active = (p === '' && section === '') || (p && p.startsWith(section + '/') && section);
    return `<a href="${root}${lang}/${p}"${active ? ' aria-current="page"' : ''}>${T(UI.nav[key], lang)}</a>`;
  }).join('');
  const regionOptions = REGION_IDS.map((r) => `<option value="${r}">${REGIONS[r].flag} ${T(REGIONS[r].name, lang)}</option>`).join('');
  const fullTitle = title ? `${title} · ${tr(UI.siteName, lang)}` : `${tr(UI.siteName, lang)} · ${tr(UI.siteNameAlt, lang)}`;

  return `<!doctype html>
<html lang="${htmlLang[lang]}" data-lang="${lang}" data-region="${defaultRegion[lang]}" data-season="${season}"${termId ? ` data-term="${termId}"` : ''}${fixed ? ' data-fixed' : ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description || tr(UI.tagline, lang))}">
<link rel="alternate" hreflang="${htmlLang[other(lang)]}" href="${root}${altPath}">
<link rel="icon" href="${root}assets/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,300..600&family=Inter:wght@400;500;600&family=Noto+Serif+SC:wght@400;600&display=swap">
<link rel="stylesheet" href="${root}assets/styles.css">
<script>try{var r=localStorage.getItem('sf-region');if(r)document.documentElement.dataset.region=r}catch(e){}</script>
</head>
<body>
<a class="skip" href="#main">${lang === 'zh' ? '跳到正文' : 'Skip to content'}</a>
<header class="site-header">
  <div class="bar">
    <a class="brand" href="${root}${lang}/"><span class="brand-zh" lang="zh-Hans">节气</span><span class="brand-name">${T(UI.siteName, lang)}</span></a>
    <div class="controls">
      <label class="region"><span class="sr">${T(UI.region, lang)}</span><select id="region-select" aria-label="${T(UI.region, lang)}">${regionOptions}</select></label>
      <nav class="lang" aria-label="${T(UI.language, lang)}">
        <a href="${root}zh/${path.slice(3)}" data-lang-link="zh" lang="zh-Hans"${lang === 'zh' ? ' aria-current="true"' : ''}>中文</a>
        <a href="${root}en/${path.slice(3)}" data-lang-link="en" lang="en"${lang === 'en' ? ' aria-current="true"' : ''}>English</a>
      </nav>
    </div>
  </div>
  <nav class="main-nav" aria-label="Main">${nav}</nav>
</header>
<main id="main">
${body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <p class="foot-brand"><span lang="zh-Hans">节气生活</span> · Seasonal Flow</p>
    <p>${T(UI.footerNote, lang)} <a href="${root}${lang}/approach/">${T(UI.nav.approach, lang)}</a></p>
    <p class="muted">${T(UI.draftNote, lang)}</p>
  </div>
</footer>
<script type="module" src="${root}assets/app.js"></script>
</body>
</html>`;
}

// ---------- components ----------
const link = (root, lang, p) => `${root}${lang}/${p}`;

function heroBlock(term, lang, root, { home = false, withWheel = true } = {}) {
  const r = occurrence(term.index, NOW);
  const prev = TERMS[(term.index + 23) % 24];
  const next = TERMS[(term.index + 1) % 24];
  const season = SEASONS[term.season];
  const H = home ? 'h1' : 'h1';
  return `<section class="hero" data-season="${term.season}">
  <div class="wrap hero-grid">
    <div class="hero-main">
      <p class="eyebrow">${home ? `<span class="now-dot" aria-hidden="true"></span>${T(UI.nowIn, lang)}` : `${T(season, lang)} · ${T(UI.termOf, lang, { n: term.index + 1 })}`}</p>
      <${H} class="term-title"><span class="term-zh" lang="zh-Hans">${esc(term.zh)}</span>
        <span class="term-sub"><span class="term-py">${esc(term.py)}</span><span class="term-en">${esc(lang === 'zh' ? term.en : term.en)}</span></span></${H}>
      <p class="term-dates" data-range="${term.index}">${esc(formatRange(r.start, r.end, lang))}</p>
      <p class="term-meaning">${T(term.meaning, lang)}</p>
      ${home ? `<p class="term-progress" data-progress="${term.index}"></p>` : ''}
    </div>
    <div class="hero-side">
      ${withWheel ? `<div data-wheel-holder>${wheel(lang, root, term.index, { small: true })}</div>` : ''}
    </div>
  </div>
  ${home ? '' : `<nav class="wrap term-pager" aria-label="${lang === 'zh' ? '节气导航' : 'Term navigation'}">
    <a href="${link(root, lang, `terms/${prev.id}/`)}" rel="prev"><span class="muted">← ${T(UI.previous, lang)}</span> <span lang="zh-Hans">${esc(prev.zh)}</span> ${lang === 'en' ? esc(prev.en) : ''}</a>
    <a href="${link(root, lang, `terms/${next.id}/`)}" rel="next"><span class="muted">${T(UI.next, lang)} →</span> <span lang="zh-Hans">${esc(next.zh)}</span> ${lang === 'en' ? esc(next.en) : ''}</a>
  </nav>`}
</section>`;
}

// Circular year: summer solstice at the top, clockwise. Each term spans 15°.
function wheel(lang, root, activeIndex, { small = false } = {}) {
  const C = 160, R1 = small ? 150 : 152, R0 = small ? 104 : 100;
  const pt = (deg, r) => {
    const a = ((deg - 90) - 90) * Math.PI / 180; // lon 90 at top
    return [C + r * Math.cos(a), C + r * Math.sin(a)];
  };
  const segs = TERMS.map((term, i) => {
    const lon = termLongitude(i);
    const [x1, y1] = pt(lon, R1), [x2, y2] = pt(lon + 15, R1);
    const [x3, y3] = pt(lon + 15, R0), [x4, y4] = pt(lon, R0);
    const d = `M${x1.toFixed(1)},${y1.toFixed(1)} A${R1},${R1} 0 0 1 ${x2.toFixed(1)},${y2.toFixed(1)} L${x3.toFixed(1)},${y3.toFixed(1)} A${R0},${R0} 0 0 0 ${x4.toFixed(1)},${y4.toFixed(1)}Z`;
    const [lx, ly] = pt(lon + 7.5, (R0 + R1) / 2);
    const label = `${term.zh} ${term.py} ${term.en}`;
    return `<a href="${link(root, lang, `terms/${term.id}/`)}" class="seg s-${term.season}${i === activeIndex ? ' is-active' : ''}" data-seg="${i}" aria-label="${esc(label)}"><title>${esc(label)}</title>
<path d="${d}"/><text x="${lx.toFixed(1)}" y="${ly.toFixed(1)}" lang="zh-Hans">${esc(term.zh)}</text></a>`;
  }).join('\n');
  const seasonLabels = [['summer', 0], ['autumn', 90], ['winter', 180], ['spring', 270]].map(([s, a]) => {
    const rad = (a - 90) * Math.PI / 180;
    const x = C + (R0 - 30) * Math.cos(rad), y = C + (R0 - 30) * Math.sin(rad);
    return `<text class="season-label" x="${x.toFixed(1)}" y="${y.toFixed(1)}" lang="zh-Hans">${SEASONS[s].zh}</text>`;
  }).join('');
  return `<svg class="wheel${small ? ' wheel-small' : ''}" viewBox="0 0 320 320" role="img" aria-label="${T(UI.explorerTitle, lang)}">
${segs}
${seasonLabels}
<g class="sun-marker" data-sun><circle cx="${C}" cy="${C - (R1 + 4)}" r="5"/></g>
</svg>`;
}

function focusBlock(guide, lang) {
  return `<div class="focus-grid">${guide.focus.map((f) => `<article class="focus card">
    <h3>${T(f.title, lang)}</h3><p>${T(f.body, lang)}</p>
    ${f.regional ? `<p class="regional-note">${byRegion((r) => `<span class="flag">${REGIONS[r].flag}</span> ${T(f.regional[r], lang)}`)}</p>` : ''}
  </article>`).join('')}</div>`;
}

function perspectives(guide, lang) {
  return `<div class="perspectives">
  <article class="persp persp-trad"><p class="persp-label">${T(UI.traditional, lang)}</p><p class="persp-hint">${T(UI.traditionalHint, lang)}</p><p>${T(guide.traditional, lang)}</p></article>
  <article class="persp persp-nutr"><p class="persp-label">${T(UI.nutritional, lang)}</p><p class="persp-hint">${T(UI.nutritionalHint, lang)}</p><p>${T(guide.nutritional, lang)}</p></article>
</div>`;
}

function glyph(ing, size = '') {
  return `<span class="glyph glyph-${ing.group} g${ing.zh.length} ${size}" lang="zh-Hans" aria-hidden="true">${esc(ing.zh)}</span>`;
}

function ingredientCard(ing, lang, root, months) {
  return `<a class="food-card card" href="${link(root, lang, `ingredients/${ing.id}/`)}">
  ${glyph(ing)}
  <span class="food-name"><span lang="zh-Hans" class="food-zh">${esc(ing.zh)}</span> <span class="food-py">${esc(ing.py)}</span></span>
  <span class="food-en">${byRegion((r) => T(ing.names[r], 'en'))}</span>
  ${months ? `<span class="food-badge">${byRegion((r) => inLocalSeason(ing, r, months) ? `<span class="badge badge-local">${T(UI.localSeason, lang)}</span>` : ing.availability[r].months.length === 0 ? `<span class="badge">${T(UI.importedOnly, lang)}</span>` : ing.availability[r].stored ? `<span class="badge">${T(UI.storedNote, lang)}</span>` : '')}</span>` : ''}
</a>`;
}

function foodsForTerm(termId) {
  return INGREDIENTS.filter((i) => i.terms.includes(termId));
}

let plateCounter = 0;
function plateBlock(guide, lang, root) {
  const id = `plate${++plateCounter}`;
  const groups = ['plants', 'grains', 'protein', 'fruit'];
  const C = 110, R = 96;
  let start = 0;
  const arcs = groups.map((g) => {
    const share = PLATE_GROUPS[g].share;
    const a0 = start * 2 * Math.PI - Math.PI / 2, a1 = (start + share) * 2 * Math.PI - Math.PI / 2;
    const mid = (a0 + a1) / 2;
    start += share;
    const p = (a, r) => `${(C + r * Math.cos(a)).toFixed(1)},${(C + r * Math.sin(a)).toFixed(1)}`;
    const large = share > 0.5 ? 1 : 0;
    const ix = C + R * 0.58 * Math.cos(mid), iy = C + R * 0.58 * Math.sin(mid);
    return `<g class="plate-seg pg-${g}" data-plate-target="${id}-${g}" tabindex="-1">
<path d="M${C},${C} L${p(a0, R)} A${R},${R} 0 ${large} 1 ${p(a1, R)} Z"/>
<text x="${ix.toFixed(1)}" y="${iy.toFixed(1)}">${PLATE_GROUPS[g].icon}</text></g>`;
  }).join('');
  const all = [...groups, 'hydration'];
  const buttons = all.map((g, k) => `<button type="button" class="plate-btn pb-${g}" aria-controls="${id}-${g}" aria-pressed="${k === 0}">
    <span aria-hidden="true">${PLATE_GROUPS[g].icon}</span> ${T(PLATE_GROUPS[g].name, lang)}${PLATE_GROUPS[g].share ? ` <span class="muted">${Math.round(PLATE_GROUPS[g].share * 100)}%</span>` : ''}</button>`).join('');
  const panels = all.map((g, k) => `<div class="plate-panel" id="${id}-${g}"${k ? ' hidden' : ''}>
    <h4>${PLATE_GROUPS[g].icon} ${T(PLATE_GROUPS[g].name, lang)}</h4>
    <ul class="plate-items">${guide.plate[g].map((it) => {
      if (it.ingredient) {
        const ing = ingredientById[it.ingredient];
        return `<li><a href="${link(root, lang, `ingredients/${ing.id}/`)}"><span lang="zh-Hans">${esc(ing.zh)}</span> · ${byRegion((r) => T(ing.names[r], 'en'))}</a></li>`;
      }
      return `<li>${T(it.food, lang)}</li>`;
    }).join('')}</ul>
  </div>`).join('');
  return `<div class="plate" data-plate="${id}">
  <div class="plate-visual">
    <svg viewBox="0 0 220 220" class="plate-svg" aria-hidden="true"><circle cx="${C}" cy="${C}" r="${R + 10}" class="plate-rim"/>${arcs}</svg>
    <button type="button" class="plate-glass" data-plate-target="${id}-hydration" aria-label="${T(PLATE_GROUPS.hydration.name, lang)}"><span aria-hidden="true">💧</span></button>
  </div>
  <div class="plate-info">
    <div class="plate-buttons" role="group">${buttons}</div>
    ${panels}
    <p class="muted small">${T(guide.plateNote, lang)}</p>
  </div>
</div>`;
}

function recipeCard(rec, lang, root) {
  return `<a class="recipe-card card" href="${link(root, lang, `recipes/${rec.id}/`)}">
  <span class="recipe-zh" lang="zh-Hans">${esc(rec.zh)}</span>
  <span class="recipe-en">${esc(rec.en)}</span>
  <span class="recipe-summary">${T(rec.summary, lang)}</span>
  <span class="recipe-meta">${T(UI.minutes, lang, { n: rec.prep + rec.cook })} · ${T(DIFFICULTY[rec.difficulty], lang)} · ${T(UI.serves, lang, { n: rec.servings })}</span>
</a>`;
}

function wellbeingBlock(guide, lang) {
  return `<div class="wellbeing-grid">${['move', 'rest', 'mind', 'living'].map((k) => `<article class="wb card wb-${k}">
    <h3>${T(UI[k], lang)}</h3><p class="wb-intro">${T(guide.wellbeing[k].intro, lang)}</p>
    <ul>${guide.wellbeing[k].items.map((x) => `<li>${T(x, lang)}</li>`).join('')}</ul></article>`).join('')}</div>`;
}

function cultureBlock(term, lang) {
  return `<div class="culture">
  <div class="pentads"><h3>${T(UI.pentads, lang)}</h3><ol>${term.pentads.map(([zh, en]) => `<li><span lang="zh-Hans" class="pentad-zh">${esc(zh)}</span>${lang === 'en' ? `<span class="pentad-en">${esc(en)}</span>` : ''}</li>`).join('')}</ol></div>
  <div><h3>${T(UI.customs, lang)}</h3><ul class="chips">${term.customs.map((c) => `<li>${T(c, lang)}</li>`).join('')}</ul>
  <h3>${T(UI.traditionalFoods, lang)}</h3><ul class="chips">${term.foods.map((c) => `<li>${T(c, lang)}</li>`).join('')}</ul></div>
</div>`;
}

const section = (title, inner, { cls = '', id = '', intro = '', more = '' } = {}) =>
  `<section class="block ${cls}"${id ? ` id="${id}"` : ''}><div class="wrap">
  <div class="block-head"><h2>${title}</h2>${more}</div>${intro ? `<p class="block-intro">${intro}</p>` : ''}
  ${inner}</div></section>`;

// Everything shown for a term (home and term page share this).
function termBody(term, lang, root, { home = false } = {}) {
  const guide = GUIDES[term.id];
  const parts = [heroBlock(term, lang, root, { home, withWheel: !home || term.index === CURRENT.index })];
  if (guide) {
    const months = termMonths(term.index);
    parts.push(`<section class="block lede"><div class="wrap"><p class="tagline">${T(guide.tagline, lang)}</p></div></section>`);
    parts.push(section(T(UI.eatTitle, lang), `<h3 class="sub">${T(UI.focusTitle, lang)}</h3>${focusBlock(guide, lang)}${perspectives(guide, lang)}`, { cls: 'eat' }));
    parts.push(section(T(UI.foodsTitle, lang), `<div class="food-grid">${foodsForTerm(term.id).map((i) => ingredientCard(i, lang, root, months)).join('')}</div>`,
      { more: `<a class="more" href="${link(root, lang, 'ingredients/')}">${T(UI.exploreFoods, lang)} →</a>` }));
    parts.push(section(T(UI.plateTitle, lang), plateBlock(guide, lang, root), { cls: 'plate-block', intro: T(UI.plateIntro, lang) }));
    parts.push(section(T(UI.recipesTitle, lang), `<div class="recipe-grid">${guide.recipes.map((id) => recipeCard(recipeById[id], lang, root)).join('')}</div>`,
      { more: `<a class="more" href="${link(root, lang, 'recipes/')}">${T(UI.allRecipes, lang)} →</a>` }));
    parts.push(section(T(UI.beyondTitle, lang), wellbeingBlock(guide, lang), { cls: 'beyond' }));
    parts.push(section(T(UI.understandTitle, lang), `<div class="prose"><p>${T(term.note, lang)}</p><p>${T(guide.learn, lang)}</p></div>${cultureBlock(term, lang)}${home ? `<p><a class="more" href="${link(root, lang, `terms/${term.id}/`)}">${T(UI.readTerm, lang, { term: term.zh })} →</a></p>` : ''}`, { cls: 'understand' }));
  } else {
    const g = nearestGuide(term.index);
    parts.push(section(T(UI.understandTitle, lang), `<div class="prose"><p>${T(term.note, lang)}</p></div>${cultureBlock(term, lang)}
      <div class="notice card"><p>${T(UI.guideComing, lang, { term: `${g.zh}` })}</p><p><a class="more" href="${link(root, lang, `terms/${g.id}/`)}"><span lang="zh-Hans">${esc(g.zh)}</span> · ${esc(g.en)} →</a></p></div>`, { cls: 'understand' }));
  }
  return parts.join('\n');
}

// ---------- pages ----------
const pages = [];
const add = (lang, path, opts) => pages.push({ path, html: page({ lang, path, ...opts }) });

for (const lang of LANGS) {
  const cur = termById[TERMS[CURRENT.index].id];

  // Home: render every term; the browser reveals the current one.
  {
    const root = '../';
    const blocks = TERMS.map((term) => {
      const t2 = termById[term.id];
      return `<div class="term-block" data-term-block="${term.index ?? t2.index}" data-season="${term.season}"${t2.index === cur.index ? '' : ' hidden'}>${termBody(t2, lang, root, { home: true })}</div>`;
    }).join('\n');
    add(lang, `${lang}/`, { title: '', season: cur.season, termId: cur.id, body: `<div data-home>${blocks}</div>` });
  }

  // Term pages
  for (const term of TERMS) {
    const t2 = termById[term.id];
    const root = '../../../';
    add(lang, `${lang}/terms/${term.id}/`, {
      title: `${term.zh} ${term.py} · ${term.en}`, description: tr(term.meaning, lang), season: term.season, termId: term.id, fixed: true,
      body: termBody(t2, lang, root),
    });
  }

  // Explorer + calendar
  {
    const root = '../../';
    const year = NOW.getUTCFullYear();
    const starts = termStarts(year);
    const cal = TERMS.map((term, i) => ({ term, i, start: starts[i] })).sort((a, b) => a.start - b.start);
    const seasonsList = Object.keys(SEASONS).map((s) => `<section class="season-col sc-${s}">
      <h3><span lang="zh-Hans">${SEASONS[s].zh}</span> ${lang === 'en' ? SEASONS[s].en : ''}</h3>
      <ul>${TERMS.filter((x) => x.season === s).map((term) => `<li><a href="${link(root, lang, `terms/${term.id}/`)}" data-term-link="${termById[term.id].index}">
        <span class="sl-zh" lang="zh-Hans">${esc(term.zh)}</span><span class="sl-py">${esc(term.py)}</span><span class="sl-en">${esc(term.en)}</span>${GUIDES[term.id] ? `<span class="badge">${T(UI.fullGuide, lang)}</span>` : ''}</a></li>`).join('')}</ul></section>`).join('');
    const calRows = cal.map(({ term, i, start }) => `<tr data-term-row="${i}"><td class="cal-date" data-start="${i}">${esc(formatDay(start, lang))}</td><td><a href="${link(root, lang, `terms/${term.id}/`)}"><span lang="zh-Hans">${esc(term.zh)}</span></a></td><td>${esc(term.py)}</td><td>${lang === 'en' ? esc(term.en) : T(SEASONS[term.season], lang)}</td></tr>`).join('');
    add(lang, `${lang}/terms/`, {
      title: tr(UI.explorerTitle, lang), season: cur.season, termId: cur.id,
      body: `<section class="block page-head"><div class="wrap"><h1>${T(UI.explorerTitle, lang)}</h1><p class="block-intro">${T(UI.explorerIntro, lang)}</p></div></section>
<section class="block"><div class="wrap explorer">${wheel(lang, root, cur.index)}<div class="season-cols">${seasonsList}</div></div></section>
${section(`<span data-cal-year>${T(UI.calendarTitle, lang, { year })}</span>`, `<div class="table-wrap"><table class="calendar"><tbody>${calRows}</tbody></table></div><p class="muted small">${T(UI.calendarNote, lang)}</p>`)}`,
    });
  }

  // Ingredients index
  {
    const root = '../../';
    const groups = Object.keys(PLATE_GROUPS).filter((g) => INGREDIENTS.some((i) => i.group === g));
    add(lang, `${lang}/ingredients/`, {
      title: tr(UI.nav.ingredients, lang), season: cur.season, termId: cur.id,
      body: `<section class="block page-head"><div class="wrap"><h1>${T(UI.foodsTitle, lang)}</h1><p class="block-intro">${T(UI.ingredientsIntro, lang)}</p></div></section>
${groups.map((g) => section(`${PLATE_GROUPS[g].icon} ${T(PLATE_GROUPS[g].name, lang)}`, `<div class="food-grid">${INGREDIENTS.filter((i) => i.group === g).map((i) => ingredientCard(i, lang, root, termMonths(cur.index))).join('')}</div>`)).join('')}`,
    });
  }

  // Ingredient pages
  for (const ing of INGREDIENTS) {
    const root = '../../../';
    const n = ing.nutrition;
    const months = UI.months[lang];
    const seasonBars = REGION_IDS.map((r) => {
      const a = ing.availability[r];
      return `<div class="avail-row ar-${r}"><span class="avail-region">${REGIONS[r].flag} ${T(REGIONS[r].name, lang)}</span>
        <span class="avail-bar">${months.map((m, k) => `<span class="m${a.months.includes(k + 1) ? ' on' : ''}" title="${esc(m)}">${esc(lang === 'zh' ? String(k + 1) : m[0])}</span>`).join('')}</span>
        <span class="avail-note">${T(a.note, lang)}</span></div>`;
    }).join('');
    const macro = ['kcal', 'protein', 'carb', 'sugars', 'fat', 'fibre', 'water'].filter((k) => n.per100g[k] != null).map((k) =>
      `<tr${k === 'sugars' ? ' class="indent"' : ''}><th>${T(NUTRIENT_NAMES[k], lang)}</th><td>${k === 'kcal' ? `${n.per100g.kcal} kcal / ${Math.round(n.per100g.kcal * 4.184)} kJ` : `${n.per100g[k]} g`}</td>${k === 'fibre' ? `<td>${byRegion((r) => `${Math.round(n.per100g.fibre / REFERENCE_VALUES.fibre[r] * 100)}%`)}</td>` : '<td></td>'}</tr>`).join('');
    const micro = Object.entries(n.micro).map(([k, v]) => {
      const ref = REFERENCE_VALUES[k];
      const unit = k === 'ala' ? 'g' : ref?.unit;
      return `<tr><th>${T(NUTRIENT_NAMES[k], lang)}</th><td>${v} ${unit}</td><td>${ref ? byRegion((r) => `${Math.round(v / ref[r] * 100)}%`) : '–'}</td></tr>`;
    }).join('');
    const recs = RECIPES.filter((rc) => rc.ingredients.some((x) => x.item === ing.id));
    add(lang, `${lang}/ingredients/${ing.id}/`, {
      title: `${ing.zh} · ${ing.names.us.en}`, description: tr(ing.overview, lang), season: cur.season, termId: cur.id,
      body: `<section class="block page-head ing-head"><div class="wrap ing-head-grid">${glyph(ing, 'glyph-lg')}
  <div><p class="eyebrow">${PLATE_GROUPS[ing.group].icon} ${T(PLATE_GROUPS[ing.group].name, lang)}</p>
  <h1><span lang="zh-Hans" class="ing-zh">${esc(ing.zh)}</span> <span class="ing-py">${esc(ing.py)}</span></h1>
  <p class="ing-local">${byRegion((r) => `${REGIONS[r].flag} ${T(ing.names[r], lang)}`)}</p>
  <p class="block-intro">${T(ing.overview, lang)}</p></div></div></section>
${section(T(UI.seasonality, lang), `<div class="avail">${seasonBars}</div>
  <div class="alts card"><h3>${T(UI.alternatives, lang)}</h3>${byRegion((r) => `<ul class="chips">${ing.alternatives[r].map((a) => `<li>${T(a, lang)}</li>`).join('')}</ul>`, 'div')}</div>`)}
${section(T(UI.nutrition, lang), `<div class="nutri">
  <table class="nutri-table"><caption>${T(UI.per100, lang)}</caption><thead><tr><th></th><th></th><th class="ref-head">${byRegion((r) => T(UI.ofRef, lang, { ref: tr(REGIONS[r].reference, lang) }))}</th></tr></thead>
  <tbody>${macro}</tbody><tbody class="micro"><tr><th colspan="3" class="group-head">${T(UI.keyNutrients, lang)}</th></tr>${micro}</tbody></table>
  <p class="source small"><strong>${T(UI.source, lang)}:</strong> ${esc(n.source)}${n.review === 'pending' ? ` <span class="badge badge-pending">${T(UI.pending, lang)}</span>` : ''}</p></div>`)}
${section(T(UI.uses, lang), `<ul class="chips chips-lg">${ing.uses.map((u) => `<li>${T(u, lang)}</li>`).join('')}</ul><h3 class="sub">${T(UI.prepTitle, lang)}</h3><p class="prose">${T(ing.prep, lang)}</p>`)}
${section(T(UI.cultureTitle, lang), `<article class="persp persp-trad"><p class="persp-label">${T(UI.traditional, lang)}</p><p>${T(ing.traditional, lang)}</p></article>`)}
${recs.length ? section(T(UI.inRecipes, lang), `<div class="recipe-grid">${recs.map((rc) => recipeCard(rc, lang, root)).join('')}</div>`) : ''}
${section(T(UI.inTerms, lang), `<ul class="chips chips-lg">${ing.terms.map((id) => `<li><a href="${link(root, lang, `terms/${id}/`)}"><span lang="zh-Hans">${termById[id].zh}</span> ${lang === 'en' ? esc(termById[id].en) : ''}</a></li>`).join('')}</ul>`)}`,
    });
  }

  // Recipes index
  {
    const root = '../../';
    add(lang, `${lang}/recipes/`, {
      title: tr(UI.nav.recipes, lang), season: cur.season, termId: cur.id,
      body: `<section class="block page-head"><div class="wrap"><h1>${T(UI.nav.recipes, lang)}</h1><p class="block-intro">${T(UI.recipesIntro, lang)}</p></div></section>
${section(`<span lang="zh-Hans">${esc(nearestGuide(cur.index).zh)}</span> ${lang === 'en' ? esc(nearestGuide(cur.index).en) : ''}`, `<div class="recipe-grid">${RECIPES.map((rc) => recipeCard(rc, lang, root)).join('')}</div>`)}`,
    });
  }

  // Recipe pages
  for (const rec of RECIPES) {
    const root = '../../../';
    add(lang, `${lang}/recipes/${rec.id}/`, {
      title: `${rec.zh} · ${rec.en}`, description: tr(rec.summary, lang), season: cur.season, termId: cur.id,
      body: recipePage(rec, lang, root),
    });
  }

  // Wellbeing: current term's guide (or nearest)
  {
    const root = '../../';
    const blocks = GUIDED.map((g) => {
      const covers = TERMS.map((x, i) => i).filter((i) => nearestGuide(i).id === g.id);
      return `<div class="term-block" data-term-block="${covers.join(' ')}"${covers.includes(cur.index) ? '' : ' hidden'}>
        ${section(`<span lang="zh-Hans">${esc(g.zh)}</span> ${esc(g.py)} · ${esc(g.en)}`, wellbeingBlock(GUIDES[g.id], lang))}</div>`;
    }).join('');
    add(lang, `${lang}/wellbeing/`, {
      title: tr(UI.nav.wellbeing, lang), season: cur.season, termId: cur.id,
      body: `<section class="block page-head"><div class="wrap"><h1>${T(UI.nav.wellbeing, lang)}</h1><p class="block-intro">${T(UI.wellbeingIntro, lang)}</p></div></section><div data-home>${blocks}</div>`,
    });
  }

  // Learn
  {
    const root = '../../';
    add(lang, `${lang}/learn/`, {
      title: tr(LEARN[0].title, lang), season: cur.season, termId: cur.id,
      body: `<section class="block page-head"><div class="wrap"><h1>${T(LEARN[0].title, lang)}</h1></div></section>
<section class="block"><div class="wrap learn">
<nav class="toc" aria-label="${lang === 'zh' ? '目录' : 'Contents'}"><ol>${LEARN.map((s) => `<li><a href="#${s.id}">${T(s.title, lang)}</a></li>`).join('')}</ol></nav>
<div class="prose">${LEARN.map((s, k) => `<section id="${s.id}">${k ? `<h2>${T(s.title, lang)}</h2>` : ''}${s.body.map((p) => `<p${/^春雨惊春/.test(p.zh) ? ' class="rhyme" lang="zh-Hans"' : ''}>${T(p, lang)}</p>`).join('')}</section>`).join('')}
<p><a class="more" href="${link(root, lang, 'terms/')}">${T(UI.explorerTitle, lang)} →</a></p></div></div></section>`,
    });
  }

  // Approach
  {
    add(lang, `${lang}/approach/`, {
      title: tr(UI.nav.approach, lang), season: cur.season, termId: cur.id,
      body: `<section class="block page-head"><div class="wrap"><h1>${T(UI.nav.approach, lang)}</h1></div></section>
<section class="block"><div class="wrap approach">${APPROACH.map((a) => `<article class="card"><h2>${T(a.title, lang)}</h2><p>${T(a.body, lang)}</p></article>`).join('')}</div></section>`,
    });
  }

  // 404 (served from the site root by GitHub Pages, so links are root-relative per language)
}

function fmtAmount(x, region, lang) {
  const isMl = x.ml != null;
  const v = isMl ? x.ml : x.g;
  if (v == null) return '';
  if (REGIONS[region].units === 'us') {
    if (x.spoon) return T(x.spoon, lang);
    if (isMl) {
      const cups = Math.round((v / 236.6) * 4) / 4;
      const whole = Math.floor(cups), frac = cups - whole;
      const f = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[frac] || '';
      return lang === 'zh' ? `${cups}杯（${v}毫升）` : `${whole || ''}${f} cup${cups > 1 ? 's' : ''} (${v} ml)`;
    }
    const oz = v / 28.35;
    const ozText = oz >= 16 ? `${Math.floor(oz / 16)} lb${Math.round(oz % 16) ? ` ${Math.round(oz % 16)} oz` : ''}` : `${oz < 1 ? oz.toFixed(1) : Math.round(oz)} oz`;
    return lang === 'zh' ? `${v}克（${ozText}）` : `${ozText} (${v} g)`;
  }
  const base = lang === 'zh' ? `${v}${isMl ? '毫升' : '克'}` : `${v} ${isMl ? 'ml' : 'g'}`;
  return x.spoon ? `${base} <span class="muted">(${T(x.spoon, lang)})</span>` : base;
}

function recipeNutrition(rec) {
  const sum = { kcal: 0, protein: 0, carb: 0, fat: 0, fibre: 0 };
  for (const x of rec.ingredients) {
    const grams = (x.g ?? x.ml ?? 0) * (x.edible ?? 1);
    const n = ingredientById[x.item]?.nutrition.per100g ?? PANTRY[x.item].n;
    for (const k of Object.keys(sum)) sum[k] += (grams * (n[k] || 0)) / 100;
  }
  for (const k of Object.keys(sum)) sum[k] = sum[k] / rec.servings;
  return sum;
}

function recipePage(rec, lang, root) {
  const n = recipeNutrition(rec);
  const ingList = rec.ingredients.map((x) => {
    const ing = ingredientById[x.item];
    const name = (r) => {
      if (ing) return `<a href="${link(root, lang, `ingredients/${ing.id}/`)}">${T(ing.names[r], lang)}</a>`;
      const p = PANTRY[x.item];
      return T(p.names?.[r] ?? p.name, lang);
    };
    const swap = (r) => ing && ing.availability[r].months.length === 0 && ing.alternatives[r].length
      ? `<span class="swap">${T(UI.swapIn, lang)} ${ing.alternatives[r].map((a) => T(a, lang)).join(lang === 'zh' ? '、' : ', ')}</span>` : '';
    return `<li>${byRegion((r) => `<span class="qty">${fmtAmount(x, r, lang)}</span> <span class="iname">${name(r)}</span>${x.note ? `<span class="inote">, ${T(x.note, lang)}</span>` : ''}${swap(r)}`)}</li>`;
  }).join('');
  const tags = rec.tags.map((tg) => `<li>${T(DIETARY[tg], lang)}</li>`).join('');
  const nutriRows = [['kcal', 'kcal'], ['protein', 'g'], ['carb', 'g'], ['fat', 'g'], ['fibre', 'g']]
    .map(([k, u]) => `<div><dt>${T(NUTRIENT_NAMES[k], lang)}</dt><dd>${Math.round(n[k])} ${u}</dd></div>`).join('');
  return `<section class="block page-head recipe-head"><div class="wrap">
  <p class="eyebrow">${rec.terms.map((id) => `<a href="${link(root, lang, `terms/${id}/`)}" lang="zh-Hans">${termById[id].zh}</a>`).join(' · ')}</p>
  <h1><span class="recipe-zh-lg" lang="zh-Hans">${esc(rec.zh)}</span><span class="recipe-en-lg">${esc(rec.en)}</span></h1>
  <p class="block-intro">${T(rec.summary, lang)}</p>
  <dl class="recipe-facts">
    <div><dt>${T(UI.prepTime, lang)}</dt><dd>${T(UI.minutes, lang, { n: rec.prep })}</dd></div>
    <div><dt>${T(UI.cookTime, lang)}</dt><dd>${T(UI.minutes, lang, { n: rec.cook })}</dd></div>
    <div><dt>${T(UI.difficulty, lang)}</dt><dd>${T(DIFFICULTY[rec.difficulty], lang)}</dd></div>
    <div><dt>${lang === 'zh' ? '份量' : 'Servings'}</dt><dd>${rec.servings}</dd></div>
    <div><dt>${T(UI.origin, lang)}</dt><dd>${T(rec.origin, lang)}</dd></div>
  </dl>
  <ul class="chips">${tags}</ul>
</div></section>
<section class="block"><div class="wrap recipe-body">
  <div class="recipe-ings"><h2>${T(UI.ingredientsTitle, lang)}</h2><ul class="ing-list">${ingList}</ul>
    <div class="card nutri-serving"><h3>${T(UI.perServing, lang)}</h3><dl>${nutriRows}</dl><p class="muted small">${T(UI.estimateNote, lang)}</p></div>
  </div>
  <div class="recipe-steps"><h2>${T(UI.method, lang)}</h2><ol class="steps">${rec.steps.map((s) => `<li>${T(s, lang)}</li>`).join('')}</ol>
    ${rec.tip ? `<p class="tip"><strong>${T(UI.tip, lang)}:</strong> ${T(rec.tip, lang)}</p>` : ''}
    <article class="persp persp-why"><p class="persp-label">${T(UI.why, lang)}</p><p>${T(rec.why, lang)}</p></article>
    <article class="persp persp-trad"><p class="persp-label">${T(UI.cultureTitle, lang).replace('它', '这道菜')}</p><p>${T(rec.culture, lang)}</p></article>
  </div>
</div></section>`;
}

// ---------- write ----------
rmSync(OUT, { recursive: true, force: true });
for (const p of pages) {
  const file = join(OUT, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, p.html);
}

// Root: send visitors to their language.
writeFileSync(join(OUT, 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Seasonal Flow · 节气生活</title>
<script>var l;try{l=localStorage.getItem('sf-lang')}catch(e){}if(!l)l=/^zh/i.test(navigator.language||'')?'zh':'en';location.replace(l+'/')</script>
<style>body{font-family:system-ui,sans-serif;background:#f3f2ee;color:#22302a;display:grid;place-items:center;min-height:100vh;margin:0}a{color:inherit;margin:0 .6em}</style></head>
<body><p><a href="zh/">中文</a> | <a href="en/">English</a></p></body></html>`);

writeFileSync(join(OUT, '404.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Not found · Seasonal Flow</title>
<style>body{font-family:system-ui,sans-serif;background:#f3f2ee;color:#22302a;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center}a{color:inherit}</style></head>
<body><div><p lang="zh-Hans">找不到这个页面。</p><p>This page couldn’t be found.</p><p><a id="home" href="/">节气生活 · Seasonal Flow</a></p></div><script>var s=location.pathname.split("/")[1];if(s&&location.hostname.endsWith("github.io"))document.getElementById("home").href="/"+s+"/"</script></body></html>`);

mkdirSync(join(OUT, 'assets'), { recursive: true });
for (const f of ['styles.css', 'app.js', 'astro.js']) copyFileSync(join(ROOT, 'src', f), join(OUT, 'assets', f));
if (existsSync(join(ROOT, 'src/static'))) for (const f of readdirSync(join(ROOT, 'src/static'))) copyFileSync(join(ROOT, 'src/static', f), join(OUT, 'assets', f));
writeFileSync(join(OUT, '.nojekyll'), '');

console.log(`Built ${pages.length} pages. Current term: ${TERMS[CURRENT.index].zh} ${TERMS[CURRENT.index].en}`);
