/**
 * Every word of interface chrome the site prints, in every language.
 *
 * What lives here: anything that is the *frame* — labels, headings a template
 * owns, buttons, aria-labels, counts. What does not: product facts (they are
 * in `data/products.json` and `data/products.<locale>.json`, gated by Zod), the
 * studio's own copy (`lib/voice.ts`) and the two legal documents
 * (`i18n/legal.ts`).
 *
 * Every table is typed as `typeof en`, so a missing key in any language fails
 * the type check instead of shipping as `undefined` on the page.
 *
 * Translation note: the Chinese is written to be read as Chinese, not to be
 * checked against the English word by word. Where a literal rendering would
 * have produced translationese ("翻译腔"), the sentence was rebuilt the way a
 * Chinese writer would have written it — the facts and the tone are the same,
 * the syntax is not imported. Traditional Chinese is written the same way for a
 * reader in Taipei, which is why it is not the Simplified table with the
 * characters swapped: several of its words are simply different words, not
 * different glyphs for the same one. Product names, platform names and the
 * postal address are not translated, because they are names.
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

const ja: typeof en = {
  localeName: '日本語',
  localeLabel: '日本語',

  skip: '本文へスキップ',
  homeCrumb: 'ホーム',
  breadcrumb: 'パンくずリスト',
  language: '言語',

  nav: {
    primary: 'メインメニュー',
    products: 'プロダクト',
    graveyard: '墓地',
    studio: 'スタジオ',
    writing: '書きもの',
  },

  header: {
    brandHome: (name: string) => `${name}、ホームへ`,
    sayHi: 'ひとこと送る',
  },

  notice: {
    title: 'お知らせ',
    label: '最新',
    lastShipPrefix: '最新のリリース：',
    lastShipSeparator: '、',
    lastShipSuffix: '。',
  },

  footer: {
    /* No space after the city: it is Japanese text, so the particle attaches
       to it. The spaces around Latin numerals ("2024 年") are the opposite
       convention and stay. */
    strip: (city: string) => `${city}で小さなソフトウェアをつくる、独立したスタジオです。`,
    products: 'プロダクト',
    elsewhere: 'ほかの場所',
    allProducts: (n: number) => `全 ${n} 件のプロダクト`,
    graveyard: (n: number) => `墓地（${n}）`,
    studio: 'スタジオ',
    blog: 'ブログ',
    copyright: (from: string, to: number, legal: string) =>
      `© ${from}–${to} ${legal}. 無断転載を禁じます。`,
    privacy: 'プライバシーポリシー',
    terms: '利用規約',
  },

  home: {
    meta: (city: string, live: number, retired: number, positioning: string) =>
      `${city}の独立スタジオ。${live} 件が稼働中、${retired} 件が引退。${positioning}。`,
    aboutTitle: 'このスタジオについて',
    est: (year: string) => `${year} 年創業`,
    facts: (year: string, city: string) => `${year} 年から · ${city}`,
    browseAll: 'すべてのプロダクトを見る',
    philosophy: 'ものづくりの考え方',
    productsTitle: 'プロダクト',
    countItems: (n: number) => `${n} 件`,
    allProducts: (n: number) => `全 ${n} 件のプロダクト`,
    philosophyTitle: '私たちの考え方',
    graveyardTitle: '墓地',
    countRetired: (n: number) => `${n} 件が引退`,
    visitGraveyard: '墓地を見に行く',
    writingTitle: '工房のノート',
    readBlog: 'ブログを読む',
    contactTitle: 'お問い合わせ',
    writeToUs: 'メールを書く',
  },

  products: {
    metaTitle: (n: number, name: string) => `プロダクト ${n} 件 — ${name}`,
    meta:
      'Coryso Studio が公開しているプロダクトの一覧。Chrome 拡張、ウェブアプリ、' +
      'Raycast 拡張、Hugo テーマ。どれも一つの仕事だけを引き受けます。',
    title: 'プロダクト',
    lede: (n: number) => `つくった ${n} 個は、どれも現役です。それぞれが一つの仕事だけをします。`,
    windowTitle: 'すべてのプロダクト',
    filter: '絞り込み',
    filterPlaceholder: '名前、環境、できること',
    count: (n: number) => `${n} 件のプロダクト`,
    countSome: '{total} 件中 {shown} 件を表示',
    empty: '該当するものがありません。短い言葉で試してください。',
  },

  detail: {
    windowTitle: 'プロダクト',
    status: { live: '公開中', beta: 'ベータ', retired: '終了' },
    whatItDoes: 'できること',
    allProducts: 'すべてのプロダクト',
    detailsTitle: '詳細',
    caption: (name: string) => `${name} の詳細`,
    /* 「対応環境」, not 「プラットフォーム」: it is the word Japanese software
       pages actually use for this row, and at seven characters the loanword
       was wide enough to push "Chrome, Firefox, Edge" onto a second line in a
       240px table. */
    platform: '対応環境',
    kind: '種類',
    launched: '公開時期',
    liveAt: '公開先',
    kinds: {
      extension: 'ブラウザ拡張',
      webapp: 'ウェブアプリ',
      raycast: 'Raycast 拡張',
      theme: 'テーマ',
      selfhosted: 'セルフホスト',
    },
    otherProducts: 'ほかのプロダクト',
    switcher: 'プロダクトの切り替え',
  },

  graveyard: {
    metaTitle: (name: string) => `墓地 — ${name} が手放したプロダクト`,
    meta:
      'Coryso Studio がつくり、公開し、手放した五つのプロダクト。Oregex、Oh My Nav、' +
      'Z-lib One、Skillix、URLxcode。何をしていたのか、なぜ止めたのか。',
    title: '墓地',
    windowTitle: '去っていったものたち',
    count: (n: number) => `全 ${n} 件`,
    intro:
      'このページのものは、どれも壊れてはいません。どれも一度は仕上がり、使われ、そして別の何かに' +
      '追い越されました。代わりになるもの、もっとよい考え、あるいはその問題そのものの終わり。' +
      '動いているものだけを見せるスタジオは、記録の半分しか見せていません。だから残しています。',
    learnedTitle: '学んだこと',
    lessons: [
      '誰も戻ってこない道具は、道具ではなかった。それはデモです。',
      '検索窓がすでにやれることは、検索窓には勝てません。',
      'ディレクトリの値打ちは、それが指しているものの値打ちまで。',
    ],
    seeAlive: '生きているものを見る',
    archive: 'アーカイブ',
  },

  studio: {
    metaTitle: (name: string) => `スタジオ — ${name}`,
    meta: (city: string) =>
      `${city}にある、小さな独立系ソフトウェアスタジオ。何をつくると決め、どう仕上げ、` +
      '返事を書く本人にはどう届くのか。',
    title: 'スタジオ',
    aboutTitle: '私たちについて',
    philosophyTitle: '私たちの考え方',
    contactTitle: 'お問い合わせ',
    writeToUs: 'メールを書く',
    blog: 'ブログ',
  },

  legal: {
    document: '文書',
    updated: '最終更新：',
    privacy: 'プライバシーポリシー',
    terms: '利用規約',
  },
};
const ko: typeof en = {
  localeName: '한국어',
  localeLabel: '한국어',

  skip: '본문으로 건너뛰기',
  homeCrumb: '홈',
  breadcrumb: '현재 위치',
  language: '언어',

  nav: {
    primary: '주요 메뉴',
    products: '제품',
    graveyard: '묘지',
    studio: '스튜디오',
    writing: '글',
  },

  header: {
    brandHome: (name: string) => `${name}, 홈으로`,
    sayHi: '한마디 보내기',
  },

  notice: {
    title: '공지',
    label: '최신',
    lastShipPrefix: '최근 출시: ',
    lastShipSeparator: ', ',
    lastShipSuffix: '.',
  },

  footer: {
    strip: (city: string) => `${city}에서 작은 소프트웨어를 만드는 독립 스튜디오입니다.`,
    products: '제품',
    elsewhere: '다른 곳',
    allProducts: (n: number) => `제품 ${n}개 모두 보기`,
    graveyard: (n: number) => `묘지 (${n})`,
    studio: '스튜디오',
    blog: '블로그',
    copyright: (from: string, to: number, legal: string) =>
      `© ${from}–${to} ${legal}. 무단 전재 및 재배포 금지.`,
    privacy: '개인정보 처리방침',
    terms: '이용약관',
  },

  home: {
    meta: (city: string, live: number, retired: number, positioning: string) =>
      `${city}의 독립 스튜디오. 제품 ${live}개 운영 중, ${retired}개 은퇴. ${positioning}.`,
    aboutTitle: '이 스튜디오에 대해',
    est: (year: string) => `${year}년 설립`,
    facts: (year: string, city: string) => `${year}년부터 · ${city}`,
    browseAll: '제품 전체 보기',
    philosophy: '일하는 방식',
    productsTitle: '제품',
    countItems: (n: number) => `${n}개`,
    allProducts: (n: number) => `제품 ${n}개 모두 보기`,
    philosophyTitle: '우리가 일하는 방식',
    graveyardTitle: '묘지',
    countRetired: (n: number) => `${n}개 은퇴`,
    visitGraveyard: '묘지 보러 가기',
    writingTitle: '작업실 노트',
    readBlog: '블로그 읽기',
    contactTitle: '연락처',
    writeToUs: '메일 보내기',
  },

  products: {
    metaTitle: (n: number, name: string) => `제품 ${n}개 — ${name}`,
    meta:
      'Coryso Studio가 공개한 모든 제품. Chrome 확장 프로그램, 웹 앱, Raycast 확장 ' +
      '프로그램, Hugo 테마. 저마다 한 가지 일만 합니다.',
    title: '제품',
    lede: (n: number) => `직접 만든 ${n}개, 모두 살아 있습니다. 저마다 한 가지 일만 합니다.`,
    windowTitle: '모든 제품',
    filter: '필터',
    filterPlaceholder: '이름, 플랫폼, 하는 일',
    count: (n: number) => `제품 ${n}개`,
    countSome: '{total}개 중 {shown}개 표시',
    empty: '해당하는 것이 없습니다. 더 짧은 단어로 해 보세요.',
  },

  detail: {
    windowTitle: '제품',
    status: { live: '운영 중', beta: '베타', retired: '은퇴' },
    whatItDoes: '하는 일',
    allProducts: '모든 제품',
    detailsTitle: '세부 정보',
    caption: (name: string) => `${name} 세부 정보`,
    platform: '플랫폼',
    kind: '종류',
    launched: '공개 시기',
    liveAt: '공개 위치',
    kinds: {
      extension: '브라우저 확장 프로그램',
      webapp: '웹 앱',
      raycast: 'Raycast 확장 프로그램',
      theme: '테마',
      selfhosted: '셀프 호스팅',
    },
    otherProducts: '다른 제품',
    switcher: '제품 전환',
  },

  graveyard: {
    metaTitle: (name: string) => `묘지 — ${name}가 놓아준 프로젝트`,
    meta:
      'Coryso Studio가 만들고, 공개하고, 놓아준 다섯 개의 프로젝트. Oregex, Oh My Nav, ' +
      'Z-lib One, Skillix, URLxcode. 무엇을 했고, 왜 멈췄는지.',
    title: '묘지',
    windowTitle: '떠나간 것들',
    count: (n: number) => `${n}개`,
    intro:
      '이 페이지에 있는 것들은 하나도 고장 나지 않았습니다. 모두 끝까지 만들어지고, 쓰였고, ' +
      '그리고 무언가에 자리를 내줬습니다. 대체품, 더 나은 생각, 아니면 그 문제 자체의 끝. ' +
      '아직 돌아가는 것만 보여주는 스튜디오는 기록의 절반만 보여주는 셈입니다. 그래서 남겨 둡니다.',
    learnedTitle: '배운 것',
    lessons: [
      '아무도 다시 찾지 않는 도구는 도구가 아니었습니다. 데모였습니다.',
      '검색창이 이미 하는 일은 검색창을 이기지 못합니다.',
      '디렉터리의 값은 그것이 가리키는 것의 값과 같습니다.',
    ],
    seeAlive: '살아 있는 것 보기',
    archive: '아카이브',
  },

  studio: {
    metaTitle: (name: string) => `스튜디오 — ${name}`,
    meta: (city: string) =>
      `${city}에 있는 작은 독립 소프트웨어 스튜디오. 무엇을 만들지 정하고, 어떻게 끝내고, ` +
      '답장을 쓰는 사람에게 어떻게 닿는지.',
    title: '스튜디오',
    aboutTitle: '우리 소개',
    philosophyTitle: '우리가 일하는 방식',
    contactTitle: '연락처',
    writeToUs: '메일 보내기',
    blog: '블로그',
  },

  legal: {
    document: '문서',
    updated: '마지막 업데이트: ',
    privacy: '개인정보 처리방침',
    terms: '이용약관',
  },
};

const zhHant: typeof en = {
  localeName: '繁體中文',
  localeLabel: '繁體中文',

  skip: '跳至主要內容',
  homeCrumb: '首頁',
  breadcrumb: '您的位置',
  language: '語言',

  nav: {
    primary: '主要導覽',
    products: '產品',
    graveyard: '墓園',
    studio: '工作室',
    writing: '文章',
  },

  header: {
    brandHome: (name: string) => `${name}，回到首頁`,
    sayHi: '打聲招呼',
  },

  notice: {
    title: '公告',
    label: '最新',
    lastShipPrefix: '最近上線：',
    lastShipSeparator: '，',
    lastShipSuffix: '。',
  },

  footer: {
    strip: (city: string) => `${city}的一間獨立工作室，做小軟體。`,
    products: '產品',
    elsewhere: '其他地方',
    allProducts: (n: number) => `全部 ${n} 款產品`,
    graveyard: (n: number) => `墓園（${n}）`,
    studio: '工作室',
    blog: '部落格',
    copyright: (from: string, to: number, legal: string) =>
      `© ${from}–${to} ${legal}，著作權所有。`,
    privacy: '隱私權政策',
    terms: '服務條款',
  },

  home: {
    meta: (city: string, live: number, retired: number, positioning: string) =>
      `${city}的獨立工作室。${live} 款產品上線中，${retired} 個已退休。${positioning}。`,
    aboutTitle: '關於這間工作室',
    est: (year: string) => `創立於 ${year}`,
    facts: (year: string, city: string) => `${year} 年至今 · ${city}`,
    browseAll: '瀏覽全部產品',
    philosophy: '我們的理念',
    productsTitle: '產品',
    countItems: (n: number) => `${n} 款`,
    allProducts: (n: number) => `全部 ${n} 款產品`,
    philosophyTitle: '我們的理念',
    graveyardTitle: '墓園',
    countRetired: (n: number) => `已退休 ${n} 個`,
    visitGraveyard: '去墓園看看',
    writingTitle: '工坊手記',
    readBlog: '去讀部落格',
    contactTitle: '聯絡我們',
    writeToUs: '寫信給我們',
  },

  products: {
    metaTitle: (n: number, name: string) => `${n} 款產品 — ${name}`,
    meta:
      'Coryso Studio 全部上線中的產品：Chrome 擴充功能、網頁應用程式、Raycast ' +
      '擴充功能、Hugo 主題。每個都只做一件事。',
    title: '產品',
    lede: (n: number) => `我們做了 ${n} 個東西，全都還在運作。每個只做一件事。`,
    windowTitle: '全部產品',
    filter: '篩選',
    filterPlaceholder: '名稱、平台，或它做什麼',
    count: (n: number) => `${n} 款產品`,
    countSome: '{total} 款中顯示 {shown} 款',
    empty: '沒有符合的結果。換個短一點的詞試試。',
  },

  detail: {
    windowTitle: '產品',
    status: { live: '已上線', beta: '封測中', retired: '已退休' },
    whatItDoes: '它做什麼',
    allProducts: '全部產品',
    detailsTitle: '詳細資料',
    caption: (name: string) => `${name} 的詳細資料`,
    platform: '支援環境',
    kind: '類型',
    launched: '上線時間',
    liveAt: '線上位置',
    kinds: {
      extension: '瀏覽器擴充功能',
      webapp: '網頁應用程式',
      raycast: 'Raycast 擴充功能',
      theme: '主題',
      selfhosted: '自架',
    },
    otherProducts: '其他產品',
    switcher: '切換產品',
  },

  graveyard: {
    metaTitle: (name: string) => `墓園 — ${name} 已退休的專案`,
    meta:
      'Coryso Studio 做過、上線過、又退休的五個專案：Oregex、Oh My Nav、Z-lib One、' +
      'Skillix、URLxcode，各自做了什麼，又為什麼停下來。',
    title: '墓園',
    windowTitle: '離去的專案',
    count: (n: number) => `共 ${n} 個`,
    intro:
      '這一頁上的東西都沒壞。它們每一個都做完過、被人用過，然後被別的東西活得更久——替代品、' +
      '更好的主意，或者那個問題本身沒有了。我們留著這份名單，因為只展示還在運作的東西，' +
      '等於只給你看半本帳。',
    learnedTitle: '我們學到的事',
    lessons: [
      '沒人回頭再用的工具，本來就不是工具，是示範。',
      '搜尋框已經能做的事，拚不過搜尋框。',
      '目錄的好壞，取決於它指向的東西。',
    ],
    seeAlive: '看看還活著的',
    archive: '封存',
  },

  studio: {
    metaTitle: (name: string) => `工作室 — ${name}`,
    meta: (city: string) =>
      `${city}的一間小型獨立軟體工作室。我們怎麼決定做什麼、怎麼把它做完，以及怎麼找到` +
      '那個會回信的人。',
    title: '工作室',
    aboutTitle: '關於我們',
    philosophyTitle: '我們的理念',
    contactTitle: '聯絡我們',
    writeToUs: '寫信給我們',
    blog: '部落格',
  },

  legal: {
    document: '文件',
    updated: '最後更新：',
    privacy: '隱私權政策',
    terms: '服務條款',
  },
};

export const ui: Record<Locale, typeof en> = { en, zh, ja, ko, 'zh-hant': zhHant };

export type Strings = typeof en;
