import type { Dish } from './types'

export const middleeast: Dish[] = [
  {
    slug: 'kao-yangrouchuan',
    published: true,
    name: '烤羊肉串',
    cuisine: '中东',
    cuisineSlug: 'middleeast',
    summary: '羊肉块与洋葱丝、盐、孜然、辣椒、橄榄油腌 30 分钟，穿串烤 12–15 分钟。',
    origin: '中东与地中海东岸的烤羊肉串（shish kebab）只用盐、洋葱与整粒香料。成品腌料与番茄膏被拿掉后，羊肉的脂香更直接。',
    ingredients: ['羊肉 500g（肩肉或腿肉）', '洋葱 1 个'],
    supplies: ['盐', '孜然', '辣椒粉', '橄榄油'],
    process: '腌、烤',
    steps: [
      '羊肉切 3cm 块，与洋葱丝、盐、孜然、辣椒、橄榄油抓匀，腌 30 分钟。',
      '肉块穿串，洋葱丝不穿入（会焦）。',
      '炭火或 220°C 烤箱 12–15 分钟，中途翻面，表面焦褐即可。'
    ],
    tips: '孜然整粒现磨更香；不刷番茄膏或糖水。',
    nutrition: {
      serving: '1 人份（约 200g 羊肉）',
      kcal: 480,
      protein: 40,
      fat: 33,
      carbs: 4,
      fiber: 1,
      note: '数值为估算：羊肉每 100g 约 200 kcal、蛋白质 20g；脂肪随部位浮动，腿肉较瘦。'
    }
  },
  {
    slug: 'yingzuidou-shala',
    name: '鹰嘴豆沙拉',
    cuisine: '中东',
    cuisineSlug: 'middleeast',
    summary: '熟鹰嘴豆粒、番茄、黄瓜、红洋葱、欧芹，用柠檬汁、橄榄油、盐与孜然拌。',
    origin: '中东的鹰嘴豆沙拉保持整粒豆与切碎蔬菜，靠柠檬与橄榄油调味。鹰嘴豆泥（hummus）要搅打成泥并加芝麻酱，按复合酱处理，不作为日常。',
    ingredients: ['熟鹰嘴豆 2 碗', '番茄 2 个', '黄瓜 1 根', '红洋葱 半个', '欧芹 1 把'],
    supplies: ['盐', '柠檬汁', '橄榄油', '孜然'],
    process: '切分、拌',
    steps: [
      '鹰嘴豆沥干；蔬菜切小丁，欧芹切碎。',
      '全部混合，用柠檬汁、橄榄油、盐与少许孜然调味。'
    ],
    tips: '用整粒豆，不打成泥；不用瓶装芝麻沙拉酱。',
    nutrition: {
      serving: '1 人份（约 350g）',
      kcal: 430,
      protein: 17,
      fat: 16,
      carbs: 54,
      fiber: 13,
      note: '数值为估算：熟鹰嘴豆每 100g 约 164 kcal、蛋白 9g、纤维 8g；橄榄油约 10g。'
    }
  },
  {
    slug: 'kao-qiezi-fanqie',
    name: '烤茄子配番茄',
    cuisine: '中东',
    cuisineSlug: 'middleeast',
    summary: '茄子切块烤 20 分钟至软，与蒜片、番茄块炒炖 10 分钟，撒欧芹。',
    origin: '中东用烤茄子做的凉菜与炖菜很多，原形做法保持茄子块与番茄块，不搅成泥、不加番茄膏、不勾芡。',
    ingredients: ['茄子 2 根', '番茄 3 个', '蒜 4 瓣'],
    supplies: ['橄榄油', '盐', '欧芹'],
    process: '烤、炖',
    steps: [
      '茄子切块，拌橄榄油与盐，220°C 烤 20 分钟至软。',
      '番茄切块，与蒜片少油炒出汁，加入烤茄子炖 10 分钟。',
      '撒欧芹，汤汁保持稀薄即关火。'
    ],
    tips: '不勾芡；汤汁用来蘸面食，不追求挂壁。',
    nutrition: {
      serving: '1 人份（约 400g）',
      kcal: 230,
      protein: 4,
      fat: 15,
      carbs: 22,
      fiber: 8,
      note: '数值为估算：茄子与番茄合计约 130 kcal；橄榄油约 15g 提供主要脂肪。'
    }
  },
  {
    slug: 'ningmeng-suan-kaoji',
    name: '柠檬蒜烤鸡',
    cuisine: '中东',
    cuisineSlug: 'middleeast',
    summary: '鸡腿抹盐、百里香、橄榄油，铺柠檬片与带皮蒜瓣烤 35 分钟。',
    origin: '地中海东岸的柠檬蒜烤鸡以柠檬与蒜为主要风味，不加酸奶酱与蒜蓉酱。柠檬片烤到微焦，汁水与鸡油就是全部酱汁。',
    ingredients: ['鸡腿 4 只', '柠檬 2 个', '蒜 1 头'],
    supplies: ['盐', '橄榄油', '百里香'],
    process: '腌、烤',
    steps: [
      '鸡腿抹盐、百里香、橄榄油，铺柠檬片与带皮蒜瓣，冷藏 1 小时。',
      '200°C 烤 35 分钟至皮金黄，出炉挤半个柠檬。'
    ],
    tips: '不用酸奶酱、蒜蓉酱；带皮蒜瓣烤软后直接吃。',
    nutrition: {
      serving: '1 人份（2 只鸡腿，约 250g 肉）',
      kcal: 490,
      protein: 46,
      fat: 31,
      carbs: 7,
      fiber: 1,
      note: '数值为估算：带皮鸡腿每 100g 约 210 kcal；柠檬与蒜贡献少量碳水。'
    }
  },
  {
    slug: 'biandou-shucaitang',
    name: '扁豆蔬菜汤',
    cuisine: '中东',
    cuisineSlug: 'middleeast',
    summary: '绿扁豆、洋葱、胡萝卜、芹菜、番茄、蒜、孜然，橄榄油炒后加水煮 30 分钟。',
    origin: '中东的扁豆蔬菜汤靠扁豆煮散自然变稠，是斋月与日常的常见汤。不加面粉或淀粉勾芡，孜然与蒜提供香气。',
    ingredients: ['绿扁豆 200g', '洋葱 1 个', '胡萝卜 1 根', '芹菜 2 根', '番茄 2 个', '蒜 3 瓣'],
    supplies: ['盐', '孜然', '橄榄油'],
    process: '切分、煮',
    steps: [
      '洋葱、胡萝卜、芹菜切丁，橄榄油炒软。',
      '下蒜与孜然炒香，下扁豆、番茄块与水 1.2L，煮 30 分钟至豆软，加盐。'
    ],
    tips: '稠度靠扁豆煮散；不加水淀粉。',
    nutrition: {
      serving: '1 人份（约 400g）',
      kcal: 310,
      protein: 16,
      fat: 9,
      carbs: 44,
      fiber: 14,
      note: '数值为估算：干绿扁豆每 100g 约 350 kcal、蛋白 25g、纤维 11g；油约 10g，纤维含量高。'
    }
  }
]
