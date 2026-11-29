// The 24 Solar Terms. Index 0 = 立春; the sun's longitude is 315° + 15° × index.
// Every term has a core profile. Terms with `guide` set have full seasonal
// guidance in src/data/guides/<id>.js.
//
// pentads: the three 候 (five-day periods) of the classical 七十二候 sequence,
// as given in 《月令七十二候集解》. English glosses are interpretive.

export const SEASONS = {
  spring: { zh: '春', en: 'Spring' },
  summer: { zh: '夏', en: 'Summer' },
  autumn: { zh: '秋', en: 'Autumn' },
  winter: { zh: '冬', en: 'Winter' },
};

const t = (en, zh) => ({ en, zh });

export const TERMS = [
  {
    id: 'lichun', zh: '立春', py: 'Lìchūn', en: 'Beginning of Spring', season: 'spring',
    meaning: t('The first term of the year: spring begins, though the cold often lingers.', '二十四节气之首，春季由此开始，但寒意往往仍未散去。'),
    note: t(
      'Lìchūn opens the agricultural year. Historically the court held ceremonies to welcome spring, and households “bite spring” (咬春) by eating fresh, crisp vegetables wrapped in thin pancakes.',
      '立春是农事一年的起点。古时官方有迎春之礼，民间则有“咬春”的习俗，用薄饼卷起新鲜脆嫩的蔬菜，迎接新的季节。'),
    pentads: [['东风解冻', 'East winds thaw the ice'], ['蛰虫始振', 'Hibernating insects begin to stir'], ['鱼陟负冰', 'Fish rise beneath the thinning ice']],
    customs: [t('Biting spring (咬春)', '咬春'), t('Welcoming spring (迎春)', '迎春'), t('Striking the spring ox (鞭春牛), urging on the farming year', '鞭春牛，以示劝农')],
    foods: [t('Spring pancakes', '春饼'), t('Spring rolls', '春卷'), t('Radish', '萝卜')],
  },
  {
    id: 'yushui', zh: '雨水', py: 'Yǔshuǐ', en: 'Rain Water', season: 'spring',
    meaning: t('Snow gives way to rain as temperatures rise.', '气温回升，降水由雪转雨。'),
    note: t(
      'Moisture returns to the land and farmers begin preparing their fields. A well-known saying puts it simply: spring rain is as precious as oil (春雨贵如油).',
      '雨水时节，降水增多，土地开始湿润，农人着手备耕。俗语说：“春雨贵如油。”'),
    pentads: [['獭祭鱼', 'Otters lay out the fish they catch'], ['候雁北', 'Wild geese fly north'], ['草木萌动', 'Plants begin to bud']],
    customs: [t('Preparing fields for spring sowing', '备耕')],
    foods: [t('Spring bamboo shoots', '春笋'), t('Shepherd’s purse', '荠菜'), t('Garlic chives', '韭菜')],
  },
  {
    id: 'jingzhe', zh: '惊蛰', py: 'Jīngzhé', en: 'Awakening of Insects', season: 'spring',
    meaning: t('Spring thunder is said to wake creatures from hibernation.', '春雷始鸣，惊醒蛰伏于土中的生灵。'),
    note: t(
      'Farm work begins in earnest. In parts of northern China it is customary to eat pears at Jīngzhé, a fruit that keeps well through winter and is still at hand.',
      '惊蛰过后，春耕全面展开。北方一些地区有惊蛰吃梨的习俗——梨耐储存，正是此时手边常有的水果。'),
    pentads: [['桃始华', 'Peach trees begin to blossom'], ['仓庚鸣', 'Orioles sing'], ['鹰化为鸠', 'Hawks turn into doves (an old image of fierce birds giving way to gentle ones)']],
    customs: [t('Eating pears', '吃梨'), t('Spring ploughing', '春耕')],
    foods: [t('Pears', '梨'), t('Spring chives', '春韭'), t('Spinach', '菠菜')],
  },
  {
    id: 'chunfen', zh: '春分', py: 'Chūnfēn', en: 'Spring Equinox', season: 'spring',
    meaning: t('Day and night are of equal length; spring reaches its midpoint.', '昼夜平分，春季过半。'),
    note: t(
      'Chūnfēn divides spring in two. Standing an egg on its end (竖蛋) is a popular game, kites fill the sky, and in some areas families eat “spring greens” (春菜).',
      '春分把春天一分为二。“竖蛋”是这一天流行的游戏，人们放风筝，一些地方还有“吃春菜”的习俗。'),
    pentads: [['玄鸟至', 'Swallows return'], ['雷乃发声', 'Thunder is heard'], ['始电', 'Lightning begins']],
    customs: [t('Standing an egg on end', '竖蛋'), t('Flying kites', '放风筝'), t('Eating spring greens', '吃春菜')],
    foods: [t('Spring greens', '春菜'), t('Chinese toon shoots', '香椿'), t('Bamboo shoots', '春笋')],
  },
  {
    id: 'qingming', zh: '清明', py: 'Qīngmíng', en: 'Clear and Bright', season: 'spring',
    meaning: t('Skies clear and the land turns fresh and bright.', '天气清朗，草木明净。'),
    note: t(
      'Qīngmíng is both a solar term and a festival. Families sweep their ancestors’ tombs (扫墓) and take spring outings (踏青). In the Jiangnan region, green rice cakes coloured with mugwort (青团) are eaten.',
      '清明既是节气，也是节日。人们扫墓祭祖、踏青郊游。江南一带有吃青团的习俗，青团以艾草汁染出青绿色。'),
    pentads: [['桐始华', 'Paulownia trees blossom'], ['田鼠化为鴽', 'Field mice turn into quails (an old image of changing life in the fields)'], ['虹始见', 'Rainbows first appear']],
    customs: [t('Tomb sweeping', '扫墓'), t('Spring outings', '踏青'), t('Wearing willow sprigs', '插柳')],
    foods: [t('Green rice cakes', '青团'), t('Pre-Qingming spring tea', '明前茶')],
  },
  {
    id: 'guyu', zh: '谷雨', py: 'Gǔyǔ', en: 'Grain Rain', season: 'spring',
    meaning: t('Rain nourishes the newly sown grain.', '雨生百谷，滋养新播的作物。'),
    note: t(
      'The last term of spring. Tea picked around now (谷雨茶) is prized, and peonies come into bloom, earning them the name “flower of Grain Rain”.',
      '谷雨是春季最后一个节气。此时采制的“谷雨茶”备受珍视，牡丹也在此时盛开，因而有“谷雨花”之称。'),
    pentads: [['萍始生', 'Duckweed appears'], ['鸣鸠拂其羽', 'Cuckoos preen their feathers'], ['戴胜降于桑', 'Hoopoes alight in the mulberry trees']],
    customs: [t('Drinking Grain Rain tea', '喝谷雨茶'), t('Admiring peonies', '赏牡丹')],
    foods: [t('Grain Rain tea', '谷雨茶'), t('Chinese toon shoots', '香椿'), t('Wild spring greens', '野菜')],
  },
  {
    id: 'lixia', zh: '立夏', py: 'Lìxià', en: 'Beginning of Summer', season: 'summer',
    meaning: t('Summer begins; warmth builds and crops grow quickly.', '夏季开始，气温渐高，作物生长加快。'),
    note: t(
      'Customs include weighing people (称人) to see how they have fared through spring, egg-knocking contests for children, and in Jiangnan a “Lìxià rice” cooked with fresh broad beans.',
      '立夏有“称人”的习俗，看看一春下来体重如何；孩子们玩“斗蛋”；江南一带还会用新鲜蚕豆煮“立夏饭”。'),
    pentads: [['蝼蝈鸣', 'Mole crickets chirp'], ['蚯蚓出', 'Earthworms emerge'], ['王瓜生', 'Snake gourds begin to grow']],
    customs: [t('Weighing people', '称人'), t('Egg-knocking contests', '斗蛋')],
    foods: [t('Lìxià eggs', '立夏蛋'), t('Broad beans', '蚕豆'), t('Lìxià rice', '立夏饭')],
  },
  {
    id: 'xiaoman', zh: '小满', py: 'Xiǎomǎn', en: 'Grain Buds', season: 'summer',
    meaning: t('Grain begins to fill out but is not yet ripe.', '夏熟作物籽粒开始饱满，但尚未成熟。'),
    note: t(
      'There is a 小满 (“lesser fullness”) but no 大满 (“great fullness”) among the 24 terms, which many people read as a quiet lesson in moderation. Bitter greens (苦菜) are traditionally eaten now.',
      '二十四节气中有“小满”而无“大满”，常被理解为“满而不盈”的处世智慧。此时有吃苦菜的传统。'),
    pentads: [['苦菜秀', 'Bitter greens flourish'], ['靡草死', 'Delicate grasses wither'], ['麦秋至', 'The wheat harvest draws near']],
    customs: [t('Honouring the silkworm (祭蚕), in silk-growing regions', '祭蚕（蚕桑产区）')],
    foods: [t('Bitter greens', '苦菜'), t('Cucumber', '黄瓜')],
  },
  {
    id: 'mangzhong', zh: '芒种', py: 'Mángzhǒng', en: 'Grain in Ear', season: 'summer',
    meaning: t('The busiest time on the farm: awned grains are harvested and rice is planted.', '有芒的麦类收割、稻谷播种的农忙时节。'),
    note: t(
      '芒 refers to the awns, the bristles on wheat and barley. An old custom bids farewell to the flower goddess (送花神) as spring blossoms fade, and green plums are simmered into a sour drink (煮梅).',
      '“芒”指麦类籽实上的细芒。旧时有“送花神”的习俗，送别凋谢的春花；人们还会把青梅煮成酸甜的梅汤。'),
    pentads: [['螳螂生', 'Mantises hatch'], ['鵙始鸣', 'Shrikes begin to call'], ['反舌无声', 'Mockingbirds fall silent']],
    customs: [t('Seeing off the flower goddess', '送花神'), t('Simmering green plums', '煮梅')],
    foods: [t('Green plums', '青梅'), t('New-season wheat', '新麦')],
  },
  {
    id: 'xiazhi', zh: '夏至', py: 'Xiàzhì', en: 'Summer Solstice', season: 'summer',
    meaning: t('The longest day of the year in the Northern Hemisphere.', '北半球一年中白昼最长的一天。'),
    note: t(
      'From here the days shorten. A northern saying pairs the two solstices: dumplings at the winter solstice, noodles at the summer solstice (冬至饺子夏至面). Cold noodles are a favourite.',
      '夏至过后，白昼渐短。北方俗语说：“冬至饺子夏至面。”这时节，一碗凉面最受欢迎。'),
    pentads: [['鹿角解', 'Deer shed their antlers'], ['蜩始鸣', 'Cicadas begin to sing'], ['半夏生', 'Crow-dipper (半夏) sprouts']],
    customs: [t('Eating solstice noodles', '吃夏至面')],
    foods: [t('Cold noodles', '凉面'), t('Cucumber', '黄瓜')],
  },
  {
    id: 'xiaoshu', zh: '小暑', py: 'Xiǎoshǔ', en: 'Minor Heat', season: 'summer',
    meaning: t('The heat arrives, though the hottest days are still to come.', '天气开始炎热，但还未到最热的时候。'),
    note: t(
      'The “dog days” (三伏) usually begin around now. In some regions families “taste the new” (食新), cooking the first rice of the harvest.',
      '“三伏天”通常在小暑前后开始。一些地方有“食新”的习俗，用新收的稻米煮饭尝新。'),
    pentads: [['温风至', 'Warm winds arrive'], ['蟋蟀居宇', 'Crickets shelter by the walls'], ['鹰始挚', 'Young hawks learn to hunt']],
    customs: [t('Tasting the new harvest', '食新'), t('Entering the dog days', '入伏')],
    foods: [t('New rice', '新米'), t('Mung beans', '绿豆')],
  },
  {
    id: 'dashu', zh: '大暑', py: 'Dàshǔ', en: 'Major Heat', season: 'summer',
    meaning: t('The height of summer and usually the hottest period of the year.', '一年中最炎热的时期。'),
    note: t(
      'In Taizhou, Zhejiang, communities send a “Major Heat boat” out to sea (送大暑船), wishing for safety and a good harvest. In Guangdong, people eat grass jelly (仙草).',
      '浙江台州有“送大暑船”的习俗，祈求平安丰收；广东一带则有大暑吃仙草的传统。'),
    pentads: [['腐草为萤', 'Fireflies rise from the damp grass'], ['土润溽暑', 'The soil is damp and the air is steamy'], ['大雨时行', 'Heavy rains come often']],
    customs: [t('Sending off the Major Heat boat', '送大暑船'), t('Eating grass jelly', '吃仙草')],
    foods: [t('Grass jelly', '仙草'), t('Watermelon', '西瓜'), t('Mung bean soup', '绿豆汤')],
  },
  {
    id: 'liqiu', zh: '立秋', py: 'Lìqiū', en: 'Beginning of Autumn', season: 'autumn',
    meaning: t('Autumn begins in name, though summer heat often lingers (the “autumn tiger”).', '秋季开始，但暑热往往未消，俗称“秋老虎”。'),
    note: t(
      'In northern China people “put on autumn fat” (贴秋膘) with hearty meat dishes after the lighter eating of summer, and “bite autumn” (啃秋) with watermelon.',
      '北方有“贴秋膘”的习俗，经过一夏清淡饮食，以炖肉等菜肴进补；还有“啃秋”，即立秋吃西瓜。'),
    pentads: [['凉风至', 'Cool winds arrive'], ['白露降', 'White dew forms'], ['寒蝉鸣', 'Autumn cicadas sing']],
    customs: [t('Putting on autumn fat', '贴秋膘'), t('Biting autumn', '啃秋')],
    foods: [t('Watermelon', '西瓜'), t('Braised meats', '炖肉')],
  },
  {
    id: 'chushu', zh: '处暑', py: 'Chǔshǔ', en: 'End of Heat', season: 'autumn',
    meaning: t('The summer heat retreats.', '“处”有终止之意，暑气至此渐退。'),
    note: t(
      'Along the coast, fishing communities mark the end of the summer fishing ban with festivals (开渔节). Duck is a traditional dish of the period.',
      '沿海地区在伏季休渔结束后举行“开渔节”。处暑还有吃鸭子的传统。'),
    pentads: [['鹰乃祭鸟', 'Hawks lay out their prey'], ['天地始肃', 'Heaven and earth turn austere'], ['禾乃登', 'Grain is gathered in']],
    customs: [t('Opening the fishing season', '开渔节')],
    foods: [t('Duck', '鸭'), t('New grain', '新谷')],
  },
  {
    id: 'bailu', zh: '白露', py: 'Báilù', en: 'White Dew', season: 'autumn',
    meaning: t('Cooler nights bring dew to the grass.', '夜间转凉，草木上凝结白色露珠。'),
    note: t(
      'White Dew tea (白露茶) is valued in the south, and in Fuzhou there is a custom of eating longan at Báilù.',
      '南方人看重“白露茶”；福州一带有白露吃龙眼的习俗。'),
    pentads: [['鸿雁来', 'Wild geese arrive'], ['玄鸟归', 'Swallows depart'], ['群鸟养羞', 'Birds store food for winter']],
    customs: [t('Drinking White Dew tea', '饮白露茶')],
    foods: [t('White Dew tea', '白露茶'), t('Longan', '龙眼')],
  },
  {
    id: 'qiufen', zh: '秋分', py: 'Qiūfēn', en: 'Autumn Equinox', season: 'autumn',
    meaning: t('Day and night are equal again; autumn reaches its midpoint.', '昼夜再度平分，秋季过半。'),
    note: t(
      'Since 2018 the autumn equinox has been celebrated as the Chinese Farmers’ Harvest Festival (中国农民丰收节). Historically the moon was honoured at this time of year (秋分祭月).',
      '自2018年起，秋分被定为“中国农民丰收节”。古时还有“秋分祭月”的礼俗。'),
    pentads: [['雷始收声', 'Thunder falls silent'], ['蛰虫坯户', 'Insects seal their burrows'], ['水始涸', 'Waters begin to dry up']],
    customs: [t('Farmers’ Harvest Festival', '中国农民丰收节'), t('Honouring the moon', '祭月')],
    foods: [t('Crab', '螃蟹'), t('New rice', '新米')],
  },
  {
    id: 'hanlu', zh: '寒露', py: 'Hánlù', en: 'Cold Dew', season: 'autumn',
    meaning: t('The dew turns cold and will soon become frost.', '露水更凉，将凝结为霜。'),
    note: t(
      'Chrysanthemums are in bloom. The Double Ninth Festival (重阳节) often falls near this term, when people climb to high places and drink chrysanthemum tea.',
      '寒露时节菊花盛开。重阳节常在寒露前后，人们登高望远、饮菊花茶。'),
    pentads: [['鸿雁来宾', 'Wild geese arrive as late guests'], ['雀入大水为蛤', 'Sparrows enter the sea and become clams (an ancient image of birds vanishing in autumn)'], ['菊有黄华', 'Chrysanthemums bloom yellow']],
    customs: [t('Viewing chrysanthemums', '赏菊'), t('Climbing heights', '登高')],
    foods: [t('Chrysanthemum tea', '菊花茶'), t('Sesame', '芝麻')],
  },
  {
    id: 'shuangjiang', zh: '霜降', py: 'Shuāngjiàng', en: 'Frost’s Descent', season: 'autumn',
    meaning: t('The first frosts appear; this is the last term of autumn.', '开始出现初霜，是秋季最后一个节气。'),
    note: t(
      'Persimmons ripen and are traditionally eaten now (霜降吃柿子), and chestnuts come into season.',
      '霜降前后柿子成熟，民间有“霜降吃柿子”的说法；栗子也正当时令。'),
    pentads: [['豺乃祭兽', 'Jackals lay out their prey'], ['草木黄落', 'Leaves yellow and fall'], ['蛰虫咸俯', 'Insects go into hiding']],
    customs: [t('Eating persimmons', '吃柿子')],
    foods: [t('Persimmons', '柿子'), t('Chestnuts', '栗子')],
  },
  {
    id: 'lidong', zh: '立冬', py: 'Lìdōng', en: 'Beginning of Winter', season: 'winter',
    meaning: t('Winter begins and the harvest is stored away.', '冬季开始，万物收藏。'),
    note: t(
      'Traditionally a time to “nourish for winter” (补冬) with richer, warming dishes. In northern China, dumplings are eaten at Lìdōng.',
      '立冬有“补冬”的传统，以较为丰盛温热的饭菜迎接冬天。北方有立冬吃饺子的习俗。'),
    pentads: [['水始冰', 'Water begins to freeze'], ['地始冻', 'The ground begins to freeze'], ['雉入大水为蜃', 'Pheasants enter the sea and become great clams (an old image of birds disappearing in winter)']],
    customs: [t('Nourishing for winter', '补冬'), t('Welcoming winter', '迎冬')],
    foods: [t('Dumplings', '饺子')],
  },
  {
    id: 'xiaoxue', zh: '小雪', py: 'Xiǎoxuě', en: 'Minor Snow', season: 'winter', guide: true,
    meaning: t('Cold air pushes south and the first light snow can fall in northern China.', '冷空气频繁南下，北方开始出现小雪。'),
    note: t(
      'Xiǎoxuě is a season of preparation. Across China, families begin preserving food for the months ahead: pickling vegetables and curing meat, as an old saying records: 冬腊风腌，蓄以御冬, “cure and air-dry in winter, and store against the cold”.',
      '小雪是一个“预备”的节气。各地人家开始为接下来的几个月储备食物，腌菜、腌肉，正如古语所说：“冬腊风腌，蓄以御冬。”'),
    pentads: [['虹藏不见', 'Rainbows hide away'], ['天气上升，地气下降', 'The air of the sky rises and the air of the earth sinks'], ['闭塞而成冬', 'All is closed in, and winter is made']],
    customs: [t('Pickling vegetables (腌菜)', '腌菜'), t('Curing meat and making sausages (腊肉、香肠)', '腌腊肉、灌香肠'), t('Making glutinous rice cakes (糍粑), in parts of southern China', '打糍粑（南方部分地区）')],
    foods: [t('Pickled vegetables', '腌菜'), t('Cured pork', '腊肉'), t('Glutinous rice cakes', '糍粑')],
  },
  {
    id: 'daxue', zh: '大雪', py: 'Dàxuě', en: 'Major Snow', season: 'winter',
    meaning: t('Snowfall becomes heavier and more widespread.', '降雪增多，范围变广。'),
    note: t(
      'Preserving continues, as the saying goes: pickle at Minor Snow, cure meat at Major Snow (小雪腌菜，大雪腌肉). A field under snow is a good omen: 瑞雪兆丰年, “timely snow promises a good harvest”.',
      '储备仍在继续，俗话说：“小雪腌菜，大雪腌肉。”田野被雪覆盖被视为好兆头：“瑞雪兆丰年。”'),
    pentads: [['鹖鴠不鸣', 'The night-calling bird falls silent'], ['虎始交', 'Tigers begin to mate'], ['荔挺出', 'Iris shoots appear']],
    customs: [t('Curing meat', '腌肉'), t('Enjoying the snow', '赏雪')],
    foods: [t('Cured pork', '腊肉'), t('Lamb', '羊肉')],
  },
  {
    id: 'dongzhi', zh: '冬至', py: 'Dōngzhì', en: 'Winter Solstice', season: 'winter',
    meaning: t('The shortest day of the year; from here the light returns.', '一年中白昼最短的一天，此后白昼渐长。'),
    note: t(
      'Historically as important as the New Year (冬至大如年). The north eats dumplings and the south eats sweet rice balls (汤圆). The “counting of the nines” (数九), nine periods of nine days, begins today.',
      '古人有“冬至大如年”之说。北方吃饺子，南方吃汤圆。从冬至起开始“数九”，九九八十一天后寒尽春来。'),
    pentads: [['蚯蚓结', 'Earthworms curl up'], ['麋角解', 'Elk shed their antlers'], ['水泉动', 'Springs begin to flow']],
    customs: [t('Counting the nines', '数九'), t('Honouring ancestors', '祭祖')],
    foods: [t('Dumplings', '饺子'), t('Sweet rice balls', '汤圆')],
  },
  {
    id: 'xiaohan', zh: '小寒', py: 'Xiǎohán', en: 'Minor Cold', season: 'winter',
    meaning: t('The cold deepens. In northern China this is often the coldest stretch of the year.', '天气渐寒，北方常在此时迎来一年中最冷的日子。'),
    note: t(
      'Despite its name, Xiǎohán is often colder than Dàhán in northern China. The Laba Festival (腊八节), with its eight-treasure porridge (腊八粥), usually falls near this term.',
      '虽名为“小寒”，在北方却常比“大寒”更冷。腊八节通常在小寒前后，家家煮腊八粥。'),
    pentads: [['雁北乡', 'Geese turn towards the north'], ['鹊始巢', 'Magpies begin to nest'], ['雉始雊', 'Pheasants begin to call']],
    customs: [t('The Laba Festival', '腊八节')],
    foods: [t('Laba porridge', '腊八粥')],
  },
  {
    id: 'dahan', zh: '大寒', py: 'Dàhán', en: 'Major Cold', season: 'winter',
    meaning: t('The last term of the cycle: deep cold, with spring close behind.', '二十四节气的最后一个，寒冷至极，春天将至。'),
    note: t(
      'Households sweep away the old year’s dust (扫尘) and prepare for the Spring Festival. The cycle then returns to Lìchūn.',
      '人们扫尘除旧、置办年货，准备迎接春节。随后，节气循环回到立春。'),
    pentads: [['鸡始乳', 'Hens begin to lay'], ['征鸟厉疾', 'Birds of prey hunt fiercely'], ['水泽腹坚', 'Lakes freeze solid to their centre']],
    customs: [t('Sweeping away the dust', '扫尘'), t('Preparing for the New Year', '备年货')],
    foods: [t('Glutinous rice', '糯米'), t('New Year cake', '年糕')],
  },
];

export const termById = Object.fromEntries(TERMS.map((term, index) => [term.id, { ...term, index }]));
