/**
 * The two legal documents, in every language.
 *
 * These are one object each: a window wraps the whole document and rules
 * separate the clauses (C1 in 20-ia-wireframes.md). The clause text is the old
 * page's, word for word, in English; every translation is a faithful rendering,
 * not a paraphrase — legal text may be written more plainly than it usually is,
 * but it may not say something slightly different.
 *
 * Structure: an ordered list of blocks, `h2` (with the anchor id the old page
 * used, so existing deep links keep working) and `p`. A paragraph carries HTML
 * because the original does — `<strong>` on the three prohibitions, and links.
 * Two placeholders are substituted at render time and nowhere else:
 *
 *   {{email}}    the studio's address, so the markup never hardcodes it twice
 *   {{privacy}}  the localized URL of the privacy policy
 *
 * The text is authored here, in the repository, never by a reader, so printing
 * it with `set:html` is safe.
 */
import type { Locale } from './config';

export type LegalBlock =
  | { kind: 'h2'; id: string; text: string }
  | { kind: 'p'; html: string };

export interface LegalDoc {
  title: string;
  description: string;
  /** Breadcrumb label, which is also the page's short name in navigation. */
  crumb: string;
  updated: { iso: string; label: string };
  blocks: LegalBlock[];
}

const en: Record<'privacy' | 'terms', LegalDoc> = {
  privacy: {
    title: 'Privacy Policy',
    description:
      'What Coryso Studio collects (nothing), what stays on your device, and where the local data ' +
      'goes if you export it.',
    crumb: 'Privacy Policy',
    updated: { iso: '2025-10-23', label: 'October 23, 2025' },
    blocks: [
      { kind: 'h2', id: 'our-approach', text: 'Our Approach' },
      {
        kind: 'p',
        html:
          'At Coryso Studio, we believe privacy isn’t a feature—it’s the foundation of thoughtful ' +
          'software. This Privacy Policy reflects our commitment to building tools that respect you ' +
          'as a person, not just as a user.',
      },
      { kind: 'h2', id: 'what-we-dont-collect', text: 'What We Don’t Collect' },
      {
        kind: 'p',
        html:
          'We take privacy seriously because we value our own privacy too. We don’t collect any ' +
          'personal information from visitors to our website. No cookies, no tracking pixels, no ' +
          'analytics that identify you. Nothing.',
      },
      {
        kind: 'p',
        html:
          'Our website and products work without monitoring your behavior, selling your data, or ' +
          'building profiles of who you are. That’s not how thoughtful tools should work.',
      },
      { kind: 'h2', id: 'what-we-do-value', text: 'What We Do Value' },
      {
        kind: 'p',
        html:
          'While we don’t collect personal data, we do value something deeply: your trust. We build ' +
          'software that works because it’s useful, not because it knows everything about you.',
      },
      {
        kind: 'p',
        html:
          'Your focus should be on your work, your creativity, your thoughts—not on worrying about ' +
          'who’s watching. That’s the simple philosophy behind everything we build.',
      },
      { kind: 'h2', id: 'local-storage', text: 'Local Storage' },
      {
        kind: 'p',
        html:
          'Some of our tools (like Nookmark) store data locally on your device—in your browser, using ' +
          'Chrome’s built-in storage. This data never leaves your device unless you explicitly export ' +
          'it. It’s your information, controlled by you.',
      },
      { kind: 'h2', id: 'no-third-parties', text: 'No Third Parties' },
      {
        kind: 'p',
        html:
          'Since we don’t collect your data, we don’t share it with anyone either. No advertising ' +
          'networks, no data brokers, no third-party analytics. The only person with access to your ' +
          'data is you.',
      },
      { kind: 'h2', id: 'changes', text: 'Changes' },
      {
        kind: 'p',
        html:
          'Our commitment to privacy is fundamental, so we don’t anticipate changes that would ' +
          'compromise this approach. If we ever update this policy, we’ll post the changes ' +
          'here—not because you need to worry, but because transparency matters.',
      },
      { kind: 'h2', id: 'questions', text: 'Questions?' },
      {
        kind: 'p',
        html:
          'Privacy shouldn’t be complicated, but sometimes questions come up. If you have any about ' +
          'how our tools work or our approach to privacy, we’re happy to talk about it.',
      },
      { kind: 'p', html: 'Reach out: <a href="mailto:{{email}}">{{email}}</a>' },
    ],
  },

  terms: {
    title: 'Terms of Service',
    description:
      'The terms for using Coryso Studio products: what you may do, what you own, what we do not ' +
      'promise, and how disputes are handled.',
    crumb: 'Terms of Service',
    updated: { iso: '2025-12-01', label: 'December 1, 2025' },
    blocks: [
      { kind: 'h2', id: 'our-approach', text: 'Our Approach' },
      {
        kind: 'p',
        html:
          'We believe legal terms should be clear, not confusing. These Terms of Service explain how ' +
          'you can use our products and what we expect from each other. We’ve tried to keep the ' +
          'legalese to a minimum.',
      },
      {
        kind: 'p',
        html:
          'By using any Coryso product or service, you’re agreeing to these terms. If something ' +
          'doesn’t make sense, please reach out—we’re happy to clarify.',
      },
      { kind: 'h2', id: 'what-we-provide', text: 'What We Provide' },
      {
        kind: 'p',
        html:
          'Coryso Studio develops and maintains software products including browser extensions, ' +
          'productivity tools, themes, and related services. Our products are provided "as is" with ' +
          'the goal of being useful and reliable.',
      },
      {
        kind: 'p',
        html:
          'Most of our products are currently free to use. For any paid products or services, pricing ' +
          'and terms will be clearly stated before purchase.',
      },
      { kind: 'h2', id: 'how-you-can-use-our-products', text: 'How You Can Use Our Products' },
      {
        kind: 'p',
        html: 'You’re free to use our products for personal or commercial purposes, as long as you:',
      },
      {
        kind: 'p',
        html:
          '<strong>Don’t reverse engineer, copy, or redistribute our code</strong> unless it’s ' +
          'explicitly open source. We put care into building these tools—please respect that work.',
      },
      {
        kind: 'p',
        html:
          '<strong>Don’t abuse our services.</strong> This includes attempts to harm our systems, ' +
          'exploit vulnerabilities, or use our products for illegal activities.',
      },
      {
        kind: 'p',
        html:
          '<strong>Comply with applicable laws.</strong> You’re responsible for using our products in ' +
          'accordance with your local regulations.',
      },
      { kind: 'h2', id: 'your-data-and-privacy', text: 'Your Data and Privacy' },
      {
        kind: 'p',
        html:
          'We take privacy seriously. Please read our <a href="{{privacy}}">Privacy Policy</a> to ' +
          'understand how we handle data (spoiler: we collect as little as possible).',
      },
      {
        kind: 'p',
        html:
          'For products that store data locally (like Nookmark), you retain full ownership of your ' +
          'data. We don’t claim any rights to the content you create or store using our tools.',
      },
      { kind: 'h2', id: 'intellectual-property', text: 'Intellectual Property' },
      {
        kind: 'p',
        html:
          'Our products, including code, design, documentation, and branding, are owned by Coryso ' +
          'LLC. We retain all rights unless explicitly stated otherwise.',
      },
      {
        kind: 'p',
        html:
          'Some of our projects may be open source with permissive licenses—check individual project ' +
          'repositories for details.',
      },
      { kind: 'h2', id: 'disclaimers', text: 'Disclaimers' },
      {
        kind: 'p',
        html:
          'We build software with care, but we can’t guarantee perfection. Our products are provided ' +
          'without warranties of any kind, express or implied.',
      },
      {
        kind: 'p',
        html:
          '<strong>We don’t guarantee uninterrupted service.</strong> Software breaks sometimes. ' +
          'We’ll do our best to fix issues quickly, but we can’t promise zero downtime.',
      },
      {
        kind: 'p',
        html:
          '<strong>Use at your own risk.</strong> While we strive to build reliable tools, you’re ' +
          'responsible for how you use them and any consequences that result.',
      },
      { kind: 'h2', id: 'limitation-of-liability', text: 'Limitation of Liability' },
      {
        kind: 'p',
        html:
          'To the maximum extent permitted by law, Coryso LLC and its developers shall not be liable ' +
          'for any indirect, incidental, special, or consequential damages arising from your use of ' +
          'our products.',
      },
      {
        kind: 'p',
        html:
          'For paid products or services, our total liability is limited to the amount you paid us in ' +
          'the past 12 months.',
      },
      { kind: 'h2', id: 'changes-and-updates', text: 'Changes and Updates' },
      {
        kind: 'p',
        html:
          'We may update these terms from time to time to reflect changes in our products or legal ' +
          'requirements. We’ll post updates here with a new "Last updated" date.',
      },
      {
        kind: 'p',
        html:
          'For significant changes, we’ll make reasonable efforts to notify users. Continued use of ' +
          'our products after changes means you accept the updated terms.',
      },
      { kind: 'h2', id: 'account-termination', text: 'Account Termination' },
      {
        kind: 'p',
        html:
          'You can stop using our products anytime—no questions asked. For products with accounts or ' +
          'data, you can request deletion by contacting us.',
      },
      {
        kind: 'p',
        html:
          'We reserve the right to suspend or terminate access to our services if you violate these ' +
          'terms or engage in abusive behavior.',
      },
      { kind: 'h2', id: 'governing-law', text: 'Governing Law' },
      {
        kind: 'p',
        html:
          'These terms are governed by the laws of the State of Wyoming, United States, without ' +
          'regard to conflict of law principles.',
      },
      {
        kind: 'p',
        html:
          'Any disputes will be resolved in the courts of Sheridan County, Wyoming, or through ' +
          'good-faith discussion—we prefer the latter.',
      },
      { kind: 'h2', id: 'the-bottom-line', text: 'The Bottom Line' },
      {
        kind: 'p',
        html:
          'Use our products responsibly, respect our work, and don’t try to break things. We’ll keep ' +
          'building tools that hopefully make your life a bit better.',
      },
      { kind: 'p', html: 'That’s really what this is all about.' },
      { kind: 'h2', id: 'contact', text: 'Contact' },
      { kind: 'p', html: 'Questions about these terms? Something unclear? We’re here to help.' },
      { kind: 'p', html: 'Email us: <a href="mailto:{{email}}">{{email}}</a>' },
    ],
  },
};

const zh: Record<'privacy' | 'terms', LegalDoc> = {
  privacy: {
    title: '隐私政策',
    description:
      'Coryso Studio 收集什么（什么都不收集）、什么留在你的设备上，以及你把本地数据导出以后，' +
      '它去了哪里。',
    crumb: '隐私政策',
    updated: { iso: '2025-10-23', label: '2025 年 10 月 23 日' },
    blocks: [
      { kind: 'h2', id: 'our-approach', text: '我们的做法' },
      {
        kind: 'p',
        html:
          '在 Coryso Studio，我们认为隐私不是一项功能，而是用心做软件的地基。这份隐私政策说明我们' +
          '的立场：我们做工具，是把你当作一个人来尊重，而不是当作一个用户。',
      },
      { kind: 'h2', id: 'what-we-dont-collect', text: '我们不收集什么' },
      {
        kind: 'p',
        html:
          '我们看重隐私，因为我们自己也看重自己的隐私。我们不从网站访客那里收集任何个人信息。' +
          '没有 cookie，没有跟踪像素，没有能把你认出来的统计。什么都没有。',
      },
      {
        kind: 'p',
        html:
          '我们的网站和产品在运转时，不需要监控你的行为，不需要出售你的数据，也不需要给你建档画像。' +
          '用心的工具不该这么干活。',
      },
      { kind: 'h2', id: 'what-we-do-value', text: '我们真正在意什么' },
      {
        kind: 'p',
        html:
          '我们不收集个人数据，但我们确实深深在意一件事：你的信任。我们做软件，是因为它有用，' +
          '不是因为它知道你的一切。',
      },
      {
        kind: 'p',
        html:
          '你的注意力该放在工作、创作和想法上，而不是用来担心谁在看着。我们做的一切，背后就是' +
          '这么一句简单的话。',
      },
      { kind: 'h2', id: 'local-storage', text: '本地存储' },
      {
        kind: 'p',
        html:
          '我们有些工具（比如 Nookmark）把数据存在你设备的本地——就在浏览器里，用的是 Chrome ' +
          '自带的存储。除非你明确导出，这些数据不会离开你的设备。这是你的信息，由你掌握。',
      },
      { kind: 'h2', id: 'no-third-parties', text: '不涉及第三方' },
      {
        kind: 'p',
        html:
          '我们不收集你的数据，自然也不会把它分享给谁。没有广告网络，没有数据中间商，没有第三方' +
          '统计。能碰到你数据的，只有你自己。',
      },
      { kind: 'h2', id: 'changes', text: '政策变更' },
      {
        kind: 'p',
        html:
          '对隐私的坚持是根本，我们不打算做任何会背离这一点的改动。如果这份政策真有更新，我们会把' +
          '改动贴在这里——不是要你担心，而是因为透明本身重要。',
      },
      { kind: 'h2', id: 'questions', text: '还有疑问？' },
      {
        kind: 'p',
        html:
          '隐私不该复杂，但总有人会碰上问题。如果你想知道我们的工具怎么运作，或者我们怎么看隐私，' +
          '我们很乐意聊聊。',
      },
      { kind: 'p', html: '写信给我们：<a href="mailto:{{email}}">{{email}}</a>' },
    ],
  },

  terms: {
    title: '服务条款',
    description:
      '使用 Coryso Studio 产品的条款：你可以做什么、什么归你、我们不承诺什么，以及出了争议' +
      '怎么处理。',
    crumb: '服务条款',
    updated: { iso: '2025-12-01', label: '2025 年 12 月 1 日' },
    blocks: [
      { kind: 'h2', id: 'our-approach', text: '我们的立场' },
      {
        kind: 'p',
        html:
          '我们认为法律条款应该写得清楚，而不是绕人。这份服务条款说明你可以怎么用我们的产品，' +
          '以及我们对彼此该有什么期待。我们尽量少用法律行话。',
      },
      {
        kind: 'p',
        html:
          '使用任何 Coryso 产品或服务，就等于同意这些条款。如果有哪句看不明白，欢迎来问，' +
          '我们很乐意讲清楚。',
      },
      { kind: 'h2', id: 'what-we-provide', text: '我们提供什么' },
      {
        kind: 'p',
        html:
          'Coryso Studio 开发和维护软件产品，包括浏览器扩展、效率工具、主题和相关服务。我们的产品' +
          '按「现状」提供，目标是好用、可靠。',
      },
      {
        kind: 'p',
        html:
          '目前多数产品免费使用。如果有付费产品或服务，价格和条款会在购买前写清楚。',
      },
      { kind: 'h2', id: 'how-you-can-use-our-products', text: '你可以怎么用我们的产品' },
      {
        kind: 'p',
        html: '你可以出于个人或商业目的使用我们的产品，只要做到以下几点：',
      },
      {
        kind: 'p',
        html:
          '<strong>不要反编译、复制或再分发我们的代码</strong>，除非它明确开源。这些工具是我们' +
          '用心做出来的，请尊重这份工作。',
      },
      {
        kind: 'p',
        html:
          '<strong>不要滥用我们的服务。</strong>这包括攻击我们的系统、利用漏洞，或者用我们的' +
          '产品做违法的事。',
      },
      {
        kind: 'p',
        html:
          '<strong>遵守适用法律。</strong>你需要按当地法规使用我们的产品，这件事由你负责。',
      },
      { kind: 'h2', id: 'your-data-and-privacy', text: '你的数据与隐私' },
      {
        kind: 'p',
        html:
          '我们看重隐私。请读一下我们的<a href="{{privacy}}">隐私政策</a>，了解我们怎么处理数据' +
          '（剧透：能少收就少收）。',
      },
      {
        kind: 'p',
        html:
          '对于把数据存在本地的产品（比如 Nookmark），数据完全归你。你用我们的工具创作或保存的' +
          '内容，我们不主张任何权利。',
      },
      { kind: 'h2', id: 'intellectual-property', text: '知识产权' },
      {
        kind: 'p',
        html:
          '我们的产品，包括代码、设计、文档和品牌，归 Coryso LLC 所有。除另有明确说明，' +
          '我们保留全部权利。',
      },
      {
        kind: 'p',
        html:
          '部分项目可能以宽松许可开源，具体请看各项目的代码仓库。',
      },
      { kind: 'h2', id: 'disclaimers', text: '免责声明' },
      {
        kind: 'p',
        html:
          '我们用心写软件，但没法保证它完美。我们的产品不附带任何明示或默示的担保。',
      },
      {
        kind: 'p',
        html:
          '<strong>我们不保证服务不中断。</strong>软件有时会坏。我们会尽快修，但没法承诺零停机。',
      },
      {
        kind: 'p',
        html:
          '<strong>使用风险自负。</strong>我们尽力把工具做得可靠，但你怎么用、用出什么后果，' +
          '由你负责。',
      },
      { kind: 'h2', id: 'limitation-of-liability', text: '责任限制' },
      {
        kind: 'p',
        html:
          '在法律允许的最大范围内，对于因使用我们的产品而引起的任何间接、附带、特殊或后果性损害，' +
          'Coryso LLC 及其开发者不承担责任。',
      },
      {
        kind: 'p',
        html:
          '对于付费产品或服务，我们的全部赔偿责任以你过去 12 个月内支付的金额为限。',
      },
      { kind: 'h2', id: 'changes-and-updates', text: '变更与更新' },
      {
        kind: 'p',
        html:
          '我们可能不时更新这些条款，以反映产品或法律要求的变化。更新会贴在这里，并写上新的' +
          '「最后更新」日期。',
      },
      {
        kind: 'p',
        html:
          '如果改动较大，我们会尽力通知用户。改动之后继续使用我们的产品，即视为接受更新后的条款。',
      },
      { kind: 'h2', id: 'account-termination', text: '账号终止' },
      {
        kind: 'p',
        html:
          '你随时可以不再使用我们的产品，不需要理由。对于带账号或数据的产品，你可以联系我们' +
          '请求删除。',
      },
      {
        kind: 'p',
        html:
          '如果你违反这些条款，或者有滥用行为，我们保留暂停或终止你使用服务的权利。',
      },
      { kind: 'h2', id: 'governing-law', text: '适用法律' },
      {
        kind: 'p',
        html:
          '这些条款受美国怀俄明州法律管辖，不适用法律冲突原则。',
      },
      {
        kind: 'p',
        html:
          '任何争议将在怀俄明州谢里登县的法院解决，或者通过善意协商解决——我们更愿意选后者。',
      },
      { kind: 'h2', id: 'the-bottom-line', text: '说到底' },
      {
        kind: 'p',
        html:
          '负责任地使用我们的产品，尊重我们的工作，别试着搞破坏。我们会继续做工具，希望它们' +
          '让你的日子好过一点。',
      },
      { kind: 'p', html: '说到底，就是这么一回事。' },
      { kind: 'h2', id: 'contact', text: '联系我们' },
      { kind: 'p', html: '对这些条款有疑问？有哪里不清楚？我们乐意帮忙。' },
      { kind: 'p', html: '给我们写信：<a href="mailto:{{email}}">{{email}}</a>' },
    ],
  },
};

const ja: Record<'privacy' | 'terms', LegalDoc> = {
  privacy: {
    title: 'プライバシーポリシー',
    description:
      'Coryso Studio が集めるもの（何も集めません）、端末に残るもの、書き出したローカルデータが' +
      'どこへ行くのか。',
    crumb: 'プライバシーポリシー',
    updated: { iso: '2025-10-23', label: '2025年10月23日' },
    blocks: [
      { kind: 'h2', id: 'our-approach', text: '私たちの姿勢' },
      {
        kind: 'p',
        html:
          'Coryso Studio では、プライバシーは機能のひとつではなく、丁寧なソフトウェアの土台だと考えて' +
          'います。このプライバシーポリシーは、利用者としてではなく一人の人として尊重する道具を' +
          'つくる、という私たちの約束を記したものです。',
      },
      { kind: 'h2', id: 'what-we-dont-collect', text: '集めていないもの' },
      {
        kind: 'p',
        html:
          '私たち自身がプライバシーを大事にしているので、プライバシーには真剣です。当サイトを訪れた' +
          '方から個人情報を集めることはありません。Cookie も、トラッキングピクセルも、あなたを' +
          '特定する解析もありません。何も。',
      },
      {
        kind: 'p',
        html:
          '当サイトと製品は、あなたの行動を監視したり、データを売ったり、あなたのプロフィールを' +
          'つくったりせずに動きます。丁寧な道具は、そういうふうに動くものではありません。',
      },
      { kind: 'h2', id: 'what-we-do-value', text: '大切にしているもの' },
      {
        kind: 'p',
        html:
          '個人データは集めませんが、深く大事にしているものがあります。信頼です。私たちが' +
          'ソフトウェアをつくるのは、それが役に立つからで、あなたのすべてを知っているからでは' +
          'ありません。',
      },
      {
        kind: 'p',
        html:
          '集中したいのは、仕事や、創作や、考えごとのはずです。誰かに見られているという心配では' +
          'ありません。私たちのつくるものすべての背景には、そのくらい単純な考え方があります。',
      },
      { kind: 'h2', id: 'local-storage', text: 'ローカルストレージ' },
      {
        kind: 'p',
        html:
          '一部のツール（Nookmark など）は、データを端末の中に保存します。ブラウザの中、Chrome ' +
          '標準のストレージです。あなたが明示的に書き出さないかぎり、このデータが端末の外へ出る' +
          'ことはありません。あなたの情報は、あなたが管理します。',
      },
      { kind: 'h2', id: 'no-third-parties', text: '第三者は関与しません' },
      {
        kind: 'p',
        html:
          'データを集めていないので、誰かと共有することもありません。広告ネットワークも、' +
          'データブローカーも、第三者による解析もありません。あなたのデータに触れられるのは、' +
          'あなただけです。',
      },
      { kind: 'h2', id: 'changes', text: '変更について' },
      {
        kind: 'p',
        html:
          'プライバシーへの姿勢は基本なので、これを損なう変更は考えていません。もしこのポリシーを' +
          '更新するときは、変更点をここに載せます。心配してほしいからではなく、透明であることが' +
          '大事だからです。',
      },
      { kind: 'h2', id: 'questions', text: 'ご質問は' },
      {
        kind: 'p',
        html:
          'プライバシーは複雑であるべきではありませんが、疑問は湧きます。私たちのツールの仕組みや、' +
          'プライバシーへの考え方について知りたいことがあれば、喜んでお話しします。',
      },
      { kind: 'p', html: 'ご連絡はこちら：<a href="mailto:{{email}}">{{email}}</a>' },
    ],
  },

  terms: {
    title: '利用規約',
    description:
      'Coryso Studio の製品を使うときの条件。何をしてよく、何があなたのもので、何を約束しないのか、' +
      '争いごとをどう扱うのか。',
    crumb: '利用規約',
    updated: { iso: '2025-12-01', label: '2025年12月1日' },
    blocks: [
      { kind: 'h2', id: 'our-approach', text: '私たちの姿勢' },
      {
        kind: 'p',
        html:
          '法的な条件は、わかりやすくあるべきで、人を迷わせるものではないと考えています。この利用' +
          '規約は、私たちの製品をどう使えるのか、お互いに何を期待してよいのかを書いたものです。' +
          '法律の言葉はできるだけ少なくしました。',
      },
      {
        kind: 'p',
        html:
          'Coryso の製品やサービスを使うことは、この規約に同意することになります。意味の通らない' +
          '箇所があれば、声をかけてください。喜んで説明します。',
      },
      { kind: 'h2', id: 'what-we-provide', text: '提供しているもの' },
      {
        kind: 'p',
        html:
          'Coryso Studio は、ブラウザ拡張、仕事の道具、テーマ、関連するサービスといったソフトウェア' +
          '製品を開発し、維持しています。製品は「現状のまま」提供され、役に立つことと信頼できる' +
          'ことを目指しています。',
      },
      {
        kind: 'p',
        html:
          '現在、ほとんどの製品は無料で使えます。有料の製品やサービスについては、購入前に価格と' +
          '条件をはっきり示します。',
      },
      { kind: 'h2', id: 'how-you-can-use-our-products', text: '製品の使い方' },
      {
        kind: 'p',
        html: '個人的な用途でも、仕事での用途でも、自由に使えます。次のことだけ守ってください：',
      },
      {
        kind: 'p',
        html:
          '<strong>リバースエンジニアリング、複製、再配布はしないでください。</strong>' +
          '明示的にオープンソースとされている場合を除きます。これらの道具には手間をかけています。' +
          'その仕事を尊重してください。',
      },
      {
        kind: 'p',
        html:
          '<strong>サービスを濫用しないでください。</strong>私たちのシステムを害する試み、' +
          '脆弱性の悪用、違法な目的での利用が含まれます。',
      },
      {
        kind: 'p',
        html:
          '<strong>適切な法を守ってください。</strong>お住まいの地域の規則に沿って製品を使うのは、' +
          'あなたの責任です。',
      },
      { kind: 'h2', id: 'your-data-and-privacy', text: 'あなたのデータとプライバシー' },
      {
        kind: 'p',
        html:
          'プライバシーには真剣です。<a href="{{privacy}}">プライバシーポリシー</a> を読んで、' +
          'データの扱いを知ってください（種明かしをすると、集めるのはできるだけ少なくしています）。',
      },
      {
        kind: 'p',
        html:
          'データを端末に保存する製品（Nookmark など）では、データは完全にあなたのものです。' +
          '私たちの道具でつくったり保存したりした内容について、私たちは何の権利も主張しません。',
      },
      { kind: 'h2', id: 'intellectual-property', text: '知的財産' },
      {
        kind: 'p',
        html:
          '製品（コード、デザイン、文書、ブランドを含む）は Coryso LLC に帰属します。明示的に' +
          '別段の定めがないかぎり、すべての権利を留保します。',
      },
      {
        kind: 'p',
        html:
          '一部のプロジェクトは寛容なライセンスで公開している場合があります。詳しくは各リポジトリを' +
          'ご覧ください。',
      },
      { kind: 'h2', id: 'disclaimers', text: '免責' },
      {
        kind: 'p',
        html:
          '丁寧につくっていますが、完璧を保証することはできません。製品はいかなる保証もなく、' +
          '明示・黙示を問わず提供されます。',
      },
      {
        kind: 'p',
        html:
          '<strong>サービスが止まらないことを保証しません。</strong>ソフトウェアはときに壊れます。' +
          'できるだけ早く直しますが、停止ゼロは約束できません。',
      },
      {
        kind: 'p',
        html:
          '<strong>ご利用は自己責任で。</strong>信頼できる道具づくりを心がけていますが、' +
          'どう使うか、その結果どうなるかはあなたの責任です。',
      },
      { kind: 'h2', id: 'limitation-of-liability', text: '責任の制限' },
      {
        kind: 'p',
        html:
          '法律で認められる最大限の範囲で、Coryso LLC とその開発者は、製品の利用から生じる' +
          '間接的、付随的、特別、または結果的な損害について責任を負いません。',
      },
      {
        kind: 'p',
        html:
          '有料の製品やサービスについては、責任の総額は過去 12 か月にいただいた金額を上限と' +
          'します。',
      },
      { kind: 'h2', id: 'changes-and-updates', text: '変更と更新' },
      {
        kind: 'p',
        html:
          '製品や法的な要件の変化に合わせて、この規約を更新することがあります。更新は新しい' +
          '「最終更新」の日付とともにここに載せます。',
      },
      {
        kind: 'p',
        html:
          '重要な変更の場合は、合理的な範囲でお知らせします。変更後も製品を使い続けることは、' +
          '更新後の規約に同意したものとみなされます。',
      },
      { kind: 'h2', id: 'account-termination', text: 'アカウントの終了' },
      {
        kind: 'p',
        html:
          '製品の利用はいつでもやめられます。理由は要りません。アカウントやデータのある製品では、' +
          'ご連絡いただければ削除します。',
      },
      {
        kind: 'p',
        html:
          'この規約に違反した場合や、濫用があった場合、サービスの利用を停止または終了する権利を' +
          '留保します。',
      },
      { kind: 'h2', id: 'governing-law', text: '準拠法' },
      {
        kind: 'p',
        html:
          'この規約は、抵触法の原則を除き、アメリカ合衆国ワイオミング州の法に準拠します。',
      },
      {
        kind: 'p',
        html:
          '争いごとは、ワイオミング州シェリダン郡の裁判所で、または誠実な話し合いで解決します。' +
          '私たちは後者を好みます。',
      },
      { kind: 'h2', id: 'the-bottom-line', text: '要するに' },
      {
        kind: 'p',
        html:
          '製品は責任をもって使い、私たちの仕事を尊重し、壊そうとしないでください。私たちは、' +
          'あなたの毎日が少し良くなる道具をつくり続けます。',
      },
      { kind: 'p', html: '結局のところ、そういうことです。' },
      { kind: 'h2', id: 'contact', text: '連絡先' },
      {
        kind: 'p',
        html: 'この規約についての質問は？わかりにくい箇所は？お手伝いします。',
      },
      { kind: 'p', html: 'メールはこちら：<a href="mailto:{{email}}">{{email}}</a>' },
    ],
  },
};

const ko: Record<'privacy' | 'terms', LegalDoc> = {
  privacy: {
    title: '개인정보 처리방침',
    description:
      'Coryso Studio가 모으는 것(아무것도 모으지 않습니다), 기기에 남는 것, 그리고 내보낸 로컬 ' +
      '데이터가 어디로 가는지.',
    crumb: '개인정보 처리방침',
    updated: { iso: '2025-10-23', label: '2025년 10월 23일' },
    blocks: [
      { kind: 'h2', id: 'our-approach', text: '우리의 태도' },
      {
        kind: 'p',
        html:
          'Coryso Studio는 개인정보가 기능 하나가 아니라 꼼꼼한 소프트웨어의 토대라고 생각합니다. ' +
          '이 방침은 사용자가 아니라 한 사람으로서 존중하는 도구를 만들겠다는 약속입니다.',
      },
      { kind: 'h2', id: 'what-we-dont-collect', text: '모으지 않는 것' },
      {
        kind: 'p',
        html:
          '우리도 우리 개인정보를 소중히 여기기 때문에 개인정보를 진지하게 다룹니다. 사이트를 찾은 ' +
          '분들에게서 개인정보를 모으지 않습니다. 쿠키도, 추적 픽셀도, 당신을 식별하는 분석도 ' +
          '없습니다. 아무것도.',
      },
      {
        kind: 'p',
        html:
          '사이트와 제품은 당신의 행동을 감시하거나, 데이터를 팔거나, 당신의 프로필을 만들지 않고 ' +
          '돌아갑니다. 꼼꼼한 도구는 그렇게 동작하는 것이 아닙니다.',
      },
      { kind: 'h2', id: 'what-we-do-value', text: '정말로 소중히 여기는 것' },
      {
        kind: 'p',
        html:
          '개인정보를 모으지는 않지만, 깊이 소중히 여기는 것이 있습니다. 신뢰입니다. 우리가 ' +
          '소프트웨어를 만드는 것은 쓸모가 있어서이고, 당신의 모든 것을 알아서가 아닙니다.',
      },
      {
        kind: 'p',
        html:
          '집중해야 할 것은 일과 창작과 생각이지, 누가 지켜보는지 걱정하는 일이 아닙니다. 우리가 ' +
          '만드는 모든 것의 배경에는 그만큼 단순한 생각이 있습니다.',
      },
      { kind: 'h2', id: 'local-storage', text: '로컬 저장소' },
      {
        kind: 'p',
        html:
          '일부 도구(Nookmark 등)는 데이터를 기기 안에 저장합니다. 브라우저 안, Chrome 기본 ' +
          '저장소입니다. 직접 내보내지 않는 한 이 데이터는 기기 밖으로 나가지 않습니다. 당신의 ' +
          '정보이고, 당신이 관리합니다.',
      },
      { kind: 'h2', id: 'no-third-parties', text: '제3자는 없습니다' },
      {
        kind: 'p',
        html:
          '데이터를 모으지 않으니 누구와도 공유하지 않습니다. 광고 네트워크도, 데이터 브로커도, ' +
          '제3자 분석도 없습니다. 당신의 데이터에 닿을 수 있는 사람은 당신뿐입니다.',
      },
      { kind: 'h2', id: 'changes', text: '변경' },
      {
        kind: 'p',
        html:
          '개인정보에 대한 태도는 근본이므로, 이를 훼손하는 변경은 계획하지 않습니다. 방침을 ' +
          '갱신하게 되면 변경 내용을 여기에 올립니다. 걱정하시라는 것이 아니라, 투명함이 ' +
          '중요하기 때문입니다.',
      },
      { kind: 'h2', id: 'questions', text: '질문이 있다면' },
      {
        kind: 'p',
        html:
          '개인정보는 복잡할 이유가 없지만, 때때로 질문이 생깁니다. 도구의 동작 방식이나 ' +
          '개인정보에 대한 우리 생각이 궁금하면 기꺼이 이야기하겠습니다.',
      },
      { kind: 'p', html: '연락은: <a href="mailto:{{email}}">{{email}}</a>' },
    ],
  },

  terms: {
    title: '이용약관',
    description:
      'Coryso Studio 제품을 쓰는 조건. 무엇을 해도 되고, 무엇이 당신의 것이고, 우리가 무엇을 ' +
      '약속하지 않으며, 분쟁을 어떻게 다루는지.',
    crumb: '이용약관',
    updated: { iso: '2025-12-01', label: '2025년 12월 1일' },
    blocks: [
      { kind: 'h2', id: 'our-approach', text: '우리의 태도' },
      {
        kind: 'p',
        html:
          '법적 조건은 헷갈리게 하는 것이 아니라 명확해야 한다고 생각합니다. 이 약관은 제품을 ' +
          '어떻게 쓸 수 있는지, 서로 무엇을 기대해도 되는지 설명합니다. 법률 용어는 최대한 ' +
          '줄였습니다.',
      },
      {
        kind: 'p',
        html:
          'Coryso 제품이나 서비스를 쓰면 이 약관에 동의하는 것입니다. 이해가 안 되는 부분이 있으면 ' +
          '알려 주세요. 기꺼이 설명하겠습니다.',
      },
      { kind: 'h2', id: 'what-we-provide', text: '제공하는 것' },
      {
        kind: 'p',
        html:
          'Coryso Studio는 브라우저 확장 프로그램, 생산성 도구, 테마와 관련 서비스를 개발하고 ' +
          '유지합니다. 제품은 "있는 그대로" 제공되며, 쓸모 있고 믿을 만한 것을 목표로 합니다.',
      },
      {
        kind: 'p',
        html:
          '현재 대부분의 제품은 무료로 쓸 수 있습니다. 유료 제품이나 서비스가 있다면 가격과 ' +
          '조건을 구매 전에 분명히 밝힙니다.',
      },
      { kind: 'h2', id: 'how-you-can-use-our-products', text: '제품을 쓰는 방법' },
      {
        kind: 'p',
        html: '개인적 목적이든 상업적 목적이든 자유롭게 쓸 수 있습니다. 다만 다음은 지켜 주세요:',
      },
      {
        kind: 'p',
        html:
          '<strong>역설계하거나 복제하거나 재배포하지 마세요.</strong>' +
          '명시적으로 오픈 소스인 경우는 예외입니다. 이 도구들에는 정성을 들였습니다. 그 일을 ' +
          '존중해 주세요.',
      },
      {
        kind: 'p',
        html:
          '<strong>서비스를 남용하지 마세요.</strong>시스템을 해치려는 시도, 취약점 악용, ' +
          '불법적인 목적의 사용이 포함됩니다.',
      },
      {
        kind: 'p',
        html:
          '<strong>관련 법을 지켜 주세요.</strong>거주 지역의 규정에 맞게 제품을 쓰는 것은 ' +
          '당신의 책임입니다.',
      },
      { kind: 'h2', id: 'your-data-and-privacy', text: '당신의 데이터와 개인정보' },
      {
        kind: 'p',
        html:
          '개인정보를 진지하게 다룹니다. 데이터를 어떻게 다루는지 ' +
          '<a href="{{privacy}}">개인정보 처리방침</a>에서 확인해 주세요' +
          '(스포일러: 최대한 적게 모읍니다).',
      },
      {
        kind: 'p',
        html:
          '데이터를 기기에 저장하는 제품(Nookmark 등)에서 데이터는 온전히 당신의 것입니다. 우리 ' +
          '도구로 만들거나 저장한 내용에 대해 우리는 어떤 권리도 주장하지 않습니다.',
      },
      { kind: 'h2', id: 'intellectual-property', text: '지식재산' },
      {
        kind: 'p',
        html:
          '코드, 디자인, 문서, 브랜드를 포함한 제품은 Coryso LLC의 소유입니다. 명시적으로 달리 ' +
          '밝히지 않는 한 모든 권리를 보유합니다.',
      },
      {
        kind: 'p',
        html:
          '일부 프로젝트는 관대한 라이선스로 공개되어 있을 수 있습니다. 자세한 내용은 각 ' +
          '저장소를 확인해 주세요.',
      },
      { kind: 'h2', id: 'disclaimers', text: '면책' },
      {
        kind: 'p',
        html:
          '정성껏 만들지만 완벽을 보장할 수는 없습니다. 제품은 명시적이든 묵시적이든 어떤 보증도 ' +
          '없이 제공됩니다.',
      },
      {
        kind: 'p',
        html:
          '<strong>서비스가 멈추지 않는다고 보장하지 않습니다.</strong>소프트웨어는 때때로 고장 ' +
          '납니다. 최대한 빨리 고치지만, 무중단을 약속할 수는 없습니다.',
      },
      {
        kind: 'p',
        html:
          '<strong>사용은 본인 책임입니다.</strong>믿을 만한 도구를 만들기 위해 노력하지만, ' +
          '어떻게 쓰고 어떤 결과가 생기는지는 당신의 책임입니다.',
      },
      { kind: 'h2', id: 'limitation-of-liability', text: '책임의 한계' },
      {
        kind: 'p',
        html:
          '법이 허용하는 최대 범위에서, Coryso LLC와 그 개발자는 제품 사용으로 생기는 간접적, ' +
          '부수적, 특별, 결과적 손해에 대해 책임지지 않습니다.',
      },
      {
        kind: 'p',
        html:
          '유료 제품이나 서비스의 경우, 총 책임은 지난 12개월 동안 지불하신 금액을 한도로 합니다.',
      },
      { kind: 'h2', id: 'changes-and-updates', text: '변경과 갱신' },
      {
        kind: 'p',
        html:
          '제품이나 법적 요구의 변화를 반영해 약관을 갱신할 수 있습니다. 갱신은 새로운 ' +
          '"마지막 업데이트" 날짜와 함께 여기에 올립니다.',
      },
      {
        kind: 'p',
        html:
          '중요한 변경은 합리적인 범위에서 알려 드립니다. 변경 후에도 제품을 계속 쓰면 갱신된 ' +
          '약관에 동의한 것으로 봅니다.',
      },
      { kind: 'h2', id: 'account-termination', text: '계정 종료' },
      {
        kind: 'p',
        html:
          '제품 사용은 언제든 그만둘 수 있습니다. 이유를 묻지 않습니다. 계정이나 데이터가 있는 ' +
          '제품은 연락 주시면 삭제해 드립니다.',
      },
      {
        kind: 'p',
        html:
          '약관을 위반하거나 남용이 있으면 서비스 이용을 정지하거나 종료할 권리를 가집니다.',
      },
      { kind: 'h2', id: 'governing-law', text: '준거법' },
      {
        kind: 'p',
        html:
          '이 약관은 국제사법 원칙과 무관하게 미국 와이오밍주 법에 따릅니다.',
      },
      {
        kind: 'p',
        html:
          '분쟁은 와이오밍주 셰리든 카운티 법원에서, 또는 성실한 대화로 해결합니다. 우리는 ' +
          '후자를 선호합니다.',
      },
      { kind: 'h2', id: 'the-bottom-line', text: '요점' },
      {
        kind: 'p',
        html:
          '제품을 책임 있게 쓰고, 우리 일을 존중하고, 부수려 하지 마세요. 우리는 당신의 하루가 ' +
          '조금 나아지는 도구를 계속 만들겠습니다.',
      },
      { kind: 'p', html: '결국 그게 전부입니다.' },
      { kind: 'h2', id: 'contact', text: '연락처' },
      {
        kind: 'p',
        html: '약관에 대해 궁금한 점이 있나요? 이해가 안 되는 부분이 있나요? 도와드리겠습니다.',
      },
      { kind: 'p', html: '메일: <a href="mailto:{{email}}">{{email}}</a>' },
    ],
  },
};

const zhHant: Record<'privacy' | 'terms', LegalDoc> = {
  privacy: {
    title: '隱私權政策',
    description:
      'Coryso Studio 蒐集什麼（什麼都不蒐集）、什麼留在你的裝置上，以及你把本機資料匯出之後，' +
      '它去了哪裡。',
    crumb: '隱私權政策',
    updated: { iso: '2025-10-23', label: '2025 年 10 月 23 日' },
    blocks: [
      { kind: 'h2', id: 'our-approach', text: '我們的做法' },
      {
        kind: 'p',
        html:
          '在 Coryso Studio，我們認為隱私不是一項功能，而是用心做軟體的基礎。這份隱私權政策說明' +
          '我們的立場：我們做工具，是把你當成一個人來尊重，而不是當成一個使用者。',
      },
      { kind: 'h2', id: 'what-we-dont-collect', text: '我們不蒐集什麼' },
      {
        kind: 'p',
        html:
          '我們看重隱私，因為我們也看重自己的隱私。我們不從網站訪客那裡蒐集任何個人資料。' +
          '沒有 Cookie，沒有追蹤像素，沒有能把你認出來的流量分析。什麼都沒有。',
      },
      {
        kind: 'p',
        html:
          '我們的網站和產品在運作時，不需要監控你的行為、不需要出售你的資料，也不需要為你建立' +
          '個人輪廓。用心的工具不該這樣做事。',
      },
      { kind: 'h2', id: 'what-we-do-value', text: '我們真正在意什麼' },
      {
        kind: 'p',
        html:
          '我們不蒐集個人資料，但我們確實深深在意一件事：你的信任。我們做軟體，是因為它有用，' +
          '不是因為它知道你的一切。',
      },
      {
        kind: 'p',
        html:
          '你的注意力該放在工作、創作和想法上，而不是用來擔心誰在看著。我們做的一切，背後就是' +
          '這麼一句簡單的話。',
      },
      { kind: 'h2', id: 'local-storage', text: '本機儲存' },
      {
        kind: 'p',
        html:
          '我們有些工具（例如 Nookmark）把資料存在你裝置的本機——就在瀏覽器裡，用的是 Chrome ' +
          '內建的儲存空間。除非你明確匯出，這些資料不會離開你的裝置。這是你的資料，由你掌握。',
      },
      { kind: 'h2', id: 'no-third-parties', text: '沒有第三方' },
      {
        kind: 'p',
        html:
          '我們不蒐集你的資料，自然也不會把它分享給誰。沒有廣告聯播網，沒有資料仲介，沒有第三方' +
          '流量分析。能碰到你資料的，只有你自己。',
      },
      { kind: 'h2', id: 'changes', text: '政策變更' },
      {
        kind: 'p',
        html:
          '對隱私的堅持是根本，我們不打算做任何會背離這一點的變更。如果這份政策真的更新，我們會把' +
          '變更貼在這裡——不是要你擔心，而是因為透明本身重要。',
      },
      { kind: 'h2', id: 'questions', text: '還有疑問？' },
      {
        kind: 'p',
        html:
          '隱私不該複雜，但總有人會碰到問題。如果你想知道我們的工具怎麼運作，或者我們怎麼看隱私，' +
          '我們很樂意聊聊。',
      },
      { kind: 'p', html: '寫信給我們：<a href="mailto:{{email}}">{{email}}</a>' },
    ],
  },

  terms: {
    title: '服務條款',
    description:
      '使用 Coryso Studio 產品的條款：你可以做什麼、什麼歸你、我們不承諾什麼，以及出了爭議' +
      '怎麼處理。',
    crumb: '服務條款',
    updated: { iso: '2025-12-01', label: '2025 年 12 月 1 日' },
    blocks: [
      { kind: 'h2', id: 'our-approach', text: '我們的立場' },
      {
        kind: 'p',
        html:
          '我們認為法律條款應該寫得清楚，而不是繞人。這份服務條款說明你可以怎麼用我們的產品，' +
          '以及我們彼此該有什麼期待。我們盡量少用法律術語。',
      },
      {
        kind: 'p',
        html:
          '使用任何 Coryso 產品或服務，就等於同意這些條款。如果有哪一句看不明白，歡迎來問，' +
          '我們很樂意講清楚。',
      },
      { kind: 'h2', id: 'what-we-provide', text: '我們提供什麼' },
      {
        kind: 'p',
        html:
          'Coryso Studio 開發並維護軟體產品，包括瀏覽器擴充功能、生產力工具、主題與相關服務。' +
          '我們的產品以「現況」提供，目標是好用、可靠。',
      },
      {
        kind: 'p',
        html:
          '目前多數產品免費使用。如果有付費產品或服務，價格和條款會在購買前寫清楚。',
      },
      { kind: 'h2', id: 'how-you-can-use-our-products', text: '你可以怎麼用我們的產品' },
      {
        kind: 'p',
        html: '你可以基於個人或商業目的使用我們的產品，只要做到以下幾點：',
      },
      {
        kind: 'p',
        html:
          '<strong>不要反向工程、複製或再散布我們的程式碼</strong>，除非它明確開源。這些工具是' +
          '我們用心做出來的，請尊重這份工作。',
      },
      {
        kind: 'p',
        html:
          '<strong>不要濫用我們的服務。</strong>這包括攻擊我們的系統、利用漏洞，或者用我們的' +
          '產品做違法的事。',
      },
      {
        kind: 'p',
        html:
          '<strong>遵守適用法律。</strong>你需要依當地法規使用我們的產品，這件事由你負責。',
      },
      { kind: 'h2', id: 'your-data-and-privacy', text: '你的資料與隱私' },
      {
        kind: 'p',
        html:
          '我們看重隱私。請讀一下我們的<a href="{{privacy}}">隱私權政策</a>，了解我們怎麼處理' +
          '資料（劇透：能少蒐集就少蒐集）。',
      },
      {
        kind: 'p',
        html:
          '對於把資料存在本機的產品（例如 Nookmark），資料完全歸你。你用我們的工具創作或保存的' +
          '內容，我們不主張任何權利。',
      },
      { kind: 'h2', id: 'intellectual-property', text: '智慧財產權' },
      {
        kind: 'p',
        html:
          '我們的產品，包括程式碼、設計、文件和品牌，歸 Coryso LLC 所有。除另有明確說明，' +
          '我們保留全部權利。',
      },
      {
        kind: 'p',
        html: '部分專案可能以寬鬆授權開源，詳情請看各專案的程式碼儲存庫。',
      },
      { kind: 'h2', id: 'disclaimers', text: '免責聲明' },
      {
        kind: 'p',
        html:
          '我們用心寫軟體，但沒辦法保證它完美。我們的產品不附帶任何明示或默示的擔保。',
      },
      {
        kind: 'p',
        html:
          '<strong>我們不保證服務不中斷。</strong>軟體有時會壞。我們會盡快修，但沒辦法承諾零停機。',
      },
      {
        kind: 'p',
        html:
          '<strong>使用風險自負。</strong>我們盡力把工具做可靠，但你怎麼用、用出什麼後果，' +
          '由你負責。',
      },
      { kind: 'h2', id: 'limitation-of-liability', text: '責任限制' },
      {
        kind: 'p',
        html:
          '在法律允許的最大範圍內，對於因使用我們的產品而引起的任何間接、附帶、特殊或衍生性損害，' +
          'Coryso LLC 及其開發者不負任何責任。',
      },
      {
        kind: 'p',
        html:
          '對於付費產品或服務，我們的全部賠償責任以你過去 12 個月內支付的金額為限。',
      },
      { kind: 'h2', id: 'changes-and-updates', text: '變更與更新' },
      {
        kind: 'p',
        html:
          '我們可能不時更新這些條款，以反映產品或法律要求的變化。更新會貼在這裡，並寫上新的' +
          '「最後更新」日期。',
      },
      {
        kind: 'p',
        html:
          '如果變動較大，我們會盡力通知使用者。變更之後繼續使用我們的產品，即視為接受更新後的' +
          '條款。',
      },
      { kind: 'h2', id: 'account-termination', text: '帳號終止' },
      {
        kind: 'p',
        html:
          '你隨時可以不再使用我們的產品，不需要理由。對於有帳號或資料的產品，你可以聯絡我們' +
          '請求刪除。',
      },
      {
        kind: 'p',
        html: '如果你違反這些條款，或者有濫用行為，我們保留暫停或終止你使用服務的權利。',
      },
      { kind: 'h2', id: 'governing-law', text: '準據法' },
      {
        kind: 'p',
        html: '這些條款依美國懷俄明州法律處理，不適用法律衝突的原則。',
      },
      {
        kind: 'p',
        html:
          '任何爭議將在懷俄明州謝里登郡的法院解決，或透過善意協商解決——我們更願意選後者。',
      },
      { kind: 'h2', id: 'the-bottom-line', text: '說到底' },
      {
        kind: 'p',
        html:
          '負責任地使用我們的產品，尊重我們的工作，別試著搞破壞。我們會繼續做工具，希望它們' +
          '讓你的日子好過一點。',
      },
      { kind: 'p', html: '說到底，就是這麼一回事。' },
      { kind: 'h2', id: 'contact', text: '聯絡我們' },
      { kind: 'p', html: '對這些條款有疑問？有哪裡不清楚？我們樂意幫忙。' },
      { kind: 'p', html: '寫信給我們：<a href="mailto:{{email}}">{{email}}</a>' },
    ],
  },
};

export const legal: Record<Locale, Record<'privacy' | 'terms', LegalDoc>> = { en, zh, ja, ko, 'zh-hant': zhHant };
