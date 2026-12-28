import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: '原形饮食',
  description: '食物长什么样，端上桌还长什么样。以「食物原始形态不被改造」为唯一判准的饮食方法。',
  base: '/original_form/',
  cleanUrls: true,
  themeConfig: {
    nav: [
      { text: '理论', link: '/theory/' },
      { text: '菜谱', link: '/recipes/' },
      { text: '食记', link: '/posts/' },
      { text: '菜单', link: '/menus/' },
      { text: '每周一份', link: '/menus/weekly' }
    ],
    sidebar: [
      {
        text: '理论',
        items: [
          { text: '原形饮食', link: '/theory/' },
          { text: '唯一判准', link: '/theory/criterion' },
          { text: '三条恒定内核', link: '/theory/rules' },
          { text: '辅料白名单', link: '/theory/supplies' },
          { text: '边界判定', link: '/theory/boundary' },
          { text: '为什么恒定', link: '/theory/why' }
        ]
      },
      {
        text: '菜谱',
        items: [
          { text: '菜系总览', link: '/recipes/' },
          { text: '中式', link: '/recipes/chinese' },
          { text: '日式', link: '/recipes/japanese' },
          { text: '地中海', link: '/recipes/mediterranean' },
          { text: '法式', link: '/recipes/french' },
          { text: '印度', link: '/recipes/indian' },
          { text: '墨西哥', link: '/recipes/mexican' },
          { text: '韩式', link: '/recipes/korean' },
          { text: '泰式', link: '/recipes/thai' },
          { text: '中东', link: '/recipes/middleeast' },
          { text: '北欧', link: '/recipes/nordic' },
          { text: '主食与早餐', link: '/recipes/staple' }
        ]
      },
      {
        text: '原形食记',
        items: [
          { text: '文章列表', link: '/posts/' },
          { text: '清蒸鱼：鲜味不需要芡汁', link: '/posts/steamed-fish' },
          { text: '盐烤整鸡：把盐抹匀', link: '/posts/salt-roast-chicken' },
          { text: '一锅扁豆汤：咖喱块放回货架', link: '/posts/dal' },
          { text: '番茄炒蛋：先炒蛋还是先炒番茄', link: '/posts/tomato-egg' }
        ]
      },
      {
        text: '菜单',
        items: [
          { text: '目标怎么调', link: '/menus/' },
          { text: '日常均衡', link: '/menus/daily' },
          { text: '减脂', link: '/menus/cut' },
          { text: '增肌', link: '/menus/gain' },
          { text: '大运动量', link: '/menus/volume' },
          { text: '每周一份深加工', link: '/menus/weekly' }
        ]
      }
    ],
    search: { provider: 'local', options: { _render: (src: string) => src } },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '回到顶部',
    sidebarMenuLabel: '目录',
    darkModeSwitchLabel: '深色模式',
    lightModeSwitchTitle: '切换到浅色',
    darkModeSwitchTitle: '切换到深色',
    notFound: {
      title: '没有这一页',
      quote: '食物没被改造，这一页也没被找到。',
      linkLabel: '回到首页',
      linkText: '回到首页'
    },
    footer: {
      message: '不改造食物，也不改造自己。'
    }
  }
})
