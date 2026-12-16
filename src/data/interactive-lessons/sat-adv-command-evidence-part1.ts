export const lessonData = {
  topicSlug: 'sat-command-evidence-advanced',
  sections: [
    {
      id: 'advce1-intro',
      type: 'text' as const,
      content: `# Command of Evidence: The 700-800 Patterns

**Part 1 of 3 — Matching Evidence to the Exact Shape of the Claim**

Hard evidence items do not test whether you can read a table or a quotation. They test whether you can match logic. Every option is on topic and most are accurate; exactly one has the same shape as the claim. This part covers four shapes: table conclusions with several clauses, conclusions that doubt, quotations that must show a route, and findings that must separate rival accounts.`
    },
    {
      id: 'advce1-clauses',
      type: 'text' as const,
      content: `### Shape 1: count the clauses

A hard table conclusion has two or more clauses. The answer is the one option with numbers for every clause.

> A student is studying a bus agency's decision to let riders board through every door. She concludes that the change shortened stops but left the trip as a whole almost unchanged.

**Route 14 before and after all-door boarding**

| Measure | Before | After |
|---|---|---|
| Time at each stop | 38 s | 21 s |
| Trip time | 52 min | 51 min |
| Trips on schedule | 71% | 72% |

**Which choice most effectively uses data from the table to support the student's conclusion?**

- Time at each stop fell from 38 seconds to 21, a drop of nearly half.
- Stop time fell by 17 seconds, but trip time fell by 1 minute and on-time trips rose 1 point.
- After the change, trips took 51 minutes and 72 percent arrived on schedule.
- Stop time, trip time and on-time trips all improved, so trips became much faster.

**Reasoning.** The clauses are "stops got shorter" and "the trip barely changed," so the evidence needs a large change beside small ones: the second option. The third gives "after" values alone, and one value cannot show a change. The fourth overstates small gains.

**Trap.** The first option is accurate and echoes the first clause, but a reader shown only that figure would assume trips got faster, which the conclusion denies.

### Example: "only" and "not as such"

> A student compares two wheat varieties and concludes that Sorrel outyields Halden only in dry years.

**Grain yield, tonnes per hectare**

| Variety | Wet year | Dry year |
|---|---|---|
| Halden | 6.8 | 3.1 |
| Sorrel | 6.1 | 4.9 |

"Only" makes two claims: Sorrel wins in the dry year (4.9 to 3.1) and does not win in the wet year (6.1 to 6.8). The correct option gives all four numbers.

**Trap.** "Sorrel yielded 4.9 tonnes to Halden's 3.1 in the dry year" proves "outyields in dry years" and leaves "only" with no support. "Sorrel fell from 6.1 to 4.9" compares a variety with itself, but the conclusion compares varieties.

The same shape appears as "it is C, not B as such." The evidence must show that B with C and B without C give different results, and that B without C looks like no B at all.`
    },
    {
      id: 'advce1-q1',
      type: 'quiz' as const,
      question: `A student is examining whether a library's elimination of overdue fines brought back lapsed borrowers of all ages or mainly younger ones. She compiles circulation records.

**Cardholders borrowing at least one item per month**

| Group | Before | After |
|---|---|---|
| Adults | 12,400 | 12,900 |
| Teens | 3,100 | 6,800 |

The student concludes that the policy's effect was concentrated among teen borrowers.

Which choice most effectively uses data from the table to support the student's conclusion?`,
      options: [
        'After fines were eliminated, teen borrowers more than doubled, rising from 3,100 to 6,800 cardholders.',
        'Adult borrowers rose from 12,400 to 12,900 after fines were eliminated, a gain of about 500 cardholders.',
        'Total monthly borrowers rose from 15,500 to 19,700 after fines were eliminated, a gain of about 4,200.',
        'Teen borrowers more than doubled, from 3,100 to 6,800, but adult borrowers rose only from 12,400 to 12,900.'
      ],
      correctAnswer: 3,
      explanation: `"Concentrated among teens" is a comparison, so the evidence needs the large teen gain and the small adult gain together. The teen-only option is accurate but covers one clause: adults might have doubled too. The adult-only option cites the other clause alone, and the total cannot place the effect in either group.`
    },
    {
      id: 'advce1-q1b',
      type: 'quiz' as const,
      question: `A student is testing whether logging on a slope reduces the mayfly larvae in the stream below it. Some logged slopes have a silt fence, which keeps loosened soil out of the stream.

**Mayfly larvae per stream sample**

| Slope above the stream | Larvae |
|---|---|
| Logged, no silt fence | 14 |
| Logged, silt fence in place | 52 |
| Not logged | 55 |

The student concludes that it is the silt reaching the stream, not the logging as such, that reduces the larvae.

Which choice most effectively uses data from the table to support the student's conclusion?`,
      options: [
        'Samples below logged slopes with no silt fence held 14 larvae, far fewer than the 55 below unlogged slopes.',
        'Logged-slope samples held 14 larvae with no silt fence but 52 with one, close to the 55 at unlogged slopes.',
        'Samples below logged slopes with a silt fence held 52 larvae, slightly fewer than the 55 below unlogged slopes.',
        'Samples held 14 and 52 larvae below logged slopes, an average of 33, against 55 below the unlogged slopes.'
      ],
      correctAnswer: 1,
      explanation: `The conclusion has two clauses: silt matters, and logging without silt does not. Only the option that sets 14 against 52 on logged slopes, and 52 beside 55, covers both. The option comparing 14 with 55 is what someone blaming logging itself would cite, and the average of 33 merges the two logged rows, which hides the difference the conclusion depends on.`
    },
    {
      id: 'advce1-skeptic',
      type: 'text' as const,
      content: `### Shape 2: the conclusion that doubts

When the student doubts a cause, the evidence is the comparison row, not the headline gain.

> A student is examining whether a four-day week reduced sick leave at a company. One office adopted it in 2022; another kept five days. She concludes that the figures are weak grounds for crediting the schedule with the decline.

**Mean sick days per employee per year**

| Office | 2021 | 2023 |
|---|---|---|
| Four-day office | 6.4 | 5.1 |
| Five-day office | 6.2 | 5.0 |

**Which choice most effectively uses data from the table to support the student's conclusion?**

- Sick days at the four-day office fell from 6.4 to 5.1, a drop of 1.3 days.
- The four-day office fell by 1.3 days, and the five-day office, with no new schedule, fell by 1.2.
- In 2023 the four-day office averaged 5.1 sick days and the five-day office 5.0.
- The two offices began close together, at 6.4 and 6.2 sick days in 2021.

**Reasoning.** Decide the student's side first. A skeptic's case is that sick days fell just as far where nothing changed, which takes both changes: the second option. The third and fourth each give one year, and one year shows no decline.

**Trap.** The first option is the figure the company would quote. It is accurate, and it argues for the other side.

### Example: more than the shared rebound

> Two coastal towns were hit by the same storm in 2020. Port Avel then ran a tourism campaign; Marrow Bay did not. A student concludes that Port Avel recovered by more than the rebound the towns shared.

**Hotel nights booked, thousands**

| Town | 2018 | 2020 | 2022 |
|---|---|---|---|
| Port Avel | 61 | 44 | 68 |
| Marrow Bay | 60 | 45 | 55 |

The student credits the cause, but the comparison row still decides. The correct option sets Port Avel's gain of 24 thousand against Marrow Bay's 10 and adds that only Port Avel passed its 2018 level.

**Trap.** "Port Avel rose from 44 thousand to 68 thousand" describes one town, so it cannot separate the campaign from the rebound. "Both towns rose after 2020" shows only the rebound.

If the conclusion says the groups were **not comparable to begin with**, cite the "before" column across groups, not a gain.`
    },
    {
      id: 'advce1-q4',
      type: 'quiz' as const,
      question: `A student is evaluating a gym's claim that its coaching plan lowers members' resting heart rate. Members chose for themselves whether to sign up for coaching.

**Mean resting heart rate, beats per minute**

| Group | At sign-up | After 6 months |
|---|---|---|
| Members who chose coaching | 78 | 71 |
| Members who did not | 66 | 65 |

The student concludes that the figures cannot settle whether coaching lowered heart rates, since the members who chose coaching were unlike the others from the outset.

Which choice most effectively uses data from the table to support the student's conclusion?`,
      options: [
        'Coached members\' heart rate fell by 7 beats per minute, while the other members\' rate fell by only 1.',
        'After 6 months, coached members averaged 71 beats per minute, still above the other members\' 65.',
        'Coached members began at 78 beats per minute, 12 above the 66 at which the other members began.',
        'The other members\' heart rate barely moved, from 66 beats per minute at sign-up to 65 after 6 months.'
      ],
      correctAnswer: 2,
      explanation: `The conclusion rests on a difference that existed before coaching, so the evidence is the sign-up column read across the groups: 78 against 66. The 7-against-1 comparison is the gym's own evidence and argues for the claim the student doubts. The after-6-months figures and the uncoached row say nothing about where the groups started relative to each other.`
    },
    {
      id: 'advce1-q5',
      type: 'quiz' as const,
      question: `A student is studying two bus routes that both lost riders after a fare increase in 2020. The city added shelters at every stop on Route 8 in 2021; Route 11 received none.

**Average weekday boardings**

| Route | 2019 | 2021 | 2023 |
|---|---|---|---|
| Route 8 | 4,200 | 3,100 | 4,600 |
| Route 11 | 4,300 | 3,200 | 3,700 |

The student concludes that Route 8's ridership recovered by more than the recovery the two routes had in common.

Which choice most effectively uses data from the table to support the student's conclusion?`,
      options: [
        'From 2021 to 2023 Route 8 gained 1,500 riders to Route 11\'s 500, and only Route 8 passed its 2019 level.',
        'Route 8 gained 1,500 riders from 2021 to 2023 and finished 400 above its 2019 figure of 4,200 boardings.',
        'Both routes lost 1,100 riders between 2019 and 2021, with Route 8 at 3,100 and Route 11 at 3,200 in 2021.',
        'Both routes gained riders from 2021 to 2023, with Route 8 reaching 4,600 and Route 11 reaching 3,700.'
      ],
      correctAnswer: 0,
      explanation: `"More than the shared recovery" needs the two gains side by side: 1,500 on Route 8 against 500 on Route 11. The option describing Route 8 alone is accurate but cannot separate the shelters from whatever lifted both routes. The option about the 1,100-rider losses shows the routes fell together, and the option giving both 2023 figures shows that both recovered, not that one recovered by more.`
    },
    {
      id: 'advce1-quotes',
      type: 'text' as const,
      content: `### Shape 3: the quotation must show the route

The claim names a route, not just a subject. Underline the restriction, then read each quotation for a violation.

> In the 1924 novel *Salt Margin*, the harbor pilot Tobias Wren is known as the most cautious man on the coast. A student argues that the novel reveals Wren's caution not through anything he says about danger but through small habits he never explains.

**Which quotation from *Salt Margin* most effectively illustrates the student's claim?**

- "Wren told the new hands, as he told everyone, that the bar had drowned better pilots than they would ever be."
- "Before each crossing Wren walked the length of the boat and touched every cleat, and no one had heard him say why."
- "The owners agreed that Wren was the most careful pilot they had ever employed, and they paid him accordingly."
- "On the night of the gale Wren refused to sail, and he gave the harbormaster his reasons at some length."

**Reasoning.** The restriction is "habits he never explains." The second quotation has a repeated act and silence about it. The first is speech about danger. The third is other people's opinion, with no habit shown.

**Trap.** The last quotation. Refusing to sail in a gale is the most cautious act on the list, and a reader matching the subject takes it. But "gave his reasons at some length" breaks the restriction. One phrase is enough to eliminate.

### Example: a claim about an argument

> In a 1903 essay, the schoolteacher Edwin Marsh blamed pupils' poor handwriting on a hurried timetable. Later readers took the essay as an attack on the copybooks then in use. A student contends that Marsh in fact approves of the copybooks and places the fault wholly in the time allowed for practice.

**Which quotation from Marsh's essay most effectively supports the student's contention?**

- "The copybooks now in our schools are a disgrace, and no timetable, however generous, could redeem them."
- "Handwriting in our schools has declined within my own lifetime, and every teacher I know laments it."
- "The models in the copybook are as good as any I have seen; what is wanting is the half hour in which to follow them."
- "A wiser board would revise both the copybook and the timetable, for neither of them is beyond reproach."

**Reasoning.** Two clauses: approves of the copybooks, and blames the time alone. Only the third quotation does both. The first reverses the contention. The second states the problem and names no cause.

**Trap.** The fourth blames the timetable, so it seems to fit, but "both" and "neither of them is beyond reproach" contradict "wholly."

When an item asks for the author's **general claim**, reject a quotation that praises one case. A single example is evidence for the claim, not a statement of it.`
    },
    {
      id: 'advce1-q2',
      type: 'quiz' as const,
      question: `In the novel The Glass Orchard, the aging landowner Mireille insists throughout that she runs the estate exactly as her mother did. A student argues that the novel undercuts this self-description by showing Mireille making substantial changes while narrating them to herself as continuities.

Which quotation from The Glass Orchard most effectively illustrates the student's claim?`,
      options: [
        '"Her mother had kept the ledgers in French, and Mireille, forty years on, kept them in French still, in the same brown ink."',
        '"She sold the west orchard to pay for irrigation and wrote, as her mother would have, that the estate was whole."',
        '"Mireille often said, walking the orchard rows, that the estate would outlast every passing fashion in farming."',
        '"Her neighbors had long since torn out their old hedgerows and replaced them with wire fencing and new machinery."'
      ],
      correctAnswer: 1,
      explanation: `The claim needs a real change and a story of continuity in the same quotation. Selling the west orchard is the change, and writing "that the estate was whole" is the story. The ledgers quotation shows real continuity, which supports Mireille's self-description. The hedgerows quotation shows change made by the neighbors, not by her.`
    },
    {
      id: 'advce1-q6',
      type: 'quiz' as const,
      question: `In an essay on literary translation, Ilse Brandt contends that the quality of a translation depends less on the translator's vocabulary than on the translator's ear for the rhythm of the original. A student wants a quotation in which Brandt states this general claim, not one in which she applies it to a single translation.

Which quotation from Brandt's essay most effectively illustrates the student's aim?`,
      options: [
        '"Give me a translator who hears where a sentence breathes, and I will forgive a dictionary open on every page."',
        '"The new version of the Hartwell letters moves exactly as the original moves; I have read no finer this year."',
        '"A translator must command a vast vocabulary in both languages, for one wrong word can sink a paragraph."',
        '"Translation is the most humbling of the literary arts, and those who practice it seldom receive their due."'
      ],
      correctAnswer: 0,
      explanation: `The claim ranks ear above vocabulary and must be stated in general terms. The quotation about hearing "where a sentence breathes" does both: it prizes the ear and forgives a weak vocabulary, for any translator. The Hartwell quotation praises rhythm, but in one translation, which the student ruled out. The vast-vocabulary quotation reverses the ranking.`
    },
    {
      id: 'advce1-rivals',
      type: 'text' as const,
      content: `### Shape 4: the finding must separate the rivals

Ask of each option: would the rival explanation predict this too? If so, it supports nothing.

> A mountain village's bell foundry closed in the 1780s. Historians have long said that the local copper ore ran out. Halloran argues instead that the last master died without training a successor, so that the skill of casting was lost. A student seeks evidence for Halloran's account specifically.

**Which finding, if true, most directly supports Halloran's argument?**

- The foundry's output fell from about forty bells a year in the 1770s to none by 1790.
- Mines near the village were producing little copper by the end of the 1780s.
- For two years after the master's death, the foundry went on buying copper, and buyers returned its bells as cracked.
- The master was known across the region, and his bells hang in more than thirty churches.

**Reasoning.** The third finding: copper was still arriving, which the ore account cannot explain, and the bells failed, which lost skill predicts. The first restates the decline both accounts explain. The second favors the ore account.

**Trap.** The fourth is about the master, so it feels like Halloran's evidence, but his fame says nothing about why the foundry closed.

### Example: one claim and an accepted fact

> A songbird buries thousands of seeds each autumn and digs up most of them in winter. Researchers propose that the bird finds its stores by remembering the places, not by smelling the seeds. A student wants evidence that the birds rely on memory in particular; that they recover most of their seeds is already accepted.

**Which finding, if true, most directly supports the researchers' proposal?**

- In winter the birds recover about seventy percent of the seeds they buried in autumn.
- Birds dug at their own sites just as often after researchers had removed the seeds as before.
- Birds quickly found strongly scented seeds that researchers had buried at random sites.
- The birds bury more seeds in autumns that are followed by long, cold winters.

**Reasoning and trap.** Memory predicts a return to the place even when nothing there can be smelled: the second finding. The third favors smell. The trap is the first: it is the fact already accepted, and it supports neither side.`
    },
    {
      id: 'advce1-q3',
      type: 'quiz' as const,
      question: `Two explanations compete for the near-disappearance of a native bee from a region's meadows: drift of pesticides from adjacent farmland, or competition from an introduced bee that forages on the same flowers. A student wants a finding that supports the competition explanation specifically, not one that is merely consistent with it.

Which finding, if true, most directly supports the competition explanation?`,
      options: [
        'Native bee counts have declined at more than eighty percent of the monitored meadows over the past fifteen years.',
        'Pesticide residues measured at the meadows fall below the concentrations shown to harm bees in laboratory studies.',
        'The native bee thrives in treated meadows the introduced bee never reached but is scarce in untreated ones it colonized.',
        'The introduced bee\'s population in the region has grown every year since its arrival, and it now visits the same flowers.'
      ],
      correctAnswer: 2,
      explanation: `The treated-versus-colonized finding is a dissociation: pesticide without the competitor brings no decline, and the competitor without pesticide brings one. The low-residue finding weakens the rival account but gives no positive evidence for competition, since a third cause could be at work. The eighty-percent finding restates the decline, and the introduced bee's growth is consistent with either account.`
    },
    {
      id: 'advce1-q7',
      type: 'quiz' as const,
      question: `Historians disagree about a fifteenth-century cookbook manuscript. One view holds that it was a display copy made for a noble library. Tamsin Okoro argues instead that it was used in a working kitchen, basing her argument on the physical state of the book, not on its recipes, since recipes, she notes, show what was written down and not where the book was kept. A student is looking for a finding that fits Okoro's line of argument in particular.

Which finding, if true, most directly supports Okoro's argument?`,
      options: [
        'Most cookbooks that survive from the period show signs of kitchen use, and few of them were made for display.',
        'Its recipes call for cheap, common ingredients and give the brisk instructions that a working cook would need.',
        'Its binding is gilded leather, and its first page carries a coat of arms painted in gold leaf and deep blue.',
        'Its pages for everyday dishes are spotted with grease and scorched at the edges, while its feast pages are clean.'
      ],
      correctAnswer: 3,
      explanation: `Okoro argues from the book's physical state, and grease and scorching on the everyday pages are physical marks of kitchen use. The cheap-ingredients finding points to the same conclusion but through the recipes, the kind of evidence Okoro sets aside. The gilded binding is physical evidence for the display view, and the finding about other cookbooks says nothing about this one.`
    }
  ]
}
