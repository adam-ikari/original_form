import type { Dish } from './types'

export const japanese: Dish[] = [
  {
    slug: 'yankao-qingyu',
    published: true,
    name: '盐烤鲭鱼',
    cuisine: '日式',
    cuisineSlug: 'japanese',
    summary: '鲭鱼抹盐静置，烤到鱼皮焦脆，挤一点柠檬。',
    origin: '盐烤鱼（塩焼き）是日本料理最基础的鱼做法。鲭鱼油脂多，盐渍 15 分钟逼出表面水分，烤时皮不易破，也少腥味；酱油和味醂是照烧的做法，不属于这里。',
    ingredients: ['鲭鱼排 2 块（或秋刀鱼 2 条）', '柠檬角（可选）'],
    supplies: ['盐'],
    process: '脱水（盐渍）、烤',
    steps: [
      '鱼块擦干，两面均匀撒盐，静置 15 分钟，用厨房纸吸去渗出的水。',
      '烤箱 220°C 或平底锅中火，鱼皮朝下烤或煎 4–5 分钟，翻面 3 分钟至皮脆肉熟。',
      '吃时挤一点柠檬汁。'
    ],
    tips: '盐渍去水是鱼皮变脆的关键，不需要任何酱汁。',
    nutrition: {
      serving: '1 人份（约 150g 鱼肉）',
      kcal: 310,
      protein: 31,
      fat: 21,
      carbs: 0,
      fiber: 0,
      note: '数值为估算：鲭鱼每 100g 约 205 kcal、蛋白质 20g、脂肪 13g，富含 Omega-3 脂肪酸。'
    }
  },
  {
    slug: 'baizhuo-maodou',
    name: '白灼毛豆',
    cuisine: '日式',
    cuisineSlug: 'japanese',
    summary: '带荚毛豆、水、盐，煮五分钟。',
    origin: '毛豆（枝豆）是日本夏季居酒屋的固定小菜。枝豆先掐去两端、用盐揉搓再煮，豆荚能更快入味。它的蛋白质和纤维在豆类里都很突出。',
    ingredients: ['带荚毛豆 500g'],
    supplies: ['盐'],
    process: '加热',
    steps: [
      '毛豆掐去两端，用盐揉搓表面。',
      '水开后下锅煮 5–6 分钟。',
      '捞出趁热再撒一点盐，沥干放凉。'
    ],
    tips: '不要煮过头，保持翠绿与豆香；放凉后更入味。',
    nutrition: {
      serving: '1 人份（约 150g 豆粒）',
      kcal: 180,
      protein: 16,
      fat: 8,
      carbs: 12,
      fiber: 7.5,
      note: '数值为估算：毛豆每 100g 约 121 kcal、蛋白质 11g、膳食纤维 5g；带荚煮不额外吸油。'
    }
  },
  {
    slug: 'shuichui-ji',
    name: '水炊鸡',
    cuisine: '日式',
    cuisineSlug: 'japanese',
    summary: '鸡块、水、昆布、姜、葱，小火保持微沸；清汤。',
    origin: '水炊き是福冈博多的鸡肉锅，用清水和昆布把鸡的鲜味煮进汤里。蘸料传统是柚子醋，原形版本用纯醋加姜末，不引入酱油与味醂。',
    ingredients: ['带骨鸡腿 2 只', '昆布 1 片', '姜 3 片', '葱 1 根'],
    supplies: ['盐', '纯醋（蘸碟）'],
    process: '切分、煮',
    steps: [
      '鸡腿切块，焯水洗净；昆布用湿布擦净。',
      '锅中放水与昆布，小火加热至将沸时取出昆布，下鸡块与姜片，保持微沸 20 分钟。',
      '加盐调味，放入葱丝；鸡肉蘸少量纯醋吃。'
    ],
    tips: '昆布煮到将沸就取出，避免发黏；汤要清，不勾芡。',
    nutrition: {
      serving: '1 人份（约 300g 鸡肉 + 汤）',
      kcal: 420,
      protein: 38,
      fat: 28,
      carbs: 2,
      fiber: 0.5,
      note: '数值为估算：带皮鸡腿肉每 100g 约 180 kcal、蛋白质 16g；去皮可减少约 80 kcal。'
    }
  },
  {
    slug: 'xianmo-yusheng',
    name: '现磨鱼生',
    cuisine: '日式',
    cuisineSlug: 'japanese',
    summary: '刺身级鱼切片，白萝卜丝、紫苏、现磨山葵根；不蘸市售芥末酱。',
    origin: '刺身（さしみ）原本只用鱼本身与当季配菜，山葵是现磨的根茎，不是管装调味膏。管装芥末含淀粉、色素与香精，不通过判准。',
    ingredients: ['刺身级鱼 300g（三文鱼、鲷鱼、金枪鱼皆可）', '紫苏叶', '白萝卜'],
    supplies: ['盐', '现磨山葵根（可选）'],
    process: '切分',
    steps: [
      '鱼切成厚片，白萝卜切细丝铺底，紫苏垫盘。',
      '整根山葵现磨少量，蘸极少量盐或山葵泥食用。'
    ],
    tips: '只有整根山葵现磨才符合判准；管装芥末酱是复合调味，不通过。',
    nutrition: {
      serving: '1 人份（约 200g 鱼肉）',
      kcal: 290,
      protein: 40,
      fat: 14,
      carbs: 2,
      fiber: 1,
      note: '数值为估算：三文鱼每 100g 约 208 kcal、蛋白质 20g、脂肪 13g；鲷鱼脂肪更低。生食需选刺身级并保持冷链。'
    }
  },
  {
    slug: 'kao-fantuan',
    name: '烤饭团',
    cuisine: '日式',
    cuisineSlug: 'japanese',
    summary: '米饭、盐、熟芝麻，捏成团干烙到微焦，不刷酱油。',
    origin: '烤饭团（焼きおにぎり）本是处理剩饭的办法。刷酱油是常见变体，原形做法只用盐与芝麻，焦香来自米饭本身的美拉德反应。',
    ingredients: ['熟米饭 2 碗', '熟白芝麻 少许'],
    supplies: ['盐'],
    process: '压制定型、烤',
    steps: [
      '米饭趁热加盐与芝麻拌匀，捏成三角饭团。',
      '平底锅干烙或烤箱烤至两面微焦即可。'
    ],
    tips: '不刷酱、不裹海苔调味片；米饭本身的焦香就是味道。',
    nutrition: {
      serving: '1 人份（2 个饭团，约 250g 熟饭）',
      kcal: 370,
      protein: 7,
      fat: 3,
      carbs: 78,
      fiber: 2,
      note: '数值为估算：熟米饭每 100g 约 116 kcal、碳水 26g；芝麻贡献少量脂肪与纤维。'
    }
  }
]
