import type { Dish } from './types'

export const french: Dish[] = [
  {
    slug: 'yankao-zhengji',
    published: true,
    name: '盐烤整鸡',
    cuisine: '法式',
    cuisineSlug: 'french',
    summary: '整鸡抹盐提前一小时，腹塞蒜与百里香，表面抹黄油，200°C 烤 60–70 分钟。',
    origin: '法式烤鸡（poulet rôti）是周日午餐的常客。传统做法会在鸡腹填馅或最后熬酱汁，最朴素的做法只用盐、蒜、百里香与黄油，盘底的鸡油就是酱汁。',
    ingredients: ['整鸡 1 只（约 1.5kg）', '蒜 1 头', '百里香 4 枝'],
    supplies: ['盐', '黄油'],
    process: '烤',
    steps: [
      '鸡内外擦干，提前 1 小时两面抹盐；蒜横切，百里香塞入鸡腹。',
      '表面抹一层软黄油，翅尖与腿骨包锡纸。',
      '200°C 烤 60–70 分钟，鸡腿最厚处到 74°C。',
      '出炉静置 15 分钟再切，盘底鸡油淋在切块上。'
    ],
    tips: '提前抹盐让皮更脆、肉更有味；静置 15 分钟防止肉汁流失。',
    nutrition: {
      serving: '1 人份（约 300g 带皮鸡肉，含鸡油）',
      kcal: 650,
      protein: 52,
      fat: 46,
      carbs: 1,
      fiber: 0,
      note: '数值为估算：带皮烤鸡每 100g 约 215 kcal、蛋白质 18g、脂肪 15g；去皮可减少约四成脂肪。'
    }
  },
  {
    slug: 'baizhuo-yibei',
    name: '白灼贻贝',
    cuisine: '法式',
    cuisineSlug: 'french',
    summary: '贻贝、蒜、欧芹、少许水，盖盖煮到开口，点一小块黄油。',
    origin: '法国大西洋沿岸把贻贝（moules）当作日常蛋白，常见做法是白葡萄酒蒸。原形版本用少量水与蒜代替酒，开口即离火，不加奶油或浓汁。',
    ingredients: ['鲜贻贝 1kg', '蒜 4 瓣', '欧芹 1 小把'],
    supplies: ['盐', '黄油（可选）'],
    process: '煮',
    steps: [
      '贻贝刷洗去足丝，挑掉开口不闭的。',
      '厚底锅下蒜末与一点水烧开，下贻贝盖盖 3–4 分钟至全部开口。',
      '撒欧芹与少许盐，可点一小块黄油，直接端锅上桌。'
    ],
    tips: '开口即离火，多煮 1 分钟肉就变硬；不勾芡、不收汁。',
    nutrition: {
      serving: '1 人份（约 200g 贻贝肉 + 汤汁）',
      kcal: 280,
      protein: 34,
      fat: 13,
      carbs: 11,
      fiber: 0,
      note: '数值为估算：贻贝肉每 100g 约 172 kcal、蛋白质 24g；黄油提供大部分脂肪；富含铁与维生素 B12。'
    }
  },
  {
    slug: 'puluowangsi-duncai',
    name: '普罗旺斯炖菜',
    cuisine: '法式',
    cuisineSlug: 'french',
    summary: '茄子、西葫芦、甜椒、番茄、洋葱、蒜、橄榄油、百里香，盖盖炖 30 分钟。',
    origin: '普罗旺斯炖菜（ratatouille）是法国南部用夏季蔬菜慢炖的家常菜。传统成菜是带汤的软蔬菜，不勾芡、不加番茄酱；靠番茄自身汁水成汤。',
    ingredients: ['茄子 1 根', '西葫芦 2 根', '甜椒 1 个', '番茄 4 个', '洋葱 1 个', '蒜 3 瓣'],
    supplies: ['盐', '橄榄油', '百里香'],
    process: '切分、炖',
    steps: [
      '所有蔬菜切均匀小块，洋葱与蒜用橄榄油小火煸软。',
      '依次下甜椒、茄子、西葫芦、番茄，每样间隔 2–3 分钟。',
      '加盐与百里香，盖盖小火炖 30 分钟，中途不加水。'
    ],
    tips: '成品是带汤的软蔬菜，不搅成泥；不淋酱、不裹粉。',
    nutrition: {
      serving: '1 人份（约 400g）',
      kcal: 240,
      protein: 5,
      fat: 15,
      carbs: 26,
      fiber: 9,
      note: '数值为估算：蔬菜约 120 kcal，其余来自约 1.5 汤匙橄榄油；钠含量取决于盐量。'
    }
  },
  {
    slug: 'fashi-jiandan-juan',
    name: '法式煎蛋卷',
    cuisine: '法式',
    cuisineSlug: 'french',
    summary: '鸡蛋、盐、黄油、细香葱，半凝固即对折出锅。',
    origin: '煎蛋卷（omelette）是法国厨房的基本功。传统会加奶油、奶酪或火腿，原形版本只用蛋、盐、黄油与香葱，靠火候而非添加物撑起口感。',
    ingredients: ['鸡蛋 3 个', '细香葱 少许'],
    supplies: ['盐', '黄油'],
    process: '加热',
    steps: [
      '蛋加盐打散；平底锅中小火熔化黄油。',
      '倒蛋液，用叉子快速划圈 30 秒。',
      '表面半凝固时撒葱，对折出锅。'
    ],
    tips: '蛋液不用淀粉、不加水；半熟即离火。',
    nutrition: {
      serving: '1 人份（3 个蛋）',
      kcal: 320,
      protein: 20,
      fat: 25,
      carbs: 2,
      fiber: 0.3,
      note: '数值为估算：3 个鸡蛋约 210 kcal、蛋白质 19g；黄油约 10g 提供其余脂肪与热量。'
    }
  },
  {
    slug: 'huangyou-jian-xiaotudou',
    name: '黄油煎小土豆',
    cuisine: '法式',
    cuisineSlug: 'french',
    summary: '小土豆带皮煮 10 分钟，对半切，黄油煎至金黄，撒盐与欧芹。',
    origin: '法国把带皮小土豆煮后半煎半烤（pommes de terre à la poêle）是配主菜的常见做法。先煮后煎保证内部粉糯、表面焦脆，靠土豆自身淀粉，不拍粉。',
    ingredients: ['小土豆 500g', '欧芹 少许'],
    supplies: ['盐', '黄油'],
    process: '煮、切分、煎',
    steps: [
      '小土豆带皮煮 10 分钟至可插透，沥干对半切。',
      '平底锅黄油中火煎切面至金黄。',
      '撒盐与欧芹。'
    ],
    tips: '煮后晾干再煎，表面才脆；不拍粉。',
    nutrition: {
      serving: '1 人份（约 250g）',
      kcal: 340,
      protein: 6,
      fat: 14,
      carbs: 48,
      fiber: 4.5,
      note: '数值为估算：土豆每 100g 约 81 kcal、碳水 17g；黄油约 15g 贡献约 110 kcal。'
    }
  }
]
