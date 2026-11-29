// Recipes. Quantities are stored in grams (or ml for liquids) and converted
// for display per region. `item` refers to an ingredient profile id or a
// PANTRY id. Nutrition per serving is calculated at build time from the
// ingredient data and shown as an estimate.

const t = (en, zh) => ({ en, zh });

export const DIETARY = {
  vegan: t('Vegan', '纯素'),
  vegetarian: t('Vegetarian', '素食'),
  'dairy-free': t('Dairy-free', '无乳制品'),
  'gluten-free': t('Gluten-free', '无麸质'),
  'gluten-free-option': t('Gluten-free option', '可做无麸质'),
  'nut-free': t('Nut-free', '无坚果'),
};

export const DIFFICULTY = {
  easy: t('Easy', '简单'),
  medium: t('Medium', '中等'),
};

export const RECIPES = [
  {
    id: 'pork-rib-daikon-soup', zh: '萝卜排骨汤', en: 'Pork Rib and Daikon Soup',
    terms: ['lidong', 'xiaoxue', 'daxue'], origin: t('Home-style, cooked across China', '家常做法，流行于全国各地'),
    prep: 15, cook: 95, difficulty: 'easy', servings: 4,
    tags: ['dairy-free', 'nut-free', 'gluten-free-option'],
    summary: t('A clear, gently seasoned soup: tender ribs and translucent radish that has soaked up the broth.', '汤色清亮，调味清淡；排骨软烂，萝卜吸饱了汤汁，晶莹透亮。'),
    ingredients: [
      { item: 'pork-ribs', g: 600, edible: 0.7, note: t('cut into 4 cm pieces', '剁成约4厘米的段') },
      { item: 'daikon', g: 600, note: t('peeled, cut into chunks', '去皮切滚刀块') },
      { item: 'ginger', g: 20, note: t('4 thick slices', '切4片厚片') },
      { item: 'spring-onion', g: 20, note: t('2 knotted, plus extra to serve', '2根打结，另备葱花') },
      { item: 'shaoxing-wine', ml: 15, spoon: t('1 tbsp', '1汤匙') },
      { item: 'salt', g: 5, spoon: t('about 1 tsp, to taste', '约1茶匙，按口味') },
      { item: 'white-pepper', g: 1, spoon: t('a pinch', '少许') },
      { item: 'water', ml: 2000 },
    ],
    steps: [
      t('Put the ribs in a pot, cover with cold water and bring to the boil. Boil for 3 minutes, then drain and rinse the ribs. This removes the scum and keeps the soup clear.', '排骨冷水下锅，大火煮开后再煮3分钟，捞出冲洗干净。这样可去除浮沫，汤色更清。'),
      t('Return the ribs to a clean pot with the 2 litres of water, the ginger, the knotted spring onions and the rice wine. Bring to the boil, then lower the heat and simmer with the lid ajar for 1 hour.', '排骨放回洗净的锅中，加入2升清水、姜片、葱结和黄酒。大火烧开后转小火，锅盖留缝，炖1小时。'),
      t('Add the radish and simmer for another 30 minutes, until it is translucent and tender all the way through.', '加入萝卜块，继续炖30分钟，至萝卜通透软烂。'),
      t('Season with salt and white pepper, and scatter over chopped spring onion to serve.', '加盐和白胡椒粉调味，撒上葱花即可。'),
    ],
    why: t(
      'Radish is at its sweetest after the first frosts, and slow simmering suits the shorter, colder days. A bowl of broth also adds to your fluid intake at a time of year when heated rooms are dry and thirst is easy to miss.',
      '霜后的萝卜最为清甜，慢火炖汤也正适合日短天寒的时节。在室内干燥、不易感到口渴的冬天，一碗热汤也是补充水分的好方式。'),
    culture: t(
      'Radish and rib soup is one of the most familiar winter soups in Chinese homes, often simmering on the stove at weekends. Families in Hubei make the same soup with lotus root.',
      '萝卜排骨汤是中国家庭最熟悉的冬季汤品之一，常在周末慢慢炖上一锅。湖北人家则常用莲藕代替萝卜。'),
    tip: t('For a gluten-free version, leave out the rice wine.', '如需无麸质，可省去黄酒。'),
  },
  {
    id: 'vinegar-napa-cabbage', zh: '醋溜白菜', en: 'Vinegar-Glazed Napa Cabbage',
    terms: ['lidong', 'xiaoxue', 'daxue', 'dongzhi'], origin: t('Northern Chinese home cooking', '北方家常菜'),
    prep: 10, cook: 5, difficulty: 'easy', servings: 3,
    tags: ['vegan', 'vegetarian', 'dairy-free', 'nut-free', 'gluten-free-option'],
    summary: t('Crisp cabbage ribs in a glossy, sharp-sweet sauce, ready in five minutes over high heat.', '白菜帮爽脆，裹着酸甜透亮的芡汁；大火快炒，五分钟出锅。'),
    ingredients: [
      { item: 'napa-cabbage', g: 500, note: t('ribs sliced on the diagonal, leaves torn', '菜帮斜刀片薄，菜叶撕成块') },
      { item: 'garlic', g: 10, note: t('3 cloves, sliced', '3瓣，切片') },
      { item: 'dried-chilli', g: 2 },
      { item: 'vinegar', ml: 22, spoon: t('1½ tbsp', '1.5汤匙') },
      { item: 'soy-sauce', ml: 10, spoon: t('2 tsp', '2茶匙') },
      { item: 'sugar', g: 6, spoon: t('1½ tsp', '1.5茶匙') },
      { item: 'cornflour', g: 5, spoon: t('1½ tsp, mixed with 2 tbsp water', '1.5茶匙，以2汤匙清水调匀') },
      { item: 'salt', g: 2, spoon: t('a pinch', '少许') },
      { item: 'oil', ml: 15, spoon: t('1 tbsp', '1汤匙') },
    ],
    steps: [
      t('Stir the vinegar, soy sauce, sugar, salt and cornflour mixture together in a small bowl.', '将醋、生抽、白糖、盐和水淀粉在小碗中调匀，备用。'),
      t('Heat the oil in a wok over high heat. Add the garlic and chilli and stir for 10 seconds, until fragrant.', '炒锅大火烧热油，放入蒜片和干辣椒，翻炒约10秒出香味。'),
      t('Add the cabbage ribs and stir-fry for 2 minutes, then add the leaves and toss for 1 minute more.', '先下菜帮翻炒2分钟，再下菜叶翻炒1分钟。'),
      t('Stir the sauce again, pour it in and toss for about 30 seconds until the cabbage is glossy. Serve straight away.', '再次搅匀芡汁倒入锅中，快速翻炒约30秒至汤汁透亮，立即出锅。'),
    ],
    why: t(
      'Napa cabbage is the classic stored winter vegetable of northern China. Fast, hot cooking keeps more of its crunch and its vitamin C than long stewing does.',
      '大白菜是北方经典的储存冬菜。大火快炒比久炖更能保留它的脆爽口感和维生素C。'),
    culture: t(
      'A dish found on almost every northern family table and in countless small restaurants. It shows how a mild, humble vegetable is brought to life with vinegar, a much-loved seasoning in the north.',
      '几乎每个北方家庭和街边小馆都会做这道菜。它体现了北方人对醋的喜爱：一道朴素清淡的蔬菜，加了醋便鲜活起来。'),
    tip: t('Use tamari in place of soy sauce for a gluten-free version.', '如需无麸质，可用无麸质酱油（tamari）代替生抽。'),
  },
  {
    id: 'chestnut-braised-chicken', zh: '板栗烧鸡', en: 'Chestnut Braised Chicken',
    terms: ['shuangjiang', 'lidong', 'xiaoxue'], origin: t('Home-style, popular in central and northern China', '家常做法，流行于华中、华北'),
    prep: 15, cook: 40, difficulty: 'medium', servings: 4,
    tags: ['dairy-free'],
    summary: t('Chicken and shiitake braised in soy and rice wine, with chestnuts that turn soft and sweet in the sauce.', '鸡肉与香菇以酱油、黄酒焖烧，板栗在汤汁中变得软糯香甜。'),
    ingredients: [
      { item: 'chicken-thigh', g: 600, note: t('cut into 4 cm pieces', '切成约4厘米的块') },
      { item: 'chestnut', g: 250, note: t('peeled; cooked vacuum-packed are fine', '去壳；可用真空熟栗仁') },
      { item: 'shiitake-dried', g: 15, note: t('about 6, soaked in 400 ml warm water for 30 minutes', '约6朵，用400毫升温水泡发30分钟') },
      { item: 'ginger', g: 15, note: t('sliced', '切片') },
      { item: 'garlic', g: 10, note: t('3 cloves, smashed', '3瓣，拍碎') },
      { item: 'spring-onion', g: 20, note: t('cut into lengths', '切段') },
      { item: 'shaoxing-wine', ml: 30, spoon: t('2 tbsp', '2汤匙') },
      { item: 'soy-sauce', ml: 30, spoon: t('2 tbsp', '2汤匙') },
      { item: 'dark-soy', ml: 7, spoon: t('1½ tsp', '1.5茶匙') },
      { item: 'sugar', g: 8, spoon: t('2 tsp', '2茶匙') },
      { item: 'oil', ml: 20, spoon: t('1½ tbsp', '1.5汤匙') },
    ],
    steps: [
      t('Squeeze the soaked mushrooms and halve any large ones. Keep the soaking water.', '将泡好的香菇挤干，大朵的切半。泡香菇的水留用。'),
      t('Heat the oil in a heavy pan or wok over medium-high heat and brown the chicken for about 5 minutes.', '厚底锅或炒锅中火偏大烧热油，放入鸡块煎炒约5分钟至表面金黄。'),
      t('Add the ginger, garlic and the white parts of the spring onions and stir for 30 seconds. Add the rice wine, both soy sauces and the sugar and toss to coat.', '加入姜片、蒜和葱白炒香约30秒，再加入黄酒、生抽、老抽和白糖，翻炒均匀上色。'),
      t('Add the mushrooms, then pour in the soaking water, leaving any grit behind in the bowl. Bring to the boil, cover and simmer for 15 minutes.', '放入香菇，倒入泡香菇的水（底部泥沙留在碗中）。烧开后加盖，小火焖15分钟。'),
      t('Add the chestnuts and simmer uncovered for 15 minutes more, until the sauce has thickened and coats the chicken. Finish with the green spring onion.', '加入板栗，开盖再煮15分钟，至汤汁浓稠、包裹鸡块。撒上葱绿即可。'),
    ],
    why: t(
      'Chestnuts are one of the great foods of late autumn and early winter. Because they are mostly starch with useful fibre, they work as the dish’s carbohydrate. Serve it with a green vegetable to complete the plate.',
      '板栗是深秋初冬的当令美味。它以淀粉为主、含有一定膳食纤维，可充当这道菜的“主食”部分。配一份绿叶菜，就是一顿均衡的饭。'),
    culture: t(
      'Braising in soy sauce, known as 红烧 (“red-cooking”), is one of the foundations of Chinese home cooking. Adding chestnuts is a seasonal touch that marks the dish as cold-weather food.',
      '“红烧”是中国家常菜的基本技法之一。加入板栗，便让这道菜带上了浓浓的秋冬气息。'),
  },
  {
    id: 'sweet-potato-millet-porridge', zh: '红薯小米粥', en: 'Sweet Potato and Millet Porridge',
    terms: ['shuangjiang', 'lidong', 'xiaoxue', 'daxue', 'dongzhi'], origin: t('Northern Chinese breakfast', '北方早餐'),
    prep: 5, cook: 35, difficulty: 'easy', servings: 4,
    tags: ['vegan', 'vegetarian', 'dairy-free', 'gluten-free', 'nut-free'],
    summary: t('A golden, naturally sweet breakfast porridge that needs nothing more than millet, sweet potato and water.', '金黄香甜的早餐粥，只需小米、红薯和清水。'),
    ingredients: [
      { item: 'millet', g: 100, note: t('rinsed', '淘洗干净') },
      { item: 'sweet-potato', g: 300, note: t('peeled and cut into 2 cm cubes', '去皮切成约2厘米的丁') },
      { item: 'water', ml: 1500 },
      { item: 'goji', g: 10 },
    ],
    steps: [
      t('Bring the water to the boil, stir in the millet and simmer for 10 minutes.', '清水烧开，放入小米，小火煮10分钟。'),
      t('Add the sweet potato and simmer for 20 to 25 minutes, stirring from time to time so nothing sticks, until the porridge is thick and golden.', '加入红薯丁，继续小火煮20至25分钟，期间不时搅拌以防粘底，至粥稠色黄。'),
      t('Stir in the goji berries for the last 2 minutes, if using.', '如用枸杞，出锅前2分钟加入。'),
    ],
    why: t(
      'A warm, filling start to cold mornings. Millet is a whole grain and the sweet potato adds fibre and beta-carotene. Add an egg or a handful of walnuts for protein.',
      '寒冷的早晨，一碗热粥温暖又顶饱。小米是全谷物，红薯带来膳食纤维和β-胡萝卜素。搭配一个鸡蛋或一把核桃，蛋白质就更充足了。'),
    culture: t(
      'Millet porridge (小米粥) is the comfort food of northern China, made for breakfast, for anyone feeling unwell, and traditionally for new mothers. Millet was cultivated in northern China long before rice spread north.',
      '小米粥是北方人心中的“暖心饭”，是早餐，也常被做给身体不适的人和坐月子的产妇。早在稻米北传之前，小米就已在华北种植了数千年。'),
    tip: t('Millet is naturally gluten-free. Buy a packet labelled gluten-free if you need to avoid cross-contamination.', '小米本身不含麸质；如需严格避免交叉污染，请选购标有“无麸质”的产品。'),
  },
];

export const recipeById = Object.fromEntries(RECIPES.map((r) => [r.id, r]));
