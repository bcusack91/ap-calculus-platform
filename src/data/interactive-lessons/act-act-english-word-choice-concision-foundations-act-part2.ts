export const lessonData = {
  topicSlug: 'act-english-word-choice-concision-foundations-act',
  sections: [
    {
      id: 'ewcf2-teach',
      type: 'text' as const,
      content: `# Word Choice & Concision: Foundations

**Part 2 of 2 — The Right Word and the Right Tone**

Sometimes all four choices are about the same length, so length cannot decide. You have to know which word fits.

### Fewer or less

- **Fewer** is for things you can count one by one: *fewer chairs, fewer people*.
- **Less** is for things you cannot count: *less water, less noise*.

Test: can you put a number in front? *Three chairs* works, so it is *fewer chairs*. *Three waters* does not, so it is *less water*. The same test picks **number** (counted) or **amount** (not counted).

### Than or then

- **Than** compares two things: *taller than Sam*.
- **Then** tells time or what comes next: *We ate, then we left.*

**Worked example 1.** *Our new apartment has [less windows then] our old one.*

- NO CHANGE
- fewer windows then
- less windows than
- fewer windows than

**Step 1.** Can you count windows? Yes, so the word is *fewer*.

**Step 2.** Is the sentence comparing two apartments? Yes, so the word is *than*.

**Step 3.** Only one choice fixes both words: **fewer windows than**.

### Word pairs that always go together

Some words always take the same small word after them, like *interested **in***, *aware **of***, *proud **of***, *rely **on***, *different **from***. No rule explains these. Read each choice in the sentence and pick the one that sounds like standard English.

### Precise words

Vague words such as *did, got, made, stuff* and *a lot* tell the reader almost nothing. When one choice names the exact action, pick it. Look for a clue in the rest of the sentence.

**Worked example 2.** *The strong wind [got] the sailboat across the bay in under an hour.*

- NO CHANGE
- did
- carried
- handled

**Step 1.** Find the clue: the wind moves the boat *across the bay*.

**Step 2.** Test each word. *Got* and *did* are vague. *Handled* sounds like a person steering.

**Step 3.** The wind moves the boat from one side to the other, so the answer is **carried**.

### Tone: sound like the passage

**Tone** is the way a passage sounds. Most ACT passages sound calm and clear, like a good newspaper. A tone stem asks, "Which choice best maintains the tone of the passage?" Slang such as *super, awesome, a ton, gonna* or *freaked out* does not fit a calm passage. Pick the plain, clear choice.

### The beginner's trap

Do not pick a word because it sounds fancy. A plain word that fits exactly beats a big word that almost fits. And for *fewer* and *less*, use the counting test, not your ear.`,
    },
    {
      id: 'ewcf2-q1',
      type: 'quiz' as const,
      question: `The express lane at the grocery store is only for shoppers buying [less then] ten items.

Which choice is correct?`,
      options: [`NO CHANGE`, `fewer than`, `less than`, `fewer then`],
      correctAnswer: 1,
      explanation: `Items can be counted one by one, so the word is "fewer," and the sentence compares an amount to ten, so it needs "than." The original gets both words wrong. "Less than" fixes only the comparison word, and "fewer then" fixes only the counting word.`,
    },
    {
      id: 'ewcf2-q2',
      type: 'quiz' as const,
      question: `The animal shelter relies [on] volunteers to walk the dogs every afternoon.

Which choice is correct?`,
      options: [`NO CHANGE`, `at`, `for`, `to`],
      correctAnswer: 0,
      explanation: `The verb "relies" always takes "on": people rely on someone or something. "Relies at," "relies for" and "relies to" are not standard English. The original is already correct, so NO CHANGE is right.`,
    },
    {
      id: 'ewcf2-q3',
      type: 'quiz' as const,
      question: `Before adding them to the soup, the cook [did] the carrots into thin round coins.

Which choice is most precise?`,
      options: [`NO CHANGE`, `worked`, `sliced`, `changed`],
      correctAnswer: 2,
      explanation: `The clue is "into thin round coins," which describes cutting with a knife, so "sliced" names the exact action. "Did" and "worked" are vague and could mean almost anything. "Changed" is also vague, because it does not say how the carrots changed.`,
    },
    {
      id: 'ewcf2-q4',
      type: 'quiz' as const,
      question: `The town council voted to repair the old stone bridge on Mill Street. Members agreed that the work [is gonna cost a ton] but said the bridge is worth saving.

Which choice best maintains the tone of the passage?`,
      options: [`NO CHANGE`, `will cost a bundle`, `is going to be super pricey`, `will be expensive`],
      correctAnswer: 3,
      explanation: `The passage reports a council vote in a calm, clear voice, and "will be expensive" matches it. "Is gonna cost a ton" and "is going to be super pricey" are slang. "Will cost a bundle" is also too casual for a news-style passage.`,
    },
  ],
}
