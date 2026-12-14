export const lessonData = {
  topicSlug: 'act-reading-paired-arguments-thirty-plus-act',
  sections: [
    {
      id: 'rpat2-respond',
      type: 'text' as const,
      content: `# Paired Passages & Arguments: 30+

**Part 2 of 3 — How One Author Answers the Other**

Reminder: find A's exact claim and B's sentence on it, then answer with B's reasoning at B's strength.

### What the stem points at

- **A quoted phrase or an analogy.** B's answer attacks the spot where the comparison breaks, using a fact B has already given.
- **A's evidence.** B usually reinterprets it: the evidence is real, but it fits B's account too.
- **A's value.** If B shares it, the answer agrees and objects to the plan or the cost.

### Traps that catch strong readers

- A sensible reply that appears nowhere in B.
- B's view pushed to an extreme (*never*, *all*).
- Doubting facts B has already accepted.

### Worked hard example

> **Passage A:** Our city should ban gas leaf blowers. They are as loud as a jackhammer, and their exhaust fouls the air. A street is a shared room, and no one has the right to fill it with noise.
>
> **Passage B:** Gas blowers are loud and dirty; I will not defend them. But battery blowers cost three times as much, and the people who would pay are small yard crews, not homeowners. Phase in the ban over five years and help crews buy the new machines.

The author of Passage B would most likely respond to A's claim that no one has the right to fill a street with noise by:

- agreeing, but saying yard crews should not bear the cost
- arguing that gas blowers are quieter than A claims
- saying that homeowners should rake their own leaves
- insisting that crews may use whatever tool they own

**Reasoning.** B shares the value ("I will not defend them") and objects only to who pays, so the first choice is right. "Quieter" doubts a fact B accepted. Raking is a sensible idea B never raises. A crew's right to any tool overstates B, who still wants the ban.

> If B concedes the point, the right answer concedes it too.`
    },
    {
      id: 'rpat2-q1',
      type: 'quiz' as const,
      question: `Passage A: Every senior at Linden High should complete 40 hours of community service before graduating. Volunteering shows young people how their town works, from the food bank to the animal shelter, and many students discover a career they had never considered. A requirement is the only way to make sure that every student, not just the eager few, gets that experience.

Passage B: Volunteering can open a teenager's eyes; I have seen it happen. But service that is forced tends to be done grudgingly, with students counting minutes at the food bank instead of learning anything. Many seniors also work paid jobs after school to help their families. Offer credit for service and make the placements interesting, and the students who want the experience will seek it out.

The author of Passage B would most likely respond to Passage A's claim that a requirement is "the only way" to give every student the experience by arguing that:`,
      options: [
        `volunteering seldom teaches students anything`,
        `seniors would gain more from paid jobs instead`,
        `the food bank needs paid staff, not volunteers`,
        `forced service seldom delivers that experience`
      ],
      correctAnswer: 3,
      explanation: `B says forced service is "done grudgingly," with students "counting minutes" instead of learning, so a requirement would not deliver the experience A wants. "Seldom teaches anything" contradicts B's concession that volunteering "can open a teenager's eyes." B mentions paid jobs only as a burden on time, never as better than service, and paid staff at the food bank is a reply B never makes.`
    },
    {
      id: 'rpat2-q2',
      type: 'quiz' as const,
      question: `Passage A: The public library lends books for free, and no one thinks that strange. The town's tool library should be run the same way. It now charges five dollars a week for each drill or ladder, a fee that keeps out the renters and young families who most need to borrow tools. A tool, like a book, is something a household needs only now and then, and that is exactly what a lending library is for.

Passage B: The tool library does valuable work, and the five-dollar fee is a burden for some families. But a book comes back the way it left. A drill comes back with a dull bit; a ladder comes back with a cracked rung. The fees pay for the repairs that keep the tools safe. A fee waiver for families with low incomes would open the doors without emptying the repair fund.

The author of Passage B would most likely respond to Passage A's comparison of tools to books by pointing out that:`,
      options: [
        `books are not truly free, since taxes pay for them`,
        `tools wear out with use in a way that books do not`,
        `households need tools far more often than books`,
        `the public library should begin charging fees too`
      ],
      correctAnswer: 1,
      explanation: `B attacks the comparison at the point where it breaks: "a book comes back the way it left," while drills and ladders come back worn and need repairs. B never mentions taxes, so that reply is unsupported. B never claims households use tools more often, and charging for books reverses B's sympathy for families burdened by fees.`
    },
    {
      id: 'rpat2-cite',
      type: 'text' as const,
      content: `### What would A cite against B?

When B offers a rival cause, the stem may ask which finding A would use to fight back. Test each choice: does it fit A's cause and **not** B's?

The strongest counters:

- **Timing.** The effect began before B's cause existed.
- **Where.** The effect appears where B's cause is absent, or among people B's cause never touched.

Traps: a finding that supports B, or one about a side issue.

### Applying a principle to a new case

"Based on Passage A, its author would most likely support..." State A's principle in general words, then match the principle, not the topic. The trap is a choice on the **same topic** built on **B's** principle.

### Worked hard example

> **Passage A:** Bees in Orrin County began dying off in 2015. Farmer Lia Brandt blames a new pesticide that growers started spraying on corn that spring.
>
> **Passage B:** The die-off is real, but a mite that reached the county in 2017 is a likelier cause. Nearly every sick hive now carries it.

Which finding, if true, would the author of Passage A most likely cite against Passage B's explanation?

- The mite has also been found in hives in other states
- Hives near cornfields began failing two years before 2017
- Growers in Orrin County planted more corn after 2015
- Most hives that carry the mite now are weak and failing

**Reasoning.** A die-off near the corn that began before the mite arrived fits the pesticide and cannot be the mite, so the second choice is the counter. Other states is a side issue. More corn leaves the mite untouched. Weak mite-carrying hives support B.

**Principle.** A blames a new chemical that arrives with a die-off, so A would back pausing a new spray where wildlife suddenly declines.`
    },
    {
      id: 'rpat2-q3',
      type: 'quiz' as const,
      question: `Passage A: Students at Marsh Hill Middle School have scored higher on the state reading test every year since 2019, when the school began a daily twenty-minute silent reading period. Principal Ruth Adair credits the reading period: students who read every day build a vocabulary and a stamina that no worksheet can give them.

Passage B: The scores have risen; no one disputes that. But in 2020 the district also gave Marsh Hill two reading specialists, who work with the weakest readers in small groups. Gains among struggling readers would lift the school's average whether or not the silent reading period did anything at all.

Which finding, if true, would the author of Passage A most likely cite against Passage B's explanation?`,
      options: [
        `Scores rose most among students who never saw a specialist`,
        `The specialists met with their small groups three times a week`,
        `Students at other schools also enjoy silent reading periods`,
        `The weakest readers have made the largest gains since 2020`
      ],
      correctAnswer: 0,
      explanation: `If the biggest gains came from students the specialists never worked with, B's cause cannot explain them, while daily reading can. The largest gains among the weakest readers is exactly what B's account predicts, so it supports B instead. The meeting schedule and silent reading at other schools are side issues that do not separate the two causes.`
    },
    {
      id: 'rpat2-q4',
      type: 'quiz' as const,
      question: `Passage A: When the town of Greer redesigned its main square, the planners did not ask residents what they wanted. They watched. For a month they counted where people sat, which paths they wore into the grass and where children played. The new square put benches and paved paths exactly where people already gathered and walked, and it has been crowded ever since. Good design follows what people do, not what they say.

Passage B: Watching people shows how they use a place as it is, not how they might use a better one. In Greer, no one sat by the river, because a fence blocked it. Ask residents, show them sketches, and let them imagine what is not there yet.

Based on Passage A, its author would most likely support which of the following?`,
      options: [
        `Surveying students on the cafeteria they want`,
        `Letting residents vote on sketches for a park`,
        `Paving the shortcut students wear across a lawn`,
        `Tearing out a fence so people can reach a river`
      ],
      correctAnswer: 2,
      explanation: `A's principle is that design should follow what people already do, and paving a path students have worn into a lawn does exactly that. Surveys and votes on sketches ask people what they want, which is Passage B's method. Removing the fence is B's example of a use that watching would miss, so it applies B's principle, not A's.`
    }
  ]
}
