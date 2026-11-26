/**
 * The studio's own words.
 *
 * The English text is carried over from the previous site **verbatim**, on the
 * owner's instruction. It deliberately breaks the copy rules used for product
 * text: there are no searchable specifics here, because this copy is not
 * selling a feature — it is the studio describing how it thinks.
 *
 * Keep it out of `<meta description>` and JSON-LD. Those stay factual; search
 * snippets need nouns, not philosophy. (The one exception is the slogan, which
 * the site's own `<title>` and the organization node already used.)
 *
 * The Chinese is the same voice, rewritten rather than transposed. A clause-by-
 * clause rendering of this text reads like a translated brochure — the brand
 * line in particular only works if it keeps Chinese parallel structure, so it
 * was rebuilt as two four-character beats instead of carried over word order.
 *
 * One source, rendered on both the home page and the studio page, so the two
 * can never drift apart — in either language.
 */
import type { Locale } from '../i18n/config';

export interface Principle {
  title: string;
  body: string;
}

export interface Voice {
  slogan: string;
  /** Two paragraphs, in the original order. */
  about: string[];
  /** Three principles, each a short claim followed by one sentence. */
  principles: Principle[];
  contact: {
    body: string;
    invitation: string;
  };
  blogLine: string;
  graveyardLine: string;
  /** Retired-project framing. */
  archiveLine: string;
}

const en: Voice = {
  slogan: 'Code with care, build with delight.',
  about: [
    'Coryso Studio is where thoughtful engineering meets human intuition. ' +
      'We build digital tools that work so seamlessly, you’ll forget they’re even there.',
    'Great software doesn’t shout—it quietly solves problems, making your workflow smoother ' +
      'and your thinking clearer.',
  ],
  principles: [
    {
      title: 'Elegant solutions win.',
      body: 'We strip away complexity until only the essential remains—powerful, intuitive, beautiful.',
    },
    {
      title: 'Details matter.',
      body: 'The difference between good and great often lies in the small choices others overlook.',
    },
    {
      title: 'Build for humans.',
      body: 'Software should understand how people actually think and work, making their lives meaningfully better.',
    },
  ],
  contact: {
    body:
      'We read and reply to every genuine email—questions, feedback, ideas, whatever’s on your mind. ' +
      'Just please, no spam or unsolicited advertising.',
    invitation: 'Let’s start a conversation:',
  },
  blogLine:
    'Follow our journey building thoughtful software. We write about development, design decisions, ' +
    'and lessons learned along the way.',
  graveyardLine: 'Here lie the projects that once lived.',
  archiveLine: 'Some projects live on, while others have served their time.',
};

const zh: Voice = {
  slogan: '写代码，要用心；做产品，要有惊喜。',
  about: [
    'Coryso Studio 让讲究的工程与人的直觉相遇。我们做的数字工具，好用到你会忘了它的存在。',
    '好软件不喧哗。它只是安静地把问题解决掉，让流程更顺，让思路更清。',
  ],
  principles: [
    {
      title: '优雅的方案会胜出。',
      body: '我们把复杂一层层削掉，只留下非留不可的部分——强大、顺手、好看。',
    },
    {
      title: '细节上不将就。',
      body: '好和出色之间的差距，往往就藏在别人忽略的那些小选择里。',
    },
    {
      title: '为人而做。',
      body: '软件该懂人到底怎么想、怎么做事，让他们的日子实实在在地好一点。',
    },
  ],
  contact: {
    body:
      '每一封真诚的来信我们都会读、都会回——问题、反馈、想法，想到什么都行。' +
      '只请别发垃圾邮件和未经邀约的广告。',
    invitation: '不如就从这里聊起：',
  },
  blogLine:
    '跟着我们看用心的软件是怎么做出来的。我们写开发，写设计上的取舍，也写一路上学到的东西。',
  graveyardLine: '这里长眠着那些曾经活过的项目。',
  archiveLine: '有些项目还在，有些已经服役期满。',
};

export const voice: Record<Locale, Voice> = { en, zh };

export function voiceFor(locale: Locale): Voice {
  return voice[locale];
}
