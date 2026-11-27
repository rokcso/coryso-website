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

const ja: Voice = {
  slogan: 'コードに丁寧を、プロダクトに驚きを。',
  about: [
    'Coryso Studio は、丁寧なエンジニアリングと人の直感が出会う場所です。' +
      'つい、そこにあることを忘れてしまうほど自然に動くデジタルツールをつくっています。',
    '優れたソフトウェアは声を張りません。静かに問題を解き、仕事の流れをなめらかにし、' +
      '考えを澄ませてくれます。',
  ],
  principles: [
    {
      title: '美しい解が勝つ。',
      body: '複雑さを削ぎ落とし、本当に必要なものだけを残します。強く、直感的で、美しいものに。',
    },
    {
      title: '細部にこだわる。',
      body: '良いものと優れたものの差は、たいてい、誰も見ていない小さな選択に宿ります。',
    },
    {
      title: '人のためにつくる。',
      body: 'ソフトウェアは、人が実際にどう考え、どう働くかを理解すべきです。そして、その人の毎日を確かに良くするものであるべきです。',
    },
  ],
  contact: {
    body:
      '届いたメールは、どんな内容でも読んで返事を書きます。質問でも、感想でも、' +
      'ふと思いついたことでも。ただ、スパムと勝手な宣伝だけはご遠慮ください。',
    invitation: 'ここから話を始めましょう：',
  },
  blogLine:
    'ソフトウェアを丁寧につくる道のりを、そのまま書いています。開発のこと、デザインの決めごと、' +
    '途中で学んだことを。',
  graveyardLine: 'ここには、かつて生きていたプロジェクトが眠っています。',
  archiveLine: '残っているプロジェクトもあれば、役目を終えたものもあります。',
};
const ko: Voice = {
  slogan: '코드는 정성껏, 제품에는 설렘을.',
  about: [
    'Coryso Studio는 꼼꼼한 엔지니어링과 사람의 직감이 만나는 곳입니다. ' +
      '있다는 사실조차 잊힐 만큼 자연스럽게 작동하는 디지털 도구를 만듭니다.',
    '좋은 소프트웨어는 목소리를 높이지 않습니다. 조용히 문제를 풀고, 일의 흐름을 매끄럽게 하고, ' +
      '생각을 맑게 해 줍니다.',
  ],
  principles: [
    {
      title: '우아한 해법이 이깁니다.',
      body: '복잡함을 덜어내고 꼭 필요한 것만 남깁니다. 강하고, 직관적이고, 아름답게.',
    },
    {
      title: '디테일에서 타협하지 않습니다.',
      body: '좋은 것과 뛰어난 것의 차이는 대개, 남들이 지나치는 작은 선택에 있습니다.',
    },
    {
      title: '사람을 위해 만듭니다.',
      body: '소프트웨어는 사람이 실제로 어떻게 생각하고 일하는지 알아야 합니다. 그래야 그 사람의 하루가 정말로 나아집니다.',
    },
  ],
  contact: {
    body:
      '진심이 담긴 메일은 모두 읽고 답장합니다. 질문이든, 의견이든, 문득 떠오른 생각이든 좋습니다. ' +
      '다만 스팸과 일방적인 광고는 사양합니다.',
    invitation: '여기서 이야기를 시작해 보세요:',
  },
  blogLine:
    '소프트웨어를 정성껏 만드는 과정을 그대로 씁니다. 개발 이야기, 디자인에서 내린 판단, ' +
    '그 길에서 배운 것들.',
  graveyardLine: '한때 살아 있던 프로젝트들이 여기 잠들어 있습니다.',
  archiveLine: '아직 남은 프로젝트도 있고, 할 일을 다한 프로젝트도 있습니다.',
};

const zhHant: Voice = {
  slogan: '寫程式，要用心；做產品，要有驚喜。',
  about: [
    'Coryso Studio 讓講究的工程與人的直覺相遇。我們做的數位工具，好用到你會忘了它的存在。',
    '好軟體不喧嘩。它只是安靜地把問題解決掉，讓流程更順，讓思緒更清。',
  ],
  principles: [
    {
      title: '優雅的方案會勝出。',
      body: '我們把複雜一層層削掉，只留下非留不可的部分——強大、順手、好看。',
    },
    {
      title: '細節上不將就。',
      body: '好和出色之間的差距，往往就藏在別人忽略的那些小選擇裡。',
    },
    {
      title: '為人而做。',
      body: '軟體該懂人到底怎麼想、怎麼做事，讓他們的日常實實在在地好一點。',
    },
  ],
  contact: {
    body:
      '每一封真誠的來信我們都會讀、都會回。問題、回饋、想法，想到什麼都行。' +
      '只請別寄垃圾郵件和未經邀約的廣告。',
    invitation: '不如就從這裡聊起：',
  },
  blogLine:
    '跟著我們看用心的軟體是怎麼做出來的。我們寫開發，寫設計上的取捨，也寫一路上學到的東西。',
  graveyardLine: '這裡長眠著那些曾經活過的專案。',
  archiveLine: '有些專案還在，有些已經服役期滿。',
};

export const voice: Record<Locale, Voice> = { en, zh, ja, ko, 'zh-hant': zhHant };

export function voiceFor(locale: Locale): Voice {
  return voice[locale];
}
