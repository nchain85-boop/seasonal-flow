# Seasonal Flow · 节气生活

A bilingual (中文 / English) seasonal nutrition and wellbeing site organised around China's 24 Solar Terms (二十四节气). Nutrition is the core; movement, rest, mind and seasonal living sit around it. It is a curated knowledge site: no chatbot, no calorie counting, no medical claims.

## How it works

- **The current term is calculated.** `src/astro.js` computes when the sun reaches each 15° of ecliptic longitude (Meeus' low-precision solar position, accurate to a few minutes). Dates are shown in China Standard Time, as Chinese calendars do. The build pre-renders the current term, and `src/app.js` re-checks it in the browser, so the homepage is always right.
- **Content is structured data**, connected by IDs:

| File | Holds |
| --- | --- |
| `src/data/terms.js` | All 24 terms: names, meaning, cultural note, the three pentads (候), customs, traditional foods. |
| `src/data/guides/<term>.js` | A term's full guide: nutritional focus, traditional vs nutritional perspective, Seasonal Plate, recipes, Move / Rest / Mind / Seasonal living. Set `guide: true` on the term to enable it. |
| `src/data/ingredients.js` | Ingredient profiles: regional names, availability by region and month, alternatives, nutrition per 100 g with its source, uses, culture. Also `PANTRY` (basics used in recipes). |
| `src/data/recipes.js` | Recipes in grams/ml; converted per region at build time. Per-serving nutrition is calculated from ingredient data. |
| `src/data/regions.js` | China / UK / US settings and daily reference values (China NRV, UK RI, US DV). |
| `src/data/learn.js` | The Learn page and Our approach page. |
| `src/i18n.js` | Interface strings in both languages. |

- **Two perspectives, always separate.** `traditional` (culture, customs, sayings) and `nutritional` (composition data, public-health guidance) are different fields and render in different, labelled panels. Never put a health claim in a `traditional` field or a cultural belief in a `nutritional` one.
- **Region is a layer, not a fork.** Each page is rendered once per language, with region-specific fragments for all three regions; CSS shows the visitor's region (`html[data-region]`). The choice is remembered in the browser.
- **Languages** live at `/en/…` and `/zh/…`; every page links to its counterpart.

## Content status

Everything is a first draft written for review. In particular:
- Nutrition figures come from USDA FoodData Central (SR Legacy) entries named in each `source` field, but were drafted without access to the database. Each has `review: 'pending'` and shows an "awaiting source check" badge until verified.
- Cultural and historical text should be checked by a native-speaking reviewer.
- Only 小雪 (Minor Snow) has a full guide so far; the other 23 terms have core profiles and say their guide is in preparation.

## Making a change

```sh
node scripts/build.mjs      # writes docs/
node scripts/serve.mjs      # preview at http://localhost:4173
```

GitHub Pages serves `docs/`. A scheduled workflow rebuilds daily so the pre-rendered term stays current.
