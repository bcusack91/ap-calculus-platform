export const lessonData = {
  topicSlug: 'act-reading-paired-arguments-thirty-plus-act',
  sections: [
    {
      id: 'rpat1-agree',
      type: 'text' as const,
      content: `# Paired Passages & Arguments: 30+

**Part 1 of 3 — Hidden Agreement and Exact Relationships**

Reminder: an "agree" choice needs support in **both** passages. Hard items hide the shared ground where you are not looking.

### Four twists

- **Agreement inside a concession.** The opponent grants a point in passing. That clause, not either main claim, is the shared ground.
- **Shared fact, opposite conclusion.** Authors who disagree about what to do often agree about what happened.
- **Overreach.** A choice that adds *best*, *only* or *no longer matters* goes past what the conceding author granted.
- **Silence fails.** If one passage never addresses a choice, it is not agreement.

### Worked hard example

> **Passage A:** The Fenn Valley rail line should be reopened. The trip to the city would take 40 minutes instead of 70 by road, and a train emits far less carbon per rider than a car.
>
> **Passage B:** Trains are cleaner than cars; I grant that. But the valley's 9,000 residents are too few to fill a train. Express buses on the highway would carry the riders there are at a tenth of the cost.

Both authors would most likely agree that:

- a reopened line would fill its trains
- a train is cleaner per rider than a car
- express buses are the cheapest option
- the trip by road takes 70 minutes

**Reasoning.** B's concession, "Trains are cleaner than cars; I grant that," matches A's carbon point, so the second choice passes both tests. Full trains is what B denies. Buses are B only, and "cheapest" overreaches "a tenth of the cost" of trains. The 70-minute drive is A only; B is silent.

> The trap: B's main claim is stated most forcefully, so it feels shared. Scan for *I grant*, *it is true*, *no one disputes*.`
    },
    {
      id: 'rpat1-q1',
      type: 'quiz' as const,
      question: `Passage A: The Lowell County fair should move from August to late September. August heat has sent a dozen visitors to the first-aid tent in each of the last three years, and attendance drops on the hottest days. In September the air is cooler, the harvest is in, and farm families who are too busy in August could finally come.

Passage B: August is hot, and the first-aid tent has been busier than anyone would like. But late September is when the county's schools hold their fall sports, and the fair has always depended on the student livestock shows, which would then compete with games. Shade tents and water stations would solve the heat for a fraction of the trouble.

Both authors would most likely agree that:`,
      options: [
        `August heat has caused problems at the fair`,
        `farm families cannot attend a fair in August`,
        `shade tents would solve the problem of heat`,
        `the fair should be held in cooler weather`
      ],
      correctAnswer: 0,
      explanation: `Passage B concedes that "August is hot, and the first-aid tent has been busier than anyone would like," which matches A's account of heat sending visitors for first aid. Busy farm families are A only, and shade tents are B only. B wants to keep the August date and fix the heat, so a cooler date is A's conclusion, not shared ground.`
    },
    {
      id: 'rpat1-q2',
      type: 'quiz' as const,
      question: `Passage A: Phones should be locked away for the whole school day at Bayview High. Teachers there report that students check their phones dozens of times a class, and in a trial last spring, classes that collected phones at the door saw quiz scores rise. A student who is always half elsewhere cannot learn.

Passage B: Phones distract students in class; no teacher at Bayview would argue otherwise. But locking them away all day also takes away the calculator, the dictionary and the camera that students use for lab notes. And a rule students resent is a rule they break. Teach students to keep phones face down during lessons and to use them when the teacher says so.

Both authors would most likely agree that:`,
      options: [
        `quiz scores rose because phones were taken`,
        `students will break any rule they dislike`,
        `phones can pull students' focus from lessons`,
        `phones should be out of reach all school day`
      ],
      correctAnswer: 2,
      explanation: `Passage B grants that "phones distract students in class," which matches A's point about students checking phones dozens of times a class. Only A mentions the quiz-score trial, and B is silent on it. Broken rules are B only, and locking phones away all day is A's plan, which B argues against.`
    },
    {
      id: 'rpat1-relation',
      type: 'text' as const,
      content: `### Relationship items at the top level

The verbs: **challenges** (denies A's central claim), **qualifies** (grants part, limits the rest), **extends** (accepts and adds), **offers another explanation** (accepts A's facts, names a different cause).

- **Qualify or challenge?** If B grants something central to A, B qualifies. If B denies A's main claim or its premise, B challenges, even in a calm tone.
- **Challenge or another explanation?** If B accepts A's *fact* and rejects only A's *cause*, the precise answer is another explanation. If B denies the fact itself, B challenges.
- **Two-part choices.** "Grants X but limits Y": check each half against the passages.
- **Reversed role.** "B adds evidence for A" when B's evidence actually cuts against A.

### Worked hard example

> **Passage A:** Ride-share apps have emptied the city's taxi stands. Drivers have lost most of their fares, and many have left the trade.
>
> **Passage B:** The stands are empty, but apps are not the reason. The city doubled the taxi license fee that same year, and drivers who quit name the fee, not the apps.

Which choice best describes the relationship between the passages?

- B denies that the taxi stands are empty
- B adds evidence that apps hurt taxi drivers
- B accepts the empty stands but names another cause
- B applies A's point to drivers in other cities

**Reasoning.** "The stands are empty" accepts A's fact; "apps are not the reason" rejects only the cause; the license fee is the new cause. So B offers another explanation. "Denies" is contradicted by B's first clause. "Adds evidence" is reversed. B never leaves the city.

> The trap: "B disagrees with A" is true but loose. Find the exact point of disagreement: the fact, the cause or the plan.`
    },
    {
      id: 'rpat1-q3',
      type: 'quiz' as const,
      question: `Passage A: Green roofs, planted with grasses and low shrubs, are the answer to summer heat in downtown Calder. A planted roof stays far cooler than tar in the sun, it soaks up rain that would otherwise flood the streets, and it gives birds and bees a place to feed. The city should require one on every downtown building, new or old.

Passage B: Green roofs do cool buildings and hold back storm water, and every new office tower should have one. But many of Calder's downtown buildings are a century old, and their roofs cannot bear the weight of wet soil. For those, a white reflective coating costs little and cuts roof heat nearly as well.

Which choice best describes the relationship between the passages?`,
      options: [
        `B rejects the benefits that A claims for green roofs`,
        `B offers new data confirming A's plan for old buildings`,
        `B extends A's plan to buildings outside downtown`,
        `B accepts A's case for new buildings but not old ones`
      ],
      correctAnswer: 3,
      explanation: `Passage B grants the cooling and storm-water benefits and supports green roofs on new towers, then limits the plan because old roofs "cannot bear the weight," so B qualifies A. "Rejects the benefits" is contradicted by B's first sentence. B's point about old buildings cuts against A's plan for them, the reverse of confirming it, and B never leaves downtown.`
    },
    {
      id: 'rpat1-q4',
      type: 'quiz' as const,
      question: `Passage A: Young people have stopped reading books. With videos and games always at hand, teenagers no longer finish novels, and the teen shelves at the town library sit untouched. Unless schools act, a generation will grow up without the habit of reading.

Passage B: Teenagers are reading, just not where adults are looking. Library records show that teen borrowing of e-books and audiobooks tripled in five years, and the town's teen book club has a waiting list. The shelves are quiet because the books have moved onto phones.

Which choice best describes how Passage B relates to Passage A?`,
      options: [
        `B accepts A's claim and adds data on e-books`,
        `B disputes A's claim that teenagers do not read`,
        `B agrees teens stopped reading but finds a new cause`,
        `B turns to how schools should teach reading`
      ],
      correctAnswer: 1,
      explanation: `Passage B opens by denying A's central claim, "Teenagers are reading," and backs that with borrowing records, so B challenges A. The e-book data cut against A, so "accepts and adds" reverses B's role. B explains the quiet shelves, but it never agrees that teens stopped reading, which rules out the other-cause choice, and B says nothing about how schools should teach.`
    }
  ]
}
