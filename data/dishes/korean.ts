import type { Dish } from './types'

export const korean: Dish[] = [
  {
    slug: 'kao-wuhuarou-shengcai',
    published: true,
    name: '烤五花肉配生菜',
    cuisine: '韩式',
    cuisineSlug: 'korean',
    summary: '五花肉切片撒盐，铸铁锅烤至焦脆，配生菜、蒜片、辣椒与芝麻油。',
    origin: '韩式烤五花肉（삼겹살）通常配包饭酱，那种酱由大酱、辣椒酱、糖与香油调成。原形版本只用盐烤，靠生菜、蒜、辣椒与芝麻油包着吃。',
    ingredients: ['带皮五花肉 400g', '生菜 1 棵', '蒜 1 头', '青辣椒 2 个', '紫苏叶（可选）'],
    supplies: ['盐', '芝麻油'],
    process: '烤、切分',
    steps: [
      '五花肉切厚片，两面撒少量盐。',
      '铸铁锅或烤盘中火，每面烤 3–4 分钟至焦脆，剪成一口大小。',
      '蒜片与辣椒一起烤软；用生菜包肉、蒜、辣椒，点几滴芝麻油或直接吃。'
    ],
    tips: '不抹包饭酱；盐与烤香足够。生菜洗净沥干。',
    nutrition: {
      serving: '1 人份（约 200g 五花肉 + 蔬菜）',
      kcal: 620,
      protein: 30,
      fat: 52,
      carbs: 8,
      fiber: 3,
      note: '数值为估算：五花肉每 100g 约 395 kcal、脂肪 37g；脂肪高，减脂目标下减少份量。'
    }
  },
  {
    slug: 'haidai-niurou-tang',
    name: '海带牛肉汤',
    cuisine: '韩式',
    cuisineSlug: 'korean',
    summary: '干海带、牛肉片、蒜、芝麻油、水与盐，煮 20 分钟。',
    origin: '海带汤（미역국）是韩国生日与产后的家常汤。传统用酱油调味，原形版本只用盐；海带与牛肉提供鲜味，汤色清亮。',
    ingredients: ['干海带 20g', '牛肉 200g', '蒜 2 瓣'],
    supplies: ['盐', '芝麻油'],
    process: '煮',
    steps: [
      '海带冷水泡 10 分钟剪段，牛肉切薄片。',
      '锅中芝麻油煸牛肉与蒜末 2 分钟，下海带翻炒。',
      '加水 1L 煮 20 分钟，加盐调味即关火。'
    ],
    tips: '海带与牛肉是鲜味来源；不勾芡、不加酱油。',
    nutrition: {
      serving: '1 人份（约 350g）',
      kcal: 290,
      protein: 26,
      fat: 18,
      carbs: 5,
      fiber: 2,
      note: '数值为估算：牛里脊或牛腱每 100g 约 140 kcal、蛋白质 21g；海带含碘与钙，热量很低。'
    }
  },
  {
    slug: 'ban-douya',
    name: '拌豆芽',
    cuisine: '韩式',
    cuisineSlug: 'korean',
    summary: '黄豆芽焯 3 分钟，拌蒜末、盐、芝麻油与芝麻。',
    origin: '韩式拌豆芽（콩나물무침）是饭桌常备小菜。只用焯水、蒜、盐、芝麻油与芝麻，不额外加酱或糖。',
    ingredients: ['黄豆芽 300g', '蒜 2 瓣'],
    supplies: ['盐', '芝麻油', '熟芝麻'],
    process: '加热、拌',
    steps: [
      '豆芽水开煮 3 分钟，捞出过凉沥干。',
      '加蒜末、盐、芝麻油、芝麻拌匀。'
    ],
    tips: '焯后挤干水分，味道才不被稀释。',
    nutrition: {
      serving: '1 人份（约 250g）',
      kcal: 90,
      protein: 8,
      fat: 6,
      carbs: 5,
      fiber: 3,
      note: '数值为估算：黄豆芽每 100g 约 44 kcal、蛋白质 4.5g；热量主要来自芝麻油。'
    }
  },
  {
    slug: 'kao-niurou',
    name: '烤牛肉',
    cuisine: '韩式',
    cuisineSlug: 'korean',
    summary: '牛肉薄片与洋葱丝、蒜末、盐、芝麻油腌 15 分钟，大火快炒或烤，撒芝麻。',
    origin: '韩式烤牛肉（불고기）传统腌料含酱油与糖。原形版本用洋葱出汁、盐与芝麻油代替，洋葱自身甜味就够，不用糖稀。',
    ingredients: ['牛肉 300g', '洋葱 半个', '蒜 3 瓣'],
    supplies: ['盐', '芝麻油', '熟芝麻'],
    process: '腌、烤',
    steps: [
      '牛肉切薄片，与洋葱丝、蒜末、盐、芝麻油拌匀 15 分钟。',
      '大火快炒或烤 2–3 分钟至变色，撒芝麻。'
    ],
    tips: '不腌酱油与糖；洋葱出汁就够了。',
    nutrition: {
      serving: '1 人份（约 200g 牛肉）',
      kcal: 380,
      protein: 40,
      fat: 22,
      carbs: 6,
      fiber: 1,
      note: '数值为估算：瘦牛肉每 100g 约 150 kcal、蛋白质 22g；脂肪随部位变化，里脊最低。'
    }
  },
  {
    slug: 'la-ban-huanggua',
    name: '辣拌黄瓜',
    cuisine: '韩式',
    cuisineSlug: 'korean',
    summary: '黄瓜拍裂切段，加盐出水，拌蒜末、辣椒粉、纯醋、芝麻油与芝麻。',
    origin: '韩式凉拌黄瓜（오이무침）常用辣椒酱与糖，原形版本用单一辣椒粉、纯醋与盐，颜色与辣度都来自整味香料。',
    ingredients: ['黄瓜 2 根', '蒜 3 瓣'],
    supplies: ['盐', '辣椒粉', '纯醋', '芝麻油', '熟芝麻'],
    process: '切分、腌拌',
    steps: [
      '黄瓜拍裂切段，加盐腌 10 分钟去水。',
      '拌入蒜末、辣椒粉、一点醋、芝麻油、芝麻。'
    ],
    tips: '颜色与辣度靠辣椒粉，不用辣椒酱。',
    nutrition: {
      serving: '1 人份（约 300g）',
      kcal: 80,
      protein: 2,
      fat: 5,
      carbs: 7,
      fiber: 2,
      note: '数值为估算：黄瓜每 100g 约 16 kcal；芝麻油与芝麻贡献脂肪。'
    }
  }
]
