import type { Dish } from './types'

export const thai: Dish[] = [
  {
    slug: 'yankao-yu',
    published: true,
    name: '盐烤鱼',
    cuisine: '泰式',
    cuisineSlug: 'thai',
    summary: '整鱼不刮鳞，内外抹厚盐，腹塞香茅、柠檬叶、姜，烤熟后剥皮蘸青柠汁。',
    origin: '泰式盐烤鱼（pla pao）把香茅、柠檬叶塞进鱼腹，外皮裹厚盐烤。传统蘸酱含鱼露与糖，原形版本只用青柠与辣椒。',
    ingredients: ['整鱼 1 条（约 700g，鲈鱼或罗非鱼）', '香茅 2 根', '柠檬叶 5 片', '南姜或姜 1 块'],
    supplies: ['盐', '青柠'],
    process: '烤',
    steps: [
      '鱼不刮鳞不去内脏，洗净擦干，内外抹一层厚盐。',
      '香茅拍扁切段、柠檬叶撕开、姜切片，全部塞进鱼腹。',
      '220°C 烤 25–30 分钟或炭火每面 10 分钟；上桌剥掉盐壳与鱼皮，鱼肉蘸青柠汁。'
    ],
    tips: '调味来自鱼腹香料与青柠，盘里没有酱汁；鱼鳞与盐壳一起保护鱼肉不干。',
    nutrition: {
      serving: '1 人份（约 300g 鱼肉）',
      kcal: 480,
      protein: 60,
      fat: 24,
      carbs: 3,
      fiber: 1,
      note: '数值为估算：鲈鱼每 100g 约 105 kcal、蛋白质 19g；整鱼可食部分按一半计，主食份量视目标调整。'
    }
  },
  {
    slug: 'qingmugua-shala',
    name: '青木瓜沙拉',
    cuisine: '泰式',
    cuisineSlug: 'thai',
    summary: '青木瓜丝、小番茄、花生，用盐、青柠汁、辣椒、蒜在石臼中捣拌。',
    origin: '青木瓜沙拉（som tam）的原配方靠鱼露与棕榈糖平衡酸辣咸。原形版本去掉这两样，用盐补咸、青柠补酸、辣椒补辣，味道结构仍然完整。',
    ingredients: ['青木瓜 半个', '小番茄 5 个', '花生 2 勺'],
    supplies: ['盐', '青柠汁', '辣椒', '蒜'],
    process: '切分、捣拌',
    steps: [
      '青木瓜刨细丝，小番茄切半。',
      '蒜与辣椒在石臼中捣碎，加青柠汁与盐。',
      '放入木瓜丝与番茄轻捣拌匀，撒烤花生。'
    ],
    tips: '传统配方有鱼露与棕榈糖；只用盐、青柠、辣椒即可，不用鱼露。',
    nutrition: {
      serving: '1 人份（约 300g）',
      kcal: 140,
      protein: 4,
      fat: 7,
      carbs: 18,
      fiber: 4,
      note: '数值为估算：青木瓜每 100g 约 30 kcal；花生约 20g 提供大部分热量与脂肪。'
    }
  },
  {
    slug: 'xiangliao-kaoji',
    name: '香料烤鸡',
    cuisine: '泰式',
    cuisineSlug: 'thai',
    summary: '香茅、蒜、芫荽根、辣椒与盐、油拌成腌料，腌 1 小时后烤，挤青柠。',
    origin: '泰东北烤鸡（gai yang）用香茅、芫荽根、蒜与白胡椒腌。蘸酱往往带糖与鱼露，原形版本不刷酱，鸡皮烤干后自然脆。',
    ingredients: ['带骨鸡腿 4 只', '香茅 2 根', '蒜 5 瓣', '芫荽根或茎 1 把'],
    supplies: ['盐', '辣椒', '食用油', '青柠'],
    process: '腌、烤',
    steps: [
      '香茅、蒜、芫荽根、辣椒剁成粗粒，加盐与油拌成腌料。',
      '抹在划刀的鸡腿上腌 1 小时。',
      '200°C 烤 30 分钟至皮脆，挤青柠。'
    ],
    tips: '不刷蜂蜜或甜辣酱；脆皮来自擦干表面与足够火力。',
    nutrition: {
      serving: '1 人份（2 只鸡腿，约 250g 肉）',
      kcal: 520,
      protein: 46,
      fat: 33,
      carbs: 7,
      fiber: 1,
      note: '数值为估算：带皮鸡腿每 100g 约 210 kcal；香茅、芫荽等香料热量可忽略。'
    }
  },
  {
    slug: 'dongyin-qingtang',
    name: '冬阴清汤',
    cuisine: '泰式',
    cuisineSlug: 'thai',
    summary: '虾、水、香茅、柠檬叶、南姜、小番茄、蘑菇、辣椒，用盐与青柠调味。',
    origin: '冬阴功多以冬阴功膏与鱼露调味，原形版本回到清汤：虾头煸出虾油、香草煮出香气，盐与青柠完成调味。',
    ingredients: ['鲜虾 300g', '香茅 2 根', '柠檬叶 6 片', '南姜 1 块', '小番茄 6 个', '草菇或口蘑 1 碗'],
    supplies: ['盐', '青柠汁', '辣椒'],
    process: '煮',
    steps: [
      '水开后下拍扁的香茅、撕开的柠檬叶、南姜片煮 5 分钟出香。',
      '下蘑菇与小番茄煮 3 分钟，再下虾煮至变色。',
      '加盐，关火后再挤青柠汁。'
    ],
    tips: '不加冬阴功膏、鱼露；青柠汁关火后放，避免发苦。',
    nutrition: {
      serving: '1 人份（约 400g）',
      kcal: 200,
      protein: 28,
      fat: 5,
      carbs: 12,
      fiber: 3,
      note: '数值为估算：虾每 100g 约 99 kcal、蛋白质 20g；蘑菇与番茄约 40 kcal；汤清少油。'
    }
  },
  {
    slug: 'kao-qiezi-qingning',
    name: '烤茄子配青柠',
    cuisine: '泰式',
    cuisineSlug: 'thai',
    summary: '长茄子整根烤至外皮焦黑，剥皮撕条，拌蒜末、辣椒、盐、青柠汁与少许油。',
    origin: '东南亚把整根茄子烤到皮焦再凉拌是常见吃法，茄子肉吸满烟熏味。只用蒜、辣椒、青柠与盐，不靠甜辣酱。',
    ingredients: ['长茄子 2 根', '蒜 3 瓣'],
    supplies: ['盐', '青柠汁', '辣椒', '食用油'],
    process: '烤、切分',
    steps: [
      '茄子整根烤至外皮焦黑、内里软透，约 20 分钟。',
      '剥皮撕成条，拌入蒜末、辣椒、盐、青柠汁与少许油。'
    ],
    tips: '茄子自身汁水与油足够，不勾芡、不加酱。',
    nutrition: {
      serving: '1 人份（约 300g）',
      kcal: 130,
      protein: 3,
      fat: 8,
      carbs: 12,
      fiber: 6,
      note: '数值为估算：茄子每 100g 约 25 kcal、纤维 3g；热量主要来自约 8g 油。'
    }
  }
]
