export const lessonData = {
  topicSlug: 'act-reading-structure-function-thirty-plus-act',
  sections: [
    {
      id: 'rsft1-chains',
      type: 'text' as const,
      content: `# Text Structure & Function: 30+

**Part 1 of 3 — Mapping Argument Passages**

Reminder: map each paragraph by its job, then match the chain in order.

### What hard organization items test

Hard options have three or four links, most naming real moves. What separates them is the **strength word** on each link.

| Weaker move | Stronger move |
|---|---|
| granted limited force | rejected outright |
| questioned, challenged | disproved, shown false |
| objection conceded | objection dismissed |
| qualified conclusion | firm conclusion |

Map with strength: write "usual reason: partly right," not just "usual reason."

### Worked hard example

> Libraries usually defend late fees as a way to get books back. The fees do help, slightly: returns slow by a day or two when fines end. The stronger reason to drop them is one libraries rarely mention: fines keep the poorest borrowers away entirely. It is true that fees raise some money. But collecting it often costs nearly as much as it brings in, so for most libraries, ending fines is probably the better choice.

Which of the following best describes the organization of the passage?

- A common reason is rejected, a better one replaces it, an objection is dismissed, and a firm conclusion follows
- A common reason is partly granted, a stronger one is added, an objection is conceded, and a hedged conclusion follows
- Two library policies are compared, and the author declines to choose between them
- A problem is described, a study tests a solution, and its method is criticized

**Reasoning.** "Do help, slightly" grants the usual reason limited force. "The stronger reason" adds a second argument. "It is true that" concedes a point, and "probably" with "for most libraries" hedges the conclusion. That is the second option.

**The trap.** The first option has the same skeleton with the wrong strength on three links. When two options share a skeleton, compare them link by link.`,
    },
    {
      id: 'rsft1-q1',
      type: 'quiz' as const,
      question: `Advocates of standing desks often claim that they burn a great many extra calories. They do burn some, but the difference is small: standing for a whole afternoon uses about as much energy as a short walk. A better argument concerns the back. Office workers who switch between sitting and standing tend to report less lower-back pain. It is fair to note that standing all day causes problems of its own, from sore feet to swollen ankles. That is why the strongest case is not for standing desks as such but for desks that let workers change position, and even that case rests on fairly modest evidence.

Which of the following best describes the organization of the passage?`,
      options: [
        `A popular claim is rejected as false, a different benefit is proven, and standing all day is firmly recommended`,
        `A popular claim is granted a small effect, a better argument follows, a drawback is admitted, and the conclusion is limited`,
        `Two kinds of desks are compared feature by feature, and the author concludes that neither kind is worth the extra money`,
        `A study of office workers is described, its methods are criticized, and the author calls for larger and more careful research`,
      ],
      correctAnswer: 1,
      explanation: `"They do burn some, but the difference is small" grants the calorie claim a small effect rather than rejecting it, the back-pain point is the better argument, sore feet are an admitted drawback, and "fairly modest evidence" limits the conclusion. "Rejected as false" and "is proven" make two links too strong, and "firmly recommended" reverses the conclusion about standing all day. No single study is described, and the author does recommend adjustable desks, so the other two options are contradicted.`,
    },
    {
      id: 'rsft1-q2',
      type: 'quiz' as const,
      question: `For more than a century, the human appendix was described as a useless leftover, a shrunken trace of an organ that once helped our ancestors digest tough plants. In the early 2000s, some researchers proposed a job for it: a protected pouch where helpful gut bacteria could shelter during an illness and later restock the intestine. Defenders of the old view pointed out that many people have the appendix removed and go on to live normal lives. The reply came from comparative anatomy. Surveys of hundreds of mammal species found that an appendix has appeared separately in many unrelated lines, which is hard to explain if it serves no purpose. Its exact value is still uncertain, but "useless" is no longer a safe description.

Which of the following best describes the organization of the passage?`,
      options: [
        `An old view is stated, confirmed by a proposal, questioned by surgeons, and then fully restored by new evidence`,
        `A new proposal is stated, rejected by most researchers, defended by surgeons, and then left unresolved`,
        `Two rival proposals are described in turn, both tested in mammals, and then both set aside as unproven`,
        `An old view is stated, challenged by a proposal, defended by its holders, and then weakened by new evidence`,
      ],
      correctAnswer: 3,
      explanation: `The passage moves through four jobs: the long-held "useless" view, the shelter proposal that challenges it, the defenders' reply, and the mammal surveys that weaken the old view further. "Confirmed by a proposal" reverses the role of the proposal (it challenges the old view), and that answer also ends with the old view restored, which the last sentence contradicts. "A new proposal is stated, rejected by most researchers" starts with the proposal and calls it rejected, which gets the opening link and its strength wrong.`,
    },
    {
      id: 'rsft1-findings',
      type: 'text' as const,
      content: `### Finding, explanation, test

Science passages often run in four moves: a **finding** (two things go together), the **obvious explanation**, an **alternative** (something else causes both, or the arrow runs backward), and a **test** that tries to separate them. Hard options misreport one move, usually by saying the test **proved** or **disproved** something it only weighed.

### Two voices, then a verdict

When a passage sets two experts against each other, the last paragraph often **sides partly with each**. Signals: "though," "but," "is right that." An option that has the author adopt one view whole is too strong; one that adds a third cause is outside the text.

### Worked hard example

> Paragraph 1: Children who eat breakfast earn higher grades, a pattern found in many surveys.
>
> Paragraph 2: Nutrition researcher Lia Moreno says the meal fuels the brain for morning lessons.
>
> Paragraph 3: Economist Sam Okafor notes that families who serve breakfast also tend to keep steadier routines.
>
> Paragraph 4: Schools that began serving free breakfast saw small gains in morning test scores, though not the large gap the surveys showed.

The main function of the fourth paragraph is to:

- prove that breakfast alone explains the grade gap
- report evidence that partly supports each view
- show that Okafor's explanation has been disproved
- introduce a third cause that neither expert raised

**Reasoning.** Small gains mean the meal does something, which supports Moreno. Gains smaller than the survey gap mean something else contributes, which leaves room for Okafor. The paragraph gives each a share: the second option.

**The trap.** Strong verbs (prove, disprove, refute) are almost always wrong in a passage that hedges.`,
    },
    {
      id: 'rsft1-q3',
      type: 'quiz' as const,
      question: `People who own dogs live longer, on average, than people who do not, and the gap has appeared in studies from several countries. The usual explanation is exercise: a dog must be walked every day, rain or shine. That may be part of it. But getting a dog is a choice, and people who are already healthy and active are more likely to make it. One research team tried to separate the two by following adults who adopted a dog after a medical checkup and comparing them with adults whose checkups were just as good but who did not adopt. The adopters walked more and lived somewhat longer, though the difference was smaller than earlier studies had reported.

Which of the following best describes the organization of the passage?`,
      options: [
        `A finding is reported, its usual explanation is questioned, and a study weighing two explanations is described`,
        `A finding is reported, shown to be false by a later study, and then replaced by a different explanation of the gap`,
        `A study's method is described, its flaws are listed, and the author calls for research in more countries`,
        `Two explanations are offered, compared country by country, and the author declines to favor either one`,
      ],
      correctAnswer: 0,
      explanation: `The passage reports the longer lives of dog owners, grants exercise only "part of it," raises the alternative that healthy people choose dogs, and then describes a study that tests the two. "Shown to be false" is too strong: the study found the gap smaller, not false. No flaws are listed and no countries are compared one by one, so those two options describe moves the passage never makes.`,
    },
    {
      id: 'rsft1-q4',
      type: 'quiz' as const,
      question: `Paragraph 1: In 1850 the small port of Calder Bay was the busiest whaling town on its coast. By 1890 it had almost no ships left.

Paragraph 2: Historian Nell Varga blames the whales themselves: after decades of hunting, crews had to sail for years to fill a ship's hold with oil.

Paragraph 3: Historian Peter Lund points instead to petroleum drilled from the ground, which made lamp oil from whales too costly to sell.

Paragraph 4: Varga's ship records show voyages growing longer well before the first oil wells opened, yet the sharpest drop in Calder Bay's fleet came only after the price of whale oil fell.

The main function of the fourth paragraph is to:`,
      options: [
        `adopt Varga's view and set Lund's price evidence aside`,
        `prove that oil wells alone caused the fleet's collapse`,
        `show that each historian's account explains part of the decline`,
        `add a third cause of the decline that neither of the historians raised`,
      ],
      correctAnswer: 2,
      explanation: `Longer voyages before the oil wells support Varga, and the sharpest drop after prices fell supports Lund, so the paragraph credits part of each account. Adopting Varga's view ignores the "yet" half, and "prove that oil wells alone" is too strong for the same reason. Both facts tie to causes already raised in paragraphs 2 and 3, so no third cause appears.`,
    },
  ],
}
