import type { Dish } from './types'

export const chinese: Dish[] = [
  {
    slug: 'qingzheng-yu',
    published: true,
    name: '清蒸鱼',
    cuisine: '中式',
    cuisineSlug: 'chinese',
    summary: '一条鱼、姜葱、盐、热油，蒸八到十分钟。',
    origin: '清蒸是粤菜与江浙菜处理鲜鱼的老办法：鱼够新鲜才敢清蒸。蒸鱼豉油是近代才普及的复合调味，老做法只用盐、姜葱与热油，靠蒸汽把鱼本身的鲜味提出来。',
    ingredients: ['整鱼 1 条（约 600g，鲈鱼、鲷鱼或鲩鱼）', '姜 1 块', '葱 2 根'],
    supplies: ['盐', '食用油'],
    process: '切分、蒸',
    steps: [
      '鱼去鳞去内脏，撕掉腹内黑膜，洗净擦干，两面划两刀，抹薄盐，鱼腹塞姜片与葱段。',
      '盘底垫葱段架起鱼身，水开后大火蒸 8–10 分钟，鱼眼凸出、鱼肉离骨即熟。',
      '出锅倒掉盘中腥水，拣去旧姜葱，铺新葱丝，淋一小勺滚热油，按口味补盐。'
    ],
    tips: '倒腥水这一步别省；蒸的时间按厚度调，宁短勿长。',
    nutrition: {
      serving: '1 人份（约 400g 鱼肉，含蒸鱼油）',
      kcal: 430,
      protein: 46,
      fat: 26,
      carbs: 2,
      fiber: 0,
      note: '数值为估算：鲈鱼可食部每 100g 约 105 kcal、蛋白质 19g；热量随用油量浮动，主要变化来自淋入的热油。'
    }
  },
  {
    slug: 'fanqie-chaodan',
    name: '番茄炒蛋',
    cuisine: '中式',
    cuisineSlug: 'chinese',
    summary: '番茄、蛋、盐、油；不勾芡、不加糖、不加番茄酱。',
    origin: '番茄炒蛋是中国家庭最常见的菜之一，各地版本在糖、番茄酱、淀粉上分歧很大。原形做法回到三样东西：熟番茄自己出的汁水、蛋的凝固、盐。',
    ingredients: ['番茄 2 个', '鸡蛋 3 个'],
    supplies: ['盐', '食用油'],
    process: '切分、炒',
    steps: [
      '番茄切块，鸡蛋加一小撮盐打散。',
      '热锅下油，蛋液凝固成大块即盛出。',
      '原锅补少许油，下番茄炒至出汁变软，倒回鸡蛋，加盐翻匀，汤汁略收即停。'
    ],
    tips: '番茄炒出自身汁水即可，不需要额外加水淀粉；关火早点，汁水才留在番茄里。',
    nutrition: {
      serving: '1 人份（约 300g）',
      kcal: 320,
      protein: 21,
      fat: 23,
      carbs: 10,
      fiber: 2.4,
      note: '数值为估算：3 个鸡蛋约 210 kcal、蛋白质 19g；番茄与约 15g 食用油合计余下部分。'
    }
  },
  {
    slug: 'baizhuo-xia',
    name: '白灼虾',
    cuisine: '中式',
    cuisineSlug: 'chinese',
    summary: '虾、水、姜、葱、盐；蘸料仅纯醋或热油。',
    origin: '白灼是广东对鲜虾最直接的做法：水里放姜葱去腥，虾变色卷曲就捞起。蘸碟常被酱油与辣椒圈占据，原形版本只用纯醋加姜末或直接吃。',
    ingredients: ['鲜虾 500g', '姜 3 片', '葱 1 根'],
    supplies: ['盐', '纯醋（可选）'],
    process: '加热',
    steps: [
      '水中放姜片、葱结与少许盐烧开。',
      '下虾煮 2–3 分钟，全部变红卷曲后捞出沥干。',
      '直接吃，或蘸少量纯醋（可加姜末、辣椒圈）。'
    ],
    tips: '虾本身带甜味，不配酱油、蚝油蘸碟；煮过头肉质发柴。',
    nutrition: {
      serving: '1 人份（约 250g 虾肉）',
      kcal: 260,
      protein: 50,
      fat: 3,
      carbs: 2,
      fiber: 0,
      note: '数值为估算：虾肉每 100g 约 99 kcal、蛋白质 20g、脂肪 1g，几乎不含碳水。'
    }
  },
  {
    slug: 'qingdun-luobo-niunan',
    name: '清炖萝卜牛腩',
    cuisine: '中式',
    cuisineSlug: 'chinese',
    summary: '牛腩、白萝卜、姜、水、盐；清汤，不收汁、不勾芡。',
    origin: '萝卜炖牛腩在粤菜与各地家常里都有，柱候酱、豆瓣酱是后来加进去的版本。最原初的炖法只有肉、萝卜、姜和盐，萝卜吸足肉汤，汤色清亮。',
    ingredients: ['牛腩 600g', '白萝卜 1 根', '姜 1 块'],
    supplies: ['盐', '食用油（少许）'],
    process: '切分、炖',
    steps: [
      '牛腩切块，冷水下锅焯去血沫，捞出洗净。',
      '锅中少油煸香姜片，下牛腩略炒，加足量热水，小火炖 1.5 小时。',
      '白萝卜切滚刀块下锅，再炖 20–30 分钟至透，加盐调味。'
    ],
    tips: '保持清汤，不勾芡、不收汁；萝卜是吸味主力。',
    nutrition: {
      serving: '1 人份（约 350g，含汤）',
      kcal: 520,
      protein: 34,
      fat: 36,
      carbs: 14,
      fiber: 2.6,
      note: '数值为估算：牛腩脂肪比例高，热量随肥瘦变化明显；白萝卜约 25 kcal/100g。'
    }
  },
  {
    slug: 'liangban-huanggua',
    name: '凉拌黄瓜',
    cuisine: '中式',
    cuisineSlug: 'chinese',
    summary: '黄瓜、蒜、纯醋、盐、香油；拍裂切段，腌拌。',
    origin: '凉拌黄瓜是北方夏天的家常小菜。拍裂比切片更容易挂住蒜醋汁，先盐后醋能让黄瓜保持脆口。辣椒酱、糖、酱油都不需要。',
    ingredients: ['黄瓜 2 根', '蒜 3 瓣'],
    supplies: ['盐', '纯醋', '香油（单一芝麻油）'],
    process: '切分、腌拌',
    steps: [
      '黄瓜拍裂切段，加盐腌 10 分钟。',
      '倒掉析出的水，拌入蒜末、醋与香油即可。'
    ],
    tips: '先盐后醋，口感更脆；不加糖、不加辣椒酱。',
    nutrition: {
      serving: '1 人份（约 300g）',
      kcal: 75,
      protein: 2,
      fat: 5,
      carbs: 6,
      fiber: 1.8,
      note: '数值为估算：黄瓜每 100g 约 16 kcal；热量主要来自约 5g 香油。'
    }
  }
]
