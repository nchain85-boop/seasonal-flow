// Ingredient library. Each ingredient keeps three kinds of knowledge apart:
//   overview / uses          – practical, neutral description
//   traditional              – Chinese food culture and seasonal associations
//                              (presented as culture, never as health claims)
//   nutrition                – composition data with its source
//
// Nutrition: values per 100 g edible portion, from USDA FoodData Central,
// SR Legacy dataset. `review: 'pending'` means the figures were drafted and
// must be checked against the cited entry before publication.
//
// Availability months are the local growing/harvest season (1 = January).
// `stored` notes produce that is stored and sold well beyond its harvest.

const t = (en, zh) => ({ en, zh });

export const PLATE_GROUPS = {
  plants: { icon: '🥬', name: t('Vegetables & plants', '蔬菜'), share: 0.4 },
  grains: { icon: '🍚', name: t('Grains & starchy foods', '谷薯类'), share: 0.25 },
  protein: { icon: '🥚', name: t('Protein', '蛋白质'), share: 0.25 },
  fruit: { icon: '🍊', name: t('Seasonal fruit', '时令水果'), share: 0.1 },
  hydration: { icon: '💧', name: t('Hydration', '饮水'), share: 0 },
};

export const INGREDIENTS = [
  {
    id: 'napa-cabbage', zh: '大白菜', py: 'dàbáicài', group: 'plants', terms: ['lidong', 'xiaoxue', 'daxue'],
    names: { cn: t('Napa cabbage', '大白菜'), uk: t('Chinese leaf', '大白菜（英国称 Chinese leaf）'), us: t('Napa cabbage', '大白菜（美国称 napa cabbage）') },
    overview: t(
      'A mild, juicy cabbage with crinkled pale leaves and crisp white ribs. It softens quickly when cooked and takes on the flavour of whatever it is cooked with.',
      '叶片淡黄卷皱、菜帮洁白爽脆，口感清甜多汁。易熟软，善于吸收汤汁与调味的滋味。'),
    traditional: t(
      'For generations, napa cabbage was the winter vegetable of northern China. Families bought it by the cartload in late autumn and stored it in cellars or stacked under quilts to last until spring. It is the base of northern pickled cabbage (酸菜) and of countless dumpling fillings.',
      '大白菜曾是中国北方的“当家冬菜”。深秋时节，家家户户成车购入，存进菜窖或码放在屋外、盖上棉被，一直吃到开春。东北酸菜和无数饺子馅都离不开它。'),
    uses: [t('Stir-fried with vinegar', '醋溜'), t('Braised in broth', '炖煮'), t('Hotpot', '火锅'), t('Dumpling filling', '饺子馅'), t('Pickled', '腌制')],
    prep: t('Keep whole heads cool and wrapped; peel off outer leaves as needed. Separate the ribs from the leaves when stir-frying, because the ribs need longer.', '整棵存放于阴凉处，用时由外向内剥叶。炒制时菜帮与菜叶分开，菜帮先下锅。'),
    nutrition: {
      source: 'USDA FoodData Central, SR Legacy 11119: Cabbage, chinese (pe-tsai), raw', review: 'pending',
      per100g: { kcal: 16, protein: 1.2, carb: 3.2, sugars: 1.4, fat: 0.2, fibre: 1.2, water: 94.4 },
      micro: { vitaminC: 27, folate: 79, vitaminK: 42.9, calcium: 77, potassium: 238 },
    },
    availability: {
      cn: { months: [10, 11, 12, 1, 2], note: t('Autumn harvest, traditionally stored through winter.', '秋季收获，传统上储存过冬。') },
      uk: { months: [7, 8, 9, 10, 11], note: t('Grown in the UK in summer and autumn; imported the rest of the year.', '英国夏秋季有本地种植，其余时间多为进口。') },
      us: { months: [10, 11, 12, 1, 2, 3], note: t('Widely available year-round; cooler months are its natural season.', '全年有售，天冷时节为其自然时令。') },
    },
    alternatives: {
      cn: [t('Round cabbage (圆白菜)', '圆白菜'), t('Bok choy', '小白菜')],
      uk: [t('Sweetheart (hispi) cabbage', '尖头甘蓝（Sweetheart）'), t('Savoy cabbage', '皱叶甘蓝（Savoy）')],
      us: [t('Savoy cabbage', '皱叶甘蓝'), t('Green cabbage', '卷心菜')],
    },
  },
  {
    id: 'daikon', zh: '白萝卜', py: 'báiluóbo', group: 'plants', terms: ['lidong', 'xiaoxue', 'daxue', 'dongzhi'],
    names: { cn: t('White radish', '白萝卜'), uk: t('Mooli (daikon)', '白萝卜（英国常称 mooli）'), us: t('Daikon', '白萝卜（美国称 daikon）') },
    overview: t(
      'A long white radish: crisp and peppery raw, mellow and almost sweet once simmered. It soaks up broth, which makes it a natural partner for slow-cooked soups.',
      '白萝卜生吃脆爽微辣，炖煮后则软糯回甘，极易吸收汤汁，是炖汤的好搭档。'),
    traditional: t(
      'A popular saying runs “eat radish in winter and ginger in summer, and you won’t need the doctor’s prescriptions” (冬吃萝卜夏吃姜，不劳医生开药方). Radish is sometimes affectionately called “little ginseng”. These are folk sayings that show how valued the vegetable is, not medical claims.',
      '民间有“冬吃萝卜夏吃姜，不劳医生开药方”的说法，萝卜也被亲切地称为“小人参”。这些俗语体现了人们对萝卜的喜爱，并非医学结论。'),
    uses: [t('Slow-simmered soups', '炖汤'), t('Braised with beef or pork', '红烧'), t('Quick pickles', '腌萝卜'), t('Grated raw', '擦丝凉拌'), t('Radish cake (萝卜糕)', '萝卜糕')],
    prep: t('Choose firm, heavy roots with smooth skin. Peel, then cut into thick chunks for soup or fine strips for salads.', '挑选坚实沉手、表皮光滑的。去皮后，炖汤切滚刀块，凉拌切细丝。'),
    nutrition: {
      source: 'USDA FoodData Central, SR Legacy 11430: Radishes, oriental, raw', review: 'pending',
      per100g: { kcal: 18, protein: 0.6, carb: 4.1, sugars: 2.5, fat: 0.1, fibre: 1.6, water: 94.6 },
      micro: { vitaminC: 22, folate: 28, potassium: 227, calcium: 27 },
    },
    availability: {
      cn: { months: [10, 11, 12, 1, 2], note: t('Peak quality after the first frosts.', '霜后品质最佳。') },
      uk: { months: [], note: t('Mostly imported; look for “mooli” in larger supermarkets and Asian grocers.', '多为进口，大型超市与亚洲超市有售，常标为 mooli。') },
      us: { months: [10, 11, 12, 1, 2, 3], note: t('Grown in California and elsewhere; cool-season crop.', '加州等地有种植，属冷季作物。') },
    },
    alternatives: {
      cn: [t('Green radish (青萝卜)', '青萝卜')],
      uk: [t('White turnip', '白芜菁'), t('Kohlrabi', '球茎甘蓝')],
      us: [t('Turnip', '芜菁'), t('Kohlrabi', '球茎甘蓝')],
    },
  },
  {
    id: 'spinach', zh: '菠菜', py: 'bōcài', group: 'plants', terms: ['xiaoxue', 'daxue', 'jingzhe'],
    names: { cn: t('Spinach', '菠菜'), uk: t('Spinach', '菠菜'), us: t('Spinach', '菠菜') },
    overview: t(
      'Tender, deep-green leaves that wilt in seconds. Chinese spinach is usually sold as whole plants with their pink roots, which are sweet and worth keeping.',
      '叶片鲜嫩深绿，入锅即软。中国菠菜常带红根整棵出售，根部清甜，不必丢弃。'),
    traditional: t(
      'Spinach that has come through the cold, sometimes called “frozen spinach” (冻菠菜), is valued in northern China for its sweetness. A common home dish is spinach blanched and dressed with garlic and sesame.',
      '北方人看重经霜的菠菜，认为格外甘甜，有“冻菠菜”之称。家常做法是焯水后以蒜泥、芝麻酱或香油拌食。'),
    uses: [t('Blanched and dressed', '焯拌'), t('Garlic stir-fry', '蒜蓉清炒'), t('In soups and noodles', '入汤下面'), t('Dumpling filling', '饺子馅')],
    prep: t('Wash well, because soil collects at the base. Blanch briefly before dressing to soften the slightly astringent edge.', '根部易藏泥沙，需仔细清洗。凉拌前略焯水，可减轻涩味。'),
    nutrition: {
      source: 'USDA FoodData Central, SR Legacy 11457: Spinach, raw', review: 'pending',
      per100g: { kcal: 23, protein: 2.9, carb: 3.6, sugars: 0.4, fat: 0.4, fibre: 2.2, water: 91.4 },
      micro: { vitaminK: 483, folate: 194, vitaminA: 469, vitaminC: 28, potassium: 558, iron: 2.7, magnesium: 79 },
    },
    availability: {
      cn: { months: [10, 11, 12, 1, 2, 3, 4], note: t('Autumn-sown spinach is harvested through winter and early spring.', '秋播菠菜可一直采收到冬季和早春。') },
      uk: { months: [4, 5, 6, 7, 8, 9, 10], note: t('Outdoor season spring to autumn; winter supply is mostly imported.', '露地种植期为春至秋季，冬季多为进口。') },
      us: { months: [3, 4, 5, 9, 10, 11], note: t('Available year-round; spring and autumn crops are the local peak.', '全年有售，春秋两季为当地旺季。') },
    },
    alternatives: {
      cn: [t('Bok choy', '小白菜'), t('Chrysanthemum greens', '茼蒿')],
      uk: [t('Chard', '甜菜叶（chard）'), t('Kale', '羽衣甘蓝')],
      us: [t('Chard', '甜菜叶'), t('Kale', '羽衣甘蓝')],
    },
  },
  {
    id: 'sweet-potato', zh: '红薯', py: 'hóngshǔ', group: 'grains', terms: ['shuangjiang', 'lidong', 'xiaoxue', 'daxue'],
    names: { cn: t('Sweet potato', '红薯'), uk: t('Sweet potato', '红薯'), us: t('Sweet potato', '红薯') },
    overview: t(
      'A sweet, starchy root that roasts to a soft, sticky interior. Orange-fleshed varieties are the most common outside China; in China, yellow- and purple-fleshed types are popular too.',
      '红薯香甜软糯，烤后流蜜。国外多见橙肉品种，国内则黄心、紫心品种也很常见。'),
    traditional: t(
      'The smell of roasted sweet potatoes from street-side drums is one of the signature scents of a Chinese winter. Sweet potatoes also became an important staple grain in leaner times.',
      '街头烤红薯的香气，是中国冬天最具代表性的味道之一。在物资匮乏的年代，红薯也曾是重要的主粮。'),
    uses: [t('Roasted whole', '整个烤制'), t('Steamed', '蒸'), t('In porridge', '煮粥'), t('Mashed', '做泥')],
    prep: t('Store somewhere cool and dark but not in the fridge. Keep the skin on for roasting, since it holds much of the fibre.', '置于阴凉避光处，不宜冷藏。烤制时保留外皮，皮中富含膳食纤维。'),
    nutrition: {
      source: 'USDA FoodData Central, SR Legacy 11507: Sweet potato, raw, unprepared', review: 'pending',
      per100g: { kcal: 86, protein: 1.6, carb: 20.1, sugars: 4.2, fat: 0.1, fibre: 3.0, water: 77.3 },
      micro: { vitaminA: 709, potassium: 337, vitaminC: 2.4, magnesium: 25 },
    },
    availability: {
      cn: { months: [9, 10, 11, 12, 1, 2], note: t('Harvested in autumn and stored through winter.', '秋季收获，可储存过冬。') },
      uk: { months: [], note: t('Imported year-round; very little is grown in the UK.', '全年进口供应，英国本地种植很少。') },
      us: { months: [9, 10, 11, 12], note: t('Harvested late summer to autumn and cured for year-round sale.', '夏末至秋季收获，经愈伤处理后全年销售。') },
    },
    alternatives: {
      cn: [t('Taro (芋头)', '芋头'), t('Pumpkin', '南瓜')],
      uk: [t('Butternut squash', '奶油南瓜'), t('Parsnip', '欧防风')],
      us: [t('Butternut squash', '奶油南瓜'), t('Acorn squash', '橡果南瓜')],
    },
  },
  {
    id: 'chestnut', zh: '板栗', py: 'bǎnlì', group: 'grains', terms: ['shuangjiang', 'lidong', 'xiaoxue'],
    names: { cn: t('Chestnut', '板栗'), uk: t('Sweet chestnut', '板栗（甜栗）'), us: t('Chestnut', '板栗') },
    overview: t(
      'Unlike most nuts, chestnuts are low in fat and mostly starch, so they cook more like a grain or root vegetable. Roasted, they are sweet and floury; braised, they turn soft and creamy.',
      '与大多数坚果不同，板栗脂肪很少、以淀粉为主，烹饪上更像谷物或根茎。炒熟后香甜粉糯，炖煮后绵软。'),
    traditional: t(
      'Sugar-roasted chestnuts (糖炒栗子), tossed in hot sand in great woks, are a classic autumn and winter street snack in northern cities. Chestnut braised chicken (板栗烧鸡) is a well-loved home dish.',
      '“糖炒栗子”在大铁锅里与热砂同炒，是北方城市秋冬经典的街头小吃。板栗烧鸡则是深受喜爱的家常菜。'),
    uses: [t('Roasted', '炒栗子'), t('Braised with chicken', '板栗烧鸡'), t('In rice or porridge', '入饭煮粥'), t('Stuffings', '做馅')],
    prep: t('Score the shell before roasting to stop it bursting. For cooking, peeled vacuum-packed chestnuts save a lot of time.', '烤之前先在壳上划口，以防爆裂。做菜可直接用去壳真空包装栗仁，省时省力。'),
    nutrition: {
      source: 'USDA FoodData Central, SR Legacy 12098: Nuts, chestnuts, european, roasted (closest available entry; Chinese chestnuts are broadly similar)', review: 'pending',
      per100g: { kcal: 245, protein: 3.2, carb: 53.0, sugars: 10.6, fat: 2.2, fibre: 5.1, water: 40.5 },
      micro: { vitaminC: 26, potassium: 592, folate: 70, magnesium: 33 },
    },
    availability: {
      cn: { months: [9, 10, 11, 12], note: t('Fresh from early autumn; Hebei chestnuts are especially well known.', '初秋上市，河北板栗尤为有名。') },
      uk: { months: [10, 11, 12], note: t('Fresh European chestnuts in autumn; cooked vacuum packs year-round.', '秋季有新鲜欧洲栗，真空熟栗仁全年有售。') },
      us: { months: [10, 11, 12], note: t('Fresh mostly in autumn, much of it imported; cooked packs year-round.', '新鲜栗子主要在秋季上市，多为进口；熟栗仁全年可购。') },
    },
    alternatives: {
      cn: [t('Taro', '芋头')],
      uk: [t('Cooked vacuum-packed chestnuts', '真空熟栗仁'), t('Cubed butternut squash', '奶油南瓜块')],
      us: [t('Cooked vacuum-packed chestnuts', '真空熟栗仁'), t('Cubed butternut squash', '奶油南瓜块')],
    },
  },
  {
    id: 'lotus-root', zh: '莲藕', py: 'lián’ǒu', group: 'plants', terms: ['bailu', 'qiufen', 'lidong', 'xiaoxue'],
    names: { cn: t('Lotus root', '莲藕'), uk: t('Lotus root', '莲藕'), us: t('Lotus root', '莲藕') },
    overview: t(
      'The rhizome of the lotus plant, with a lace-like pattern of air channels. It is crisp when quickly cooked and turns starchy and tender when simmered for a long time.',
      '莲藕是莲的地下茎，切面孔洞如花。快炒爽脆，久炖则粉糯。'),
    traditional: t(
      'In Hubei, lotus root and pork rib soup (莲藕排骨汤) is a defining winter dish. A saying holds that the root is crisp in summer and floury in winter, so cooks match the variety to the dish.',
      '在湖北，莲藕排骨汤是冬天的代表菜。人们常说藕有“脆藕”与“粉藕”之分：脆的宜炒宜拌，粉的宜炖汤。'),
    uses: [t('Slow-cooked soups', '炖汤'), t('Stir-fried slices', '清炒藕片'), t('Stuffed with sticky rice', '桂花糯米藕'), t('Cold dressed', '凉拌')],
    prep: t('Choose sections with both ends sealed so the inside stays clean. Peel the root, then soak cut slices in water so they don’t brown.', '挑选两端完整未破的藕节，内部更干净。去皮切片后泡在清水中，防止氧化变色。'),
    nutrition: {
      source: 'USDA FoodData Central, SR Legacy 11270: Lotus root, raw', review: 'pending',
      per100g: { kcal: 74, protein: 2.6, carb: 17.2, fat: 0.1, fibre: 4.9, water: 79.1 },
      micro: { vitaminC: 44, potassium: 556, folate: 13, magnesium: 23 },
    },
    availability: {
      cn: { months: [9, 10, 11, 12, 1, 2], note: t('Harvested from autumn through winter.', '秋冬采收。') },
      uk: { months: [], note: t('Imported; fresh and vacuum-packed at Chinese and Asian grocers.', '依靠进口，中国或亚洲超市有新鲜和真空包装产品。') },
      us: { months: [], note: t('Mostly imported; found at Asian grocers.', '多为进口，亚洲超市有售。') },
    },
    alternatives: {
      cn: [t('Water chestnut (荸荠)', '荸荠')],
      uk: [t('Parsnip (in soups)', '欧防风（炖汤）'), t('Canned water chestnuts (for crunch)', '罐装荸荠（取其爽脆）')],
      us: [t('Jicama (for crunch)', '豆薯（取其爽脆）'), t('Parsnip (in soups)', '欧防风（炖汤）')],
    },
  },
  {
    id: 'walnut', zh: '核桃', py: 'hétao', group: 'protein', terms: ['bailu', 'hanlu', 'xiaoxue', 'dongzhi'],
    names: { cn: t('Walnut', '核桃'), uk: t('Walnut', '核桃'), us: t('Walnut', '核桃') },
    overview: t(
      'Rich, slightly bitter nuts harvested in early autumn. They are high in fat, much of it polyunsaturated, including the plant omega-3 fat ALA.',
      '核桃初秋采收，香浓微苦，脂肪含量高，其中多为多不饱和脂肪，包括植物来源的ω-3脂肪酸（α-亚麻酸）。'),
    traditional: t(
      'Walnuts are a common winter snack and ingredient in sweet soups such as walnut paste (核桃露). Their brain-like shape gave rise to a folk association with the mind, which is a cultural belief rather than a nutritional finding.',
      '核桃是冬季常见的零食，也常用于核桃露等甜品。因外形似脑，民间有“以形补形”之说，这只是一种文化观念，并非营养学结论。'),
    uses: [t('A handful as a snack', '直接食用'), t('Toasted over porridge', '烤香后撒在粥上'), t('Sweet walnut soup', '核桃露'), t('Stir-fried with greens', '与蔬菜同炒')],
    prep: t('Their oils go rancid with warmth and light, so keep shelled walnuts in an airtight jar in the fridge or freezer.', '核桃油脂遇热和光易酸败，去壳后宜密封冷藏或冷冻。'),
    nutrition: {
      source: 'USDA FoodData Central, SR Legacy 12155: Nuts, walnuts, english', review: 'pending',
      per100g: { kcal: 654, protein: 15.2, carb: 13.7, sugars: 2.6, fat: 65.2, fibre: 6.7, water: 4.1 },
      micro: { ala: 9.1, magnesium: 158, potassium: 441, folate: 98, iron: 2.9 },
    },
    availability: {
      cn: { months: [9, 10], stored: true, note: t('Harvested in early autumn and kept for the year.', '初秋采收，可储存全年。') },
      uk: { months: [9, 10], stored: true, note: t('British “wet” (fresh) walnuts briefly in autumn; dried year-round.', '秋季短暂有英国鲜核桃，干核桃全年有售。') },
      us: { months: [9, 10, 11], stored: true, note: t('California harvest in autumn; sold year-round.', '加州秋季采收，全年销售。') },
    },
    alternatives: {
      cn: [t('Peanuts', '花生'), t('Black sesame', '黑芝麻')],
      uk: [t('Hazelnuts', '榛子')],
      us: [t('Pecans', '碧根果')],
    },
  },
  {
    id: 'mandarin', zh: '橘子', py: 'júzi', group: 'fruit', terms: ['lidong', 'xiaoxue', 'daxue', 'dongzhi', 'xiaohan'],
    names: { cn: t('Mandarin orange', '橘子'), uk: t('Satsuma / clementine', '橘子（英国常见 satsuma、clementine）'), us: t('Mandarin / clementine', '橘子（美国常见 mandarin、clementine）') },
    overview: t(
      'Small, easy-peeling citrus at its best in the cold months. A convenient source of vitamin C when local fresh fruit is scarce.',
      '个小易剥，寒冷季节最为当令。在本地鲜果稀少的时节，是方便的维生素C来源。'),
    traditional: t(
      'The word 橘 (jú) sounds like 吉 (jí, “good fortune”), so mandarins are a favourite gift at New Year. Dried peel (陈皮), aged for years, is a prized seasoning in Cantonese cooking.',
      '“橘”与“吉”谐音，橘子因此是春节常见的吉祥礼物。经多年陈化的橘皮，即“陈皮”，是粤菜中珍贵的调味料。'),
    uses: [t('Eaten fresh', '鲜食'), t('Peel dried for seasoning', '晒陈皮'), t('In fruit salads', '做水果沙拉')],
    prep: t('Choose fruit that feels heavy for its size. Keep at room temperature for a few days, or in the fridge for longer.', '挑选手感沉重的果实。常温可放几天，冷藏保存更久。'),
    nutrition: {
      source: 'USDA FoodData Central, SR Legacy 09218: Tangerines, (mandarin oranges), raw', review: 'pending',
      per100g: { kcal: 53, protein: 0.8, carb: 13.3, sugars: 10.6, fat: 0.3, fibre: 1.8, water: 85.2 },
      micro: { vitaminC: 26.7, potassium: 166, folate: 16, vitaminA: 34 },
    },
    availability: {
      cn: { months: [10, 11, 12, 1, 2], note: t('Southern citrus regions harvest from mid-autumn.', '南方柑橘产区自中秋后陆续采收。') },
      uk: { months: [], note: t('Imported, mainly from Spain and Morocco, at their best November to February.', '主要从西班牙、摩洛哥进口，11月至次年2月最佳。') },
      us: { months: [11, 12, 1, 2, 3, 4], note: t('California mandarins in season late autumn to spring.', '加州橘子在深秋至春季上市。') },
    },
    alternatives: {
      cn: [t('Oranges', '橙子'), t('Pomelo', '柚子')],
      uk: [t('Stored British apples', '英国本地储存苹果'), t('Pears', '梨')],
      us: [t('Oranges', '橙子'), t('Apples', '苹果')],
    },
  },
];

export const ingredientById = Object.fromEntries(INGREDIENTS.map((i) => [i.id, i]));

// Pantry items used in recipes. Nutrition (per 100 g, USDA SR Legacy, draft)
// is only used to estimate per-serving recipe totals.
export const PANTRY = {
  'pork-ribs': { name: t('Pork spare ribs', '猪排骨'), n: { kcal: 277, protein: 15.5, carb: 0, fat: 23.4, fibre: 0 } },
  'chicken-thigh': { name: t('Boneless chicken thigh', '去骨鸡腿肉'), n: { kcal: 121, protein: 19.7, carb: 0, fat: 4.1, fibre: 0 } },
  ginger: { name: t('Fresh ginger', '生姜'), n: { kcal: 80, protein: 1.8, carb: 17.8, fat: 0.8, fibre: 2.0 } },
  garlic: { name: t('Garlic', '大蒜'), n: { kcal: 149, protein: 6.4, carb: 33.1, fat: 0.5, fibre: 2.1 } },
  'spring-onion': { name: t('Spring onion', '葱'), names: { us: t('Scallion', '葱') }, n: { kcal: 32, protein: 1.8, carb: 7.3, fat: 0.2, fibre: 2.6 } },
  'soy-sauce': { name: t('Light soy sauce', '生抽'), n: { kcal: 53, protein: 8.1, carb: 4.9, fat: 0.6, fibre: 0.8 } },
  'dark-soy': { name: t('Dark soy sauce', '老抽'), n: { kcal: 60, protein: 6, carb: 8, fat: 0.1, fibre: 0 } },
  'shaoxing-wine': { name: t('Shaoxing rice wine', '绍兴黄酒'), names: { us: t('Shaoxing rice wine (or dry sherry)', '绍兴黄酒') }, n: { kcal: 100, protein: 1.6, carb: 3, fat: 0, fibre: 0 } },
  vinegar: { name: t('Chinese black or rice vinegar', '米醋或陈醋'), n: { kcal: 20, protein: 0, carb: 1, fat: 0, fibre: 0 } },
  sugar: { name: t('Sugar', '白糖'), n: { kcal: 387, protein: 0, carb: 100, fat: 0, fibre: 0 } },
  cornflour: { name: t('Cornflour', '淀粉'), names: { us: t('Cornstarch', '玉米淀粉') }, n: { kcal: 381, protein: 0.3, carb: 91.3, fat: 0.1, fibre: 0.9 } },
  oil: { name: t('Neutral cooking oil', '食用油'), n: { kcal: 884, protein: 0, carb: 0, fat: 100, fibre: 0 } },
  salt: { name: t('Salt', '盐'), n: { kcal: 0, protein: 0, carb: 0, fat: 0, fibre: 0 } },
  'white-pepper': { name: t('Ground white pepper', '白胡椒粉'), n: { kcal: 296, protein: 10.4, carb: 68.6, fat: 2.1, fibre: 26.2 } },
  'dried-chilli': { name: t('Dried chillies (optional)', '干辣椒（可选）'), n: { kcal: 324, protein: 12, carb: 57, fat: 5.8, fibre: 28.7 } },
  'shiitake-dried': { name: t('Dried shiitake mushrooms', '干香菇'), n: { kcal: 296, protein: 9.6, carb: 75.4, fat: 1.0, fibre: 11.5 } },
  millet: { name: t('Millet', '小米'), n: { kcal: 378, protein: 11.0, carb: 72.9, fat: 4.2, fibre: 8.5 } },
  'goji': { name: t('Dried goji berries (optional)', '枸杞（可选）'), n: { kcal: 349, protein: 14.3, carb: 77, fat: 0.4, fibre: 13 } },
  water: { name: t('Water', '清水'), n: { kcal: 0, protein: 0, carb: 0, fat: 0, fibre: 0 } },
};
