// Full seasonal guide for 小雪 · Minor Snow.
// Traditional perspective and nutritional perspective are separate fields and
// are always rendered separately.

const t = (en, zh) => ({ en, zh });

export default {
  term: 'xiaoxue',
  tagline: t('The year turns inward: a season for storing, slowing down and warm food.', '一年开始“收”与“藏”：储备食物，放慢脚步，吃些热乎的。'),

  focus: [
    {
      key: 'vegetables',
      title: t('Keep vegetables varied', '蔬菜种类多一些'),
      body: t(
        'As fresh produce narrows, lean on the cold-season vegetables: cabbages, radishes and leafy greens. Between them they provide vitamin C, folate, vitamin K and fibre.',
        '新鲜蔬菜的选择变少时，多吃当季耐寒的蔬菜：白菜、萝卜和绿叶菜。它们能提供维生素C、叶酸、维生素K和膳食纤维。'),
    },
    {
      key: 'fibre',
      title: t('Fibre-rich carbohydrates', '富含纤维的碳水化合物'),
      body: t(
        'Sweet potatoes, chestnuts and whole grains such as millet bring warmth and fullness along with fibre. Most adults eat less fibre than recommended.',
        '红薯、板栗和小米等全谷物温暖顶饱，还富含膳食纤维。大多数成年人的膳食纤维摄入都低于推荐量。'),
    },
    {
      key: 'hydration',
      title: t('Hydration counts in winter too', '冬天也要注意补水'),
      body: t(
        'Thirst is easy to miss in cold weather, and heated rooms are dry. Soups, broths, porridge and warm tea all contribute to your daily fluids.',
        '天冷时不容易感到口渴，室内暖气又干燥。汤、粥和热茶都能帮助补充每天所需的水分。'),
    },
    {
      key: 'vitaminD',
      title: t('Mind your vitamin D', '关注维生素D'),
      body: t(
        'With less sunlight, the skin makes little or no vitamin D. Food sources include oily fish, eggs and fortified foods.',
        '日照减少，皮肤合成的维生素D也随之减少甚至停止。食物来源包括多脂鱼类、鸡蛋和强化食品。'),
      regional: {
        uk: t(
          'The NHS advises everyone in the UK to consider a daily 10 microgram vitamin D supplement during autumn and winter.',
          '英国国民保健署（NHS）建议，秋冬季节所有人都可考虑每天补充10微克维生素D。'),
        us: t(
          'Many foods in the US, such as milk and some plant drinks and cereals, are fortified with vitamin D. Ask a health professional before supplementing.',
          '美国许多食品，如牛奶及部分植物饮品、谷物早餐，都添加了维生素D。如考虑服用补充剂，请先咨询专业人士。'),
        cn: t(
          'Spend some time outdoors in the middle of the day when you can, and include eggs and fish regularly. Ask a health professional before taking supplements.',
          '条件允许时，多在中午前后到户外活动，并经常吃些鸡蛋和鱼类。如需服用补充剂，请先咨询专业人士。'),
      },
    },
  ],

  traditional: t(
    'In Chinese seasonal food culture, Xiǎoxuě is associated with preserving and with warm, nourishing cooking. In many parts of southern China this is when families begin curing pork and making sausages (腊肉、香肠) to hang in the cold dry air, while the north pickles vegetables. Popular sayings link the season with radish, and with heartier meals that help people “store up” for winter.',
    '在中国的时令饮食文化中，小雪与“储藏”和温热滋养的饭菜相连。南方许多地方此时开始腌腊肉、灌香肠，挂在寒冷干燥的空气中风干；北方则忙着腌菜。民间俗语把这个时节与萝卜联系在一起，也提倡吃得丰盛些，为过冬“储能”。'),
  nutritional: t(
    'In nutritional terms, the cold months are a good time to make the most of stored and cold-hardy produce. Brassicas and leafy greens provide vitamin C, folate and vitamin K, and roots, chestnuts and whole grains provide fibre and steady energy. Cured meats are traditional but high in salt, so they are best enjoyed in small amounts alongside plenty of vegetables.',
    '从营养学角度看，寒冷季节正好可以充分利用耐储存和耐寒的农产品。十字花科蔬菜和绿叶菜提供维生素C、叶酸和维生素K；根茎类、板栗和全谷物提供膳食纤维和平稳的能量。腊肉虽是传统美味，但含盐量高，宜少量食用，并多搭配蔬菜。'),

  plate: {
    plants: [{ ingredient: 'napa-cabbage' }, { ingredient: 'daikon' }, { ingredient: 'spinach' }, { ingredient: 'lotus-root' }],
    grains: [{ ingredient: 'sweet-potato' }, { ingredient: 'chestnut' }, { food: t('Millet or brown rice', '小米或糙米') }],
    protein: [{ food: t('Tofu', '豆腐') }, { food: t('Eggs', '鸡蛋') }, { food: t('Fish, including oily fish', '鱼类，包括多脂鱼') }, { ingredient: 'walnut' }],
    fruit: [{ ingredient: 'mandarin' }, { food: t('Pears', '梨') }, { food: t('Apples', '苹果') }],
    hydration: [{ food: t('Clear soups and broths', '清汤') }, { food: t('Warm water and tea', '温水和茶') }, { food: t('Porridge', '粥') }],
  },
  plateNote: t(
    'A flexible guide, not a rule: roughly half the plate vegetables, a quarter starchy foods and a quarter protein, with fruit and fluids alongside.',
    '这是一个灵活的参考，而非硬性规定：大约一半蔬菜、四分之一谷薯类、四分之一蛋白质，另配水果和饮水。'),

  recipes: ['pork-rib-daikon-soup', 'vinegar-napa-cabbage', 'chestnut-braised-chicken', 'sweet-potato-millet-porridge'],

  wellbeing: {
    move: {
      intro: t('Keep moving as the days shorten, and take more care warming up.', '白昼变短，也要保持活动，并更注意热身。'),
      items: [
        t('Take a walk in the middle of the day to get the most daylight.', '在中午前后散步，尽量多接触日光。'),
        t('Spend longer warming up before exercise; cold muscles and joints feel stiffer.', '运动前延长热身时间，天冷时肌肉和关节更显僵硬。'),
        t('Indoors, try a short mobility or strength routine on days when the weather keeps you in.', '天气不好不便出门时，可在室内做一套简短的灵活性或力量练习。'),
      ],
    },
    rest: {
      intro: t('Longer nights invite more rest, and a steady routine helps.', '夜长昼短，适合多休息，作息规律尤为重要。'),
      items: [
        t('Keep a consistent wake-up time and get daylight soon after waking; morning light helps set the body clock.', '保持固定的起床时间，起床后尽早接触日光，晨光有助于调节生物钟。'),
        t('An earlier, wind-down evening suits the season: dim the lights and put screens away before bed.', '晚上早些进入放松状态：调暗灯光，睡前放下手机等屏幕。'),
        t('Keep the bedroom cool and the bed warm.', '卧室温度宜偏凉，被窝保持温暖。'),
      ],
    },
    mind: {
      intro: t('A season of 藏 (storing) is also a good time for reflection.', '“藏”的季节，也适合静心与回顾。'),
      items: [
        t('Look back on the year so far: write down three things that went well.', '回顾这一年：写下三件进展顺利的事。'),
        t('Short, dark days can lower mood for some people. Notice how you feel, and seek support if low mood persists.', '日短天暗会让一些人情绪低落。留意自己的感受，如果情绪持续低落，请寻求帮助。'),
        t('Try a few minutes of slow breathing while the kettle boils.', '烧水的几分钟里，试着慢慢地深呼吸。'),
      ],
    },
    living: {
      intro: t('Prepare the home and the pantry for the cold months.', '为寒冷的月份准备好家和厨房。'),
      items: [
        t('Make a jar of quick pickles, a small version of the season’s preserving tradition.', '做一罐快手泡菜，体验小雪腌菜的传统。'),
        t('Open the windows briefly each day to air heated rooms.', '每天短时间开窗，为暖气房通风。'),
        t('Share a hotpot or a pot of soup with friends or family.', '和亲友围坐，吃一顿火锅或喝一锅汤。'),
      ],
    },
  },

  learn: t(
    'Xiǎoxuě is the 20th of the 24 Solar Terms and the second of winter, beginning when the sun reaches 240° of celestial longitude, usually on 22 or 23 November. The name describes the conditions of the Yellow River basin, where the system took shape: cold air reaches the region and the first light snow can fall, though the ground is not yet frozen hard. An old explanation of the seasons says that at this time rain meets the cold and turns to snow, and because the cold is not yet severe the snow is light, hence “minor snow”. The classical pentads describe a world closing in: rainbows vanish, the air of heaven and earth separate, and everything shuts tight for winter.',
    '小雪是二十四节气中的第20个节气、冬季的第2个节气，太阳到达黄经240°时开始，通常在11月22日或23日。它的名称描述的是节气体系形成地——黄河流域的物候：冷空气到来，开始飘落小雪，但地面尚未冻实。《月令七十二候集解》说：“十月中，雨下而为寒气所薄，故凝而为雪。小者未盛之辞。”小雪三候描绘了一个渐渐闭藏的世界：彩虹隐去，天地之气不再交通，万物闭塞而成冬。'),
};
