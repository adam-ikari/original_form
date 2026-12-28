import type { Dish } from './types'

export const staple: Dish[] = [
  {
    slug: 'baimifan',
    name: '白米饭',
    cuisine: '主食与早餐',
    cuisineSlug: 'staple',
    summary: '米、水（1:1.2），煮开转小火 12 分钟，关火焖 10 分钟。',
    origin: '白米饭是最基础的主食，只有米和水。它负责给所有菜系提供碳水底，比例随目标调整。',
    ingredients: ['大米 1 杯'],
    supplies: ['水（米水比 1:1.2）'],
    process: '加热',
    steps: [
      '米淘洗 2 次，加水浸泡 20 分钟。',
      '煮开转小火 12 分钟，关火焖 10 分钟。'
    ],
    tips: '不加油、不加醋；剩饭冷藏后蒸热或炒饭（只用蛋、蔬菜、盐、油）。',
    nutrition: {
      serving: '1 人份（约 250g 熟饭）',
      kcal: 290,
      protein: 6,
      fat: 1,
      carbs: 64,
      fiber: 1,
      note: '数值为估算：熟米饭每 100g 约 116 kcal、碳水 26g；升糖速度较快，与蛋白和蔬菜同食可放缓。'
    }
  },
  {
    slug: 'shouganmian',
    name: '手擀面',
    cuisine: '主食与早餐',
    cuisineSlug: 'staple',
    summary: '面粉、水、盐，和面擀切，沸水煮 2–3 分钟。',
    origin: '手擀面是中国北方家庭的基本主食，只用面粉、水与盐。配料表干净，没有碱、增筋剂与防腐剂；煮面水是水，不用来勾芡。',
    ingredients: ['中筋面粉 300g'],
    supplies: ['水 150ml', '盐 3g'],
    process: '混合、切分、煮',
    steps: [
      '面粉加盐，分次加水揉成偏硬面团，醒 30 分钟。',
      '擀薄撒干粉，折叠切条，抖散。',
      '沸水煮 2–3 分钟，捞起。'
    ],
    tips: '煮面水留一点，面条干时拌入即可，不勾芡、不炒成浓酱。',
    nutrition: {
      serving: '1 人份（约 200g 生面）',
      kcal: 700,
      protein: 21,
      fat: 2,
      carbs: 142,
      fiber: 5,
      note: '数值为估算：中筋面粉每 100g 约 350 kcal、蛋白 10g、碳水 72g；一份 200g 生面约为两人份，按目标减半。'
    }
  },
  {
    slug: 'quanmai-mianbao',
    name: '全麦面包',
    cuisine: '主食与早餐',
    cuisineSlug: 'staple',
    summary: '全麦面粉、高筋面粉、水、盐、酵母，发酵后 200°C 烤 40 分钟。',
    origin: '面包最原始的配方只有面粉、水、盐与酵母。市售面包常加糖、油、乳化剂与面团改良剂，原形版本按配料表四项来做。',
    ingredients: ['全麦面粉 400g', '高筋面粉 100g'],
    supplies: ['水 330ml', '盐 8g', '干酵母 4g'],
    process: '发酵、烤',
    steps: [
      '全部材料混合，揉至光滑，室温发酵至 2 倍大约 1.5 小时。',
      '排气整形入模，二发 45 分钟。',
      '200°C 烤 40 分钟，敲底部空响即熟。'
    ],
    tips: '市售面包配料表不干净就不通过；自制无糖无油。',
    nutrition: {
      serving: '1 人份（2 片，约 100g）',
      kcal: 250,
      protein: 9,
      fat: 2,
      carbs: 48,
      fiber: 6,
      note: '数值为估算：全麦面粉每 100g 约 340 kcal、蛋白 12g、纤维 10g；全麦比例越高纤维越多。'
    }
  },
  {
    slug: 'zhengdangeng',
    name: '蒸蛋羹',
    cuisine: '主食与早餐',
    cuisineSlug: 'staple',
    summary: '蛋液加 1.5 倍温水、盐，过筛盖盖，水开后中小火蒸 10 分钟。',
    origin: '蒸蛋羹（水蒸蛋）是中国家庭常做的蛋料理，只用蛋、水与盐。酱油与香油是蘸料习惯，原形版本可省，要提味撒葱花。',
    ingredients: ['鸡蛋 3 个'],
    supplies: ['温水（蛋液 1.5 倍）', '盐'],
    process: '混合、蒸',
    steps: [
      '蛋加盐打散，倒入温水搅匀，过筛去泡。',
      '盖盘或保鲜膜，水开后中小火蒸 10 分钟，关火焖 2 分钟。'
    ],
    tips: '不加酱油也能吃；过筛与盖盖决定表面是否平整。',
    nutrition: {
      serving: '1 人份（3 个蛋）',
      kcal: 220,
      protein: 20,
      fat: 15,
      carbs: 2,
      fiber: 0,
      note: '数值为估算：鸡蛋每个约 70 kcal、蛋白 6–7g；蒸制不额外加油，热量低于煎蛋。'
    }
  },
  {
    slug: 'shuizhudan',
    name: '水煮蛋',
    cuisine: '主食与早餐',
    cuisineSlug: 'staple',
    summary: '冷水下蛋，水开后煮 6 分钟（溏心）或 9 分钟（全熟），过冷水。',
    origin: '水煮蛋是最简单的原形早餐，只有蛋与水。一次煮几个放冰箱，随取随吃，蛋白来源稳定。',
    ingredients: ['鸡蛋'],
    supplies: ['水'],
    process: '加热',
    steps: [
      '冷水下蛋，水开后煮 6 分钟（溏心）或 9 分钟（全熟）。',
      '捞出过冷水，便于剥壳。'
    ],
    tips: '蛋壳有裂纹就换一个；冷藏蛋回温一下再煮，不易裂。',
    nutrition: {
      serving: '1 个中等鸡蛋（约 50g）',
      kcal: 72,
      protein: 6.5,
      fat: 5,
      carbs: 0.5,
      fiber: 0,
      note: '数值为估算：蛋白约 17 kcal、蛋黄约 55 kcal，蛋黄含维生素 A、D 与胆碱。'
    }
  },
  {
    slug: 'zheng-hongshu',
    name: '蒸红薯',
    cuisine: '主食与早餐',
    cuisineSlug: 'staple',
    summary: '红薯带皮洗净，水开后蒸 20–25 分钟，筷子可插透即可。',
    origin: '蒸红薯是中国南方的家常主食与加餐，整颗蒸比切块更甜。不加糖、不压泥，纤维与饱腹感完整保留。',
    ingredients: ['红薯 2 个（约 400g）'],
    supplies: ['水'],
    process: '加热',
    steps: [
      '红薯带皮洗净。',
      '水开后蒸 20–25 分钟，筷子可插透即可。'
    ],
    tips: '微焦的外皮可直接吃；控制份量，红薯同样算主食。',
    nutrition: {
      serving: '1 人份（1 个，约 200g）',
      kcal: 180,
      protein: 2,
      fat: 0.4,
      carbs: 42,
      fiber: 6,
      note: '数值为估算：红薯每 100g 约 86 kcal、碳水 20g、纤维 3g，橙心品种富含 β-胡萝卜素。'
    }
  },
  {
    slug: 'zheng-tudou',
    name: '蒸土豆',
    cuisine: '主食与早餐',
    cuisineSlug: 'staple',
    summary: '土豆洗净带皮，水开后蒸 15–20 分钟至筷子可插透。',
    origin: '蒸土豆是欧洲与北方常见的主食，整颗加热保留钾与维 C。不压泥、不加糖，冷吃时抗性淀粉更高。',
    ingredients: ['土豆 2 个（约 400g）'],
    supplies: ['水'],
    process: '加热',
    steps: [
      '土豆带皮洗净。',
      '水开后蒸 15–20 分钟至筷子可插透。'
    ],
    tips: '整颗蒸更粉糯；冷吃时抗性淀粉增加。',
    nutrition: {
      serving: '1 人份（1 个，约 200g）',
      kcal: 160,
      protein: 4,
      fat: 0.2,
      carbs: 36,
      fiber: 4,
      note: '数值为估算：土豆每 100g 约 81 kcal、碳水 17g、钾 400mg 以上；饱腹感在常见主食中较高。'
    }
  },
  {
    slug: 'yanmai-zhou',
    name: '燕麦粥',
    cuisine: '主食与早餐',
    cuisineSlug: 'staple',
    summary: '纯压片燕麦加水或纯牛奶，小火煮 5 分钟至稠，可撒坚果碎。',
    origin: '燕麦片是燕麦粒压片脱水，属于原形加工。早餐粥只用纯压片与水或牛奶，不买含糖、香精的即食调味包。',
    ingredients: ['燕麦片 1 杯', '坚果碎（可选）'],
    supplies: ['水或纯牛奶 2 杯'],
    process: '煮',
    steps: [
      '燕麦片加水或牛奶 2 杯。',
      '小火煮 5 分钟至稠，可撒坚果碎。'
    ],
    tips: '买配料表只有「燕麦」的压片；不买即食调味燕麦包。',
    nutrition: {
      serving: '1 人份（约 300g，水煮）',
      kcal: 280,
      protein: 11,
      fat: 6,
      carbs: 46,
      fiber: 8,
      note: '数值为估算：燕麦片每 100g 约 370 kcal、蛋白 13g、纤维 10g；β-葡聚糖有助于饱腹与血糖平稳。'
    }
  }
]
