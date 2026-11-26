/**
 * Every word of interface chrome the site prints, in both languages.
 *
 * What lives here: anything that is the *frame* — labels, headings a template
 * owns, buttons, aria-labels, counts. What does not: product facts (they are
 * in `data/products.json` and `data/products.zh.json`, gated by Zod), the
 * studio's own copy (`lib/voice.ts`) and the two legal documents
 * (`i18n/legal.ts`).
 *
 * `zh` is typed as `typeof en`, so a missing key in either language fails the
 * type check instead of shipping as `undefined` on the page.
 *
 * Translation note: the Chinese is written to be read as Chinese, not to be
 * checked against the English word by word. Where a literal rendering would
 * have produced translationese ("翻译腔"), the sentence was rebuilt the way a
 * Chinese writer would have written it — the facts and the tone are the same,
 * the syntax is not imported. Product names, platform names and the postal
 * address are not translated, because they are names.
 */
import type { Locale } from './config';

const en = {
  /** Autonym, shown in the language switch. Never translated. */
  localeName: 'EN',
  localeLabel: 'English',

  skip: 'Skip to content',
  /** Only ever a breadcrumb label: the home *page* block is `home` below. */
  homeCrumb: 'Home',
  breadcrumb: 'Breadcrumb',
  language: 'Language',

  nav: {
    primary: 'Primary',
    products: 'Products',
    graveyard: 'Graveyard',
    studio: 'Studio',
    writing: 'Writing',
  },

  header: {
    /** aria-label on the wordmark link. */
    brandHome: (name: string) => `${name}, home`,
    sayHi: 'Say hi',
  },

  /**
   * The home page's announcement block: what shipped most recently. This was the
   * header ribbon, where a date that changes once a month sat in the only strip
   * of the page that never scrolls. The header is navigation; an announcement
   * is news, so it gets a block of its own on the page it belongs to.
   */
  notice: {
    title: 'Notice',
    label: 'Latest',
    lastShipPrefix: 'Last ship: ',
    lastShipSeparator: ', ',
    lastShipSuffix: '.',
  },

  footer: {
    strip: (city: string) => `An independent studio making small software in ${city}.`,
    products: 'Products',
    elsewhere: 'Elsewhere',
    allProducts: (n: number) => `All ${n} products`,
    graveyard: (n: number) => `Graveyard (${n})`,
    studio: 'Studio',
    blog: 'Blog',
    copyright: (from: string, to: number, legal: string) =>
      `Copyright © ${from}–${to}, ${legal}. All rights reserved.`,
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
  },

  home: {
    meta: (city: string, live: number, retired: number, positioning: string) =>
      `An independent studio in ${city}. ${live} products live, ${retired} retired. ${positioning}.`,
    aboutTitle: 'About this studio',
    est: (year: string) => `Est. ${year}`,
    facts: (year: string, city: string) => `Since ${year} · ${city}`,
    browseAll: 'Browse all products',
    philosophy: 'Our philosophy',
    productsTitle: 'Products',
    countItems: (n: number) => `${n} items`,
    allProducts: (n: number) => `All ${n} products`,
    philosophyTitle: 'Our Philosophy',
    graveyardTitle: 'Graveyard',
    countRetired: (n: number) => `${n} retired`,
    visitGraveyard: 'Visit the graveyard',
    writingTitle: 'Notes from the workshop',
    readBlog: 'Read the blog',
    contactTitle: 'Contact',
    writeToUs: 'Write to us',
  },

  products: {
    metaTitle: (n: number, name: string) => `${n} products — ${name}`,
    meta:
      'Every product Coryso Studio has live: Chrome extensions, web apps, a Raycast extension, ' +
      'a Hugo theme. Each one does a single job.',
    title: 'Products',
    lede: (n: number) => `${n} things we made, all of them live. Each one does a single job.`,
    windowTitle: 'All products',
    filter: 'Filter',
    filterPlaceholder: 'Name, platform, or what it does',
    count: (n: number) => `${n} products`,
    /** `{shown}` / `{total}` are replaced by the filter script at runtime. */
    countSome: '{shown} of {total} shown',
    empty: 'Nothing matches that. Try a shorter word.',
  },

  detail: {
    windowTitle: 'Product',
    status: { live: 'Live', beta: 'Beta', retired: 'Retired' },
    whatItDoes: 'What it does',
    allProducts: 'All products',
    detailsTitle: 'Details',
    caption: (name: string) => `${name} details`,
    platform: 'Platform',
    kind: 'Kind',
    launched: 'Launched',
    liveAt: 'Live at',
    kinds: {
      extension: 'Browser extension',
      webapp: 'Web app',
      raycast: 'Raycast extension',
      theme: 'Theme',
      selfhosted: 'Self-hosted',
    },
    otherProducts: 'Other products',
    switcher: 'Product switcher',
  },

  graveyard: {
    metaTitle: (name: string) => `Graveyard — retired ${name} projects`,
    meta:
      'Five projects Coryso Studio built, shipped, and retired: Oregex, Oh My Nav, Z-lib One, ' +
      'Skillix, URLxcode. What each one did and why it stopped.',
    title: 'Graveyard',
    windowTitle: 'The departed',
    count: (n: number) => `${n} retired`,
    intro:
      'Nothing on this page broke. Each of these was finished, used, and then outlived by ' +
      'something — a replacement, a better idea, or the end of a problem. We keep them listed ' +
      'because a studio that only shows what is still running is showing you half a record.',
    learnedTitle: 'What we learned',
    lessons: [
      'A tool nobody returns to was never a tool. It was a demo.',
      'Anything a search box already does will lose to the search box.',
      'A directory is only as good as the thing it points at.',
    ],
    seeAlive: 'See what’s alive',
    archive: 'Archive',
  },

  studio: {
    metaTitle: (name: string) => `Studio — ${name}`,
    meta: (city: string) =>
      `A small independent software studio in ${city}. How we choose what to build, how we ` +
      'finish it, and how to reach the person writing back.',
    title: 'Studio',
    aboutTitle: 'About Us',
    philosophyTitle: 'Our Philosophy',
    contactTitle: 'Contact',
    writeToUs: 'Write to us',
    blog: 'Blog',
  },

  legal: {
    document: 'Document',
    updated: 'Last updated:',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
  },
};

const zh: typeof en = {
  localeName: '中文',
  localeLabel: '中文',

  skip: '跳到正文',
  homeCrumb: '首页',
  breadcrumb: '所在位置',
  language: '语言',

  nav: {
    primary: '主导航',
    products: '产品',
    graveyard: '墓园',
    studio: '工作室',
    writing: '写作',
  },

  header: {
    brandHome: (name: string) => `${name}，回到首页`,
    sayHi: '打个招呼',
  },

  notice: {
    title: '公告',
    label: '最近上新',
    lastShipPrefix: '最近上新：',
    lastShipSeparator: '，',
    lastShipSuffix: '。',
  },

  footer: {
    strip: (city: string) => `一家独立工作室，在${city}做小软件。`,
    products: '产品',
    elsewhere: '别处',
    allProducts: (n: number) => `全部 ${n} 款产品`,
    graveyard: (n: number) => `墓园（${n}）`,
    studio: '工作室',
    blog: '博客',
    copyright: (from: string, to: number, legal: string) =>
      `© ${from}–${to} ${legal}，保留所有权利。`,
    privacy: '隐私政策',
    terms: '服务条款',
  },

  home: {
    meta: (city: string, live: number, retired: number, positioning: string) =>
      `位于${city}的独立工作室。${live} 款产品在线，${retired} 个已退休。${positioning}。`,
    aboutTitle: '关于这间工作室',
    est: (year: string) => `创立于 ${year}`,
    facts: (year: string, city: string) => `${year} 年至今 · ${city}`,
    browseAll: '浏览全部产品',
    philosophy: '我们的理念',
    productsTitle: '产品',
    countItems: (n: number) => `${n} 款`,
    allProducts: (n: number) => `全部 ${n} 款产品`,
    philosophyTitle: '我们的理念',
    graveyardTitle: '墓园',
    countRetired: (n: number) => `已退休 ${n} 个`,
    visitGraveyard: '去墓园看看',
    writingTitle: '工坊手记',
    readBlog: '去读博客',
    contactTitle: '联系我们',
    writeToUs: '写信给我们',
  },

  products: {
    metaTitle: (n: number, name: string) => `${n} 款产品 — ${name}`,
    meta: 'Coryso Studio 全部在线产品：Chrome 扩展、网页应用、Raycast 扩展、Hugo 主题。每个都只做一件事。',
    title: '产品',
    lede: (n: number) => `我们做了 ${n} 个东西，全都还在跑。每个只干一件事。`,
    windowTitle: '全部产品',
    filter: '筛选',
    filterPlaceholder: '名称、平台，或者它做什么',
    count: (n: number) => `${n} 款产品`,
    countSome: '{total} 款中显示 {shown} 款',
    empty: '没有匹配的结果。换个短一点的词试试。',
  },

  detail: {
    windowTitle: '产品',
    status: { live: '已上线', beta: '内测中', retired: '已退休' },
    whatItDoes: '它做什么',
    allProducts: '全部产品',
    detailsTitle: '详情',
    caption: (name: string) => `${name} 的详细信息`,
    platform: '平台',
    kind: '类型',
    launched: '上线时间',
    liveAt: '线上地址',
    kinds: {
      extension: '浏览器扩展',
      webapp: '网页应用',
      raycast: 'Raycast 扩展',
      theme: '主题',
      selfhosted: '自托管',
    },
    otherProducts: '其他产品',
    switcher: '切换产品',
  },

  graveyard: {
    metaTitle: (name: string) => `墓园 — ${name} 已退休的项目`,
    meta:
      'Coryso Studio 做过、上线过、又退休的五个项目：Oregex、Oh My Nav、Z-lib One、Skillix、' +
      'URLxcode，各自做了什么，又为什么停下。',
    title: '墓园',
    windowTitle: '故去的项目',
    count: (n: number) => `共 ${n} 个`,
    intro:
      '这一页上的东西都没坏。它们每一个都做完过、被人用过，然后被别的东西活得更久——替代品、' +
      '更好的主意，或者那个问题本身没有了。我们留着这份名单，因为只展示还在跑的东西，等于只给' +
      '你看半本账。',
    learnedTitle: '我们学到的事',
    lessons: [
      '没人回头再用的工具，本来就不是工具，是个演示。',
      '搜索框已经能做的事，做不过搜索框。',
      '目录的好坏，取决于它指向的东西。',
    ],
    seeAlive: '看看还活着的',
    archive: '归档',
  },

  studio: {
    metaTitle: (name: string) => `工作室 — ${name}`,
    meta: (city: string) =>
      `位于${city}的一家小型独立软件工作室。我们怎么决定做什么、怎么把它做完，以及怎么联系` +
      '那个会回信的人。',
    title: '工作室',
    aboutTitle: '关于我们',
    philosophyTitle: '我们的理念',
    contactTitle: '联系我们',
    writeToUs: '写信给我们',
    blog: '博客',
  },

  legal: {
    document: '文档',
    updated: '最后更新：',
    privacy: '隐私政策',
    terms: '服务条款',
  },
};

export const ui: Record<Locale, typeof en> = { en, zh };

export type Strings = typeof en;
