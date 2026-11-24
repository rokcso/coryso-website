/**
 * The studio's own words.
 *
 * This text is carried over from the previous site **verbatim**, on the owner's
 * instruction. It deliberately breaks the copy rules used for product text:
 * there are no searchable specifics here, because this copy is not selling a
 * feature — it is the studio describing how it thinks.
 *
 * Keep it out of `<meta description>` and JSON-LD. Those stay factual; search
 * snippets need nouns, not philosophy.
 *
 * One source, rendered on both the home page and the studio page, so the two
 * can never drift apart.
 */
import { site } from './catalog';

export const slogan = 'Code with care, build with delight.';

/** Two paragraphs, in the original order. */
export const about: string[] = [
  'Coryso Studio is where thoughtful engineering meets human intuition. ' +
    "We build digital tools that work so seamlessly, you'll forget they're even there.",
  "Great software doesn't shout—it quietly solves problems, making your workflow smoother " +
    'and your thinking clearer.',
];

export interface Principle {
  title: string;
  body: string;
}

/** Three principles, each a short claim followed by one sentence. */
export const principles: Principle[] = [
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
];

export const contact = {
  body:
    "We read and reply to every genuine email—questions, feedback, ideas, whatever's on your mind. " +
    'Just please, no spam or unsolicited advertising.',
  invitation: "Let's start a conversation:",
  email: site.email,
};

export const blogLine =
  'Follow our journey building thoughtful software. We write about development, design decisions, ' +
  'and lessons learned along the way.';

export const graveyardLine = 'Here lie the projects that once lived.';

/** Retired-project framing, also carried over verbatim. */
export const archiveLine = 'Some projects live on, while others have served their time.';
