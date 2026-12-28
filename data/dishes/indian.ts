import type { Dish } from './types'

export const indian: Dish[] = [
  {
    slug: 'suannai-xiangliao-kaoji',
    name: '酸奶香料烤鸡',
    cuisine: '印度',
    cuisineSlug: 'indian',
    summary: '鸡腿用无糖纯酸奶、姜蒜、现磨孜然、芫荽籽、辣椒、盐腌 2 小时，220°C 烤。',
    origin: '印度北部的坦都里烤鸡用酸奶腌肉，酸奶的乳酸让鸡肉嫩化。市售 tandoori 酱含色素、增稠剂与糖，原形版本用无糖酸奶与整粒香料现磨。',
    ingredients: ['带骨鸡腿 4 只', '无糖纯酸奶 150g', '姜 1 块', '蒜 5 瓣'],
    supplies: ['盐', '孜然', '芫荽籽', '辣椒粉', '食用油'],
    process: '腌渍、烤',
    steps: [
      '鸡腿划两刀；孜然与芫荽籽现磨，与姜蒜末、辣椒粉、盐、酸奶拌匀成腌料。',
      '鸡腿裹腌料冷藏 2 小时以上。',
      '烤箱 220°C 烤 25–30 分钟，中途刷薄油一次，皮上色即可。'
    ],
    tips: '酸奶是腌料不是酱汁，烤前抹去厚层；不用市售 tandoori 酱。',
    nutrition: {
      serving: '1 人份（2 只鸡腿，约 250g 肉）',
      kcal: 520,
      protein: 46,
      fat: 32,
      carbs: 10,
      fiber: 1,
      note: '数值为估算：带皮鸡腿每 100g 约 210 kcal、蛋白质 18g；酸奶与香料合计约 60 kcal。'
    }
  },
  {
    slug: 'biandou-tang',
    published: true,
    name: '扁豆汤',
    cuisine: '印度',
    cuisineSlug: 'indian',
    summary: '红扁豆煮散成汤，孜然、蒜片、姜、辣椒热油浇香，加盐。',
    origin: '印度 dal 是每天都会出现的豆汤，各地用不同扁豆。稠度来自扁豆自身煮散，不加水淀粉；咖喱块是工业复配调料，原形版本用整粒孜然与姜黄。',
    ingredients: ['红扁豆 200g', '姜 1 块', '蒜 4 瓣', '水 800ml'],
    supplies: ['盐', '姜黄', '孜然', '辣椒', '食用油'],
    process: '煮、炒',
    steps: [
      '扁豆冲洗，加水、姜黄煮 20–25 分钟至完全散开，加盐。',
      '小锅热油，下孜然粒、蒜片、姜末、辣椒炒香 1 分钟。',
      '倒入扁豆汤拌匀，挤柠檬汁即可。'
    ],
    tips: '稠度来自豆子煮散，不加水淀粉；要稠多煮五分钟。',
    nutrition: {
      serving: '1 人份（约 350g）',
      kcal: 330,
      protein: 18,
      fat: 9,
      carbs: 46,
      fiber: 12,
      note: '数值为估算：干红扁豆每 100g 约 350 kcal、蛋白质 25g；油约 10g；植物蛋白与纤维含量高。'
    }
  },
  {
    slug: 'kao-huacai',
    name: '烤花菜',
    cuisine: '印度',
    cuisineSlug: 'indian',
    summary: '花菜掰小朵擦干，拌油、姜黄、孜然、辣椒、盐，220°C 烤 25 分钟。',
    origin: '把花菜拌香料烤（gobi roast）是印度家庭烤炉里的常见做法。整朵烤而不是打成泥或裹粉炸，花菜边缘焦化，香料挂得薄。',
    ingredients: ['花菜 1 颗', '柠檬 半个'],
    supplies: ['盐', '姜黄', '孜然', '辣椒', '食用油'],
    process: '切分、烤',
    steps: [
      '花菜掰小朵擦干，拌油、盐、姜黄、孜然、辣椒。',
      '220°C 烤 25 分钟至边缘焦褐，出炉挤柠檬汁。'
    ],
    tips: '花菜擦干、铺开不重叠，才有焦边。',
    nutrition: {
      serving: '1 人份（约 250g）',
      kcal: 170,
      protein: 5,
      fat: 11,
      carbs: 13,
      fiber: 5,
      note: '数值为估算：花菜每 100g 约 25 kcal；热量主要来自约 15g 食用油。'
    }
  },
  {
    slug: 'xiangliao-chao-tudou',
    name: '香料炒土豆',
    cuisine: '印度',
    cuisineSlug: 'indian',
    summary: '土豆丁煮 5 分钟后煎脆，拌孜然、姜黄、辣椒、盐、洋葱与香菜。',
    origin: '印度街头与家庭的 aloo sabzi 用整粒香料炒土豆。先煮后煎让内部熟透、少吸油；不用预混咖喱粉与成品酱。',
    ingredients: ['土豆 3 个', '洋葱 1 个', '香菜 少许'],
    supplies: ['盐', '姜黄', '孜然', '辣椒', '食用油'],
    process: '切分、炒',
    steps: [
      '土豆切小丁，水中煮 5 分钟沥干。',
      '热油爆孜然，下洋葱炒软，下土豆中火煎 8–10 分钟至外脆。',
      '加盐、姜黄、辣椒翻匀，撒香菜。'
    ],
    tips: '煮过再煎，土豆内部熟透且不吸油；不加水淀粉。',
    nutrition: {
      serving: '1 人份（约 300g）',
      kcal: 330,
      protein: 7,
      fat: 13,
      carbs: 48,
      fiber: 5,
      note: '数值为估算：土豆每 100g 约 81 kcal；油约 15g；姜黄与孜然几乎不贡献热量。'
    }
  },
  {
    slug: 'yingzuidou-xiangliao-fan',
    name: '鹰嘴豆香料饭',
    cuisine: '印度',
    cuisineSlug: 'indian',
    summary: '米、熟鹰嘴豆、洋葱与整粒孜然、丁香、月桂叶同煮焖熟。',
    origin: '印度香料饭（pulao）用整粒香料与米同煮，鹰嘴豆增加蛋白与纤维。用整粒香料而不是咖喱粉，是原形判准下的自然选择。',
    ingredients: ['长粒米 1 碗', '熟鹰嘴豆 半碗', '洋葱 1 个'],
    supplies: ['盐', '孜然', '丁香', '月桂叶', '食用油'],
    process: '煮、焖',
    steps: [
      '油中煸香孜然、丁香、月桂叶，下洋葱炒至金黄。',
      '下洗好的米与鹰嘴豆，加水（米水比 1:1.5）与盐。',
      '煮开转小火焖 12 分钟，关火再焖 5 分钟，挑出香料。'
    ],
    tips: '只用整粒香料，不用咖喱粉；鹰嘴豆煮熟后沥干再用。',
    nutrition: {
      serving: '1 人份（约 300g 熟饭）',
      kcal: 460,
      protein: 14,
      fat: 11,
      carbs: 78,
      fiber: 8,
      note: '数值为估算：生米每 100g 约 350 kcal、碳水 78g；鹰嘴豆与油贡献其余部分。'
    }
  }
]
