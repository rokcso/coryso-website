# 61 · The Aqua-era HIG: the rules Apple actually published

> Status: research record · touched no code, no other document.
> Purpose: check this site against the interface rules Apple wrote down between
> 10.0 and 10.5, rather than against the gradients. §12 is the audit; every row
> there points back to a quote in §1–§10 and to a ruling in `00-brief.md` or
> `99-design-spec.md` §1.

The visual language in `10-visual-language.md` answers *what Aqua looked like*.
This file answers *what Aqua was for*. They are different questions, and the
second one is where a tribute either becomes a real interface or a costume.

---

## 0 · Sources, editions, method

| Edition | Document | What it is | How used here |
|---|---|---|---|
| 1992/1996 | *Macintosh Human Interface Guidelines*, Ch. 1 | The pre-Aqua principle set, still online in Apple's own techpubs | Quoted where the wording is sharper than the Aqua rewrites |
| 2001 | *Aqua Human Interface Guidelines*, preliminary draft | Aqua's first HIG, circulated at 10.0 — contains visible `<text to come>` stubs | Treated as a **draft**, never as the authority |
| **2002-06** | *Aqua Human Interface Guidelines* (10.2) | The first fully published Aqua HIG, 308 pp. | **Primary citation for §1–§6.** Quoted from the PDF text layer |
| 2004 | *Apple Human Interface Guidelines* (10.3), 31 Aug 2004 | Retitled edition | Used **only** to cross-check wording that also appears in 2002; its chapter structure differs, so no page-level claims are made from it |
| 2005-12 | *Apple Human Interface Guidelines* (10.4) | Adds "Reflect the User's Mental Model" and "Explicit and Implied Actions" | **Primary citation for §7–§8** (the controls and material chapters are fullest here) |
| 2009 | *Apple HIG* (10.6) | Brushed metal removed, Aqua still the name of the thing | Evidence of Apple pruning its own materials |
| 2013 | *OS X HIG* (10.9) | Last HIG that still says "Aqua" | The bridge between §7 and §10 |
| 2014 | *OS X HIG → Designing for Yosemite* | The post-Aqua HIG | §10 |

URLs, all verified while writing this file:

- 2002-06 (PDF): `https://dn721903.ca.archive.org/0/items/apple-hig/MacOSX_HIG_2002_06_01.pdf`
- 2004 (PDF): `https://ia600600.us.archive.org/24/items/apple-hig/2004_Apple_Human_Interface_Guidelines.pdf`
- 1992/1996 chapters (Wayback, one page per principle), e.g.
  `https://web.archive.org/web/19990506065750/http://developer.apple.com:80/techpubs/mac/HIGuidelines/HIGuidelines-26.html`
- 2001 / 2005-12 / 2009 / 2013 (full-text transcriptions of the archived HTML):
  `https://github.com/johnzfitch/human-interface-markdown` — one folder per edition,
  file `full_document.md`
- 2014: `https://web.archive.org/web/20141220000000/http://developer.apple.com/library/mac/documentation/UserExperience/Conceptual/OSXHIGuidelines/index.html`
- Yosemite announcement: `https://www.apple.com/newsroom/2014/06/02Apple-Announces-OS-X-Yosemite/`
- WCAG 2.2: `https://www.w3.org/TR/WCAG22/`

**Method, stated so the quotes can be re-checked.**

1. Where a PDF exists (2002, 2004) I read the PDF's own text layer, so the words
   and the printed page number are both the document's.
2. For 2005-12, 2009 and 2013 the archived HTML was read through a full-text
   transcription; every passage quoted below also appears in the 2002/2004 PDFs
   where the edition overlaps, and the page numbers are the document's printed
   folios (confirmed against the document's own internal cross-references, e.g.
   "Forgiveness (page 44)").
3. Spelling, capitalisation and the source's own smart quotes are preserved,
   with two disclosed exceptions: the 2002 PDF's text layer sets the run-in
   "Important" as "I m por t ant" (a letter-spacing artifact), which I have
   closed up; and where the HIG nests quotation marks around a section name
   inside a sentence I already quote, I render the inner pair as single quotes
   so the nesting stays readable.
4. **Negative claims** ("the word X never appears") are corpus observations: I
   searched the full text of every edition in the table above. They are stated
   as such, and they are the most fragile claims in this file — a phrase-count
   is only as good as the transcription.

---

## 1 · The stated principles

The June 2002 Aqua HIG, Chapter 2 "Human Interface Design", lists eleven named
principles across pp. 27–32, in this order: **Metaphors, Modelessness, User
Control, Direct Manipulation, See-and-Point, Consistency, Feedback and
Communication, WYSIWYG, Forgiveness, Perceived Stability, Aesthetic Integrity**,
then "Additional Considerations" (Knowledge of Your Audience, Worldwide
Compatibility, Universal Accessibility).

Note the framing sentence, because it sets the register for everything else:

> "Products from Apple Computer are designed using a number of basic principles
> of human-computer interaction. This chapter presents these principles. Keep
> these considerations in mind as you design your product."
> — 2002-06, Ch. 2, p. 27

"Keep these considerations in mind." Not "obey". The HIG's principles are
written as *considerations*, and the enforceable rules live in the component
chapters instead — which is exactly why §8 of this file reads so differently in
tone from §1.

### The ones we have to be able to recite

**Metaphors** (p. 27):

> "Take advantage of people's knowledge of the world by using metaphors to convey
> concepts and features of your application. Use metaphors that represent
> concrete, familiar ideas and make the metaphors obvious, so that users can
> apply a set of expectations to the computer environment."

and, one page later — the sentence that licenses our window frames:

> "Metaphors in the computer interface suggest a use for something, but that use
> doesn't necessarily define or limit the implementation of the metaphor. The
> Trash, for example, doesn't have to limit its contents to the number of items
> an actual wastebasket could contain. Try to strike a balance between the
> metaphor's suggested use and the computer's ability to support and extend the
> metaphor."
> — 2002-06, Ch. 2, pp. 27–28

**See-and-Point** (p. 28) is stated as a claim about what the user can *see*:

> "The Macintosh operating system works according to two fundamental paradigms,
> both of which assume that users can see what they're doing onscreen at all
> times and can point at what they see. The paradigms are based on a general
> form of user action: noun-then-verb."

**Direct Manipulation** (p. 28):

> "Direct manipulation allows people to feel that they are controlling the
> objects represented by the computer. According to this principle, an onscreen
> object should remain visible while a user performs an action on it, and the
> impact of the action should be immediately visible."

**User Control** (p. 29) — the sentence the brief's language is quoting:

> "Allow the user, not the computer, to initiate and control actions. Some
> applications attempt to take care of the user by offering only alternatives
> judged good for the user or that protect the user from having to make detailed
> decisions. This approach mistakenly puts the computer, not the user, in
> control."

**Feedback and Communication** (p. 29):

> "Keep users informed about what's happening with your product. Provide feedback
> as they do tasks. When a user initiates an action, provide an indication that
> your application has received the user's input and is operating on it."

**Consistency** (p. 30):

> "Consistency in the interface allows people to transfer their knowledge and
> skills from one application to any other."

**Forgiveness** (p. 31):

> "You can encourage people to explore your application by building in
> forgiveness—that is, making most actions easily reversible. People need to
> feel that they can try things without damaging the system; create safety nets,
> such as the Undo and the Revert to Saved commands, so people feel comfortable
> learning and using your product."

**Perceived Stability** (p. 31, continuing on p. 32):

> "The Macintosh interface is designed to provide an understandable, familiar,
> and predictable environment. […] To give users a conceptual sense of
> stability, the interface provides a clear, finite set of objects and a clear,
> finite set of actions to perform on those objects. For example, when a menu
> command doesn't apply to a selected object or to the object in its current
> state, it is shown dimmed (grayed out) rather than being omitted."

**Aesthetic Integrity** (pp. 31–32) — quoted in full in §6, because it is the one
that most constrains this project.

**Modelessness** (p. 32):

> "As much as possible, allow people to do whatever they want at all times. Avoid
> using modes that lock the user into one operation and don't allow the user to
> work on anything else until that operation is completed."

### The list moved between editions, which matters

The 2005-12 edition (10.4) is *not* the same list. It drops **See-and-Point** as
a heading and adds two:

> "The user already has a mental model that describes the task your software is
> enabling. This model arises from a combination of real-world experiences,
> experience with other applications, and with computers in general. […] An
> email application that ignores the user's mental model and does not meet at
> least some of the user's expectations would be difficult and even unpleasant
> to use."
> — 2005-12, "Reflect the User's Mental Model", p. 40

> "Each Mac OS X operation involves the manipulation of an object using an
> action. […] This leads to two paradigms for manipulating objects: explicit and
> implied actions."
> — 2005-12, "Explicit and Implied Actions", p. 41

Two consequences for us. First, "eleven principles" is a snapshot, not a canon —
the set was edited while Aqua was shipping. Second, the direction of travel was
from *mechanics* (see-and-point, WYSIWYG) toward *models and expectations*: the
later HIG cares less about how the pointer works and more about whether the
thing matches what the user already believes. That is the half of Aqua that
survived 2014 (§10).

---

## 2 · Consistency: three levels, and no slogan about novelty

The Aqua HIG states consistency as a transfer of skill, then asks five questions.
2002-06, p. 30:

> "Use the standard elements of the Aqua interface to ensure consistency within
> your application and to benefit from consistency across applications. Ask
> yourself the following questions when thinking about consistency in your
> product.
>
> Is your product consistent
> - within itself?
> - with earlier versions of your product?
> - with Mac OS standards? For example, does your application use the reserved
>   and recommended keyboard equivalents?
> - in its use of metaphors?
> - with people's expectations?"

The 2005-12 rewrite (p. 43) keeps four and expands each into checkable prose.
The two that bear on this project:

> "**Is it consistent within itself?** Does it use consistent terminology for
> labels and features? Do icons mean the same thing every time they are used?
> Are concepts presented in similar ways across all modules? Are similar
> controls and other user interface elements located in similar places in
> windows and dialogs?"

> "**Is it consistent with people's expectations?** Does it meet the needs of the
> user without extraneous features? Does it conform to the user's mental model?"

The 1996 text is blunter about *why* it pays:

> "Consistency in the visual interface helps people learn and then easily
> recognize the graphic language of the interface—for example, once users know
> what a checkbox looks like, they don't have to learn another symbol for making
> choices. Consistency in the behavior of the interface means that people have
> to learn how to do things such as clicking and pointing only once."
> — 1992/1996 HIG, Ch. 1, "Consistency"

### On "consistency outweighs novelty" — a correction

The brief for this file asked where Apple said consistency outweighs novelty.
**I could not find that sentence, and I do not think it exists in these
documents.** I searched the full text of the 2002 and 2004 PDFs and the 2005-12,
2009 and 2013 editions for *innovation*, *novelty* and *novel*: **zero
occurrences.** Apple never framed the trade-off as consistency versus novelty.

What they wrote instead is a rule about *cost*:

> "Be very cautious about creating new interface elements because you may
> introduce unnecessary complexity. You will have to work extremely hard to make
> sure that any newly introduced elements fit in with those provided by Cocoa
> and Carbon. Additionally, as the Aqua user interface continues to evolve, your
> custom elements will require updating to adapt to changes in Aqua.
>
> Before implementing a new interface element, *make sure* that you can't use
> existing elements or a combination of them to achieve the desired result."
> — 2005-12, "Create a New Interface Element Cautiously", p. 51

and later:

> "**Make sure your custom UI element enhances the usability of your app.** A
> custom UI element should provide users with a unique benefit that is difficult
> to achieve in any other way. If a new UI element doesn't help users, they're
> likely to feel that they wasted the time they spent learning about it."
> — 2013, "Be Cautious When Extending the Interface"

That is a stricter and more useful rule than the slogan: **novelty must pay for
itself in usability that cannot be reached any other way.** It is not "don't be
novel"; it is "show me the receipt."

---

## 3 · Feedback: what a user action must produce

The requirement, and the difference one word makes between editions. 2002-06,
p. 29:

> "When a user initiates an action, provide an indication that your application
> has received the user's input and is operating on it."

2005-12, p. 42 — Apple inserted **always**:

> "When a user initiates an action, **always** provide an indication that your
> application has received the user's input and is operating on it."

The rest of the section is about what the indication has to *say*:

> "Users want to know that a command is being carried out or, if it can't be
> carried out, they want to know why not and what they can do instead."
> — 2002-06, p. 29

> "Provide direct, simple feedback that people can understand. In error messages,
> for example, spell out exactly what situation caused the error ('There's not
> enough space on that disk to save the document') and possible actions the user
> can take to rectify it ('Try saving the document in another location')."
> — 2002-06, p. 29

The 1996 edition adds the timing constraint the Aqua text dropped:

> "Provide feedback as they do tasks and make that feedback as immediate as
> possible."
> — 1992/1996 HIG, Ch. 1, "Feedback and Dialog"

And there is a hard systems threshold, which is the reason feedback is not
optional in Apple's design: a Mac OS X application that does not answer events
for two seconds is *shown* by the system as unresponsive. 2002-06, p. 29:

> "In Mac OS X, the kernel environment detects when your application doesn't
> respond to events for 2 seconds and automatically displays a busy cursor."

### What the era said about decoration as feedback

This is the sentence that decides whether our gloss is legitimate or ornamental:

> "When used sparingly, animation is one of the best ways to show a user that a
> requested action is being carried out. When a user clicks an icon in the Dock,
> for example, the icon bounces to let the user know that the application or
> document is in the process of opening."
> — 2002-06, p. 29

Note what the example is: the Dock bounce is not decoration, it is the *only*
evidence the app heard the click. Aqua's motion vocabulary was justified by the
informational job it did. "Used sparingly" is the constraint, and the 2005-12
text repeats it verbatim (p. 42), then adds the minimising/opening-a-drawer
examples with the same logic: the animation says *where the thing went*.

---

## 4 · Direct manipulation and modelessness: why Apple feared modes

Modelessness, 2002-06, p. 32:

> "As much as possible, allow people to do whatever they want at all times. Avoid
> using modes that lock the user into one operation and don't allow the user to
> work on anything else until that operation is completed."

The 1996 text states the reasoning explicitly, which the Aqua rewrite compressed:

> "Avoid using modes in your application because a mode typically restricts the
> operations that the user can perform while it is in effect. It locks the user
> into one operation and doesn't allow the user to work on anything else until
> that operation is completed. In contrast, modelessness allows the user to
> perform more than one operation at a time and thus gives the user more control
> over what he or she can do on the computer and in an application. As much as
> possible, you want to preserve the user's ability to be in control of the task
> and the order of operations."
> — 1992/1996 HIG, Ch. 1, "Modelessness"

The era was not absolutist. Both editions list the modes Apple would tolerate:
short-term "spring-loaded" modes held open by the user's own action; alerts;
installers and assistants; modes that "change only the attributes of something,
not its behavior". And then the requirement that applies to any mode that
survives:

> "If an application uses modes, there must be a clear visual indicator of the
> current mode, and it should be very easy for users to get in and out of the
> mode."
> — 2002-06, p. 32

Direct manipulation gets an operational instruction rather than an aesthetic one:

> "Support direct manipulation when users expect it. Avoid forcing users to use
> controls to manipulate data."
> — 2002-06, p. 28

The 2005-12 edition adds the mental-model test: direct manipulation "supports
the user's mental model of the task and is much more natural than opening a
window, selecting a book title, selecting a patron name, and clicking a Check
Out button" (p. 42).

---

## 5 · Forgiveness, undo, and the warning about destructive actions

The requirement, 2002-06, p. 31:

> "You can encourage people to explore your application by building in
> forgiveness—that is, making most actions easily reversible. People need to
> feel that they can try things without damaging the system; create safety nets,
> such as the Undo and the Revert to Saved commands, so people feel comfortable
> learning and using your product."

Then the rule for the irreversible case, and immediately after it the sentence
that turns "are you sure?" into an admission of bad design:

> "Always warn users before they initiate a task that will cause irreversible
> loss of data. If alerts appear frequently, however, it may mean that the
> product has some design flaws; when options are presented clearly and feedback
> is timely, using an application should be relatively error-free."
> — 2002-06, p. 31

The 1996 edition states the same judgement harder:

> "Note, however, that when options are presented clearly and feedback is
> appropriate and timely, learning how to use a program should be relatively
> error-free. This means that frequent alert boxes are a good indication that
> something is wrong with the program design."
> — 1992/1996 HIG, Ch. 1, "Forgiveness"

Forgiveness is paired with User Control so that neither becomes paternalism.
2005-12, p. 42:

> "The key is to provide users with the capabilities they need while helping them
> avoid dangerous, irreversible actions. For example, in situations where the
> user might destroy data accidentally, you should always provide a warning, but
> allow the user to proceed if they choose."

**Undo is named as the mechanism**, not as a feature: "safety nets, such as the
Undo and the Revert to Saved commands". Apple's forgiveness is *reversibility
engineered into the model*, and an alert is the fallback for the residue that
cannot be reversed.

---

## 6 · Aesthetic integrity: the exact wording

This is the passage the whole project has to answer to. 2002-06, pp. 31–32, in
full and unbroken:

> "Aesthetic integrity means that information is well organized and consistent
> with principles of visual design. Your product should look pleasant on screen
> even when viewed for a long time.
>
> Keep graphics simple, and use them only when they truly enhance usability.
> Don't overload the user with icons or put dozens of buttons in windows or
> dialogs. Don't use arbitrary symbols to represent concepts; they may confuse
> or distract users.
>
> Match a graphic element with users' expectations of its behavior. Don't change
> the meaning or behavior of standard items. For example, always use checkboxes
> for multiple choices; don't use them sometimes for exclusive choices."

The 2005-12 edition lengthens it and adds the four implementation clauses
(p. 45) — note that Apple's own reading of "aesthetic integrity" is
*typographic and metric consistency*:

> "The overall layout of your windows and design of user interface elements
> should reflect the user's mental model of the task your application performs.
> […] The font size and type should be consistent within a window. The control
> size should be consistent within a window—for example, don't mix small and
> standard controls."

The 1996 pre-Aqua version, for contrast, spends its space on process:

> "Since people spend a lot of their time working while looking at the computer
> screen, design your products to be pleasant to look at on the screen for a long
> time. You may want to consider investing some of your resources in a graphic
> designer […] Keep the graphics of the display simple. The number of elements
> and their behaviors should be limited to enhance the usability of the
> interface."
> — 1992/1996 HIG, Ch. 1, "Aesthetic Integrity"

### Reading it precisely — and correcting the popular paraphrase

The common paraphrase is "appearance should serve function rather than decorate
it." That is close, but it is not what the sentence says, and the difference
matters to a site that is *deliberately* decorative.

What Apple actually wrote has three clauses:

1. **Organization is the aesthetic.** "Information is well organized and
   consistent with principles of visual design" — the first noun is
   *information*, and the test of the look is whether the organisation reads.
2. **Pleasure is a requirement.** "Your product should look pleasant on screen
   even when viewed for a long time." Apple did not ask for austerity; it asked
   for an appearance that survives hour six. Pinstripes and gel were *compliant*
   under this clause.
3. **Graphics are conditional.** "Keep graphics simple, and use them only when
   they truly enhance usability." This is the operative constraint, and it is
   about *usability added*, not about minimalism achieved.

So the era's rule is not "don't decorate". It is: **decoration must be doing
work, and the work must be visible in the user's task.** "Use them only when
they truly enhance usability" is the sentence that has to be answered, item by
item, for every window frame on this site.

Two further constraints sit inside the same passage and are easy to miss:

- "Don't use arbitrary symbols to represent concepts." An invented glyph for a
  known concept is a violation even if it is beautiful.
- "Match a graphic element with users' expectations of its behavior. Don't change
  the meaning or behavior of standard items." This is the top of the thread that
  §8 pulls.

---

## 7 · The anti-skeuomorphism thread: Apple policed materials, not realism

### First, the word

**The word "skeuomorphism" does not appear in any of the editions searched**
(2001 draft, 2002, 2004, 2005-12, 2006-05, 2009, 2013). Apple never wrote a rule
against "skeuomorphism". What Apple wrote was a series of *per-material,
per-context* permissions and prohibitions. That distinction is the single most
useful thing in this section: there was no era-wide ban on realism, and
therefore there is no era-wide licence for it either.

### The model case: brushed metal

The Aqua-era HIG's own "don't decorate a product into a costume" chapter is the
brushed-metal section. 2005-12, p. 181:

> "Don't use the brushed metal look indiscriminately. In particular, don't use
> the brushed metal appearance merely to make your application stand out.
> Instead, follow the design guidelines in 'The Design Process' and 'Human
> Interface Design' to distinguish your application by reflecting the user's
> mental model.
>
> The brushed metal appearance works well for some types of applications, but
> most applications appear too heavy when using this look."

Note the three moves: no indiscriminate use; **not merely to stand out**; and
"most applications appear too heavy" — a claim about visual weight, not about
honesty. Then Apple wrote the admission criteria as a list. Metal is allowed if
the app:

> "- Is a single-window application that provides a source list to navigate
>   information—for example, iTunes or the Finder
> - Strives to re-create a familiar physical device—Calculator or DVD Player,
>   for example
> - Provides an interface for a digital peripheral"

and forbidden if it "is a multi-window application" or "is a document-based
application". It also forbade the obvious overreach: "Don't use it for supporting
windows, such as preferences and other dialogs."

This is the template the whole site should be argued against: **a material is
admissible when the object it stands for actually behaves that way.** A window
frame on a page section is admissible only to the extent the section behaves
like a window (it is a bounded object with a heading you can name, and it can be
counted, linked and cited). It is not admissible if the frame is there because
frames look like Aqua.

### Apple later deleted the material

The 2009 HIG records the outcome in the dry voice of a changelog:

> "**Important:** In Mac OS X v10.5 and later, there are no brushed metal windows.
> Windows that were designed as brushed metal windows to run in earlier versions
> of Mac OS X should adopt the Leopard look in Mac OS X v10.5."
> — 2009, "Window Appearance"

So even inside the Aqua era, the trajectory was *fewer materials, not more
fidelity*. Ten years later the same thing happened to Aqua as a whole (§10).

### The metaphor caution

Both editions bound the metaphor from both sides — it must be obvious enough to
transfer expectations, and it must not be obeyed literally. 2002-06, p. 28:

> "Try to strike a balance between the metaphor's suggested use and the computer's
> ability to support and extend the metaphor."

The 2005-12 edition adds the failure mode in the other direction — a metaphor the
user does not recognise is decoration:

> "Metaphors should suggest a use for a particular element, but that use doesn't
> have to limit the implementation of the metaphor."
> — 2005-12, "Metaphors", p. 39

### Where the era actively wanted realism — and the honest tension

Anyone quoting only the brushed-metal rule is misrepresenting the era. In the
same edition, Apple pushed *hard* toward physical realism in icons. 2005-12,
p. 134:

> "Icons that represent actual objects should look as though they are made of
> real materials. Examine various objects to study the characteristics of
> plastic, glass, paper, and metal. Your icon will look more realistic if you
> successfully convey the item's weight and feel, as well as its appearance."

And the icon style itself is named for its realism:

> "Aqua offers a photo-illustrative icon style—it approaches the realism of
> photography but uses the features of illustrations to convey a lot in a small
> space."
> — 2005-12, "Icon Genres and Families", p. 125

The tension is real and Apple never resolved it in print. What it did do was
confine realism to *representational objects* (icons, which stand for a thing)
and confine the *interface's own chrome* to a small, policed set of materials
(standard Aqua, brushed metal, and later not even that). That split is the
usable rule for us — **mine, not Apple's, and stated as such**:

> **Realism is legitimate where the pixel stands for a physical object. It is
> suspect where the pixel is the interface itself.**

### The closest thing to a general anti-ornament rule

Two sentences come close, and both are worth quoting because they are the ones
that survive into 2013. On readability:

> "Use clearly readable fonts. Avoid sacrificing readability to achieve a
> particular appearance. Focus on building the widget's personality into the
> contours and the controls you design."
> — 2005-12, "Dashboard", p. 66

On custom elements that mimic the system's:

> "**Don't create a custom UI element that looks or behaves like an Aqua UI
> element.** If your custom element looks too much like an Aqua element users
> might not notice the difference, and they will be confused when it does not
> behave as they expect."
> — 2013, "Be Cautious When Extending the Interface"

The second one is the nearest Apple ever came to "don't fake a control" — and
note that it is not a rule about decoration, it is a rule about *broken
promises*.

---

## 8 · The controls chapter: rules that constrain rather than describe

The controls chapter (2002 Ch. 7; 2005-12 Ch. 14) is where the HIG stops
describing and starts specifying. This is the material our `99-design-spec.md`
§4 gates (G3, G4) are ultimately standing on.

### Standard sizes were fixed numbers, not a range

| Control | 2002-06 (p. 122) | 2005-12 (p. 227) |
|---|---|---|
| Push button height, full size | 20 px fixed, not including shadow | 20 px |
| Small / mini height | 17 px | 17 px / 15 px |
| End cap width | 14 px fixed (10 px small) | 14 px / 10 px |
| Standard OK/Cancel width | **69 px** | **68 px** |
| Minimum gap between buttons | 12 px | 12 px (10 small, 8 mini) |
| System font | 13-pt Lucida Grande | 13-pt (11 small, 9 mini) |

(The 69→68 px change between 10.2 and 10.4 is a useful reminder that even
"standard" is a moving target; I record it rather than reconcile it.)

The point of the numbers is stated as a constraint on the whole window, not on
the button. 2002-06, p. 160:

> "Small versions of controls are available in Carbon and Cocoa. Use the smaller
> versions only when absolutely necessary, and use them sparingly. When
> converting existing dialogs for use with Aqua, redesign layouts as necessary,
> rather than relying on the smaller versions of controls. Your first choice in
> designing for Aqua should always be to use the full-size controls. […] Avoid
> mixing full-size and small versions of controls in the same window."

That is a design rule that outranks convenience: the layout gets redesigned
before the control gets shrunk.

### When a custom control was acceptable

Four statements, escalating:

> "Adopt standard Mac OS X user-interface elements, such as controls, menus, and
> dialogs. Do not implement your own custom controls or dialogs to replace those
> provided by the system."
> — 2005-12, "Attractive Appearance", p. 34

> "Aqua provides a wide range of controls with well-defined behaviors. Use these
> controls in your application's user interface and be sure you support the
> prescribed behaviors. […] In very rare cases, you may need to implement a
> custom control."
> — 2005-12, "Meet Minimum Requirements", p. 314

> "When you use existing interface building blocks, use them in the standard way.
> Make sure you do not change the behavior of standard elements. When you need a
> new behavior, design a new element for it. If elements behave differently in
> different situations, the interface becomes unpredictable and therefore harder
> to figure out."
> — 2005-12, "Don't Assign New Behaviors to Existing Objects", p. 51

The 2013 edition turns the third into a design principle with a stated benefit:
"Make sure your custom UI element enhances the usability of your app. A custom
UI element should provide users with a unique benefit that is difficult to
achieve in any other way." And it adds the external-force warning that a static
site should read twice: "A custom UI element does not receive automatic updates
if Aqua changes in the future."

### "Anything that looks interactive must be interactive" — an honest correction

The brief asked for the HIG requirement that anything interactive must be
interactive. **Apple wrote the arrow in one direction only.** The normative
sentence, under Discoverability, 2005-12, p. 41:

> "Encourage your users to discover functionality by providing cues about how to
> use user interface elements. **If an element is clickable, for example, it must
> appear that way, or a user may never try clicking it.** Be sure to use Aqua
> controls properly and avoid making controls invisible to inexperienced users."

The converse — *if it appears clickable, it must be clickable* — is the rule our
project needs (charter §5.3, ruling R6, `99-design-spec.md` G4), and it is **not
a quotation**. It has to be assembled from three other rules:

1. "Match a graphic element with users' expectations of its behavior" (§6).
2. "Don't create a custom UI element that looks or behaves like an Aqua UI
   element" (2013).
3. Perceived Stability's "clear, finite set of objects and a clear, finite set
   of actions" — a rendering that is neither object nor action breaks the
   countability of the interface.

So: **R6 is a defensible extension of Apple's rules, not a citation of them.**
That should be said in the docs rather than implied, because the difference
between "Apple required it" and "Apple's rules entail it" is exactly the kind of
drift `catalog.ts` exists to prevent in the copy.

### Disabled states

Three rules, all consistent across editions:

> "[W]hen a menu command doesn't apply to a selected object or to the object in
> its current state, it is shown dimmed (grayed out) rather than being omitted."
> — 2002-06, "Perceived Stability", p. 31

> "When a menu item is unavailable […] the item should appear dimmed (gray) in
> the menu and is not highlighted when the user moves the pointer over it."
> — 2005-12, p. 146

> "Buttons initiate an immediate action. If a button initiates an indeterminate
> process, the button should be dimmed until the process is complete and status
> feedback should be provided."
> — 2005-12, "Buttons", p. 225

The second sentence's clause — *not highlighted when the pointer moves over it* —
is the operational half of "looks clickable must be clickable": the era's
mechanism for keeping a non-action from pretending is **removing the pointer
response**, not greying the fill. That is the same technique our traffic lights
use, arrived at independently.

---

## 9 · Accessibility in that era, before WCAG 2.0

Framing detail: this HIG section was written in 2002 and revised in 2005.
**WCAG 2.0 was published in December 2008**, so the Aqua HIG's accessibility
chapter predates the standard this project is now held to by roughly six years.
It was written against WCAG 1.0 (1999) and against US Section 508 (2001).

What it *did* require was already surprisingly firm. 2002-06, "Universal
Accessibility", p. 37:

> "**Important:** Your application should not override any of the accessibility
> features built into Mac OS X, such as the ability to access all interface
> functions using the keyboard instead of the mouse, or any preference that a
> user might select to assist with a disability."

> "Here are several specific accessibility requirements you should be aware of:
> - The frequency of a blinking item or display must not be in the range of 2
>   hertz to 55 hertz, inclusive (to prevent medical complications such as
>   seizures that can be induced in some people with blinking lights).
> - When a timed response is required […] at least one response method that does
>   not require users to respond within the timed interval should be provided.
> - Alerts and other feedback should be provided in both audio and visual
>   formats."

Keyboard access on the same page:

> "When full keyboard access is on, users can navigate to and select interface
> items using the keyboard."

Colour independence — the ancestor of WCAG 1.4.1 — 2002-06, p. 38:

> "Color-vision deficiencies are problematic for some people. Don't create
> interfaces that use only color coding to convey important information. Color
> coding should always be redundant to other types of cues, such as text,
> position, or highlighting."

Focus is specified as a *visible object*, not an attribute — 2002-06, p. 182:

> "Focus is indicated with a ring in the appearance color (Aqua or Graphite)."

Contrast — and here the era is thin — 2002-06, p. 38:

> "People with a visual disability have the most trouble with the display (the
> screen). Some users need high contrast. Software that can handle different text
> sizes can make it easier to support people with a visual disability."

### The gap, stated plainly

**"Some users need high contrast" is not a metric.** I searched all editions for
a numeric contrast ratio: there is none. The HIG required *keyboard access,
visible focus, colour redundancy, no dangerous flashing, no timing traps and
system-preference respect* — but it never said 4.5:1, never gave a minimum target
size, and never required reflow. Where the era supplied the principle, WCAG
supplies the number; that is the trade this project is making in §11.

---

## 10 · What Apple said afterwards about Aqua's excesses

Three pieces of evidence, in ascending order of bluntness.

**1. The 2014 announcement.** Apple's own press release frames the change as
clarity, not as fashion:

> "With Yosemite, OS X has been redesigned and refined with a fresh modern look
> where controls are clearer, smarter and easier to understand, and streamlined
> toolbars put the focus on your content without compromising functionality.
> […] App icons have a clean, consistent design and an updated system font
> improves readability."
> — Apple Newsroom, 2 June 2014

**2. The HIG that followed.** The post-Yosemite HIG opens with "Designing for
Yosemite" and states the three values:

> "Before you dive into the guidelines that help you design a great app, take a
> few moments to explore how OS X Yosemite uses **simplicity, consistency, and
> depth** to give users a content-focused experience."

and then, in the same page, the two sentences that are effectively a verdict on
the Aqua era's decorative load:

> "Yosemite simplifies many parts of the user interface (UI) to emphasize core
> functionality. For example, app icons simplify and clarify ornamentation, while
> remaining gorgeous and instantly recognizable."

> "The combined title bar and toolbar area removes clutter from the window UI
> without decreasing functionality."

The word **Aqua appears zero times in that chapter** — I checked the page text.
Apple did not announce the end of Aqua; it stopped naming it.

**3. What Apple kept.** This is the part that matters most for a tribute,
because it tells us which half of Aqua survives. The same chapter says:

> "Yosemite refines the impression of plausible, physical dimensionality in the
> UI. In particular, Yosemite uses translucency and vibrancy to help users focus
> on what's important to them."

> "Drop shadows, translucency, and vibrant colors help the active window stand
> out so that users instantly notice it."

So the 2014 position was not "depth was wrong". It was:

- **ornamentation that competes with content** → removed ("simplify and clarify
  ornamentation", "removes clutter");
- **physical plausibility as a signalling system** → kept and refined (depth
  tells you which window is active, translucency tells you what recedes);
- **the name and the brand of the material** → dropped.

**SECONDARY.** The journalistic rationale — Jony Ive and Craig Federighi
describing the move away from literal skeuomorphism in September 2013 interviews
(Bloomberg Businessweek, USA Today, reported by 9to5Mac) — is widely quoted but
I could not verify clean primary text through the live pages, so I use none of
it. Every claim in this section above rests on an Apple document.

**The line, therefore.** Apple abandoned: imitation of objects for its own sake,
ornamental texture that does not encode state, and material variety per
application. Apple never abandoned: depth as hierarchy, translucency as
recession, and a strong shared visual grammar. **Our window chrome is on the
surviving side of that line only if the frame is doing hierarchy work** — which
is precisely the argument `00-brief.md` §5.2 makes, and precisely the argument
that has to be re-won for every page that gets a window.

---

## 11 · Where the era's rules are simply incompatible with WCAG 2.2

These are not "we chose modern practice". They are cases where adopting the era
faithfully would fail a success criterion.

| Era rule (quoted above) | WCAG 2.2 | The conflict | Our resolution |
|---|---|---|---|
| No numeric contrast requirement; "Some users need high contrast" (§9) | **1.4.3** Contrast (Minimum), AA: 4.5:1 text, 3:1 large | The era has the principle and not the number, so *any* Aqua palette is "compliant" by era rules and may fail by law | `--aq-*` tokens are derived and measured for contrast; `99-design-spec.md` G3 is the gate. The gloss is clipped so labels never sit on the highlight (§ of W1) |
| 20 px full-size / 17 px small / 15 px mini controls; "use them sparingly" (§8) | **2.5.8** Target Size (Minimum), AA (2.2): 24 × 24 CSS px | **Direct conflict.** Apple's mini control is 15 px tall; the era's most characteristic control density is below the modern floor | Buttons are 26 px (`src/styles/aqua.css`), never mini. We do not build the mini scale at all — see `99-design-spec.md` §2.1, which already kills three components for lack of a real need |
| Fixed 13 px system font; fixed-size window layouts (§6, §8) | **1.4.4** Resize Text, AA: 200 % without loss of content | The era assumed the metrics were the platform's; text that scales breaks a 13 px-designed layout | Body text 16 px, chrome 13 px; absolute `line-height` and `min-height` per OPEN-1 so scaling cannot collapse a control |
| Focus ring specified as an appearance, not a contrast value (§9) | **2.4.7** Focus Visible, AA; **2.4.11** Focus Not Obscured (Minimum), AA (2.2) | Aqua's pale halo ring is visible on Aqua's own surfaces and was never measured against arbitrary backgrounds | 2 px ring + 4 px halo + 5 px dark separation ring, floor 2 px, 1 px forbidden (`99-design-spec.md` §11.2-3) |
| "Dimmed rather than omitted" (§1, §8) | **1.4.11** Non-text Contrast exempts inactive components; **1.4.3** has no explicit disabled exemption | The era's dimmed state is deliberately low-contrast; modern law exempts it for non-text but *not clearly* for text | We have no disabled controls (nothing on the site can be unavailable), so the conflict is currently theoretical — record it before we add one |
| "Colour coding should always be redundant to other cues" (§9) | **1.4.1** Use of Color, A | No conflict — the era anticipated the criterion | Honoured; the graveyard's retired status is carried in text, not by hue |
| Animation as feedback, "used sparingly" (§3) | **2.3.3** Animation from Interactions, AAA (and 2.2.2 Pause, Stop, Hide, A) | Apple's bounce is an unbounded animation with no opt-out | `prefers-reduced-motion` branch is mandatory (G7); zero JS animation (C2) |
| Sixteen window frames as containers (§6, §7) | **1.4.11** Non-text Contrast; **2.4.7** | Heavy chrome around text must not reduce the text's contrast against its actual background, and focus must not land behind a sticky bar | Text sits on `--aq-surface-1`, not on the frame's gradient; decorative borders are exempt, control borders are not (R1 clause 4) |

The honest summary: **Aqua's *principles* are compatible with WCAG 2.2 almost
everywhere. Its *measurements* are not.** Apple specified 20/17/15 px controls
and a 13 px system font because it controlled the display and the user's
eyesight was the user's problem to configure. A website in 2025 has neither
excuse.

---

## 12 · Principles we honour, principles we break

Audited against the site as built: 8 route files, `[slug].astro` generating 9
product pages → **16 URLs**; no client JS except the product filter; `--aq-*`
tokens as the only colour source; window chrome on every content block.

Legend: **H** honoured · **P** partially honoured · **B** broken (deliberately
or not) · **N** not applicable.

| Principle (§) | | Evidence in this repo | Note |
|---|---|---|---|
| Metaphors (§1) | **H** | `src/components/Window.astro`: title bar carries the `<h2>`, body carries the content | Licenced by Apple's own "the Trash doesn't have to limit its contents" (p. 28). The frame suggests, it doesn't simulate |
| Reflect the mental model (§1) | **H** | Home matrix = "9 things are running"; `/graveyard/` = "5 retired"; the header ribbon states both counts | The model is *a shelf of live things and a plot of dead ones*, and the data drives it (`catalog.ts`) |
| See-and-point (§1) | **H** | Every route in `src/lib/nav.ts`; all 16 URLs reachable without JS (G1) | Nothing is hidden behind a hover or a script |
| Direct manipulation (§4) | **N** | No drag, no editable objects | A static marketing site has nothing to drag. Not attempted, therefore not broken. The filter is immediate-response, not manipulation |
| Modelessness (§4) | **H** | Zero modes; the filter narrows in place, no submit, no `/search?q=` (R5) | Apple's fear was a lock-in mode; we have none to lock |
| User control (§1) | **H** | No autoplay, no scroll hijack, no timed anything, no interstitials | The only thing the site does to the user is load |
| Consistency — within itself (§2) | **H** | One `Window`, one `TabBar`, one `GelButton`, one type scale with a fixed `line-height` per step; `catalog.ts` fails the build on duplicated feature text | The enforced kind, not the aspirational kind |
| Consistency — across applications / with the platform (§2) | **P** | R7: `Lucida Grande` exists only on macOS; Windows falls back to Tahoma | **Structurally unachievable and knowingly accepted.** Apple's whole consistency argument assumes one platform. We trade platform consistency for zero font requests. OPEN-1 records the cost |
| Consistency — behaviour of standard items (§8) | **H** | Links navigate; buttons submit nothing; `aria-current` marks the active tab; the search field is a real `<input type="search">` | "Don't assign new behaviors to existing objects" — we don't |
| Feedback (§3) | **H** | Hover underline + colour shift; `:focus-visible` ring; filter count in `aria-live="polite"`; empty state says *"Nothing matches that. Try a shorter word."* (`products/index.astro:71`) | That empty state is Apple's exact formula: what happened + what you can do instead (p. 29) |
| Feedback — progress indicators (§3) | **H** *by omission* | `99-design-spec.md` §2.1 kills the progress bar: the site has no operation that takes time | Apple required progress *for operations that don't execute immediately*. Having none, the correct Aqua answer is to not draw a progress bar — which is what we do |
| Forgiveness (§5) | **P** | Nothing on the site is destructive; the 404 exists as the recovery path | Nothing to undo, so no undo. Honest, but it means the principle is untested here, not satisfied |
| Perceived stability (§1) | **P** | Dimmed-rather-than-omitted is honoured for the traffic lights; but the filter state is not preserved (R5: no URL) | Apple: "when a user sets up his or her environment in a certain layout, it should stay that way." Our filter forgets. Accepted cost of R5 |
| Aesthetic integrity (§6) | **P** | Pinstripe + gel + frames are era-compliant under "look pleasant for a long time"; the gloss is clipped so the label clears 4.5:1 | **Strained at clause 3, "use them only when they truly enhance usability."** C1 is the evidence: we originally wrapped the legal pages in 19 windows and had to correct to 1, because 19 title bars implied 19 objects. The rule was being violated and the integration pass caught it — that is the test to keep applying |
| Aesthetic integrity — "don't use arbitrary symbols" (§6) | **H** | Monogram tiles are deterministic (first letter + hashed hue), not invented glyphs; emoji forbidden (§7.1) | Emoji would have been the arbitrary-symbol failure: an OS-drawn glyph standing in for a concept |
| Don't decorate merely to stand out (§7) | **H** | R6 + G4: no element with `cursor:pointer` that isn't clickable; traffic lights are the *inactive* rendering with no hover change | This is the site's strongest single answer to the era. An earlier build shipped a `<button>` on the yellow light with no handler; it was removed, and `TrafficLights.astro` documents why |
| Discoverability — "if it's clickable it must look it" (§8) | **H** | Every link is a link with a visible hover and focus state | The one-directional rule is the one Apple wrote; we meet it |
| The converse — "if it looks clickable it must be" (§8) | **H** *(our rule, not Apple's)* | All three lights grey, `aria-hidden="true"`, no pointer change | Flagged in §8 above: **R6 is entailed by Apple's rules, not quoted from them.** The docs should say so |
| Metaphor balance (§7) | **B** *(accepted)* | A window on the web cannot be moved, closed, zoomed or stacked | We render the one state that is true — inactive — which is the honest half of the metaphor. Apple's "don't change the meaning of standard items" is technically broken: we show window chrome with no window behaviour |
| Controls: standard sizes (§8) | **P** | Gel button 26 px; tabs effectively 36 px — both clear 24 px | We do not implement Apple's mini (15 px) or small (17 px) scale at all. That is a break from the era and the correct call under 2.5.8 |
| Controls: don't mix sizes in one window (§8) | **H** | Two button sizes (`sm`/`md`/`lg`) exist but the type scale is enforced; `line-height: normal` count must be 0 | Stated as a CI assertion (OPEN-1), which is the era's rule made mechanical |
| Custom controls (§8) | **B** *(unavoidable)* | The entire site is a custom control set: there is no Aqua on the web | Apple would class all of this as "extending the interface" and ask for the receipt. The receipt: reuse of standard web semantics (`nav`, `a`, `button`, `input[type=search]`), no new behaviour on standard elements, full keyboard operability |
| Accessibility: keyboard + focus (§9) | **H** beyond era | Skip link; 2 px focus ring + halo + dark separation ring; every control a real focusable element | Aqua specified the ring's appearance; we specified its contrast. That is an upgrade, not a break |
| Accessibility: colour redundancy (§9) | **H** | Retired status in text; product categories in text; no state carried by hue alone | Matches 1.4.1 |
| Accessibility: contrast (§9) | **H** *by replacing the era's rule* | Every pair measured against its real background (G3) | The era had no number. We import WCAG's and keep the era's materials |
| Accessibility: type size (§9) | **B** *(deliberate)* | Body 16 px, not 13 px (charter §5.4) | Breaks fidelity to the era on purpose. 13 px body on a 27-inch display is the "accessibility incident" the charter names; the era's own rule (control size consistent within a window) does not forbid body text being larger than chrome |
| Gravity of the whole thing (§7, §10) | **P** | Sixteen window frames for sixteen pages | The single largest open question in this file. Each frame has to answer "does this truly enhance usability" — see the three follow-ups below |

### The three rows that are actually open work

1. **Aesthetic integrity, clause 3.** For every window on the site, write one
   sentence naming the usability the frame adds. If the sentence is "it looks
   like Aqua", the frame fails Apple's own test (p. 31) and should be a rule and
   a heading instead. C1 already proved this can happen here: 19 title bars on a
   legal document implied 19 objects that did not exist.
2. **Consistency with the platform, and its limit.** R7's font fallback means the
   same page is typographically different on macOS, Windows and Linux. Apple's
   consistency argument does not survive that, and neither does a claim that we
   are "faithful". The docs should state the trade in one place rather than
   leaving OPEN-1 as a footnote: **we keep the materials and drop the metrics.**
3. **The R6 attribution.** §8 above shows that "anything that looks interactive
   must be interactive" is *entailed* by Apple's rules, not stated by them.
   Writing it into `99-design-spec.md` as a citation would be the exact species
   of fabrication the project's single-source rule exists to prevent. Cite it as
   an extension.

---

## 13 · What this file does not claim

- It does not claim the era's guidance was coherent. Apple wanted photo-realistic
  icons and unornamented chrome; it policed brushed metal in the 10.4 guidelines
  and deleted it in 10.5; it named eleven principles in 2002 and a visibly
  different list — two additions, one removal — by 2005.
- It does not claim the quotes are complete. Where a section continues, the
  continuation is cited by section so it can be read in place.
- It does not claim the negative findings are proof. "The word does not appear"
  is a statement about the editions and transcriptions listed in §0.
- It does not propose any change to `10-visual-language.md`, `20-ia-wireframes.md`
  or `99-design-spec.md`. §12's three open items are inputs to those documents,
  not edits of them.
