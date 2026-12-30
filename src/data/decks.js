/* Course data: 504 characters in 42 sets of 12.
   To add a set, append another object with the next week number.
   Card ids must never change: saved progress is stored by id. The ids do not
   match the week numbers because the sets were reordered after they were assigned. */
export const DECKS = [
  {
    week: 1,
    title: "Bakery & tea",
    cards: [
      { id:"w11-03", char:"茶", pinyin:"chá", meaning:"tea", examples:[{zh:"奶茶",en:"milk tea"},{zh:"茶叶",en:"tea leaves"}] },
      { id:"w11-02", char:"面", pinyin:"miàn", meaning:"noodles / flour", examples:[{zh:"面包",en:"bread"},{zh:"面条",en:"noodles"}] },
      { id:"w9-11", char:"包", pinyin:"bāo", meaning:"bun / bread / bag", examples:[{zh:"面包",en:"bread"},{zh:"包子",en:"steamed bun"}] },
      { id:"w29-03", char:"奶", pinyin:"nǎi", meaning:"milk", examples:[{zh:"奶茶",en:"milk tea"},{zh:"牛奶",en:"milk"}] },
      { id:"w11-04", char:"水", pinyin:"shuǐ", meaning:"water", examples:[{zh:"茶水",en:"tea"},{zh:"冷水",en:"cold water"}] },
      { id:"w12-07", char:"蛋", pinyin:"dàn", meaning:"egg", examples:[{zh:"蛋糕",en:"cake"},{zh:"鸡蛋",en:"egg"}] },
      { id:"w11-08", char:"甜", pinyin:"tián", meaning:"sweet", examples:[{zh:"甜点",en:"dessert / sweet"},{zh:"甜品",en:"dessert"}] },
      { id:"w12-09", char:"饼", pinyin:"bǐng", meaning:"pastry / cake", examples:[{zh:"饼干",en:"cookies"},{zh:"月饼",en:"mooncake"}] },
      { id:"bakery-bei", char:"杯", pinyin:"bēi", meaning:"cup", examples:[{zh:"杯子",en:"cup"},{zh:"一杯茶",en:"a cup of tea"}] },
      { id:"w16-06", char:"热", pinyin:"rè", meaning:"hot", examples:[{zh:"热茶",en:"hot tea"},{zh:"热水",en:"hot water"}] },
      { id:"w16-07", char:"冷", pinyin:"lěng", meaning:"cold", examples:[{zh:"冷水",en:"cold water"},{zh:"冷饮",en:"cold drink"}] },
      { id:"w13-03", char:"店", pinyin:"diàn", meaning:"shop", examples:[{zh:"面包店",en:"bakery"},{zh:"商店",en:"shop"}] }
    ]
  },
  {
    week: 2,
    title: "Food & drink",
    cards: [
      { id:"w11-01", char:"饭", pinyin:"fàn", meaning:"meal / rice", examples:[{zh:"米饭",en:"cooked rice"},{zh:"饭馆",en:"restaurant"}] },
      { id:"w11-05", char:"肉", pinyin:"ròu", meaning:"meat", examples:[{zh:"牛肉",en:"beef"},{zh:"猪肉",en:"pork"}] },
      { id:"w11-06", char:"鱼", pinyin:"yú", meaning:"fish", examples:[{zh:"鱼肉",en:"fish meat"},{zh:"钓鱼",en:"fishing"}] },
      { id:"w11-07", char:"辣", pinyin:"là", meaning:"spicy", examples:[{zh:"辣椒",en:"chili pepper"},{zh:"麻辣",en:"numbing-spicy"}] },
      { id:"w11-09", char:"吃", pinyin:"chī", meaning:"eat", examples:[{zh:"吃饭",en:"eat a meal"},{zh:"小吃",en:"snacks"}] },
      { id:"w11-10", char:"喝", pinyin:"hē", meaning:"drink", examples:[{zh:"喝水",en:"drink water"},{zh:"喝茶",en:"drink tea"}] },
      { id:"w11-11", char:"菜", pinyin:"cài", meaning:"dish / vegetable", examples:[{zh:"菜单",en:"menu"},{zh:"青菜",en:"greens"}] },
      { id:"w11-12", char:"汤", pinyin:"tāng", meaning:"soup", examples:[{zh:"汤面",en:"noodle soup"},{zh:"鸡汤",en:"chicken soup"}] },
      { id:"w29-11", char:"果", pinyin:"guǒ", meaning:"fruit", examples:[{zh:"水果",en:"fruit"},{zh:"果酱",en:"jam"}] },
      { id:"w27-10", char:"酱", pinyin:"jiàng", meaning:"sauce / jam", examples:[{zh:"果酱",en:"jam"},{zh:"花生酱",en:"peanut butter"}] },
      { id:"w29-01", char:"咖", pinyin:"kā", meaning:"coffee (in 咖啡)", examples:[{zh:"咖啡",en:"coffee"},{zh:"咖啡馆",en:"coffee shop"}] },
      { id:"w29-02", char:"啡", pinyin:"fēi", meaning:"coffee (in 咖啡)", examples:[{zh:"咖啡",en:"coffee"},{zh:"咖啡店",en:"coffee shop"}] }
    ]
  },
  {
    week: 3,
    title: "On the menu",
    cards: [
      { id:"w12-01", char:"牛", pinyin:"niú", meaning:"cow / beef", examples:[{zh:"牛肉",en:"beef"},{zh:"牛奶",en:"milk"}] },
      { id:"w12-02", char:"鸡", pinyin:"jī", meaning:"chicken", examples:[{zh:"鸡肉",en:"chicken meat"},{zh:"鸡蛋",en:"egg"}] },
      { id:"w12-03", char:"鸭", pinyin:"yā", meaning:"duck", examples:[{zh:"烤鸭",en:"roast duck"},{zh:"鸭肉",en:"duck meat"}] },
      { id:"w12-04", char:"猪", pinyin:"zhū", meaning:"pig / pork", examples:[{zh:"猪肉",en:"pork"}] },
      { id:"w12-05", char:"羊", pinyin:"yáng", meaning:"sheep / goat", examples:[{zh:"羊肉",en:"lamb / mutton"}] },
      { id:"w12-06", char:"虾", pinyin:"xiā", meaning:"shrimp", examples:[{zh:"虾仁",en:"shrimp meat"},{zh:"龙虾",en:"lobster"}] },
      { id:"w12-08", char:"米", pinyin:"mǐ", meaning:"rice (grain)", examples:[{zh:"米饭",en:"cooked rice"},{zh:"大米",en:"rice"}] },
      { id:"w12-10", char:"酒", pinyin:"jiǔ", meaning:"alcohol / wine", examples:[{zh:"啤酒",en:"beer"},{zh:"酒店",en:"hotel"}] },
      { id:"w12-11", char:"盐", pinyin:"yán", meaning:"salt", examples:[{zh:"食盐",en:"table salt"}] },
      { id:"w12-12", char:"粥", pinyin:"zhōu", meaning:"congee / rice porridge", examples:[{zh:"白粥",en:"plain congee"},{zh:"粥店",en:"congee shop"}] },
      { id:"bakery-gao", char:"糕", pinyin:"gāo", meaning:"cake / pastry", examples:[{zh:"蛋糕",en:"cake"},{zh:"糕点",en:"pastries"}] },
      { id:"bakery-zhi", char:"芝", pinyin:"zhī", meaning:"sesame / cheese (in 芝士)", examples:[{zh:"芝士",en:"cheese"},{zh:"芝麻",en:"sesame"}] }
    ]
  },
  {
    week: 4,
    title: "Shops & money",
    cards: [
      { id:"w13-01", char:"餐", pinyin:"cān", meaning:"meal", examples:[{zh:"餐厅",en:"restaurant"},{zh:"早餐",en:"breakfast"}] },
      { id:"w13-02", char:"馆", pinyin:"guǎn", meaning:"hall / inn", examples:[{zh:"饭馆",en:"restaurant"},{zh:"旅馆",en:"inn"}] },
      { id:"w13-04", char:"超", pinyin:"chāo", meaning:"exceed", examples:[{zh:"超市",en:"supermarket"},{zh:"超过",en:"exceed"}] },
      { id:"w13-05", char:"购", pinyin:"gòu", meaning:"buy", examples:[{zh:"购物",en:"shopping"},{zh:"购买",en:"buy / purchase"}] },
      { id:"w13-06", char:"物", pinyin:"wù", meaning:"thing", examples:[{zh:"购物",en:"shopping"},{zh:"食物",en:"food"}] },
      { id:"w13-07", char:"卖", pinyin:"mài", meaning:"sell", examples:[{zh:"卖票",en:"sell tickets"},{zh:"买卖",en:"buying & selling"}] },
      { id:"w13-08", char:"买", pinyin:"mǎi", meaning:"buy", examples:[{zh:"买票",en:"buy a ticket"},{zh:"购买",en:"purchase"}] },
      { id:"w13-09", char:"价", pinyin:"jià", meaning:"price", examples:[{zh:"价格",en:"price"},{zh:"价钱",en:"price"}] },
      { id:"w13-10", char:"格", pinyin:"gé", meaning:"pattern / price", examples:[{zh:"价格",en:"price"},{zh:"合格",en:"qualified"}] },
      { id:"w13-11", char:"钱", pinyin:"qián", meaning:"money", examples:[{zh:"多少钱",en:"how much money"},{zh:"换钱",en:"exchange money"}] },
      { id:"w13-12", char:"元", pinyin:"yuán", meaning:"yuan (currency)", examples:[{zh:"十元",en:"ten yuan"},{zh:"人民币",en:"renminbi (Chinese currency)"}] },
      { id:"bakery-he", char:"盒", pinyin:"hé", meaning:"box", examples:[{zh:"盒子",en:"box"},{zh:"礼盒",en:"gift box"}] }
    ]
  },
  {
    week: 5,
    title: "Directions",
    cards: [
      { id:"dong",  char:"东", pinyin:"dōng",  meaning:"east",       examples:[{zh:"东门",en:"East Gate"},{zh:"东京",en:"Tokyo"}] },
      { id:"nan",   char:"南", pinyin:"nán",   meaning:"south",      examples:[{zh:"南站",en:"South Station"},{zh:"南京",en:"Nanjing"}] },
      { id:"xi",    char:"西", pinyin:"xī",    meaning:"west",       examples:[{zh:"西门",en:"West Gate"},{zh:"西安",en:"Xi'an"}] },
      { id:"bei",   char:"北", pinyin:"běi",   meaning:"north",      examples:[{zh:"北站",en:"North Station"},{zh:"北京",en:"Beijing"}] },
      { id:"zuo",   char:"左", pinyin:"zuǒ",   meaning:"left",       examples:[{zh:"左边",en:"left side"},{zh:"向左",en:"turn left"}] },
      { id:"you",   char:"右", pinyin:"yòu",   meaning:"right",      examples:[{zh:"右边",en:"right side"},{zh:"向右",en:"turn right"}] },
      { id:"qian",  char:"前", pinyin:"qián",  meaning:"front",      examples:[{zh:"前面",en:"in front"},{zh:"前门",en:"front gate"}] },
      { id:"hou",   char:"后", pinyin:"hòu",   meaning:"back",       examples:[{zh:"后面",en:"behind"},{zh:"后门",en:"back gate"}] },
      { id:"shang", char:"上", pinyin:"shàng", meaning:"up / on",    examples:[{zh:"上楼",en:"go upstairs"},{zh:"上车",en:"get on"}] },
      { id:"xia",   char:"下", pinyin:"xià",   meaning:"down / off", examples:[{zh:"下楼",en:"go downstairs"},{zh:"下车",en:"get off"}] },
      { id:"li",    char:"里", pinyin:"lǐ",    meaning:"inside",     examples:[{zh:"里面",en:"inside"},{zh:"这里",en:"here"}] },
      { id:"wai",   char:"外", pinyin:"wài",   meaning:"outside",    examples:[{zh:"外面",en:"outside"},{zh:"外国",en:"foreign country"}] }
    ]
  },
  {
    week: 6,
    title: "Numbers",
    cards: [
      { id:"w2-01", char:"一", pinyin:"yī", meaning:"one", examples:[{zh:"一楼",en:"first floor"},{zh:"一日游",en:"one-day tour"}] },
      { id:"w2-02", char:"二", pinyin:"èr", meaning:"two", examples:[{zh:"二楼",en:"second floor"},{zh:"二号线",en:"Line 2"}] },
      { id:"w2-03", char:"三", pinyin:"sān", meaning:"three", examples:[{zh:"三楼",en:"third floor"},{zh:"三号线",en:"Line 3"}] },
      { id:"w2-04", char:"四", pinyin:"sì", meaning:"four", examples:[{zh:"四楼",en:"fourth floor"},{zh:"四号",en:"number 4"}] },
      { id:"w2-05", char:"五", pinyin:"wǔ", meaning:"five", examples:[{zh:"五号线",en:"Line 5"},{zh:"五楼",en:"fifth floor"}] },
      { id:"w2-06", char:"六", pinyin:"liù", meaning:"six", examples:[{zh:"六楼",en:"sixth floor"},{zh:"六号",en:"number 6"}] },
      { id:"w2-07", char:"七", pinyin:"qī", meaning:"seven", examples:[{zh:"七号",en:"number 7"},{zh:"七楼",en:"seventh floor"}] },
      { id:"w2-08", char:"八", pinyin:"bā", meaning:"eight", examples:[{zh:"八楼",en:"eighth floor"},{zh:"八号",en:"number 8"}] },
      { id:"w2-09", char:"九", pinyin:"jiǔ", meaning:"nine", examples:[{zh:"九号",en:"number 9"},{zh:"九楼",en:"ninth floor"}] },
      { id:"w2-10", char:"十", pinyin:"shí", meaning:"ten", examples:[{zh:"十楼",en:"tenth floor"},{zh:"十分",en:"very / fully"}] },
      { id:"w2-11", char:"百", pinyin:"bǎi", meaning:"hundred", examples:[{zh:"一百",en:"one hundred"},{zh:"百货商店",en:"department store"}] },
      { id:"w2-12", char:"千", pinyin:"qiān", meaning:"thousand", examples:[{zh:"一千",en:"one thousand"},{zh:"千米",en:"kilometer"}] }
    ]
  },
  {
    week: 7,
    title: "Size, people & amount",
    cards: [
      { id:"w3-01", char:"万", pinyin:"wàn", meaning:"ten thousand", examples:[{zh:"一万",en:"10,000"},{zh:"万岁",en:"long live!"}] },
      { id:"w3-02", char:"大", pinyin:"dà", meaning:"big", examples:[{zh:"大门",en:"main gate"},{zh:"大学",en:"university"}] },
      { id:"w3-03", char:"小", pinyin:"xiǎo", meaning:"small", examples:[{zh:"小心",en:"careful!"},{zh:"小吃",en:"snacks / street food"}] },
      { id:"w3-04", char:"多", pinyin:"duō", meaning:"many / much", examples:[{zh:"多少",en:"how much / how many"},{zh:"很多",en:"a lot"}] },
      { id:"w3-05", char:"男", pinyin:"nán", meaning:"male / man", examples:[{zh:"男厕所",en:"men's restroom"},{zh:"男人",en:"man"}] },
      { id:"w3-06", char:"女", pinyin:"nǚ", meaning:"female / woman", examples:[{zh:"女厕所",en:"women's restroom"},{zh:"女人",en:"woman"}] },
      { id:"w3-07", char:"老", pinyin:"lǎo", meaning:"old (people)", examples:[{zh:"老人",en:"elderly person"},{zh:"老师",en:"teacher"}] },
      { id:"w3-08", char:"少", pinyin:"shǎo", meaning:"few / little", examples:[{zh:"多少",en:"how many"},{zh:"很少",en:"very few"}] },
      { id:"w3-09", char:"新", pinyin:"xīn", meaning:"new", examples:[{zh:"新站",en:"new station"},{zh:"新年",en:"New Year"}] },
      { id:"w3-10", char:"旧", pinyin:"jiù", meaning:"old (things)", examples:[{zh:"旧城",en:"old town"},{zh:"旧书",en:"used book"}] },
      { id:"w3-11", char:"高", pinyin:"gāo", meaning:"tall / high", examples:[{zh:"高铁",en:"high-speed rail"},{zh:"高速公路",en:"expressway"}] },
      { id:"w3-12", char:"人", pinyin:"rén", meaning:"person", examples:[{zh:"行人",en:"pedestrian"},{zh:"人口",en:"population (in Japan: entrance)"}] }
    ]
  },
  {
    week: 8,
    title: "Time & days",
    cards: [
      { id:"w4-01", char:"天", pinyin:"tiān", meaning:"day / sky", examples:[{zh:"今天",en:"today"},{zh:"天气",en:"weather"}] },
      { id:"w4-02", char:"今", pinyin:"jīn", meaning:"today / now", examples:[{zh:"今天",en:"today"},{zh:"今年",en:"this year"}] },
      { id:"w4-03", char:"明", pinyin:"míng", meaning:"bright / tomorrow", examples:[{zh:"明天",en:"tomorrow"},{zh:"明白",en:"understand"}] },
      { id:"w4-04", char:"昨", pinyin:"zuó", meaning:"yesterday", examples:[{zh:"昨天",en:"yesterday"},{zh:"昨晚",en:"last night"}] },
      { id:"w4-05", char:"早", pinyin:"zǎo", meaning:"early / morning", examples:[{zh:"早上",en:"morning"},{zh:"早餐",en:"breakfast"}] },
      { id:"w4-06", char:"晚", pinyin:"wǎn", meaning:"late / evening", examples:[{zh:"晚上",en:"evening"},{zh:"晚餐",en:"dinner"}] },
      { id:"w4-07", char:"时", pinyin:"shí", meaning:"time", examples:[{zh:"小时",en:"hour"},{zh:"时间",en:"time"}] },
      { id:"w4-08", char:"分", pinyin:"fēn", meaning:"minute / point", examples:[{zh:"分钟",en:"minute"},{zh:"部分",en:"part / portion"}] },
      { id:"w4-09", char:"秒", pinyin:"miǎo", meaning:"second", examples:[{zh:"秒钟",en:"second"},{zh:"一秒",en:"one second"}] },
      { id:"w4-10", char:"年", pinyin:"nián", meaning:"year", examples:[{zh:"今年",en:"this year"},{zh:"明年",en:"next year"}] },
      { id:"w4-11", char:"月", pinyin:"yuè", meaning:"month", examples:[{zh:"一月",en:"January"},{zh:"月票",en:"monthly pass"}] },
      { id:"w4-12", char:"日", pinyin:"rì", meaning:"day / sun", examples:[{zh:"日期",en:"date"},{zh:"日本",en:"Japan"}] }
    ]
  },
  {
    week: 9,
    title: "Stations & streets",
    cards: [
      { id:"w5-01", char:"站", pinyin:"zhàn", meaning:"station", examples:[{zh:"车站",en:"station"},{zh:"地铁站",en:"subway station"}] },
      { id:"w5-02", char:"车", pinyin:"chē", meaning:"vehicle / car", examples:[{zh:"火车",en:"train"},{zh:"汽车",en:"car / bus"}] },
      { id:"w5-03", char:"地", pinyin:"dì", meaning:"ground / earth", examples:[{zh:"地铁",en:"subway"},{zh:"地图",en:"map"}] },
      { id:"w5-04", char:"铁", pinyin:"tiě", meaning:"iron", examples:[{zh:"地铁",en:"subway"},{zh:"高铁",en:"high-speed rail"}] },
      { id:"w5-05", char:"公", pinyin:"gōng", meaning:"public", examples:[{zh:"公交",en:"bus (public transit)"},{zh:"公园",en:"park"}] },
      { id:"w5-06", char:"交", pinyin:"jiāo", meaning:"exchange / traffic", examples:[{zh:"公交",en:"bus"},{zh:"交通",en:"traffic / transport"}] },
      { id:"w5-07", char:"机", pinyin:"jī", meaning:"machine", examples:[{zh:"机场",en:"airport"},{zh:"飞机",en:"airplane"}] },
      { id:"w5-08", char:"场", pinyin:"chǎng", meaning:"place / field", examples:[{zh:"机场",en:"airport"},{zh:"广场",en:"plaza / square"}] },
      { id:"w5-09", char:"路", pinyin:"lù", meaning:"road", examples:[{zh:"路口",en:"intersection"},{zh:"马路",en:"road / street"}] },
      { id:"w5-10", char:"街", pinyin:"jiē", meaning:"street", examples:[{zh:"街道",en:"street"},{zh:"街口",en:"street corner"}] },
      { id:"w5-11", char:"桥", pinyin:"qiáo", meaning:"bridge", examples:[{zh:"大桥",en:"big bridge"},{zh:"天桥",en:"footbridge"}] },
      { id:"w5-12", char:"票", pinyin:"piào", meaning:"ticket", examples:[{zh:"车票",en:"train / bus ticket"},{zh:"门票",en:"admission ticket"}] }
    ]
  },
  {
    week: 10,
    title: "Exits, floors & lines",
    cards: [
      { id:"w6-01", char:"出", pinyin:"chū", meaning:"go out / exit", examples:[{zh:"出口",en:"exit"},{zh:"出发",en:"depart"}] },
      { id:"w6-02", char:"口", pinyin:"kǒu", meaning:"mouth / opening", examples:[{zh:"出口",en:"exit"},{zh:"入口",en:"entrance"}] },
      { id:"w6-03", char:"入", pinyin:"rù", meaning:"enter", examples:[{zh:"入口",en:"entrance"},{zh:"进入",en:"enter"}] },
      { id:"w6-04", char:"门", pinyin:"mén", meaning:"door / gate", examples:[{zh:"大门",en:"main gate"},{zh:"门口",en:"doorway / entrance"}] },
      { id:"w6-05", char:"行", pinyin:"xíng", meaning:"go / walk (háng in bank)", examples:[{zh:"行人",en:"pedestrian"},{zh:"银行",en:"bank"}] },
      { id:"w6-06", char:"线", pinyin:"xiàn", meaning:"line / route", examples:[{zh:"地铁线",en:"subway line"},{zh:"路线",en:"route"}] },
      { id:"w6-07", char:"号", pinyin:"hào", meaning:"number", examples:[{zh:"二号线",en:"Line 2"},{zh:"号码",en:"number"}] },
      { id:"w6-08", char:"层", pinyin:"céng", meaning:"floor / layer", examples:[{zh:"一层",en:"first floor"},{zh:"楼层",en:"floor (of a building)"}] },
      { id:"w6-09", char:"楼", pinyin:"lóu", meaning:"building / floor", examples:[{zh:"楼上",en:"upstairs"},{zh:"大楼",en:"building"}] },
      { id:"w6-10", char:"电", pinyin:"diàn", meaning:"electricity", examples:[{zh:"电梯",en:"elevator"},{zh:"电话",en:"telephone"}] },
      { id:"w6-11", char:"梯", pinyin:"tī", meaning:"stairs / ladder", examples:[{zh:"电梯",en:"elevator"},{zh:"楼梯",en:"stairs"}] },
      { id:"w6-12", char:"向", pinyin:"xiàng", meaning:"toward", examples:[{zh:"方向",en:"direction"},{zh:"向左",en:"turn left"}] }
    ]
  },
  {
    week: 11,
    title: "Arrive, depart & transfer",
    cards: [
      { id:"w7-01", char:"到", pinyin:"dào", meaning:"arrive", examples:[{zh:"到达",en:"arrive"},{zh:"到站",en:"arrive at the station"}] },
      { id:"w7-02", char:"达", pinyin:"dá", meaning:"reach", examples:[{zh:"到达",en:"arrive"},{zh:"直达",en:"direct (no transfer)"}] },
      { id:"w7-03", char:"发", pinyin:"fā", meaning:"depart / send", examples:[{zh:"出发",en:"depart"},{zh:"发现",en:"discover"}] },
      { id:"w7-04", char:"终", pinyin:"zhōng", meaning:"end / final", examples:[{zh:"终点",en:"terminus"},{zh:"终点站",en:"final stop"}] },
      { id:"w7-05", char:"点", pinyin:"diǎn", meaning:"point / spot", examples:[{zh:"终点",en:"terminus"},{zh:"一点",en:"a little"}] },
      { id:"w7-06", char:"换", pinyin:"huàn", meaning:"change / exchange", examples:[{zh:"换乘",en:"transfer"},{zh:"换钱",en:"exchange money"}] },
      { id:"w7-07", char:"乘", pinyin:"chéng", meaning:"ride", examples:[{zh:"换乘",en:"transfer"},{zh:"乘客",en:"passenger"}] },
      { id:"w7-08", char:"停", pinyin:"tíng", meaning:"stop", examples:[{zh:"停车",en:"parking / stop the car"},{zh:"停站",en:"stop at a station"}] },
      { id:"w7-09", char:"去", pinyin:"qù", meaning:"go", examples:[{zh:"去机场",en:"go to the airport"},{zh:"过去",en:"go over / past"}] },
      { id:"w7-10", char:"来", pinyin:"lái", meaning:"come", examples:[{zh:"来自",en:"come from"},{zh:"过来",en:"come over"}] },
      { id:"w7-11", char:"回", pinyin:"huí", meaning:"return", examples:[{zh:"回家",en:"go home"},{zh:"回程",en:"return trip"}] },
      { id:"w7-12", char:"进", pinyin:"jìn", meaning:"enter", examples:[{zh:"进站",en:"enter the station"},{zh:"进口",en:"entrance / import"}] }
    ]
  },
  {
    week: 12,
    title: "Cities & landscape",
    cards: [
      { id:"w8-01", char:"城", pinyin:"chéng", meaning:"city", examples:[{zh:"城市",en:"city"},{zh:"城墙",en:"city wall"}] },
      { id:"w8-02", char:"市", pinyin:"shì", meaning:"city / market", examples:[{zh:"城市",en:"city"},{zh:"超市",en:"supermarket"}] },
      { id:"w8-03", char:"区", pinyin:"qū", meaning:"district / area", examples:[{zh:"地区",en:"area / region"},{zh:"市区",en:"downtown"}] },
      { id:"w8-04", char:"镇", pinyin:"zhèn", meaning:"town", examples:[{zh:"小镇",en:"small town"},{zh:"城镇",en:"towns"}] },
      { id:"w8-05", char:"村", pinyin:"cūn", meaning:"village", examples:[{zh:"村子",en:"village"},{zh:"农村",en:"countryside"}] },
      { id:"w8-06", char:"港", pinyin:"gǎng", meaning:"port / harbor", examples:[{zh:"港口",en:"port"},{zh:"香港",en:"Hong Kong"}] },
      { id:"w8-07", char:"岛", pinyin:"dǎo", meaning:"island", examples:[{zh:"小岛",en:"small island"},{zh:"青岛",en:"Qingdao"}] },
      { id:"w8-08", char:"海", pinyin:"hǎi", meaning:"sea", examples:[{zh:"海边",en:"seaside"},{zh:"上海",en:"Shanghai"}] },
      { id:"w8-09", char:"河", pinyin:"hé", meaning:"river", examples:[{zh:"河边",en:"riverside"},{zh:"黄河",en:"Yellow River"}] },
      { id:"w8-10", char:"湖", pinyin:"hú", meaning:"lake", examples:[{zh:"湖边",en:"lakeside"},{zh:"西湖",en:"West Lake"}] },
      { id:"w8-11", char:"山", pinyin:"shān", meaning:"mountain", examples:[{zh:"山上",en:"on the mountain"},{zh:"黄山",en:"Huangshan"}] },
      { id:"w8-12", char:"气", pinyin:"qì", meaning:"air", examples:[{zh:"天气",en:"weather"},{zh:"空气",en:"air"}] }
    ]
  },
  {
    week: 13,
    title: "Tickets, seats & luggage",
    cards: [
      { id:"w9-01", char:"售", pinyin:"shòu", meaning:"sell", examples:[{zh:"售票",en:"ticket sales"},{zh:"售票处",en:"ticket office"}] },
      { id:"w9-02", char:"检", pinyin:"jiǎn", meaning:"check / inspect", examples:[{zh:"安检",en:"security check"},{zh:"检查",en:"inspect"}] },
      { id:"w9-03", char:"安", pinyin:"ān", meaning:"safe / peace", examples:[{zh:"安检",en:"security check"},{zh:"安全",en:"safety / safe"}] },
      { id:"w9-04", char:"候", pinyin:"hòu", meaning:"wait", examples:[{zh:"候车",en:"wait for a train"},{zh:"候机厅",en:"departure lounge"}] },
      { id:"w9-05", char:"厅", pinyin:"tīng", meaning:"hall", examples:[{zh:"大厅",en:"lobby / hall"},{zh:"候车厅",en:"waiting hall"}] },
      { id:"w9-06", char:"台", pinyin:"tái", meaning:"platform", examples:[{zh:"站台",en:"platform"},{zh:"台阶",en:"steps"}] },
      { id:"w9-07", char:"座", pinyin:"zuò", meaning:"seat", examples:[{zh:"座位",en:"seat"},{zh:"座号",en:"seat number"}] },
      { id:"w9-08", char:"位", pinyin:"wèi", meaning:"place / seat", examples:[{zh:"座位",en:"seat"},{zh:"位置",en:"location"}] },
      { id:"w9-09", char:"自", pinyin:"zì", meaning:"self", examples:[{zh:"自动",en:"automatic"},{zh:"自己",en:"oneself"}] },
      { id:"w9-10", char:"动", pinyin:"dòng", meaning:"move", examples:[{zh:"自动",en:"automatic"},{zh:"动物",en:"animal"}] },
      { id:"w9-12", char:"李", pinyin:"lǐ", meaning:"luggage (in 行李)", examples:[{zh:"行李",en:"luggage / baggage"}] },
      { id:"w30-12", char:"袋", pinyin:"dài", meaning:"bag", examples:[{zh:"购物袋",en:"shopping bag"},{zh:"行李袋",en:"luggage bag"}] }
    ]
  },
  {
    week: 14,
    title: "Ways to travel",
    cards: [
      { id:"w10-01", char:"飞", pinyin:"fēi", meaning:"fly", examples:[{zh:"飞机",en:"airplane"},{zh:"飞机场",en:"airport"}] },
      { id:"w10-02", char:"船", pinyin:"chuán", meaning:"boat / ship", examples:[{zh:"轮船",en:"ferry / ship"},{zh:"船票",en:"boat ticket"}] },
      { id:"w10-03", char:"汽", pinyin:"qì", meaning:"steam", examples:[{zh:"汽车",en:"car"},{zh:"汽水",en:"soda"}] },
      { id:"w10-04", char:"租", pinyin:"zū", meaning:"rent", examples:[{zh:"出租车",en:"taxi"},{zh:"租房",en:"rent a room"}] },
      { id:"w10-05", char:"骑", pinyin:"qí", meaning:"ride (bike / horse)", examples:[{zh:"骑车",en:"ride a bike"}] },
      { id:"w10-06", char:"步", pinyin:"bù", meaning:"step", examples:[{zh:"步行",en:"walk / on foot"},{zh:"散步",en:"stroll"}] },
      { id:"w10-07", char:"走", pinyin:"zǒu", meaning:"walk / go", examples:[{zh:"走路",en:"walk"},{zh:"走开",en:"go away"}] },
      { id:"w10-08", char:"游", pinyin:"yóu", meaning:"travel / swim", examples:[{zh:"旅游",en:"travel / tourism"},{zh:"游泳",en:"swim"}] },
      { id:"w10-09", char:"旅", pinyin:"lǚ", meaning:"travel", examples:[{zh:"旅游",en:"travel"},{zh:"旅馆",en:"inn / hotel"}] },
      { id:"w10-10", char:"客", pinyin:"kè", meaning:"guest / passenger", examples:[{zh:"乘客",en:"passenger"},{zh:"客人",en:"guest"}] },
      { id:"w10-11", char:"运", pinyin:"yùn", meaning:"transport", examples:[{zh:"运输",en:"transport"},{zh:"幸运",en:"lucky"}] },
      { id:"w10-12", char:"贵", pinyin:"guì", meaning:"expensive", examples:[{zh:"太贵了",en:"too expensive"},{zh:"便宜",en:"cheap (the opposite)"}] }
    ]
  },
  {
    week: 15,
    title: "Hotel & room",
    cards: [
      { id:"w14-01", char:"宿", pinyin:"sù", meaning:"stay overnight", examples:[{zh:"住宿",en:"lodging"},{zh:"宿舍",en:"dormitory"}] },
      { id:"w14-02", char:"房", pinyin:"fáng", meaning:"room / house", examples:[{zh:"房间",en:"room"},{zh:"房卡",en:"room key card"}] },
      { id:"w14-03", char:"床", pinyin:"chuáng", meaning:"bed", examples:[{zh:"大床房",en:"king room"},{zh:"床上",en:"on the bed"}] },
      { id:"w14-04", char:"浴", pinyin:"yù", meaning:"bath", examples:[{zh:"浴室",en:"bathroom"},{zh:"淋浴",en:"shower"}] },
      { id:"w14-05", char:"室", pinyin:"shì", meaning:"room", examples:[{zh:"浴室",en:"bathroom"},{zh:"休息室",en:"lounge"}] },
      { id:"w14-06", char:"卫", pinyin:"wèi", meaning:"hygiene (in 卫生)", examples:[{zh:"卫生间",en:"restroom"},{zh:"卫生",en:"hygiene"}] },
      { id:"w14-07", char:"生", pinyin:"shēng", meaning:"life / birth", examples:[{zh:"卫生间",en:"restroom"},{zh:"学生",en:"student"}] },
      { id:"w14-08", char:"洗", pinyin:"xǐ", meaning:"wash", examples:[{zh:"洗手间",en:"restroom"},{zh:"洗澡",en:"take a shower"}] },
      { id:"w14-09", char:"手", pinyin:"shǒu", meaning:"hand", examples:[{zh:"洗手",en:"wash hands"},{zh:"手机",en:"cell phone"}] },
      { id:"w14-10", char:"厕", pinyin:"cè", meaning:"toilet", examples:[{zh:"厕所",en:"toilet / restroom"},{zh:"男厕",en:"men's toilet"}] },
      { id:"w14-11", char:"所", pinyin:"suǒ", meaning:"place", examples:[{zh:"厕所",en:"toilet"},{zh:"所有",en:"all"}] },
      { id:"w14-12", char:"住", pinyin:"zhù", meaning:"live / stay", examples:[{zh:"住宿",en:"lodging"},{zh:"住店",en:"stay at an inn"}] }
    ]
  },
  {
    week: 16,
    title: "Open, closed & free",
    cards: [
      { id:"w15-01", char:"开", pinyin:"kāi", meaning:"open", examples:[{zh:"开门",en:"open the door"},{zh:"开水",en:"boiled water"}] },
      { id:"w15-02", char:"关", pinyin:"guān", meaning:"close", examples:[{zh:"关门",en:"close the door"},{zh:"关系",en:"relation"}] },
      { id:"w15-03", char:"营", pinyin:"yíng", meaning:"operate", examples:[{zh:"营业",en:"open for business"},{zh:"营业时间",en:"business hours"}] },
      { id:"w15-04", char:"业", pinyin:"yè", meaning:"business / work", examples:[{zh:"营业",en:"open for business"},{zh:"作业",en:"homework"}] },
      { id:"w15-05", char:"休", pinyin:"xiū", meaning:"rest", examples:[{zh:"休息",en:"rest"},{zh:"休息室",en:"lounge"}] },
      { id:"w15-06", char:"息", pinyin:"xī", meaning:"rest / breath", examples:[{zh:"休息",en:"rest"},{zh:"信息",en:"information"}] },
      { id:"w15-07", char:"免", pinyin:"miǎn", meaning:"free of", examples:[{zh:"免费",en:"free of charge"},{zh:"免税",en:"duty-free"}] },
      { id:"w15-08", char:"费", pinyin:"fèi", meaning:"fee", examples:[{zh:"免费",en:"free of charge"},{zh:"费用",en:"cost / fee"}] },
      { id:"w15-09", char:"有", pinyin:"yǒu", meaning:"have", examples:[{zh:"有人",en:"someone is here / occupied"},{zh:"没有",en:"don't have"}] },
      { id:"w15-10", char:"无", pinyin:"wú", meaning:"without", examples:[{zh:"无线",en:"wireless"},{zh:"无烟",en:"smoke-free"}] },
      { id:"w15-11", char:"空", pinyin:"kōng", meaning:"empty", examples:[{zh:"空房",en:"vacant room"},{zh:"天空",en:"sky"}] },
      { id:"w15-12", char:"满", pinyin:"mǎn", meaning:"full", examples:[{zh:"满房",en:"fully booked"},{zh:"满意",en:"satisfied"}] }
    ]
  },
  {
    week: 17,
    title: "Health & help",
    cards: [
      { id:"w16-01", char:"医", pinyin:"yī", meaning:"medical", examples:[{zh:"医院",en:"hospital"},{zh:"医生",en:"doctor"}] },
      { id:"w16-02", char:"院", pinyin:"yuàn", meaning:"institution", examples:[{zh:"医院",en:"hospital"},{zh:"学院",en:"college"}] },
      { id:"w16-03", char:"药", pinyin:"yào", meaning:"medicine", examples:[{zh:"药店",en:"pharmacy"},{zh:"吃药",en:"take medicine"}] },
      { id:"w16-04", char:"病", pinyin:"bìng", meaning:"illness", examples:[{zh:"生病",en:"get sick"},{zh:"病人",en:"patient"}] },
      { id:"w16-05", char:"痛", pinyin:"tòng", meaning:"pain", examples:[{zh:"头痛",en:"headache"}] },
      { id:"w16-08", char:"冰", pinyin:"bīng", meaning:"ice", examples:[{zh:"冰水",en:"ice water"},{zh:"冰箱",en:"refrigerator"}] },
      { id:"w16-09", char:"火", pinyin:"huǒ", meaning:"fire", examples:[{zh:"火车",en:"train"},{zh:"火锅",en:"hot pot"}] },
      { id:"w16-10", char:"警", pinyin:"jǐng", meaning:"police / alert", examples:[{zh:"警察",en:"police"},{zh:"警告",en:"warning"}] },
      { id:"w16-11", char:"察", pinyin:"chá", meaning:"examine", examples:[{zh:"警察",en:"police"}] },
      { id:"w16-12", char:"救", pinyin:"jiù", meaning:"rescue", examples:[{zh:"救护车",en:"ambulance"},{zh:"救命",en:"help! (emergency)"}] },
      { id:"w35-04", char:"士", pinyin:"shì", meaning:"person (in 护士) / cheese (in 芝士)", examples:[{zh:"护士",en:"nurse"},{zh:"芝士",en:"cheese"}] },
      { id:"bakery-gan", char:"干", pinyin:"gān", meaning:"dry", examples:[{zh:"饼干",en:"cookies / crackers"},{zh:"干咳",en:"dry cough"}] }
    ]
  },
  {
    week: 18,
    title: "Japan: kanji that change shape",
    cards: [
      { id:"w17-01", char:"車", pinyin:"kuruma (Japanese) · chē", meaning:"car / vehicle — Japanese form of 车", examples:[{zh:"電車",en:"train (Japanese)"},{zh:"駐車場",en:"parking lot (Japanese)"}] },
      { id:"w17-02", char:"東", pinyin:"higashi (Japanese) · dōng", meaning:"east — Japanese form of 东", examples:[{zh:"東京",en:"Tokyo"},{zh:"東口",en:"east exit (Japanese)"}] },
      { id:"w17-03", char:"門", pinyin:"mon (Japanese) · mén", meaning:"gate — Japanese form of 门", examples:[{zh:"正門",en:"main gate (Japanese)"},{zh:"門前",en:"in front of the gate (Japanese)"}] },
      { id:"w17-04", char:"駅", pinyin:"eki (Japanese)", meaning:"station — Japanese station character", examples:[{zh:"駅前",en:"in front of the station (Japanese)"},{zh:"東京駅",en:"Tokyo Station"}] },
      { id:"w17-05", char:"円", pinyin:"en (Japanese)", meaning:"yen — Japanese currency character", examples:[{zh:"100円",en:"100 yen"},{zh:"千円",en:"1,000 yen"}] },
      { id:"w17-06", char:"気", pinyin:"ki (Japanese) · qì", meaning:"air / spirit — Japanese form of 气", examples:[{zh:"天気",en:"weather (Japanese)"},{zh:"電気",en:"electricity (Japanese)"}] },
      { id:"w17-07", char:"広", pinyin:"hiro (Japanese) · guǎng", meaning:"wide — Japanese form of 广", examples:[{zh:"広島",en:"Hiroshima"},{zh:"広場",en:"plaza (Japanese)"}] },
      { id:"w17-08", char:"図", pinyin:"zu (Japanese) · tú", meaning:"map / picture — Japanese form of 图", examples:[{zh:"地図",en:"map (Japanese)"},{zh:"図書館",en:"library (Japanese)"}] },
      { id:"w17-09", char:"売", pinyin:"bai (Japanese) · mài", meaning:"sell — Japanese form of 卖", examples:[{zh:"売店",en:"shop / kiosk (Japanese)"},{zh:"売り場",en:"sales floor (Japanese)"}] },
      { id:"w17-10", char:"買", pinyin:"kai (Japanese) · mǎi", meaning:"buy — Japanese form of 买", examples:[{zh:"買い物",en:"shopping (Japanese)"}] },
      { id:"w17-11", char:"飲", pinyin:"in (Japanese) · yǐn", meaning:"drink — Japanese form of 饮", examples:[{zh:"飲み物",en:"drinks (Japanese)"},{zh:"飲食",en:"food & drink (Japanese)"}] },
      { id:"w17-12", char:"楽", pinyin:"raku (Japanese) · lè", meaning:"happy / music — Japanese form of 乐", examples:[{zh:"音楽",en:"music (Japanese)"},{zh:"楽しい",en:"fun (Japanese)"}] }
    ]
  },
  {
    week: 19,
    title: "Japan: place names",
    cards: [
      { id:"w18-01", char:"本", pinyin:"běn", meaning:"origin — Japan in 日本", examples:[{zh:"日本",en:"Japan"},{zh:"本人",en:"oneself"}] },
      { id:"w18-02", char:"京", pinyin:"jīng", meaning:"capital", examples:[{zh:"北京",en:"Beijing"},{zh:"東京",en:"Tokyo (Japanese form of 东)"}] },
      { id:"w18-03", char:"阪", pinyin:"sǎn", meaning:"slope — in 大阪 (Osaka)", examples:[{zh:"大阪",en:"Osaka (Japanese city)"}] },
      { id:"w18-04", char:"都", pinyin:"dū", meaning:"capital / city", examples:[{zh:"京都",en:"Kyoto"},{zh:"首都",en:"capital city"}] },
      { id:"w18-05", char:"奈", pinyin:"nài", meaning:"in 奈良 (Nara)", examples:[{zh:"奈良",en:"Nara (Japanese city)"}] },
      { id:"w18-06", char:"神", pinyin:"shén", meaning:"god / spirit", examples:[{zh:"神戸",en:"Kobe (Japanese city)"},{zh:"神社",en:"shrine (Japanese)"}] },
      { id:"w18-07", char:"戸", pinyin:"ko (Japanese)", meaning:"door / household — Japanese form of 户", examples:[{zh:"神戸",en:"Kobe (Japanese city)"}] },
      { id:"w18-08", char:"横", pinyin:"héng", meaning:"horizontal", examples:[{zh:"横浜",en:"Yokohama (Japanese city)"},{zh:"横断歩道",en:"crosswalk (Japanese)"}] },
      { id:"w18-09", char:"浜", pinyin:"bīn", meaning:"shore — Japanese form of 滨", examples:[{zh:"横浜",en:"Yokohama"},{zh:"海浜",en:"seaside (Japanese)"}] },
      { id:"w18-10", char:"名", pinyin:"míng", meaning:"name", examples:[{zh:"名字",en:"name"},{zh:"名古屋",en:"Nagoya (Japanese city)"}] },
      { id:"w18-11", char:"古", pinyin:"gǔ", meaning:"ancient", examples:[{zh:"古城",en:"old town / castle"},{zh:"名古屋",en:"Nagoya"}] },
      { id:"w18-12", char:"屋", pinyin:"wū", meaning:"house / room", examples:[{zh:"屋子",en:"room"},{zh:"名古屋",en:"Nagoya"}] }
    ]
  },
  {
    week: 20,
    title: "Japan: landscape & districts",
    cards: [
      { id:"w19-01", char:"川", pinyin:"chuān", meaning:"river", examples:[{zh:"四川",en:"Sichuan"},{zh:"川口",en:"Kawaguchi (Japanese place)"}] },
      { id:"w19-02", char:"田", pinyin:"tián", meaning:"field", examples:[{zh:"田地",en:"farmland"},{zh:"田中",en:"Tanaka (Japanese name)"}] },
      { id:"w19-03", char:"町", pinyin:"machi (Japanese) · zhēn", meaning:"town / district (Japanese)", examples:[{zh:"町内",en:"neighborhood (Japanese)"},{zh:"下町",en:"old downtown (Japanese)"}] },
      { id:"w19-04", char:"県", pinyin:"ken (Japanese)", meaning:"prefecture — Japanese form of 县", examples:[{zh:"県庁",en:"prefectural office (Japanese)"},{zh:"神奈川県",en:"Kanagawa Prefecture"}] },
      { id:"w19-05", char:"橋", pinyin:"hashi (Japanese) · qiáo", meaning:"bridge — Japanese form of 桥", examples:[{zh:"日本橋",en:"Nihonbashi (Tokyo)"},{zh:"橋の上",en:"on the bridge (Japanese)"}] },
      { id:"w19-06", char:"坂", pinyin:"sǎn", meaning:"slope", examples:[{zh:"坂道",en:"slope road (Japanese)"},{zh:"上り坂",en:"uphill slope (Japanese)"}] },
      { id:"w19-07", char:"池", pinyin:"chí", meaning:"pond", examples:[{zh:"池塘",en:"pond"},{zh:"池袋",en:"Ikebukuro (Tokyo)"}] },
      { id:"w19-08", char:"森", pinyin:"sēn", meaning:"forest", examples:[{zh:"森林",en:"forest"},{zh:"青森",en:"Aomori (Japanese city)"}] },
      { id:"w19-09", char:"林", pinyin:"lín", meaning:"woods", examples:[{zh:"林间",en:"in the woods"},{zh:"小林",en:"Kobayashi (Japanese surname)"}] },
      { id:"w19-10", char:"石", pinyin:"shí", meaning:"stone", examples:[{zh:"石头",en:"stone"},{zh:"石川",en:"Ishikawa (Japanese prefecture)"}] },
      { id:"w19-11", char:"原", pinyin:"yuán", meaning:"plain / origin", examples:[{zh:"草原",en:"grassland"},{zh:"原宿",en:"Harajuku (Tokyo)"}] },
      { id:"w19-12", char:"野", pinyin:"yě", meaning:"field / wild", examples:[{zh:"野外",en:"outdoors"},{zh:"上野",en:"Ueno (Tokyo)"}] }
    ]
  },
  {
    week: 21,
    title: "Warnings & requests",
    cards: [
      { id:"w20-01", char:"禁", pinyin:"jìn", meaning:"forbid", examples:[{zh:"禁止",en:"prohibited"},{zh:"禁烟",en:"no smoking"}] },
      { id:"w20-02", char:"止", pinyin:"zhǐ", meaning:"stop", examples:[{zh:"禁止",en:"prohibited"},{zh:"停止",en:"stop"}] },
      { id:"w20-03", char:"注", pinyin:"zhù", meaning:"note / pour", examples:[{zh:"注意",en:"attention / caution"},{zh:"注册",en:"register"}] },
      { id:"w20-04", char:"意", pinyin:"yì", meaning:"meaning / idea", examples:[{zh:"注意",en:"attention"},{zh:"意思",en:"meaning"}] },
      { id:"w20-05", char:"危", pinyin:"wēi", meaning:"danger", examples:[{zh:"危险",en:"danger / dangerous"}] },
      { id:"w20-06", char:"险", pinyin:"xiǎn", meaning:"danger / risk", examples:[{zh:"危险",en:"danger"},{zh:"保险",en:"insurance"}] },
      { id:"w20-07", char:"请", pinyin:"qǐng", meaning:"please", examples:[{zh:"请进",en:"please come in"},{zh:"请勿",en:"please do not"}] },
      { id:"w20-08", char:"勿", pinyin:"wù", meaning:"do not", examples:[{zh:"请勿吸烟",en:"please do not smoke"},{zh:"请勿拍照",en:"no photos, please"}] },
      { id:"w20-09", char:"使", pinyin:"shǐ", meaning:"use / make", examples:[{zh:"使用",en:"use"},{zh:"大使馆",en:"embassy"}] },
      { id:"w20-10", char:"用", pinyin:"yòng", meaning:"use", examples:[{zh:"使用",en:"use"},{zh:"不用",en:"no need"}] },
      { id:"w20-11", char:"服", pinyin:"fú", meaning:"serve / clothes", examples:[{zh:"服务",en:"service"},{zh:"衣服",en:"clothes"}] },
      { id:"w20-12", char:"务", pinyin:"wù", meaning:"affair / service", examples:[{zh:"服务",en:"service"},{zh:"服务台",en:"service / information desk"}] }
    ]
  },
  {
    week: 22,
    title: "Information & places",
    cards: [
      { id:"w21-01", char:"信", pinyin:"xìn", meaning:"letter / believe", examples:[{zh:"信息",en:"information"},{zh:"微信",en:"WeChat"}] },
      { id:"w21-02", char:"问", pinyin:"wèn", meaning:"ask", examples:[{zh:"问题",en:"question"},{zh:"问路",en:"ask directions"}] },
      { id:"w21-03", char:"询", pinyin:"xún", meaning:"inquire", examples:[{zh:"查询",en:"look up / inquire"},{zh:"问询处",en:"information desk"}] },
      { id:"w21-04", char:"谢", pinyin:"xiè", meaning:"thank", examples:[{zh:"谢谢",en:"thank you"},{zh:"感谢",en:"thanks / gratitude"}] },
      { id:"w21-05", char:"导", pinyin:"dǎo", meaning:"guide", examples:[{zh:"导航",en:"navigation"},{zh:"导游",en:"tour guide"}] },
      { id:"w21-06", char:"览", pinyin:"lǎn", meaning:"view", examples:[{zh:"游览",en:"sightseeing"},{zh:"展览",en:"exhibition"}] },
      { id:"w21-07", char:"图", pinyin:"tú", meaning:"picture / map", examples:[{zh:"地图",en:"map"},{zh:"图书馆",en:"library"}] },
      { id:"w21-08", char:"书", pinyin:"shū", meaning:"book", examples:[{zh:"图书馆",en:"library"},{zh:"书店",en:"bookstore"}] },
      { id:"w21-09", char:"学", pinyin:"xué", meaning:"learn / study", examples:[{zh:"学校",en:"school"},{zh:"学生",en:"student"}] },
      { id:"w21-10", char:"校", pinyin:"xiào", meaning:"school", examples:[{zh:"学校",en:"school"},{zh:"校园",en:"campus"}] },
      { id:"w21-11", char:"园", pinyin:"yuán", meaning:"garden / park", examples:[{zh:"公园",en:"park"},{zh:"花园",en:"garden"}] },
      { id:"w21-12", char:"语", pinyin:"yǔ", meaning:"language", examples:[{zh:"汉语",en:"Chinese language"},{zh:"英语",en:"English"}] }
    ]
  },
  {
    week: 23,
    title: "Final sign words",
    cards: [
      { id:"w22-01", char:"登", pinyin:"dēng", meaning:"board / climb", examples:[{zh:"登机",en:"board a flight"},{zh:"登机口",en:"boarding gate"}] },
      { id:"w22-02", char:"远", pinyin:"yuǎn", meaning:"far", examples:[{zh:"远处",en:"in the distance"},{zh:"多远",en:"how far"}] },
      { id:"w22-03", char:"近", pinyin:"jìn", meaning:"near", examples:[{zh:"附近",en:"nearby"},{zh:"最近",en:"recently / nearest"}] },
      { id:"w22-04", char:"直", pinyin:"zhí", meaning:"straight / direct", examples:[{zh:"直达",en:"direct"},{zh:"一直",en:"straight on / always"}] },
      { id:"w22-05", char:"转", pinyin:"zhuǎn", meaning:"turn", examples:[{zh:"转弯",en:"turn (a corner)"},{zh:"左转",en:"turn left"}] },
      { id:"w22-06", char:"附", pinyin:"fù", meaning:"attach / near", examples:[{zh:"附近",en:"nearby"},{zh:"附上",en:"attached"}] },
      { id:"w22-07", char:"共", pinyin:"gòng", meaning:"together / common", examples:[{zh:"公共",en:"public"},{zh:"一共",en:"in total"}] },
      { id:"w22-08", char:"私", pinyin:"sī", meaning:"private", examples:[{zh:"私人",en:"private / personal"},{zh:"私家车",en:"private car"}] },
      { id:"w22-09", char:"专", pinyin:"zhuān", meaning:"special / dedicated", examples:[{zh:"专用",en:"for exclusive use"},{zh:"专座",en:"priority seat"}] },
      { id:"w22-10", char:"普", pinyin:"pǔ", meaning:"general", examples:[{zh:"普通",en:"ordinary / regular"},{zh:"普通话",en:"Mandarin"}] },
      { id:"w22-11", char:"快", pinyin:"kuài", meaning:"fast", examples:[{zh:"快车",en:"express train"},{zh:"快速",en:"fast / rapid"}] },
      { id:"w22-12", char:"慢", pinyin:"màn", meaning:"slow", examples:[{zh:"慢车",en:"local / slow train"},{zh:"慢慢来",en:"take your time"}] }
    ]
  },
  {
    week: 24,
    title: "Tracks, tunnels & crossings",
    cards: [
      { id:"w23-01", char:"轨", pinyin:"guǐ", meaning:"track / rail", examples:[{zh:"轨道",en:"track / rails"},{zh:"轻轨",en:"light rail"}] },
      { id:"w23-02", char:"道", pinyin:"dào", meaning:"road / way", examples:[{zh:"道路",en:"road"},{zh:"隧道",en:"tunnel"}] },
      { id:"w23-03", char:"隧", pinyin:"suì", meaning:"tunnel (in 隧道)", examples:[{zh:"隧道",en:"tunnel"}] },
      { id:"w23-04", char:"渡", pinyin:"dù", meaning:"cross (water)", examples:[{zh:"渡口",en:"ferry crossing"},{zh:"轮渡",en:"ferry"}] },
      { id:"w23-05", char:"轮", pinyin:"lún", meaning:"wheel / ferry", examples:[{zh:"轮渡",en:"ferry"},{zh:"轮船",en:"ship / ferry"}] },
      { id:"w23-06", char:"弯", pinyin:"wān", meaning:"bend / curve", examples:[{zh:"转弯",en:"turn a corner"},{zh:"弯道",en:"curved road"}] },
      { id:"w23-07", char:"坡", pinyin:"pō", meaning:"slope", examples:[{zh:"坡道",en:"ramp / slope road"},{zh:"上坡",en:"uphill"}] },
      { id:"w23-08", char:"洞", pinyin:"dòng", meaning:"cave / hole", examples:[{zh:"山洞",en:"cave"},{zh:"洞口",en:"cave entrance"}] },
      { id:"w23-09", char:"闸", pinyin:"zhá", meaning:"gate / barrier", examples:[{zh:"闸机",en:"ticket gate"},{zh:"水闸",en:"sluice gate"}] },
      { id:"w23-10", char:"栏", pinyin:"lán", meaning:"railing", examples:[{zh:"栏杆",en:"railing"},{zh:"护栏",en:"guardrail"}] },
      { id:"w23-11", char:"限", pinyin:"xiàn", meaning:"limit", examples:[{zh:"限速",en:"speed limit"},{zh:"限制",en:"restriction"}] },
      { id:"w23-12", char:"速", pinyin:"sù", meaning:"speed", examples:[{zh:"限速",en:"speed limit"},{zh:"高速公路",en:"expressway"}] }
    ]
  },
  {
    week: 25,
    title: "Alleys, towers & temples",
    cards: [
      { id:"w24-01", char:"巷", pinyin:"xiàng", meaning:"alley", examples:[{zh:"小巷",en:"small alley"},{zh:"巷口",en:"alley entrance"}] },
      { id:"w24-02", char:"弄", pinyin:"lòng", meaning:"lane (Shanghai)", examples:[{zh:"弄堂",en:"lane / alley houses"}] },
      { id:"w24-03", char:"坊", pinyin:"fāng", meaning:"neighborhood", examples:[{zh:"街坊",en:"neighborhood"},{zh:"牌坊",en:"memorial archway"}] },
      { id:"w24-04", char:"厦", pinyin:"shà", meaning:"tall building", examples:[{zh:"大厦",en:"mansion / tower block"},{zh:"厦门",en:"Xiamen"}] },
      { id:"w24-05", char:"塔", pinyin:"tǎ", meaning:"tower / pagoda", examples:[{zh:"宝塔",en:"pagoda"},{zh:"灯塔",en:"lighthouse"}] },
      { id:"w24-06", char:"寺", pinyin:"sì", meaning:"temple (Buddhist)", examples:[{zh:"寺庙",en:"temple"},{zh:"少林寺",en:"Shaolin Temple"}] },
      { id:"w24-07", char:"庙", pinyin:"miào", meaning:"temple", examples:[{zh:"庙会",en:"temple fair"},{zh:"城隍庙",en:"City God Temple"}] },
      { id:"w24-08", char:"宫", pinyin:"gōng", meaning:"palace", examples:[{zh:"故宫",en:"the Forbidden City"},{zh:"皇宫",en:"imperial palace"}] },
      { id:"w24-09", char:"殿", pinyin:"diàn", meaning:"hall / palace hall", examples:[{zh:"大殿",en:"main hall"},{zh:"宫殿",en:"palace"}] },
      { id:"w24-10", char:"堡", pinyin:"bǎo", meaning:"fort / castle", examples:[{zh:"城堡",en:"castle"},{zh:"碉堡",en:"bunker"}] },
      { id:"w24-11", char:"墙", pinyin:"qiáng", meaning:"wall", examples:[{zh:"城墙",en:"city wall"},{zh:"长城",en:"the Great Wall"}] },
      { id:"w24-12", char:"柱", pinyin:"zhù", meaning:"pillar", examples:[{zh:"柱子",en:"pillar"},{zh:"石柱",en:"stone pillar"}] }
    ]
  },
  {
    week: 26,
    title: "Weather & seasons",
    cards: [
      { id:"w25-01", char:"风", pinyin:"fēng", meaning:"wind", examples:[{zh:"大风",en:"strong wind"},{zh:"风景",en:"scenery"}] },
      { id:"w25-02", char:"雨", pinyin:"yǔ", meaning:"rain", examples:[{zh:"下雨",en:"rain (falling)"},{zh:"雨伞",en:"umbrella"}] },
      { id:"w25-03", char:"雪", pinyin:"xuě", meaning:"snow", examples:[{zh:"下雪",en:"snow (falling)"},{zh:"雪山",en:"snowy mountain"}] },
      { id:"w25-04", char:"云", pinyin:"yún", meaning:"cloud", examples:[{zh:"多云",en:"cloudy"},{zh:"云南",en:"Yunnan"}] },
      { id:"w25-05", char:"晴", pinyin:"qíng", meaning:"sunny / clear", examples:[{zh:"晴天",en:"sunny day"}] },
      { id:"w25-06", char:"阴", pinyin:"yīn", meaning:"overcast / shade", examples:[{zh:"阴天",en:"overcast day"},{zh:"树阴",en:"tree shade"}] },
      { id:"w25-11", char:"阳", pinyin:"yáng", meaning:"sun / sunny side", examples:[{zh:"阳光",en:"sunshine"},{zh:"阳台",en:"balcony"}] },
      { id:"w25-12", char:"光", pinyin:"guāng", meaning:"light", examples:[{zh:"阳光",en:"sunshine"},{zh:"灯光",en:"lamplight"}] },
      { id:"w26-01", char:"春", pinyin:"chūn", meaning:"spring", examples:[{zh:"春天",en:"spring"},{zh:"春节",en:"Spring Festival"}] },
      { id:"w26-02", char:"夏", pinyin:"xià", meaning:"summer", examples:[{zh:"夏天",en:"summer"}] },
      { id:"w26-03", char:"秋", pinyin:"qiū", meaning:"autumn", examples:[{zh:"秋天",en:"autumn"},{zh:"中秋节",en:"Mid-Autumn Festival"}] },
      { id:"w26-04", char:"冬", pinyin:"dōng", meaning:"winter", examples:[{zh:"冬天",en:"winter"}] }
    ]
  },
  {
    week: 27,
    title: "Menu ingredients",
    cards: [
      { id:"w27-01", char:"豆", pinyin:"dòu", meaning:"bean", examples:[{zh:"豆腐",en:"tofu"},{zh:"豆浆",en:"soy milk"}] },
      { id:"w27-02", char:"腐", pinyin:"fǔ", meaning:"tofu (in 豆腐)", examples:[{zh:"豆腐",en:"tofu"},{zh:"腐竹",en:"tofu skin"}] },
      { id:"w27-03", char:"瓜", pinyin:"guā", meaning:"melon / gourd", examples:[{zh:"西瓜",en:"watermelon"},{zh:"黄瓜",en:"cucumber"}] },
      { id:"w27-04", char:"茄", pinyin:"qié", meaning:"eggplant", examples:[{zh:"茄子",en:"eggplant"}] },
      { id:"w27-05", char:"椒", pinyin:"jiāo", meaning:"pepper", examples:[{zh:"辣椒",en:"chili pepper"},{zh:"胡椒",en:"black pepper"}] },
      { id:"w27-06", char:"姜", pinyin:"jiāng", meaning:"ginger", examples:[{zh:"生姜",en:"ginger"},{zh:"姜茶",en:"ginger tea"}] },
      { id:"w27-07", char:"葱", pinyin:"cōng", meaning:"scallion", examples:[{zh:"葱花",en:"chopped scallion"},{zh:"大葱",en:"green onion"}] },
      { id:"w27-08", char:"蒜", pinyin:"suàn", meaning:"garlic", examples:[{zh:"大蒜",en:"garlic"},{zh:"蒜蓉",en:"minced garlic"}] },
      { id:"w27-11", char:"醋", pinyin:"cù", meaning:"vinegar", examples:[{zh:"陈醋",en:"aged vinegar"}] },
      { id:"w27-12", char:"糖", pinyin:"táng", meaning:"sugar / candy", examples:[{zh:"白糖",en:"white sugar"},{zh:"糖果",en:"candy"}] },
      { id:"ext-fen", char:"粉", pinyin:"fěn", meaning:"flour / noodles", examples:[{zh:"面粉",en:"flour"},{zh:"粉丝",en:"glass noodles"}] },
      { id:"ext-mai", char:"麦", pinyin:"mài", meaning:"wheat", examples:[{zh:"小麦",en:"wheat"},{zh:"麦片",en:"oatmeal / cereal"}] }
    ]
  },
  {
    week: 28,
    title: "How it's cooked",
    cards: [
      { id:"w28-01", char:"炒", pinyin:"chǎo", meaning:"stir-fry", examples:[{zh:"炒饭",en:"fried rice"},{zh:"炒面",en:"chow mein"}] },
      { id:"w28-02", char:"烤", pinyin:"kǎo", meaning:"roast / grill", examples:[{zh:"烤鸭",en:"roast duck"},{zh:"烧烤",en:"barbecue"}] },
      { id:"w28-03", char:"蒸", pinyin:"zhēng", meaning:"steam", examples:[{zh:"蒸饺",en:"steamed dumplings"},{zh:"清蒸鱼",en:"steamed fish"}] },
      { id:"w28-04", char:"煮", pinyin:"zhǔ", meaning:"boil", examples:[{zh:"水煮鱼",en:"poached fish in chili oil"},{zh:"煮面",en:"boiled noodles"}] },
      { id:"w28-05", char:"炸", pinyin:"zhá", meaning:"deep-fry", examples:[{zh:"炸鸡",en:"fried chicken"},{zh:"油炸",en:"deep-fried"}] },
      { id:"w28-06", char:"烧", pinyin:"shāo", meaning:"braise / roast", examples:[{zh:"烧烤",en:"barbecue"},{zh:"红烧肉",en:"red-braised pork"}] },
      { id:"w28-07", char:"煎", pinyin:"jiān", meaning:"pan-fry", examples:[{zh:"煎饺",en:"pan-fried dumplings"},{zh:"煎蛋",en:"fried egg"}] },
      { id:"w28-08", char:"拌", pinyin:"bàn", meaning:"toss / mix", examples:[{zh:"凉拌",en:"cold tossed dish"},{zh:"拌面",en:"mixed noodles"}] },
      { id:"w28-09", char:"卤", pinyin:"lǔ", meaning:"braise in soy", examples:[{zh:"卤肉",en:"soy-braised meat"},{zh:"卤蛋",en:"soy-braised egg"}] },
      { id:"w28-10", char:"腌", pinyin:"yān", meaning:"pickle / cure", examples:[{zh:"腌菜",en:"pickled vegetables"}] },
      { id:"w28-11", char:"凉", pinyin:"liáng", meaning:"cool / cold dish", examples:[{zh:"凉菜",en:"cold dish"},{zh:"凉面",en:"cold noodles"}] },
      { id:"w28-12", char:"味", pinyin:"wèi", meaning:"flavor", examples:[{zh:"味道",en:"taste / flavor"},{zh:"美味",en:"delicious"}] }
    ]
  },
  {
    week: 29,
    title: "Drinks & fruit",
    cards: [
      { id:"w29-04", char:"汁", pinyin:"zhī", meaning:"juice", examples:[{zh:"果汁",en:"fruit juice"},{zh:"橙汁",en:"orange juice"}] },
      { id:"w29-05", char:"啤", pinyin:"pí", meaning:"beer (in 啤酒)", examples:[{zh:"啤酒",en:"beer"}] },
      { id:"w29-06", char:"葡", pinyin:"pú", meaning:"grape (in 葡萄)", examples:[{zh:"葡萄",en:"grape"},{zh:"葡萄酒",en:"wine"}] },
      { id:"w29-07", char:"萄", pinyin:"táo", meaning:"grape (in 葡萄)", examples:[{zh:"葡萄",en:"grape"}] },
      { id:"w29-08", char:"柠", pinyin:"níng", meaning:"lemon (in 柠檬)", examples:[{zh:"柠檬",en:"lemon"},{zh:"柠檬茶",en:"lemon tea"}] },
      { id:"w29-09", char:"檬", pinyin:"méng", meaning:"lemon (in 柠檬)", examples:[{zh:"柠檬",en:"lemon"}] },
      { id:"w29-10", char:"蜜", pinyin:"mì", meaning:"honey", examples:[{zh:"蜂蜜",en:"honey"},{zh:"蜜桃",en:"honey peach"}] },
      { id:"w29-12", char:"乐", pinyin:"lè", meaning:"happy / cola", examples:[{zh:"可乐",en:"cola"},{zh:"快乐",en:"happy"}] },
      { id:"ext-cheng", char:"橙", pinyin:"chéng", meaning:"orange", examples:[{zh:"橙汁",en:"orange juice"},{zh:"橙子",en:"orange"}] },
      { id:"ext-ping", char:"苹", pinyin:"píng", meaning:"apple (in 苹果)", examples:[{zh:"苹果",en:"apple"},{zh:"苹果汁",en:"apple juice"}] },
      { id:"ext-xiang", char:"香", pinyin:"xiāng", meaning:"fragrant", examples:[{zh:"香蕉",en:"banana"},{zh:"香草",en:"vanilla"}] },
      { id:"ext-jiao", char:"蕉", pinyin:"jiāo", meaning:"banana (in 香蕉)", examples:[{zh:"香蕉",en:"banana"}] }
    ]
  },
  {
    week: 30,
    title: "Shopping & paying",
    cards: [
      { id:"w30-01", char:"货", pinyin:"huò", meaning:"goods", examples:[{zh:"百货商店",en:"department store"},{zh:"货物",en:"goods / cargo"}] },
      { id:"w30-02", char:"品", pinyin:"pǐn", meaning:"product / item", examples:[{zh:"食品",en:"food products"},{zh:"商品",en:"merchandise"}] },
      { id:"w30-03", char:"牌", pinyin:"pái", meaning:"brand / signboard", examples:[{zh:"品牌",en:"brand"},{zh:"招牌",en:"shop sign"}] },
      { id:"w30-04", char:"折", pinyin:"zhé", meaning:"discount", examples:[{zh:"打折",en:"discount"},{zh:"五折",en:"50% off"}] },
      { id:"w30-05", char:"赠", pinyin:"zèng", meaning:"free gift", examples:[{zh:"赠品",en:"free gift"},{zh:"买一赠一",en:"buy one get one free"}] },
      { id:"w30-06", char:"券", pinyin:"quàn", meaning:"coupon / voucher", examples:[{zh:"优惠券",en:"coupon"},{zh:"入场券",en:"admission ticket"}] },
      { id:"w30-07", char:"卡", pinyin:"kǎ", meaning:"card", examples:[{zh:"银行卡",en:"bank card"},{zh:"房卡",en:"room key card"}] },
      { id:"w30-08", char:"付", pinyin:"fù", meaning:"pay", examples:[{zh:"支付",en:"pay / payment"},{zh:"付款",en:"make a payment"}] },
      { id:"w30-09", char:"刷", pinyin:"shuā", meaning:"swipe / brush", examples:[{zh:"刷卡",en:"pay by card"},{zh:"牙刷",en:"toothbrush"}] },
      { id:"w30-10", char:"扫", pinyin:"sǎo", meaning:"scan / sweep", examples:[{zh:"扫码",en:"scan a QR code"},{zh:"打扫",en:"clean up"}] },
      { id:"w30-11", char:"码", pinyin:"mǎ", meaning:"code / size", examples:[{zh:"扫码",en:"scan a code"},{zh:"二维码",en:"QR code"}] },
      { id:"w27-09", char:"油", pinyin:"yóu", meaning:"oil", examples:[{zh:"食用油",en:"cooking oil"},{zh:"奶油",en:"cream / butter"}] }
    ]
  },
  {
    week: 31,
    title: "Clothes & sizes",
    cards: [
      { id:"w31-01", char:"衣", pinyin:"yī", meaning:"clothes", examples:[{zh:"衣服",en:"clothes"},{zh:"洗衣店",en:"laundry"}] },
      { id:"w31-02", char:"裤", pinyin:"kù", meaning:"pants", examples:[{zh:"裤子",en:"pants"},{zh:"短裤",en:"shorts"}] },
      { id:"w31-03", char:"裙", pinyin:"qún", meaning:"skirt / dress", examples:[{zh:"裙子",en:"skirt"},{zh:"连衣裙",en:"dress"}] },
      { id:"w31-04", char:"鞋", pinyin:"xié", meaning:"shoes", examples:[{zh:"鞋子",en:"shoes"},{zh:"运动鞋",en:"sneakers"}] },
      { id:"w31-05", char:"帽", pinyin:"mào", meaning:"hat", examples:[{zh:"帽子",en:"hat"},{zh:"草帽",en:"straw hat"}] },
      { id:"w31-06", char:"袜", pinyin:"wà", meaning:"socks", examples:[{zh:"袜子",en:"socks"}] },
      { id:"w31-07", char:"巾", pinyin:"jīn", meaning:"towel / cloth", examples:[{zh:"毛巾",en:"towel"},{zh:"围巾",en:"scarf"}] },
      { id:"w31-08", char:"尺", pinyin:"chǐ", meaning:"size / ruler", examples:[{zh:"尺寸",en:"size / dimensions"},{zh:"尺子",en:"ruler"}] },
      { id:"w31-09", char:"寸", pinyin:"cùn", meaning:"inch (Chinese)", examples:[{zh:"尺寸",en:"size"}] },
      { id:"w31-10", char:"型", pinyin:"xíng", meaning:"type / model", examples:[{zh:"型号",en:"model number"},{zh:"类型",en:"type"}] },
      { id:"w31-11", char:"款", pinyin:"kuǎn", meaning:"style / model", examples:[{zh:"款式",en:"style"},{zh:"新款",en:"new style"}] },
      { id:"w31-12", char:"色", pinyin:"sè", meaning:"color", examples:[{zh:"颜色",en:"color"},{zh:"黑色",en:"black"}] }
    ]
  },
  {
    week: 32,
    title: "Booking & checking out",
    cards: [
      { id:"w32-01", char:"订", pinyin:"dìng", meaning:"book / order", examples:[{zh:"预订",en:"reserve"},{zh:"订房",en:"book a room"}] },
      { id:"w32-02", char:"预", pinyin:"yù", meaning:"in advance", examples:[{zh:"预订",en:"reservation"},{zh:"预报",en:"forecast"}] },
      { id:"w32-03", char:"约", pinyin:"yuē", meaning:"appointment", examples:[{zh:"预约",en:"appointment / booking"},{zh:"大约",en:"about / roughly"}] },
      { id:"w32-04", char:"退", pinyin:"tuì", meaning:"check out / refund", examples:[{zh:"退房",en:"check out"},{zh:"退款",en:"refund"}] },
      { id:"w32-05", char:"押", pinyin:"yā", meaning:"deposit (in 押金)", examples:[{zh:"押金",en:"deposit"}] },
      { id:"w32-06", char:"金", pinyin:"jīn", meaning:"gold / money", examples:[{zh:"押金",en:"deposit"},{zh:"现金",en:"cash"}] },
      { id:"w32-07", char:"钥", pinyin:"yào", meaning:"key (in 钥匙)", examples:[{zh:"钥匙",en:"key"}] },
      { id:"w32-08", char:"毯", pinyin:"tǎn", meaning:"blanket / carpet", examples:[{zh:"地毯",en:"carpet"},{zh:"毛毯",en:"blanket"}] },
      { id:"w32-09", char:"枕", pinyin:"zhěn", meaning:"pillow", examples:[{zh:"枕头",en:"pillow"}] },
      { id:"w32-10", char:"被", pinyin:"bèi", meaning:"quilt / blanket", examples:[{zh:"被子",en:"quilt"}] },
      { id:"w32-11", char:"窗", pinyin:"chuāng", meaning:"window", examples:[{zh:"窗户",en:"window"},{zh:"窗帘",en:"curtain"}] },
      { id:"w32-12", char:"帘", pinyin:"lián", meaning:"curtain", examples:[{zh:"窗帘",en:"curtain"}] }
    ]
  },
  {
    week: 33,
    title: "In the room",
    cards: [
      { id:"w33-01", char:"调", pinyin:"tiáo", meaning:"adjust", examples:[{zh:"空调",en:"air conditioning"},{zh:"调味",en:"seasoning"}] },
      { id:"w33-02", char:"暖", pinyin:"nuǎn", meaning:"warm", examples:[{zh:"暖气",en:"heating"},{zh:"温暖",en:"warm"}] },
      { id:"w33-03", char:"扇", pinyin:"shàn", meaning:"fan", examples:[{zh:"电扇",en:"electric fan"},{zh:"扇子",en:"hand fan"}] },
      { id:"w33-04", char:"灯", pinyin:"dēng", meaning:"lamp / light", examples:[{zh:"台灯",en:"desk lamp"},{zh:"红绿灯",en:"traffic light"}] },
      { id:"w33-05", char:"镜", pinyin:"jìng", meaning:"mirror", examples:[{zh:"镜子",en:"mirror"},{zh:"眼镜",en:"glasses"}] },
      { id:"w33-06", char:"柜", pinyin:"guì", meaning:"cabinet / counter", examples:[{zh:"柜台",en:"counter"},{zh:"衣柜",en:"wardrobe"}] },
      { id:"w33-07", char:"桌", pinyin:"zhuō", meaning:"table", examples:[{zh:"桌子",en:"table"},{zh:"书桌",en:"desk"}] },
      { id:"w33-08", char:"椅", pinyin:"yǐ", meaning:"chair", examples:[{zh:"椅子",en:"chair"},{zh:"轮椅",en:"wheelchair"}] },
      { id:"w33-09", char:"沙", pinyin:"shā", meaning:"sand / sofa", examples:[{zh:"沙发",en:"sofa"},{zh:"沙滩",en:"beach"}] },
      { id:"w33-10", char:"顶", pinyin:"dǐng", meaning:"top / roof", examples:[{zh:"屋顶",en:"roof"},{zh:"山顶",en:"mountaintop"}] },
      { id:"w33-11", char:"底", pinyin:"dǐ", meaning:"bottom", examples:[{zh:"海底",en:"seabed"},{zh:"到底",en:"in the end"}] },
      { id:"w33-12", char:"角", pinyin:"jiǎo", meaning:"corner", examples:[{zh:"街角",en:"street corner"},{zh:"角落",en:"corner"}] }
    ]
  },
  {
    week: 34,
    title: "Body & clinic words",
    cards: [
      { id:"w34-01", char:"头", pinyin:"tóu", meaning:"head", examples:[{zh:"头痛",en:"headache"},{zh:"枕头",en:"pillow"}] },
      { id:"w34-02", char:"眼", pinyin:"yǎn", meaning:"eye", examples:[{zh:"眼睛",en:"eyes"},{zh:"眼镜",en:"glasses"}] },
      { id:"w34-03", char:"耳", pinyin:"ěr", meaning:"ear", examples:[{zh:"耳朵",en:"ear"},{zh:"耳机",en:"headphones"}] },
      { id:"w34-04", char:"鼻", pinyin:"bí", meaning:"nose", examples:[{zh:"鼻子",en:"nose"}] },
      { id:"w34-05", char:"牙", pinyin:"yá", meaning:"tooth", examples:[{zh:"牙刷",en:"toothbrush"},{zh:"牙科",en:"dentistry"}] },
      { id:"w34-06", char:"喉", pinyin:"hóu", meaning:"throat", examples:[{zh:"喉咙",en:"throat"},{zh:"喉痛",en:"sore throat"}] },
      { id:"w34-07", char:"胸", pinyin:"xiōng", meaning:"chest", examples:[{zh:"胸口",en:"chest"},{zh:"胸痛",en:"chest pain"}] },
      { id:"w34-08", char:"腹", pinyin:"fù", meaning:"abdomen", examples:[{zh:"腹痛",en:"stomachache"},{zh:"腹部",en:"abdomen"}] },
      { id:"w34-09", char:"腿", pinyin:"tuǐ", meaning:"leg", examples:[{zh:"大腿",en:"thigh"},{zh:"火腿",en:"ham"}] },
      { id:"w34-10", char:"脚", pinyin:"jiǎo", meaning:"foot", examples:[{zh:"脚下",en:"underfoot"},{zh:"山脚",en:"foot of a mountain"}] },
      { id:"w34-11", char:"肩", pinyin:"jiān", meaning:"shoulder", examples:[{zh:"肩膀",en:"shoulder"}] },
      { id:"w34-12", char:"背", pinyin:"bèi", meaning:"back", examples:[{zh:"背包",en:"backpack"},{zh:"背后",en:"behind"}] }
    ]
  },
  {
    week: 35,
    title: "Emergency & documents",
    cards: [
      { id:"w35-01", char:"急", pinyin:"jí", meaning:"urgent", examples:[{zh:"急救",en:"first aid"},{zh:"紧急",en:"emergency"}] },
      { id:"w35-02", char:"伤", pinyin:"shāng", meaning:"injury", examples:[{zh:"受伤",en:"injured"},{zh:"伤口",en:"wound"}] },
      { id:"w35-03", char:"护", pinyin:"hù", meaning:"protect / nurse", examples:[{zh:"护士",en:"nurse"},{zh:"护照",en:"passport"}] },
      { id:"w35-05", char:"照", pinyin:"zhào", meaning:"photo / permit", examples:[{zh:"护照",en:"passport"},{zh:"拍照",en:"take a photo"}] },
      { id:"w35-06", char:"证", pinyin:"zhèng", meaning:"certificate / ID", examples:[{zh:"身份证",en:"ID card"},{zh:"签证",en:"visa"}] },
      { id:"w35-07", char:"身", pinyin:"shēn", meaning:"body / identity", examples:[{zh:"身份证",en:"ID card"},{zh:"身体",en:"body / health"}] },
      { id:"w35-08", char:"份", pinyin:"fèn", meaning:"share / identity", examples:[{zh:"身份证",en:"ID card"},{zh:"一份",en:"one serving"}] },
      { id:"w35-09", char:"失", pinyin:"shī", meaning:"lose", examples:[{zh:"丢失",en:"lose / lost"},{zh:"失物招领",en:"lost and found"}] },
      { id:"w35-10", char:"寻", pinyin:"xún", meaning:"look for", examples:[{zh:"寻人",en:"looking for a person"},{zh:"寻找",en:"search for"}] },
      { id:"w35-11", char:"招", pinyin:"zhāo", meaning:"recruit / claim", examples:[{zh:"招领",en:"lost and found"},{zh:"招聘",en:"hiring"}] },
      { id:"w35-12", char:"领", pinyin:"lǐng", meaning:"claim / collar", examples:[{zh:"失物招领",en:"lost and found"},{zh:"领取",en:"collect / claim"}] },
      { id:"ext-zhen", char:"诊", pinyin:"zhěn", meaning:"clinic / diagnosis", examples:[{zh:"急诊",en:"emergency department"},{zh:"门诊",en:"outpatient clinic"}] }
    ]
  },
  {
    week: 36,
    title: "People & family",
    cards: [
      { id:"w36-01", char:"父", pinyin:"fù", meaning:"father", examples:[{zh:"父亲",en:"father"},{zh:"父母",en:"parents"}] },
      { id:"w36-02", char:"母", pinyin:"mǔ", meaning:"mother", examples:[{zh:"母亲",en:"mother"},{zh:"父母",en:"parents"}] },
      { id:"w36-03", char:"兄", pinyin:"xiōng", meaning:"elder brother", examples:[{zh:"兄弟",en:"brothers"},{zh:"兄长",en:"elder brother"}] },
      { id:"w36-04", char:"弟", pinyin:"dì", meaning:"younger brother", examples:[{zh:"弟弟",en:"younger brother"},{zh:"兄弟",en:"brothers"}] },
      { id:"w36-05", char:"姐", pinyin:"jiě", meaning:"elder sister", examples:[{zh:"姐姐",en:"elder sister"},{zh:"姐妹",en:"sisters"}] },
      { id:"w36-06", char:"妹", pinyin:"mèi", meaning:"younger sister", examples:[{zh:"妹妹",en:"younger sister"},{zh:"姐妹",en:"sisters"}] },
      { id:"w36-07", char:"子", pinyin:"zǐ", meaning:"child", examples:[{zh:"孩子",en:"child"},{zh:"儿子",en:"son"}] },
      { id:"w36-08", char:"儿", pinyin:"ér", meaning:"son / child", examples:[{zh:"儿子",en:"son"},{zh:"女儿",en:"daughter"}] },
      { id:"w36-09", char:"妻", pinyin:"qī", meaning:"wife", examples:[{zh:"妻子",en:"wife"},{zh:"夫妻",en:"husband and wife"}] },
      { id:"w36-10", char:"夫", pinyin:"fū", meaning:"husband", examples:[{zh:"丈夫",en:"husband"},{zh:"夫妻",en:"couple"}] },
      { id:"w36-11", char:"友", pinyin:"yǒu", meaning:"friend", examples:[{zh:"朋友",en:"friend"},{zh:"友好",en:"friendly"}] },
      { id:"w36-12", char:"邻", pinyin:"lín", meaning:"neighbor", examples:[{zh:"邻居",en:"neighbor"},{zh:"邻近",en:"nearby"}] }
    ]
  },
  {
    week: 37,
    title: "School & work basics",
    cards: [
      { id:"w37-01", char:"师", pinyin:"shī", meaning:"teacher", examples:[{zh:"老师",en:"teacher"},{zh:"师傅",en:"master / sir (driver)"}] },
      { id:"w37-02", char:"课", pinyin:"kè", meaning:"class / lesson", examples:[{zh:"上课",en:"attend class"},{zh:"课程",en:"course"}] },
      { id:"w37-03", char:"堂", pinyin:"táng", meaning:"hall", examples:[{zh:"食堂",en:"cafeteria"},{zh:"课堂",en:"classroom"}] },
      { id:"w37-04", char:"试", pinyin:"shì", meaning:"test / try", examples:[{zh:"考试",en:"exam"},{zh:"试衣间",en:"fitting room"}] },
      { id:"w37-05", char:"卷", pinyin:"juàn", meaning:"paper / roll", examples:[{zh:"试卷",en:"exam paper"},{zh:"春卷",en:"spring roll"}] },
      { id:"w37-06", char:"笔", pinyin:"bǐ", meaning:"pen", examples:[{zh:"铅笔",en:"pencil"},{zh:"笔记",en:"notes"}] },
      { id:"w37-07", char:"纸", pinyin:"zhǐ", meaning:"paper", examples:[{zh:"纸巾",en:"tissue"},{zh:"报纸",en:"newspaper"}] },
      { id:"w37-08", char:"班", pinyin:"bān", meaning:"class / shift", examples:[{zh:"班级",en:"class"},{zh:"上班",en:"go to work"}] },
      { id:"w37-09", char:"级", pinyin:"jí", meaning:"level / grade", examples:[{zh:"年级",en:"grade (school)"},{zh:"高级",en:"advanced / high-end"}] },
      { id:"w37-10", char:"办", pinyin:"bàn", meaning:"handle / office", examples:[{zh:"办公室",en:"office"},{zh:"办理",en:"process / handle"}] },
      { id:"w37-11", char:"司", pinyin:"sī", meaning:"company (in 公司)", examples:[{zh:"公司",en:"company"},{zh:"司机",en:"driver"}] },
      { id:"w37-12", char:"会", pinyin:"huì", meaning:"meeting / can", examples:[{zh:"会议",en:"meeting"},{zh:"不会",en:"cannot / will not"}] }
    ]
  },
  {
    week: 38,
    title: "Sign verbs: push, pull, press",
    cards: [
      { id:"w38-01", char:"推", pinyin:"tuī", meaning:"push", examples:[{zh:"推门",en:"push the door"}] },
      { id:"w38-02", char:"拉", pinyin:"lā", meaning:"pull", examples:[{zh:"拉门",en:"pull the door"},{zh:"拉面",en:"hand-pulled noodles"}] },
      { id:"w38-03", char:"按", pinyin:"àn", meaning:"press", examples:[{zh:"按钮",en:"button"},{zh:"按时",en:"on time"}] },
      { id:"w38-04", char:"钮", pinyin:"niǔ", meaning:"button (in 按钮)", examples:[{zh:"按钮",en:"button"}] },
      { id:"w38-05", char:"锁", pinyin:"suǒ", meaning:"lock", examples:[{zh:"锁门",en:"lock the door"},{zh:"密码锁",en:"combination lock"}] },
      { id:"w38-06", char:"闭", pinyin:"bì", meaning:"close", examples:[{zh:"关闭",en:"close / shut"},{zh:"封闭",en:"sealed / closed off"}] },
      { id:"w38-07", char:"启", pinyin:"qǐ", meaning:"open / start", examples:[{zh:"开启",en:"open / switch on"},{zh:"启程",en:"set out"}] },
      { id:"w38-08", char:"让", pinyin:"ràng", meaning:"let / yield", examples:[{zh:"礼让",en:"yield politely"},{zh:"让座",en:"give up a seat"}] },
      { id:"w38-09", char:"避", pinyin:"bì", meaning:"avoid", examples:[{zh:"避难",en:"take refuge"},{zh:"躲避",en:"avoid / dodge"}] },
      { id:"w38-10", char:"迎", pinyin:"yíng", meaning:"welcome", examples:[{zh:"欢迎",en:"welcome"},{zh:"迎宾",en:"welcome guests"}] },
      { id:"w38-11", char:"送", pinyin:"sòng", meaning:"send / see off", examples:[{zh:"送客",en:"see guests off"},{zh:"外送",en:"delivery"}] },
      { id:"w38-12", char:"接", pinyin:"jiē", meaning:"receive / pick up", examples:[{zh:"接机",en:"airport pickup"},{zh:"接待",en:"reception"}] }
    ]
  },
  {
    week: 39,
    title: "Wide, narrow, deep, shallow",
    cards: [
      { id:"w39-01", char:"宽", pinyin:"kuān", meaning:"wide", examples:[{zh:"宽敞",en:"spacious"},{zh:"宽度",en:"width"}] },
      { id:"w39-02", char:"窄", pinyin:"zhǎi", meaning:"narrow", examples:[{zh:"窄路",en:"narrow road"}] },
      { id:"w39-03", char:"长", pinyin:"cháng", meaning:"long", examples:[{zh:"长江",en:"Yangtze River"},{zh:"长城",en:"the Great Wall"}] },
      { id:"w39-04", char:"短", pinyin:"duǎn", meaning:"short", examples:[{zh:"短裤",en:"shorts"},{zh:"短信",en:"text message"}] },
      { id:"w39-05", char:"深", pinyin:"shēn", meaning:"deep", examples:[{zh:"深圳",en:"Shenzhen"},{zh:"深水",en:"deep water"}] },
      { id:"w39-06", char:"浅", pinyin:"qiǎn", meaning:"shallow", examples:[{zh:"浅水",en:"shallow water"},{zh:"浅色",en:"light color"}] },
      { id:"w39-07", char:"厚", pinyin:"hòu", meaning:"thick", examples:[{zh:"厚外套",en:"thick coat"}] },
      { id:"w39-08", char:"薄", pinyin:"báo", meaning:"thin", examples:[{zh:"薄饼",en:"thin pancake"}] },
      { id:"w39-09", char:"重", pinyin:"zhòng", meaning:"heavy", examples:[{zh:"重要",en:"important"},{zh:"重量",en:"weight"}] },
      { id:"w39-10", char:"轻", pinyin:"qīng", meaning:"light (weight)", examples:[{zh:"轻轨",en:"light rail"},{zh:"年轻",en:"young"}] },
      { id:"w39-11", char:"强", pinyin:"qiáng", meaning:"strong", examples:[{zh:"强大",en:"powerful"},{zh:"强风",en:"strong wind"}] },
      { id:"w39-12", char:"弱", pinyin:"ruò", meaning:"weak", examples:[{zh:"弱信号",en:"weak signal"}] }
    ]
  },
  {
    week: 40,
    title: "Money & counting, more",
    cards: [
      { id:"w40-01", char:"零", pinyin:"líng", meaning:"zero", examples:[{zh:"零钱",en:"small change"},{zh:"一零一",en:"101"}] },
      { id:"w40-02", char:"两", pinyin:"liǎng", meaning:"two (of something)", examples:[{zh:"两百",en:"two hundred"},{zh:"两个",en:"two of them"}] },
      { id:"w40-03", char:"半", pinyin:"bàn", meaning:"half", examples:[{zh:"一半",en:"half"},{zh:"半价",en:"half price"}] },
      { id:"w40-04", char:"双", pinyin:"shuāng", meaning:"pair / double", examples:[{zh:"双人房",en:"double room"},{zh:"一双鞋",en:"a pair of shoes"}] },
      { id:"w40-05", char:"单", pinyin:"dān", meaning:"single", examples:[{zh:"单人房",en:"single room"},{zh:"菜单",en:"menu"}] },
      { id:"w40-06", char:"块", pinyin:"kuài", meaning:"yuan (spoken) / piece", examples:[{zh:"十块钱",en:"ten yuan"},{zh:"一块蛋糕",en:"a piece of cake"}] },
      { id:"w40-07", char:"毛", pinyin:"máo", meaning:"dime / hair", examples:[{zh:"五毛",en:"fifty cents"},{zh:"毛巾",en:"towel"}] },
      { id:"w40-08", char:"账", pinyin:"zhàng", meaning:"bill / account", examples:[{zh:"结账",en:"pay the bill"},{zh:"账单",en:"bill"}] },
      { id:"w40-09", char:"结", pinyin:"jié", meaning:"settle / tie", examples:[{zh:"结账",en:"settle the bill"},{zh:"结束",en:"end / finish"}] },
      { id:"w40-10", char:"银", pinyin:"yín", meaning:"silver / bank", examples:[{zh:"银行",en:"bank"},{zh:"银联",en:"UnionPay"}] },
      { id:"w40-11", char:"余", pinyin:"yú", meaning:"remaining", examples:[{zh:"余额",en:"balance"},{zh:"剩余",en:"remaining"}] },
      { id:"w40-12", char:"周", pinyin:"zhōu", meaning:"week", examples:[{zh:"周末",en:"weekend"},{zh:"一周",en:"one week"}] }
    ]
  },
  {
    week: 41,
    title: "Japan: money, seats & discounts",
    cards: [
      { id:"w41-01", char:"両", pinyin:"ryō (Japanese)", meaning:"both — Japanese form of 两", examples:[{zh:"両替",en:"currency exchange (Japanese)"}] },
      { id:"w41-02", char:"替", pinyin:"kae (Japanese) · tì", meaning:"exchange / replace", examples:[{zh:"両替",en:"currency exchange (Japanese)"},{zh:"代替",en:"replace"}] },
      { id:"w41-03", char:"払", pinyin:"harai (Japanese)", meaning:"pay (Japanese)", examples:[{zh:"支払い",en:"payment (Japanese)"}] },
      { id:"w41-04", char:"割", pinyin:"wari (Japanese) · gē", meaning:"discount / divide (Japanese)", examples:[{zh:"割引",en:"discount (Japanese)"}] },
      { id:"w41-05", char:"引", pinyin:"hiki (Japanese) · yǐn", meaning:"pull / discount", examples:[{zh:"割引",en:"discount (Japanese)"},{zh:"引く",en:"pull (Japanese)"}] },
      { id:"w41-06", char:"税", pinyin:"zei (Japanese) · shuì", meaning:"tax", examples:[{zh:"税込",en:"tax included (Japanese)"},{zh:"免税",en:"duty-free"}] },
      { id:"w41-07", char:"込", pinyin:"komi (Japanese)", meaning:"included (Japanese)", examples:[{zh:"税込",en:"tax included (Japanese)"}] },
      { id:"w41-08", char:"席", pinyin:"seki (Japanese) · xí", meaning:"seat", examples:[{zh:"空席",en:"vacant seat (Japanese)"},{zh:"席位",en:"seat"}] },
      { id:"w41-09", char:"混", pinyin:"kon (Japanese) · hùn", meaning:"crowded / mix", examples:[{zh:"混雑",en:"congestion / crowds (Japanese)"},{zh:"混合",en:"mix"}] },
      { id:"w41-10", char:"児", pinyin:"ji (Japanese)", meaning:"child — Japanese form of 儿", examples:[{zh:"児童",en:"children (Japanese)"}] },
      { id:"w41-11", char:"童", pinyin:"dō (Japanese) · tóng", meaning:"child", examples:[{zh:"児童",en:"children (Japanese)"},{zh:"儿童",en:"children"}] },
      { id:"w41-12", char:"沢", pinyin:"sawa (Japanese)", meaning:"marsh — Japanese form of 泽", examples:[{zh:"金沢",en:"Kanazawa (Japanese city)"}] }
    ]
  },
  {
    week: 42,
    title: "Queue, collect & ask for help",
    cards: [
      { id:"w42-01", char:"排", pinyin:"pái", meaning:"queue / line up", examples:[{zh:"排队",en:"queue up"},{zh:"安排",en:"arrange"}] },
      { id:"w42-02", char:"队", pinyin:"duì", meaning:"queue / team", examples:[{zh:"排队",en:"queue"},{zh:"队伍",en:"line / team"}] },
      { id:"w42-03", char:"等", pinyin:"děng", meaning:"wait", examples:[{zh:"等候",en:"wait"},{zh:"等待",en:"wait for"}] },
      { id:"w42-04", char:"叫", pinyin:"jiào", meaning:"call", examples:[{zh:"叫号",en:"call a number"},{zh:"叫车",en:"hail a car"}] },
      { id:"w42-05", char:"取", pinyin:"qǔ", meaning:"take / collect", examples:[{zh:"取票",en:"collect tickets"},{zh:"取款",en:"withdraw cash"}] },
      { id:"w42-06", char:"存", pinyin:"cún", meaning:"store / deposit", examples:[{zh:"寄存",en:"left luggage"},{zh:"存款",en:"deposit money"}] },
      { id:"w42-07", char:"寄", pinyin:"jì", meaning:"send / store", examples:[{zh:"寄存",en:"left luggage"},{zh:"寄信",en:"mail a letter"}] },
      { id:"w42-08", char:"丢", pinyin:"diū", meaning:"lose", examples:[{zh:"丢失",en:"lose / lost"},{zh:"丢了",en:"lost it"}] },
      { id:"w42-09", char:"找", pinyin:"zhǎo", meaning:"look for", examples:[{zh:"找人",en:"look for someone"},{zh:"找路",en:"find the way"}] },
      { id:"w42-10", char:"帮", pinyin:"bāng", meaning:"help", examples:[{zh:"帮忙",en:"help out"},{zh:"帮助",en:"help"}] },
      { id:"w42-11", char:"借", pinyin:"jiè", meaning:"borrow / lend", examples:[{zh:"借书",en:"borrow a book"},{zh:"借用",en:"borrow and use"}] },
      { id:"w42-12", char:"还", pinyin:"huán", meaning:"return (something)", examples:[{zh:"还书",en:"return a book"},{zh:"归还",en:"give back"}] }
    ]
  }
];
