/**
 * The two legal documents, in both languages.
 *
 * These are one object each: a window wraps the whole document and rules
 * separate the clauses (C1 in 20-ia-wireframes.md). The clause text is the old
 * page's, word for word, in English; the Chinese is a faithful translation, not
 * a paraphrase — legal text may be written more plainly than it usually is, but
 * it may not say something slightly different.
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

export const legal: Record<Locale, Record<'privacy' | 'terms', LegalDoc>> = { en, zh };
