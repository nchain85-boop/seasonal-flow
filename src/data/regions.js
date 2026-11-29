// Regions. The Solar Term stays the same everywhere; these settings adapt the
// practical layer: names, availability, alternatives, measurements and the
// nutrient reference values used for "% of daily reference".

export const REGIONS = {
  cn: {
    flag: '🇨🇳', name: { en: 'China', zh: '中国' },
    units: 'metric',
    reference: { en: 'China NRV (GB 28050)', zh: '中国营养素参考值（GB 28050）' },
  },
  uk: {
    flag: '🇬🇧', name: { en: 'United Kingdom', zh: '英国' },
    units: 'metric',
    reference: { en: 'UK Reference Intake', zh: '英国参考摄入量（RI）' },
  },
  us: {
    flag: '🇺🇸', name: { en: 'United States', zh: '美国' },
    units: 'us',
    reference: { en: 'US Daily Value', zh: '美国每日参考值（DV）' },
  },
};

export const REGION_IDS = Object.keys(REGIONS);

// Daily reference values for adults, per region.
// cn: GB 28050-2011 NRV · uk: Regulation (EU) 1169/2011 Annex XIII as retained
// in UK law (fibre: SACN 2015 recommendation of 30 g) · us: FDA Daily Values (2016 rule).
export const REFERENCE_VALUES = {
  fibre:     { unit: 'g',  cn: 25,   uk: 30,   us: 28 },
  vitaminC:  { unit: 'mg', cn: 100,  uk: 80,   us: 90 },
  vitaminA:  { unit: 'µg', cn: 800,  uk: 800,  us: 900 },
  vitaminK:  { unit: 'µg', cn: 80,   uk: 75,   us: 120 },
  folate:    { unit: 'µg', cn: 400,  uk: 200,  us: 400 },
  potassium: { unit: 'mg', cn: 2000, uk: 2000, us: 4700 },
  calcium:   { unit: 'mg', cn: 800,  uk: 800,  us: 1300 },
  iron:      { unit: 'mg', cn: 15,   uk: 14,   us: 18 },
  magnesium: { unit: 'mg', cn: 300,  uk: 375,  us: 420 },
};

export const NUTRIENT_NAMES = {
  kcal: { en: 'Energy', zh: '能量' },
  protein: { en: 'Protein', zh: '蛋白质' },
  carb: { en: 'Carbohydrate', zh: '碳水化合物' },
  sugars: { en: 'of which sugars', zh: '其中糖' },
  fat: { en: 'Fat', zh: '脂肪' },
  fibre: { en: 'Fibre', zh: '膳食纤维' },
  water: { en: 'Water', zh: '水分' },
  vitaminC: { en: 'Vitamin C', zh: '维生素C' },
  vitaminA: { en: 'Vitamin A (RAE)', zh: '维生素A（视黄醇活性当量）' },
  vitaminK: { en: 'Vitamin K', zh: '维生素K' },
  folate: { en: 'Folate', zh: '叶酸' },
  potassium: { en: 'Potassium', zh: '钾' },
  calcium: { en: 'Calcium', zh: '钙' },
  iron: { en: 'Iron', zh: '铁' },
  magnesium: { en: 'Magnesium', zh: '镁' },
  ala: { en: 'Omega-3 (ALA)', zh: 'ω-3脂肪酸（α-亚麻酸）' },
};
