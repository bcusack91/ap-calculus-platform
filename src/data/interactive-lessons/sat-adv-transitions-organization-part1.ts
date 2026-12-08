export const lessonData = {
  topicSlug: 'sat-transitions-organization-advanced',
  sections: [
    {
      id: 'trans-adv-p1-arrow',
      type: 'text' as const,
      content: `# Transitions: The 700-800 Patterns

**Part 1 of 3 — What the Hardest Items Actually Test**

Hard transition items offer four choices, and two of them sound fine. The answer is fixed by how the sentence with the blank relates to the sentence before it. Name that relationship before you read the options.

**Family 1: because or despite.** Try both phrases in the blank. Only one survives.

| The earlier fact… | Transition |
|---|---|
| produced the outcome | **As a result, Consequently, Accordingly,** |
| should have prevented it | **Nevertheless, Even so, Still,** |

### Worked Example: Concession

> The quarry closed in 1962, and its account books were lost in a flood soon afterward. Few of the workers ever wrote down what they did there. ______ historians have assembled a detailed picture of daily work at the site from the photographs one foreman took over three decades.
>
> Which choice completes the text with the most logical transition?
>
> Consequently, · Even so, · For instance, · In short,

**In your own words:** two reasons the record should be thin, then a full record anyway. Despite.

- **Even so,** is correct: the obstacles are granted and the outcome stands.
- **Consequently,** is the planted answer: the right two facts with the arrow reversed. Lost books did not produce a detailed picture. It tempts because the last sentence does read like an outcome.
- **For instance,** and **In short,** fail: the photographs are new information, not a case or a summary of the losses.

### Worked Example: A Result After a Surprise

> The glaze was chosen for the ferry terminal's floor tiles because it does not fade in sunlight. The architects had not considered how it would behave when wet. ______ the floor became so slick in rain that the operator laid rubber matting within a month of opening.
>
> Which choice completes the text with the most logical transition?
>
> Nevertheless, · Likewise, · As a result, · Granted,

**In your own words:** an oversight, then the trouble it caused. Because.

- **As a result,** is correct. A result can also be what people do about a fact: "The pass is closed all winter. **Accordingly,** the team surveys only in summer."
- **Nevertheless,** is the trap. The passage turns sour at "had not considered," so contrast feels right, but that turn lies between sentences 1 and 2. The blank joins sentence 2 to sentence 3, and those agree.

### Three Rules From This Family

- The blank joins its own sentence to the one just before it. A turn earlier in the passage has been spent.
- A sentence that grants a point ("it is true that," "no one disputes that") sets up a concession word. The writer is about to say that the main claim holds anyway.
- Read the rejected arrow aloud. "The books were lost; consequently, the record is detailed" is false on its face, and hearing it settles the item.`
    },
    {
      id: 'trans-adv-p1-q3',
      type: 'quiz' as const,
      question: `The dye used to trace the groundwater is visible under ultraviolet light at concentrations of a few parts per billion. Only a trace of it therefore needs to be injected at the sinkhole. ______ the test can be run without any measurable effect on the spring's chemistry.

Which choice completes the text with the most logical transition?`,
      options: [
        `Even so,`,
        `In particular,`,
        `As a result,`,
        `Meanwhile,`
      ],
      correctAnswer: 2,
      explanation: `Because so little dye is needed, the spring's chemistry is unaffected: the last sentence is the consequence of the one before it, which is "As a result." "Even so" would grant the small dose and then report a problem despite it, but the sentence reports a benefit because of it. "In particular" would narrow the previous claim to one specific case, and "Meanwhile" marks two things happening at once, which drops the causal link.`
    },
    {
      id: 'trans-adv-p1-q1',
      type: 'quiz' as const,
      question: `Skeptics note that the trial enrolled only ninety patients, and small samples do warrant caution. ______ the effect size was large enough that the result would remain statistically significant even if a third of the responders were excluded.

Which choice completes the text with the most logical transition?`,
      options: [
        `Consequently,`,
        `Nevertheless,`,
        `For example,`,
        `In other words,`
      ],
      correctAnswer: 1,
      explanation: `The writer grants the skeptics' point (the sample really is small) and then limits its force: the result holds anyway, which is "Nevertheless." "Consequently" reverses the arrow by claiming the sturdy result follows from the small sample. "For example" would make the effect size a case of small samples warranting caution, and "In other words" would mark a restatement, but the second sentence brings new evidence.`
    },
    {
      id: 'trans-adv-p1-conclude',
      type: 'text' as const,
      content: `### Family 2: Conclusion and Restatement

Here the last sentence reports nothing new in the world. It is the writer reasoning about the facts already given.

| The last sentence… | Transition |
|---|---|
| infers something from the earlier facts taken together | **Thus, Therefore,** |
| says what those facts amount to, adding none | **In other words, That is,** |

If an equals sign could stand between the last sentence and what came before, it is a restatement. If it goes one step beyond the facts to explain them, it is a conclusion.

### Worked Example: A Conclusion From Two Facts

> Two plots of one barley variety at the research station received the same rainfall and the same fertilizer. The plot on the sandy upper field yielded half as much grain as the plot on the clay field below it. ______ the gap in yield seems to reflect soil rather than weather or feeding.
>
> Which choice completes the text with the most logical transition?
>
> However, · For instance, · Similarly, · Therefore,

**In your own words:** same treatment, unequal yields, so the writer names the one thing left.

- **Therefore,** is correct: "seems to reflect" marks an inference from both facts.
- **However,** is the trap. Sentence 2 contrasts with sentence 1, and a reader who feels that contrast carries it into the blank. The last sentence explains the unequal yield. It does not oppose it.
- **For instance,** and **Similarly,** fail: the last sentence is neither one case nor a second finding.

### Worked Example: What the Facts Amount To

> The reservoir's new spillway can lower the water level within hours of a storm warning, and it has worked in every test. It cannot give the valley any storage that the valley does not have. ______ the spillway buys time before a flood rather than preventing one.
>
> Which choice completes the text with the most logical transition?
>
> In other words, · In addition, · Even so, · For instance,

**In your own words:** what it can do, what it cannot, then both in one line. No new fact.

- **In other words,** is correct: "buys time" is sentence 1, and "rather than preventing one" is sentence 2.
- **In addition,** is the trap, because the last sentence sounds like one more point about the spillway. It tells you nothing the first two did not.
- **Even so,** needs an outcome that survives a limit. The last sentence includes the limit.`
    },
    {
      id: 'trans-adv-p1-q4',
      type: 'quiz' as const,
      question: `A bakery's two shops sell the same loaves at the same prices. The shop beside the railway station sells three times as many loaves before 8 a.m. as the shop in the residential quarter does. ______ the morning gap appears to reflect when commuters pass the door rather than any difference in what the shops offer.

Which choice completes the text with the most logical transition?`,
      options: [
        `However,`,
        `For instance,`,
        `Similarly,`,
        `Therefore,`
      ],
      correctAnswer: 3,
      explanation: `With products and prices equal, the writer infers that the difference in morning sales comes from location, and "appears to reflect" marks that inference: "Therefore." "However" carries forward the contrast between the first two sentences, but the last sentence explains the gap and does not oppose it. "For instance" needs one case of a general claim, and "Similarly" needs a second, parallel finding; the passage gives neither.`
    },
    {
      id: 'trans-adv-p1-q5',
      type: 'quiz' as const,
      question: `The vaccine protects nearly everyone who receives it from severe illness, and the protection lasts for years. It does little to stop a vaccinated person from carrying the virus and passing it to others. ______ the vaccine shields the individual without interrupting the chain of transmission.

Which choice completes the text with the most logical transition?`,
      options: [
        `In other words,`,
        `In addition,`,
        `For example,`,
        `Nevertheless,`
      ],
      correctAnswer: 0,
      explanation: `"Shields the individual" repeats the first sentence and "without interrupting the chain of transmission" repeats the second, so the last sentence restates both and adds no fact: "In other words." "In addition" promises a further point, and there is none. "Nevertheless" needs an outcome that holds despite the limit just named, but the last sentence contains that limit, and "For example" would need a single case of a general claim.`
    },
    {
      id: 'trans-adv-p1-same',
      type: 'text' as const,
      content: `### Family 3: Example, Emphasis, Confirmation

Here the last sentence backs up the one before it. Which transition fits depends on what that earlier sentence is.

| Transition | The sentence before it is… |
|---|---|
| **For example,** | a general claim; one case follows |
| **Indeed,** | a fact; a stronger fact follows |
| **In fact,** | a supposition; the reality follows |
| **Sure enough,** | a prediction; its fulfilment follows |

### Two Short Cases

**For example:** "Late starts were common among the county's potters. ______ Ansel Reyes sold his first piece at sixty." One named case of a general claim. "In other words" fails, since one potter is not the whole claim.

**Sure enough:** "The mechanic suspected a corroded connector. ______ the engine started once the connector was replaced." A suspicion, then the result that confirms it. "Even so" fails, since nothing ran against the guess.

### Worked Example: Indeed

> Curators expected the textile exhibition to draw modest crowds in its first month. Tickets for the opening weekend sold out in two days. ______ the museum had to extend its evening hours for the rest of the season to meet demand.
>
> Which choice completes the text with the most logical transition?
>
> Indeed, · Still, · By contrast, · Instead,

**In your own words:** it sold fast, then demand went further still. Same direction, stronger.

- **Indeed,** is correct.
- **Still,** and **By contrast,** are the trap. The surprise (modest crowds expected, a sell-out delivered) lies between sentences 1 and 2. Sentences 2 and 3 agree, so every contrast word is out.
- **Instead,** needs something replaced. Longer hours did not replace the sell-out.

### Worked Example: In Fact

> The composer burned most of her early scores, and no recording of them was ever made. Hearing that music again might seem out of the question. ______ a copyist's duplicate parts for three of the pieces turned up in a regional library in 2011.
>
> Which choice completes the text with the most logical transition?
>
> Similarly, · In fact, · As a result, · For example,

**In your own words:** a supposition ("might seem"), then the reality that overturns it.

- **In fact,** is correct. After "might seem" or "was long assumed," it brings in the reality, doing the work of a "however" that the options often leave out.
- **As a result,** is the trap: sentence 2 sounds like a conclusion, so a reader keeps the chain running. Burned scores do not cause surviving parts.
- **For example,** fails: surviving parts are not a case of music being out of reach.`
    },
    {
      id: 'trans-adv-p1-q6',
      type: 'quiz' as const,
      question: `The town's water bills had been rising for two years with no growth in its population. A hydrologist reviewing the records suspected that the old main under Mill Street was leaking. ______ when crews shut off that section overnight, the system's losses dropped by a third.

Which choice completes the text with the most logical transition?`,
      options: [
        `Sure enough,`,
        `Nevertheless,`,
        `Instead,`,
        `Likewise,`
      ],
      correctAnswer: 0,
      explanation: `The second sentence states a suspicion and the third reports the test that confirms it, which is the job of "Sure enough." "Nevertheless" would mean the losses dropped despite the suspicion, and "Instead" would mean the shut-off replaced something the passage never mentions. "Likewise" needs a second, similar case, but the last sentence is the outcome of the first case.`
    },
    {
      id: 'trans-adv-p1-q7',
      type: 'quiz' as const,
      question: `Because the poet published nothing during the last twenty years of her life, biographers long assumed that she had stopped writing. ______ the notebooks found in her nephew's attic contain more than three hundred poems dated to those two decades.

Which choice completes the text with the most logical transition?`,
      options: [
        `Therefore,`,
        `Similarly,`,
        `For example,`,
        `In fact,`
      ],
      correctAnswer: 3,
      explanation: `The first sentence reports an assumption and the second gives the reality that corrects it, so "In fact" fits. "Therefore" continues the biographers' reasoning, but three hundred poems are the opposite of what that reasoning predicts. "For example" would make the notebooks a case of her having stopped writing, and "Similarly" would need a second assumption of the same kind.`
    },
    {
      id: 'trans-adv-p1-contrast',
      type: 'text' as const,
      content: `### Family 4: Contrast and Time

First ask what the whole passage is doing: comparing two things, or telling events in order?

| The passage… | Transition |
|---|---|
| sets two things side by side, differing on the point at issue | **By contrast,** |
| gives a fact that cuts against the sentence before | **However,** |
| moves through dates to the present | **Today, Now,** |
| lists failed attempts, then the final outcome | **Ultimately, Eventually,** |

### Worked Example: Two Things Side by Side

> Two methods of drying timber remove about the same amount of moisture from a board. Their effects on the wood differ. Air drying takes months, so the board shrinks evenly and stays flat. ______ kiln drying finishes in days, and the outer layers shrink before the core does, which can leave the board cupped.
>
> Which choice completes the text with the most logical transition?
>
> As a result, · Similarly, · By contrast, · Nevertheless,

**In your own words:** method one and its effect, then method two and a different effect.

- **By contrast,** is correct.
- **Similarly,** is the trap. The last two sentences have the same build (method, speed, effect), and matching builds feel like agreement. They are how a writer sets up a contrast, and sentence 2 says the point is the difference.
- **Nevertheless,** and **As a result,** fail: neither method hinders or causes the other.

### Worked Example: A Timeline

> In 1954 the river carried so much factory waste that no fish were recorded in its lower reaches. The city began treating its wastewater in the 1970s. ______ anglers catch more than twenty species there, and otters have returned to the banks.
>
> Which choice completes the text with the most logical transition?
>
> Nevertheless, · Today, · For example, · In other words,

**In your own words:** then, later, and the present state.

- **Today,** is correct: the first two sentences open on dates, so the passage runs on time and the blank is its last stop.
- **Nevertheless,** is the trap. A dead river and a living one do contrast, but they sit in sentences 1 and 3. The blank joins sentence 3 to sentence 2, and treatment is no obstacle to fish.
- A run of failed attempts ends the same way: "They replaced the pump, then resealed the joints. **Ultimately,** the leak proved to come from the tank."`
    },
    {
      id: 'trans-adv-p1-q8',
      type: 'quiz' as const,
      question: `Two species of lizard on the same desert dunes eat the same beetles. They avoid competing by hunting at different hours. The fringe-toed lizard is active at midday, when the sand surface is hottest. ______ the banded gecko emerges only after dusk, once the surface has cooled.

Which choice completes the text with the most logical transition?`,
      options: [
        `Likewise,`,
        `By contrast,`,
        `In other words,`,
        `For instance,`
      ],
      correctAnswer: 1,
      explanation: `The second sentence says the point is the difference in hours, and the last two sentences give one species' hours and then the other's: "By contrast." "Likewise" is drawn by the matching build of the two sentences, but midday and after dusk are the difference itself. "In other words" would mean the gecko sentence repeats the lizard sentence, and "For instance" would make the gecko a case of the lizard's midday habit.`
    },
    {
      id: 'trans-adv-p1-q9',
      type: 'quiz' as const,
      question: `The conservators first blamed the fresco's flaking on humid air and installed dehumidifiers in the chapel. The flaking continued. They next suspected vibration from the road outside and had traffic diverted, with no better result. ______ the cause proved to be salts rising through the wall from a buried drain.

Which choice completes the text with the most logical transition?`,
      options: [
        `Ultimately,`,
        `For instance,`,
        `Meanwhile,`,
        `Likewise,`
      ],
      correctAnswer: 0,
      explanation: `"First" and "next" mark a series of failed attempts, and the last sentence gives the outcome that ends the series: "Ultimately." "Meanwhile" is a time word of the wrong kind, since it places the discovery alongside the attempts and not after them. "For instance" would make the salts a case of the failed fixes, and "Likewise" would make the discovery a third failure.`
    }
  ]
}
