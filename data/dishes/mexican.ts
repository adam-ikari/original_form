import type { Dish } from './types'

export const mexican: Dish[] = [
  {
    slug: 'tankao-yumi',
    published: true,
    name: '炭烤玉米',
    cuisine: '墨西哥',
    cuisineSlug: 'mexican',
    summary: '带叶玉米烤 15–20 分钟，剥叶后抹盐、辣椒粉、挤青柠。',
    origin: '墨西哥街头烤玉米（elote）传统会抹蛋黄酱、奶油与奶酪粉。原形版本去掉那层复合酱，只留玉米、盐、辣椒与青柠，烤香本身是主角。',
    ingredients: ['带叶甜玉米 2 根', '青柠 1 个'],
    supplies: ['盐', '辣椒粉'],
    process: '烤',
    steps: [
      '玉米带叶浸泡 10 分钟，沥干。',
      '直接放在炭火、燃气灶或 220°C 烤箱中烤 15–20 分钟，偶尔翻动至叶焦黄。',
      '剥叶，抹盐与辣椒粉，挤青柠汁。'
    ],
    tips: '不抹蛋黄酱与奶酪粉；带叶烤保持水分。',
    nutrition: {
      serving: '1 人份（2 根玉米）',
      kcal: 290,
      protein: 8,
      fat: 4,
      carbs: 62,
      fiber: 6,
      note: '数值为估算：甜玉米每 100g 约 86 kcal、碳水 19g；纤维与叶黄素含量较高。'
    }
  },
  {
    slug: 'heidou-fan',
    name: '黑豆饭',
    cuisine: '墨西哥',
    cuisineSlug: 'mexican',
    summary: '黑豆煮软保持整粒，与洋葱、蒜、孜然同炒后和米焖熟，用豆汤当水。',
    origin: '黑豆饭（arroz con frijoles）是拉美日常主食，豆与米同煮形成完整蛋白。整粒豆保持原形，豆汤是煮豆水而不是勾芡。',
    ingredients: ['黑豆 200g（提前泡 6 小时）', '米 1 碗', '洋葱 1 个', '蒜 3 瓣'],
    supplies: ['盐', '孜然', '食用油'],
    process: '煮、焖',
    steps: [
      '黑豆加水煮 40–50 分钟至软但完整，留一碗豆汤。',
      '洋葱、蒜切碎，油中炒软，下孜然、沥干的豆与米翻炒 1 分钟。',
      '加豆汤与清水（米水总量 1:2），加盐，煮开转小火焖 18 分钟，关火焖 5 分钟。'
    ],
    tips: '豆子保持整粒；豆汤是水，不是芡。',
    nutrition: {
      serving: '1 人份（约 350g 熟饭豆）',
      kcal: 450,
      protein: 17,
      fat: 9,
      carbs: 74,
      fiber: 12,
      note: '数值为估算：米与豆合计贡献蛋白与纤维；油约 10g。豆类蛋白不足含硫氨基酸，与米同食可互补。'
    }
  },
  {
    slug: 'fanqie-niuyouguo-shala',
    name: '番茄牛油果沙拉',
    cuisine: '墨西哥',
    cuisineSlug: 'mexican',
    summary: '番茄、牛油果、红洋葱、香菜、辣椒，用盐与青柠汁拌。',
    origin: '墨西哥的 pico de gallo 以番茄、洋葱、青柠、辣椒与香菜组成，牛油果切块加入便成沙拉。牛油果自身脂肪足够，不需要沙拉酱。',
    ingredients: ['番茄 3 个', '牛油果 1 个', '红洋葱 半个', '香菜 1 小把'],
    supplies: ['盐', '青柠汁', '辣椒'],
    process: '切分、拌',
    steps: [
      '番茄切块，牛油果切块，洋葱与香菜切碎。',
      '全部放碗中，加盐、青柠汁、辣椒碎，轻拌即食。'
    ],
    tips: '牛油果自身脂肪足够，不需要油；现拌现吃防氧化。',
    nutrition: {
      serving: '1 人份（约 300g）',
      kcal: 250,
      protein: 4,
      fat: 20,
      carbs: 18,
      fiber: 10,
      note: '数值为估算：牛油果每 100g 约 160 kcal、脂肪 15g，以单不饱和脂肪为主；膳食纤维主要来自牛油果与番茄。'
    }
  },
  {
    slug: 'kao-jitui-lajiao-qingning',
    name: '烤鸡腿配辣椒青柠',
    cuisine: '墨西哥',
    cuisineSlug: 'mexican',
    summary: '鸡腿抹盐、蒜末、孜然、辣椒、青柠汁与油，腌 30 分钟后烤。',
    origin: '墨西哥烤鸡（pollo asado）用青柠、辣椒与孜然腌。市售塔可调味粉含淀粉、糖与增味剂，原形版本用整粒孜然现磨、新鲜青柠汁。',
    ingredients: ['鸡腿 4 只', '蒜 4 瓣', '青柠 2 个'],
    supplies: ['盐', '孜然', '辣椒', '食用油'],
    process: '腌、烤',
    steps: [
      '鸡腿抹盐、蒜末、孜然、辣椒、青柠汁与油，静置 30 分钟。',
      '200°C 烤 30–35 分钟至皮脆。',
      '吃时再挤青柠。'
    ],
    tips: '不用市售 taco seasoning；孜然现磨香气差别很大。',
    nutrition: {
      serving: '1 人份（2 只鸡腿，约 250g 肉）',
      kcal: 500,
      protein: 46,
      fat: 31,
      carbs: 6,
      fiber: 1,
      note: '数值为估算：带皮鸡腿每 100g 约 210 kcal、蛋白质 18g；青柠与香料贡献少量碳水。'
    }
  },
  {
    slug: 'jian-heidou-bing',
    name: '煎黑豆饼',
    cuisine: '墨西哥',
    cuisineSlug: 'mexican',
    summary: '熟黑豆压粗泥，拌洋葱、蒜、孜然、香菜与盐，捏饼少油煎，不裹粉。',
    origin: '黑豆饼（frijoles）本是日常主食，压碎成泥便于塑形。靠豆自身淀粉黏合，不加面粉与面包糠；少油煎出不依赖裹粉的脆壳。',
    ingredients: ['熟黑豆 2 碗', '洋葱 半个', '蒜 2 瓣', '香菜 少许'],
    supplies: ['盐', '孜然', '食用油'],
    process: '压碎、煎',
    steps: [
      '洋葱与蒜炒软；黑豆压成粗泥，保留部分整粒。',
      '与洋葱、盐、孜然、香菜拌匀，捏成小饼。',
      '平底锅少油两面各煎 3 分钟。'
    ],
    tips: '靠豆自身淀粉黏合，不加面粉与面包糠。',
    nutrition: {
      serving: '1 人份（3 个小饼，约 250g）',
      kcal: 320,
      protein: 15,
      fat: 11,
      carbs: 42,
      fiber: 12,
      note: '数值为估算：熟黑豆每 100g 约 132 kcal、蛋白质 9g、纤维 9g；油约 10g。'
    }
  }
]
