// Long-form "Learn" content and the "Our approach" page.

const t = (en, zh) => ({ en, zh });

export const LEARN = [
  {
    id: 'what',
    title: t('What are the 24 Solar Terms?', '什么是二十四节气？'),
    body: [
      t('The 24 Solar Terms (二十四节气, èrshísì jiéqì) divide the year into 24 periods of about fifteen days each, following the sun’s yearly path across the sky. Each has a name describing what happens in nature at that time: the weather, the crops, the behaviour of plants and animals.',
        '二十四节气依据太阳在一年中的运行，把一年分为24段，每段约15天。每个节气的名称都描述了此时自然界的变化：气候、农事、草木与鸟兽的动静。'),
      t('Some names mark the turning points of the year, such as the solstices and equinoxes. Others describe temperature (Minor Heat, Major Cold), rainfall (Rain Water, Grain Rain) or farming (Grain Buds, Grain in Ear).',
        '有的节气标志着一年中的转折点，如二分二至；有的反映气温变化，如小暑、大寒；有的反映降水，如雨水、谷雨；还有的与农事相关，如小满、芒种。'),
    ],
  },
  {
    id: 'origins',
    title: t('Where they came from', '起源与历史'),
    body: [
      t('The system developed over many centuries in the Yellow River basin, the heartland of early Chinese agriculture. The solstices and equinoxes were observed with sundials and gnomons (tall measuring posts) long before the full system existed.',
        '二十四节气在中国早期农业的核心地带——黄河流域历经漫长岁月逐步形成。远在完整体系出现之前，古人就已用圭表测日影，确定了冬至、夏至、春分和秋分。'),
      t('The complete list of 24 names appears in the Huainanzi (《淮南子》), compiled in the 2nd century BCE during the Western Han dynasty, and the terms were written into the official Taichu calendar of 104 BCE.',
        '完整的二十四节气名称见于西汉时期编成的《淮南子》，公元前104年颁行的《太初历》正式将其纳入历法。'),
      t('In 2016, “The Twenty-Four Solar Terms” was inscribed on UNESCO’s Representative List of the Intangible Cultural Heritage of Humanity.',
        '2016年，“二十四节气”被列入联合国教科文组织人类非物质文化遗产代表作名录。'),
    ],
  },
  {
    id: 'astronomy',
    title: t('The astronomy behind them', '天文依据'),
    body: [
      t('Over a year, the sun appears to travel a full 360° circle against the background stars, along a path called the ecliptic. A new Solar Term begins every 15°. The Spring Equinox is 0°, Minor Snow is 240°, and the Winter Solstice is 270°.',
        '一年中，太阳在恒星背景上运行一周360°，这条路径称为黄道。太阳每运行15°，就交一个节气：春分为0°，小雪为240°，冬至为270°。'),
      t('Because the terms follow the sun, not the moon, they fall on nearly the same Gregorian dates every year, give or take a day. This is why the Chinese calendar uses them to keep its lunar months in step with the seasons.',
        '节气依据太阳而非月亮，因此在公历中的日期每年基本固定，前后相差不过一天左右。正因如此，农历借助节气来协调月份与季节，使之不致脱节。'),
      t('Seasonal Flow calculates each term’s start from the sun’s position, and gives dates in China Standard Time, as Chinese calendars do. Depending on your time zone, a term may begin on the previous calendar day where you live.',
        '“节气生活”根据太阳位置计算每个节气的交节时刻，并按中国传统以北京时间标注日期。由于时区差异，在你所在的地方，交节时间可能落在前一天。'),
    ],
  },
  {
    id: 'farming',
    title: t('A calendar for farming', '农事的时间表'),
    body: [
      t('For two thousand years, the terms told farmers when to plough, sow, transplant and harvest. Children learned them through a rhyme that strings together one syllable from each name:',
        '两千多年来，节气指导着农民耕种、播种、插秧与收获。孩子们通过一首节气歌把它们记住，每句串起节气名中的一个字：'),
      t('春雨惊春清谷天，夏满芒夏暑相连，秋处露秋寒霜降，冬雪雪冬小大寒。',
        '春雨惊春清谷天，夏满芒夏暑相连，秋处露秋寒霜降，冬雪雪冬小大寒。'),
    ],
  },
  {
    id: 'pentads',
    title: t('The 72 pentads', '七十二候'),
    body: [
      t('Each term is further split into three pentads (候, hòu) of about five days, each named after a small sign in nature: “east winds thaw the ice”, “swallows return”, “rainbows hide away”. Some are poetic images rather than literal observations, such as hawks turning into doves. Together they form a 72-part nature diary of the year.',
        '每个节气又分为三候，每候约五天，各以一个自然现象命名：“东风解冻”“玄鸟至”“虹藏不见”。有些是诗意的想象而非实际观察，如“鹰化为鸠”。七十二候合起来，就是一部描写一年物候的自然日记。'),
    ],
  },
  {
    id: 'food',
    title: t('Food and the seasons', '饮食与时令'),
    body: [
      t('Eating in season runs deep in Chinese food culture. The phrase 不时不食 (“do not eat what is out of season”), drawn from the Analects of Confucius, is widely quoted today in that sense. Many terms have their own dishes: spring pancakes at the Beginning of Spring, green rice cakes at Qīngmíng, noodles at the Summer Solstice, and dumplings or sweet rice balls at the Winter Solstice.',
        '顺时而食，深植于中国饮食文化之中。出自《论语》的“不时不食”，今天常被引申为“不是当季的不吃”。许多节气都有自己的食俗：立春吃春饼，清明吃青团，夏至吃面，冬至吃饺子或汤圆。'),
      t('Seasonal Flow presents these customs as culture. Alongside them, we give modern nutritional information, kept separate, so you can appreciate both for what they are.',
        '“节气生活”将这些习俗作为文化来介绍，同时单独提供现代营养学信息，让你对两者都有清楚的了解。'),
    ],
  },
  {
    id: 'regions',
    title: t('One system, many climates', '同一节气，不同气候'),
    body: [
      t('The names describe the climate of the Yellow River basin. In Guangzhou, Minor Snow rarely brings snow; in Manchester it may bring rain and wind instead. The astronomical moment is the same everywhere, but what you see outside differs.',
        '节气名称描述的是黄河流域的气候。在广州，小雪时节很少下雪；在曼彻斯特，带来的可能是风雨。交节的天文时刻全球一致，但各地窗外的景象各不相同。'),
      t('That is why Seasonal Flow keeps the framework constant and adapts the practical advice: which foods are local and in season where you live, what they are called, and what to use instead. In the Southern Hemisphere the seasons are reversed; the site currently follows the Northern Hemisphere.',
        '因此，“节气生活”保持节气框架不变，而让实用建议随地区调整：哪些食物是你所在地的当季本地食材、当地怎么称呼、可以用什么替代。南半球季节相反，本站目前以北半球为准。'),
    ],
  },
  {
    id: 'today',
    title: t('The Solar Terms today', '今天的二十四节气'),
    body: [
      t('The terms still appear in farming calendars, weather forecasts and food culture across China. The countdown at the opening ceremony of the 2022 Beijing Winter Olympics was built around the 24 Solar Terms, ending on 立春, the Beginning of Spring, which fell on the day of the ceremony.',
        '今天，节气依然出现在中国各地的农事安排、天气预报和饮食文化中。2022年北京冬奥会开幕式以二十四节气作为倒计时，最终定格在开幕当天——立春。'),
    ],
  },
];

export const APPROACH = [
  {
    title: t('Two perspectives, kept apart', '两种视角，分开呈现'),
    body: t(
      'Every term, ingredient and recipe separates the traditional perspective (Chinese food culture, customs and seasonal beliefs) from the nutritional perspective (composition data and evidence-based guidance). We present tradition as culture, never as medical fact.',
      '每个节气、食材和菜谱，都把“传统视角”（中国饮食文化、习俗与时令观念）与“营养视角”（成分数据与循证建议）分开呈现。我们把传统作为文化来介绍，而不把它当作医学事实。'),
  },
  {
    title: t('Sourced nutrition data', '有出处的营养数据'),
    body: t(
      'Nutrient figures come from national food composition databases, starting with USDA FoodData Central, and each figure names its entry. Recipe nutrition is calculated from those figures and is an estimate. Figures marked “awaiting source check” are drafts that are still being verified.',
      '营养数据来自各国官方食物成分数据库（首先是美国农业部 FoodData Central），每项数据都标明出处。菜谱营养值根据这些数据计算，仅为估算。标有“待核对”的数据为草稿，仍在核实中。'),
  },
  {
    title: t('Curated, not generated', '精心编写，而非自动生成'),
    body: t(
      'There is no chatbot here. The site connects the current Solar Term, your region, seasonal foods, nutrition data, recipes and wellbeing ideas through a structured knowledge base that people write and review.',
      '这里没有聊天机器人。网站通过人工编写和审核的结构化知识库，把当前节气、你所在的地区、时令食材、营养数据、菜谱与生活建议联系在一起。'),
  },
  {
    title: t('Not medical advice', '并非医疗建议'),
    body: t(
      'Seasonal Flow is for general information and inspiration. It is not a diagnostic tool or a substitute for professional care. Please talk to a qualified health professional about your own diet and health, especially if you are pregnant, have a medical condition or take medication.',
      '“节气生活”仅提供一般信息与灵感，不是诊断工具，也不能替代专业医疗。关于个人饮食与健康，请咨询合格的专业人士，尤其是在怀孕、患有疾病或正在服药时。'),
  },
];
