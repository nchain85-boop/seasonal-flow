// Solar term dates from the sun's apparent ecliptic longitude.
// Meeus, Astronomical Algorithms ch. 25 (low-precision solar position, ~0.01°,
// roughly 15 minutes in time). Works in Node and in the browser.

const RAD = Math.PI / 180;
const DELTA_T_DAYS = 69 / 86400; // TT − UT, close enough for 2000–2050

// Term index 0 = 立春 (315°), then every 15°.
export const termLongitude = (i) => (315 + 15 * i) % 360;

function sunLongitude(jdTT) {
  const T = (jdTT - 2451545) / 36525;
  const L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T;
  const M = (357.52911 + 35999.05029 * T - 0.0001537 * T * T) * RAD;
  const C =
    (1.914602 - 0.004817 * T - 0.000014 * T * T) * Math.sin(M) +
    (0.019993 - 0.000101 * T) * Math.sin(2 * M) +
    0.000289 * Math.sin(3 * M);
  const omega = (125.04 - 1934.136 * T) * RAD;
  const lambda = L0 + C - 0.00569 - 0.00478 * Math.sin(omega);
  return ((lambda % 360) + 360) % 360;
}

const jdFromDate = (d) => d.getTime() / 86400000 + 2440587.5;
const dateFromJd = (jd) => new Date((jd - 2440587.5) * 86400000);

// Moment (UTC Date) the sun reaches `lon` degrees, searching near `guess`.
function solveLongitude(lon, guess) {
  let jd = jdFromDate(guess);
  for (let k = 0; k < 20; k++) {
    let diff = lon - sunLongitude(jd + DELTA_T_DAYS);
    diff = ((diff + 540) % 360) - 180;
    const step = (diff / 360) * 365.2422;
    jd += step;
    if (Math.abs(step) < 1e-6) break;
  }
  return dateFromJd(jd);
}

// All 24 term start moments whose start falls in Gregorian `year`,
// returned in term-index order (0 = 立春 … 23 = 大寒).
export function termStarts(year) {
  const out = [];
  for (let i = 0; i < 24; i++) {
    const lon = termLongitude(i);
    // 小寒 (i=22) and 大寒 (i=23) fall in January of the same Gregorian year.
    const approxDay = i >= 22 ? 5 + (i - 22) * 15 : 34 + i * 15.2;
    const guess = new Date(Date.UTC(year, 0, 1) + approxDay * 86400000);
    out.push(solveLongitude(lon, guess));
  }
  return out;
}

// Calendar date (YYYY-MM-DD) of a moment in China Standard Time (UTC+8),
// the convention Chinese calendars use for term dates.
export function chinaDate(d) {
  const c = new Date(d.getTime() + 8 * 3600000);
  return c.toISOString().slice(0, 10);
}

// Every term start across year-1 … year+1, sorted by time.
function timeline(year) {
  const list = [];
  for (const y of [year - 1, year, year + 1]) {
    termStarts(y).forEach((start, index) => list.push({ index, start }));
  }
  return list.sort((a, b) => a.start - b.start);
}

// The term in effect at `now`, with its start and the next term's start.
export function currentTerm(now = new Date()) {
  const list = timeline(now.getUTCFullYear());
  for (let k = list.length - 2; k >= 0; k--) {
    if (list[k].start <= now) {
      return { index: list[k].index, start: list[k].start, end: list[k + 1].start };
    }
  }
}

// Start and end (next term's start) for term `index` in the cycle that
// begins in Gregorian `year`.
export function termRange(index, year) {
  const starts = termStarts(year);
  const start = starts[index];
  const list = timeline(year);
  const k = list.findIndex((e) => e.start.getTime() === start.getTime());
  return { start, end: list[k + 1].start };
}

// Apparent solar longitude (degrees) at a moment.
export function sunLongitudeAt(d) {
  return sunLongitude(jdFromDate(d) + DELTA_T_DAYS);
}

// The current or next occurrence of term `index` relative to `now`.
export function occurrence(index, now = new Date()) {
  let year = now.getUTCFullYear();
  let r = termRange(index, year);
  if (r.end <= now) r = termRange(index, year + 1);
  else {
    // A previous-year occurrence may still be running (e.g. 冬至 into January).
    const prev = termRange(index, year - 1);
    if (prev.start <= now && prev.end > now) r = prev;
  }
  return r;
}

const MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// "22 November – 6 December" / "11月22日—12月6日". End is shown as the last
// full day of the term (the day before the next term starts, China time).
export function formatRange(start, end, lang) {
  const s = chinaDate(start).split('-').map(Number);
  const e = chinaDate(new Date(end.getTime() - 86400000)).split('-').map(Number);
  if (lang === 'zh') return `${s[1]}月${s[2]}日—${e[1]}月${e[2]}日`;
  return `${s[2]} ${MONTHS_EN[s[1] - 1]} – ${e[2]} ${MONTHS_EN[e[1] - 1]}`;
}

export function formatDay(d, lang) {
  const s = chinaDate(d).split('-').map(Number);
  return lang === 'zh' ? `${s[1]}月${s[2]}日` : `${s[2]} ${MONTHS_EN[s[1] - 1]}`;
}
