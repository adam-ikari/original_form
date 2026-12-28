import type { Dish } from './types'

export const nordic: Dish[] = [
  {
    slug: 'jian-sanwenyu',
    published: true,
    name: '煎三文鱼',
    cuisine: '北欧',
    cuisineSlug: 'nordic',
    summary: '带皮三文鱼排擦干抹盐，鱼皮朝下煎 4–5 分钟，翻面 2 分钟，关火融化黄油与莳萝，挤柠檬。',
    origin: '北欧沿海把三文鱼当作日常蛋白，煎鱼只用盐、黄油与莳萝。鱼皮靠擦干与足够火候变脆，不拍粉、不调浓酱。',
    ingredients: ['带皮三文鱼排 2 块', '柠檬 1 个', '莳萝 少许'],
    supplies: ['盐', '黄油或食用油'],
    process: '煎',
    steps: [
      '鱼排擦干，两面抹盐，静置 10 分钟后再擦干。',
      '平底锅中火，鱼皮朝下煎 4–5 分钟至皮脆，翻面 2 分钟。',
      '关火放一小块黄油与莳萝，用余温融化；挤柠檬。'
    ],
    tips: '鱼皮靠擦干与火候，不拍粉；煎鱼时间宁短勿长。',
    nutrition: {
      serving: '1 人份（约 200g 鱼肉）',
      kcal: 450,
      protein: 40,
      fat: 31,
      carbs: 1,
      fiber: 0,
      note: '数值为估算：三文鱼每 100g 约 208 kcal、蛋白 20g、脂肪 13g，含 Omega-3；黄油约 10g 增加约 70 kcal。'
    }
  },
  {
    slug: 'kao-genjing-shucai',
    name: '烤根茎蔬菜',
    cuisine: '北欧',
    cuisineSlug: 'nordic',
    summary: '胡萝卜、甜菜根、土豆、洋葱切块，拌油、盐、百里香，220°C 烤 35–40 分钟。',
    origin: '北欧冬季漫长，根茎蔬菜是储藏主食。整块烤让边缘焦糖化，甜菜根会染色，单独一区或最后拌。不裹粉、不淋糖浆。',
    ingredients: ['胡萝卜 3 根', '甜菜根 2 个', '土豆 4 个', '洋葱 1 个'],
    supplies: ['盐', '食用油', '百里香'],
    process: '切分、烤',
    steps: [
      '根茎蔬菜切大小相近的块，拌油、盐、百里香。',
      '铺烤盘不重叠，220°C 烤 35–40 分钟，中途翻一次至边缘焦褐。'
    ],
    tips: '甜菜根单独一区或最后拌；不裹粉、不淋糖浆。',
    nutrition: {
      serving: '1 人份（约 400g）',
      kcal: 300,
      protein: 6,
      fat: 12,
      carbs: 44,
      fiber: 9,
      note: '数值为估算：根茎蔬菜每 100g 约 45–80 kcal，纤维与钾含量高；油约 12g。'
    }
  },
  {
    slug: 'shiluo-shuizhu-tudou',
    name: '莳萝水煮土豆',
    cuisine: '北欧',
    cuisineSlug: 'nordic',
    summary: '带皮小土豆冷水加盐煮 15–20 分钟，倒水蒸干，拌黄油与莳萝。',
    origin: '莳萝水煮土豆（dillkokt potatis）是北欧夏季配鱼的基本主食。带皮煮保留土豆味，不压泥、不加奶油。',
    ingredients: ['小土豆 600g', '莳萝 1 把'],
    supplies: ['盐', '黄油'],
    process: '加热',
    steps: [
      '小土豆带皮洗净，冷水加盐煮 15–20 分钟至叉子可插透。',
      '倒掉水，回锅小火晃 30 秒蒸干水汽。',
      '拌入黄油与切碎的莳萝。'
    ],
    tips: '带皮煮土豆味最浓；不压成泥、不加奶油。',
    nutrition: {
      serving: '1 人份（约 250g 土豆）',
      kcal: 280,
      protein: 5,
      fat: 11,
      carbs: 40,
      fiber: 4,
      note: '数值为估算：土豆每 100g 约 81 kcal、碳水 17g；黄油约 12g 提供脂肪。'
    }
  },
  {
    slug: 'beiou-yan-sanwenyu',
    name: '北欧式腌三文鱼',
    cuisine: '北欧',
    cuisineSlug: 'nordic',
    summary: '刺身级三文鱼两面抹厚盐（约鱼重 3%）、黑胡椒、莳萝与柠檬皮，冷藏盐渍 36–48 小时，切片。',
    origin: '北欧盐渍三文鱼（gravlax）历史上靠盐与莳萝防腐。传统会加糖并配芥末酱，原形版本不额外加糖，切片即食。',
    ingredients: ['刺身级三文鱼 500g', '莳萝 1 大把', '柠檬 1 个'],
    supplies: ['盐', '黑胡椒'],
    process: '脱水（盐渍）、切分',
    steps: [
      '三文鱼擦干，两面抹厚盐（约鱼重 3%）、黑胡椒、莳萝与柠檬皮。',
      '保鲜膜包紧，冷藏 36–48 小时，每天翻面并倒掉渗水。',
      '吃前刮去盐与香料，切薄片。'
    ],
    tips: '盐渍与莳萝足以防腐提味，不额外加糖；配芥末酱不属于判准。',
    nutrition: {
      serving: '1 人份（约 150g）',
      kcal: 300,
      protein: 32,
      fat: 18,
      carbs: 1,
      fiber: 0,
      note: '数值为估算：三文鱼每 100g 约 208 kcal、蛋白 20g；盐渍不增加热量但钠含量高，高血压者控量。'
    }
  },
  {
    slug: 'kao-xueyu-ningmeng',
    name: '烤鳕鱼配柠檬',
    cuisine: '北欧',
    cuisineSlug: 'nordic',
    summary: '鳕鱼排抹盐与橄榄油，铺柠檬片 200°C 烤 12–15 分钟，撒欧芹。',
    origin: '北欧处理白身鱼常是烤或煮，配柠檬与欧芹。鳕鱼肉散是熟度信号，及时出炉，不抹面包糠、不调酱。',
    ingredients: ['鳕鱼排 2 块', '柠檬 1 个'],
    supplies: ['盐', '橄榄油', '欧芹'],
    process: '烤',
    steps: [
      '鳕鱼擦干，抹盐与橄榄油，铺柠檬片。',
      '200°C 烤 12–15 分钟至肉片可剥落，撒欧芹。'
    ],
    tips: '鳕鱼熟得快，及时出炉；不抹面包糠。',
    nutrition: {
      serving: '1 人份（约 200g 鱼肉）',
      kcal: 200,
      protein: 36,
      fat: 6,
      carbs: 1,
      fiber: 0,
      note: '数值为估算：鳕鱼每 100g 约 82 kcal、蛋白 18g、脂肪 0.7g，高蛋白低脂；热量随橄榄油量微调。'
    }
  }
]
