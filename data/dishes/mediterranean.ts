import type { Dish } from './types'

export const mediterranean: Dish[] = [
  {
    slug: 'fanqie-luole-yimian',
    published: true,
    name: '番茄罗勒意面',
    cuisine: '地中海',
    cuisineSlug: 'mediterranean',
    summary: '干意面、番茄、蒜、罗勒、橄榄油、盐；不勾芡、不收浓汁。',
    origin: '番茄罗勒意面源自意大利南部的家常做法，成熟番茄、蒜、罗勒与橄榄油就够，帕玛森与番茄酱是后来丰富的版本。意面本身只有杜兰小麦粉与水。',
    ingredients: ['干意面 200g', '成熟番茄 4 个', '蒜 3 瓣', '新鲜罗勒 1 把'],
    supplies: ['盐', '橄榄油'],
    process: '切分、煮、炒',
    steps: [
      '番茄切小块，蒜切片；意面按包装时间减 1 分钟煮，留一碗煮面水。',
      '平底锅下橄榄油，小火煸香蒜片，下番茄炒至软烂出汁，加盐。',
      '下沥干的意面与罗勒，翻拌 1 分钟；偏干只加少量煮面水，关火。'
    ],
    tips: '番茄成块、汁水自然；不炒成糊、不加油脂乳化浓汁。',
    nutrition: {
      serving: '1 人份（约 300g 熟面 + 酱）',
      kcal: 560,
      protein: 16,
      fat: 18,
      carbs: 88,
      fiber: 7,
      note: '数值为估算：干意面每 100g 约 350 kcal、碳水 72g、蛋白质 12g；橄榄油与番茄构成其余部分。'
    }
  },
  {
    slug: 'kao-shishu',
    name: '烤时蔬拼盘',
    cuisine: '地中海',
    cuisineSlug: 'mediterranean',
    summary: '茄子、西葫芦、甜椒、洋葱切大块，橄榄油、盐、牛至，220°C 烤。',
    origin: '地中海沿岸的烤蔬菜（verdure al forno）是夏末处理大量茄果的办法。大块切、高温烤，边缘焦化自然带甜味，不需要淋酱或撒奶酪。',
    ingredients: ['茄子 1 根', '西葫芦 1 根', '甜椒 2 个', '红洋葱 1 个'],
    supplies: ['盐', '橄榄油', '干牛至'],
    process: '切分、烤',
    steps: [
      '所有蔬菜切厚片或大块，铺在烤盘上。',
      '淋橄榄油、撒盐与牛至，拌匀。',
      '220°C 烤 25–30 分钟，中途翻一次，至边缘焦褐。'
    ],
    tips: '不裹粉、不淋酱；蔬菜自身焦糖化就是主要味道。',
    nutrition: {
      serving: '1 人份（约 350g）',
      kcal: 240,
      protein: 5,
      fat: 16,
      carbs: 24,
      fiber: 9,
      note: '数值为估算：蔬菜本身约 100 kcal，其余来自约 2 汤匙橄榄油；纤维含量高、饱腹感强。'
    }
  },
  {
    slug: 'ningmeng-jian-baiyu',
    name: '柠檬橄榄油煎白鱼',
    cuisine: '地中海',
    cuisineSlug: 'mediterranean',
    summary: '白身鱼排擦干抹盐，橄榄油煎，关火挤柠檬、撒欧芹。',
    origin: '地中海沿海处理白身鱼的传统是煎或烤，配柠檬与橄榄油。鱼要擦干，皮才不破；鲜味全靠鱼本身与柠檬汁。',
    ingredients: ['白身鱼排 2 块（鳕鱼、鲈鱼或龙利鱼）', '柠檬 1 个', '欧芹 少许'],
    supplies: ['盐', '橄榄油'],
    process: '煎',
    steps: [
      '鱼排擦干，两面抹盐。',
      '平底锅中火热橄榄油，鱼皮下锅煎 3–4 分钟，翻面再煎 2 分钟。',
      '关火挤柠檬汁，撒欧芹碎。'
    ],
    tips: '鱼要擦干再下锅，皮才不破；不用酱汁。',
    nutrition: {
      serving: '1 人份（约 200g 鱼肉）',
      kcal: 310,
      protein: 36,
      fat: 18,
      carbs: 1,
      fiber: 0.3,
      note: '数值为估算：鳕鱼每 100g 约 82 kcal、蛋白质 18g；脂肪主要来自煎鱼的橄榄油。'
    }
  },
  {
    slug: 'xila-shala',
    name: '希腊式番茄黄瓜沙拉',
    cuisine: '地中海',
    cuisineSlug: 'mediterranean',
    summary: '番茄、黄瓜、红洋葱、黑橄榄、天然羊奶酪、橄榄油、盐、牛至。',
    origin: '希腊乡村沙拉（horiatiki）不切碎叶菜，用大块夏季蔬菜、橄榄和羊奶酪组成。调味只有橄榄油、盐与干牛至，没有油醋汁或沙拉酱。',
    ingredients: ['番茄 3 个', '黄瓜 1 根', '红洋葱 半个', '黑橄榄 1 把', '天然羊奶酪（菲达）100g'],
    supplies: ['盐', '橄榄油', '干牛至'],
    process: '切分、拌',
    steps: [
      '番茄切块、黄瓜切厚片、洋葱切薄圈，加盐略腌 5 分钟。',
      '放入橄榄与掰块的奶酪，淋橄榄油、撒牛至，轻拌匀。'
    ],
    tips: '不加沙拉酱；奶酪与橄榄已有咸香，盐要减量。',
    nutrition: {
      serving: '1 人份（约 350g）',
      kcal: 300,
      protein: 10,
      fat: 23,
      carbs: 16,
      fiber: 4.5,
      note: '数值为估算：菲达奶酪每 100g 约 264 kcal、蛋白质 14g、脂肪 21g；热量与脂肪主要来自奶酪与橄榄油。'
    }
  },
  {
    slug: 'yingzuidou-limai-wan',
    name: '鹰嘴豆藜麦碗',
    cuisine: '地中海',
    cuisineSlug: 'mediterranean',
    summary: '整粒鹰嘴豆、藜麦、番茄、黄瓜、柠檬、橄榄油、盐；不打泥。',
    origin: '藜麦原产安第斯，后被地中海饮食吸收为谷物碗底。整粒鹰嘴豆与藜麦煮后拌新鲜蔬菜，靠柠檬汁与橄榄油调味，不淋市售油醋汁。',
    ingredients: ['熟鹰嘴豆 1 碗', '藜麦 半碗', '番茄 1 个', '黄瓜 半根', '欧芹 少许'],
    supplies: ['盐', '柠檬汁', '橄榄油'],
    process: '煮、切分、拌',
    steps: [
      '藜麦洗净，煮 12 分钟沥干。',
      '与鹰嘴豆、切块蔬菜混合，用柠檬汁、橄榄油、盐调味。'
    ],
    tips: '用整粒豆，不打成泥；不淋市售油醋汁。',
    nutrition: {
      serving: '1 人份（约 350g）',
      kcal: 480,
      protein: 20,
      fat: 15,
      carbs: 68,
      fiber: 14,
      note: '数值为估算：熟鹰嘴豆每 100g 约 164 kcal、蛋白质 9g、纤维 8g；藜麦干重每 100g 约 368 kcal。'
    }
  }
]
