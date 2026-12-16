export const lessonData = {
  topicSlug: 'act-reading-paired-arguments-foundations-act',
  sections: [
    {
      id: 'rpaf1-pairs',
      type: 'text' as const,
      content: `# Paired Passages & Arguments: Foundations

**Part 1 of 2 — Two Passages on One Topic**

Some ACT Reading sets give you two short passages instead of one long one. They are called **Passage A** and **Passage B**. Both are about the same topic, but the two authors may think differently about it.

### Three kinds of questions

- Questions about **Passage A only**.
- Questions about **Passage B only**.
- Questions about **both** passages.

### The plan

1. Read Passage A. Answer the A questions.
2. Read Passage B. Answer the B questions.
3. Write a **position note** for each passage: a few words that say what that author wants. Then answer the questions about both.

### Worked example 1: one passage

> **Passage A:** Our school should keep its library open until 6 p.m. Many students have no quiet place to study at home.
>
> **Passage B:** A later library is a fine idea, but it costs money. The school should first fix the broken computers in the library.

According to Passage B, the school should first:

- keep the library open until 6 p.m.
- fix the library's broken computers
- find quiet places for students at home
- stop spending money on the library

**Step 1.** The stem says Passage B. Look only at B.

**Step 2.** B's last sentence says "fix the broken computers."

**Step 3.** The second choice says the same thing. That is the answer.

Keeping the library open until 6 p.m. is A's idea. A choice from the **wrong passage** is the most common trap.

### Worked example 2: both passages

**Position notes.** A: open the library later. B: fix the computers first.

**"Both authors would most likely agree that..."** The answer must fit A **and** B, so test each choice twice. "A later library would help students": A says so, and B calls it "a fine idea." Both pass.

**"Which concern is raised in B but not in A?"** Sort each detail into **A only**, **B only** or **both**. Money and the computers are B only. Quiet study places are A only.

**"Which question do both passages address?"** Both talk about one question: should the library stay open later?

### How B relates to A

Look for the word **but**. In this pair, B agrees with part of A ("a fine idea") and then wants something else first. So B **agrees in part but prefers another plan**. B does not reject A completely.

### The beginner's trap

A choice can be true of one passage and still be wrong. Always check which passage the stem names, and for "both" questions, find support in each passage.`
    },
    {
      id: 'rpaf1-q1',
      type: 'quiz' as const,
      question: `Passage A: Our town pool closes on Labor Day, but September is often hot. The pool should stay open two more weeks. Families with small children have few other places to cool off, and the lifeguards are already trained.

Passage B: Keeping the pool open in September sounds pleasant. But most of the lifeguards are high school students, and they go back to class in late August. The town would have to hire and train new guards for only two weeks. A cheaper plan is to turn on the splash fountain in the park, which needs no lifeguard.

According to Passage B, most of the pool's lifeguards:`,
      options: [
        `are already trained to work in September`,
        `would like to work for two more weeks`,
        `are students who attend high school`,
        `also watch over the splash fountain`
      ],
      correctAnswer: 2,
      explanation: `Passage B says "most of the lifeguards are high school students." Being already trained is Passage A's point, so that choice comes from the wrong passage. Neither passage says the guards want more work, and B says the fountain needs no lifeguard at all, so "also watch over the splash fountain" is contradicted.`
    },
    {
      id: 'rpaf1-q2',
      type: 'quiz' as const,
      question: `Passage A: Our middle school should plant a vegetable garden behind the gym. Students could learn how plants grow by caring for them, and the vegetables could be served in the cafeteria. Parents have already offered to give seeds and tools.

Passage B: A school garden can teach students a lot about how plants grow. But a garden needs care all summer, when school is closed. Someone must water the beds in July. Without a plan for the summer, the garden will dry up before the vegetables are ready.

Which concern is raised in Passage B but not in Passage A?`,
      options: [
        `Who will water the garden in summer`,
        `How students learn about plants`,
        `Serving vegetables in the cafeteria`,
        `Getting seeds and tools from parents`
      ],
      correctAnswer: 0,
      explanation: `Only Passage B talks about summer, when "someone must water the beds in July." Learning how plants grow appears in both passages, so it is not B only. The cafeteria and the gift of seeds and tools appear only in Passage A, which is the wrong-passage mistake.`
    },
    {
      id: 'rpaf1-q3',
      type: 'quiz' as const,
      question: `Passage A: Every classroom in our school should have a class pet, such as a fish or a hamster. Caring for an animal teaches children to be responsible. Children also love animals, so a pet makes a classroom a happier place.

Passage B: Caring for a pet does teach children to be responsible. But pets get sick, and some children are allergic to fur. Over school breaks, a teacher must take the pet home. A class garden teaches the same lesson with fewer problems.

Both authors would most likely agree that caring for a class pet:`,
      options: [
        `makes every classroom a happier place`,
        `causes trouble for children with allergies`,
        `is harder work than caring for a garden`,
        `teaches children to be responsible`
      ],
      correctAnswer: 3,
      explanation: `Passage A says caring for an animal "teaches children to be responsible," and Passage B agrees: it "does teach children to be responsible." A happier classroom is only in Passage A. Allergies and the comparison with a garden are only in Passage B, so those choices fail the test for A.`
    },
    {
      id: 'rpaf1-q4',
      type: 'quiz' as const,
      question: `Passage A: The city should paint bright crosswalks at every corner near Elm Park. Drivers notice bright stripes from far away, and they slow down for people who are crossing. Two children were nearly hit near the park this spring.

Passage B: Bright crosswalks do help drivers see people who are crossing. But paint fades, and many drivers still speed past. A crossing guard at the busiest corner, during the hours when children walk to school, would do more to keep them safe.

Which choice best describes how Passage B relates to Passage A?`,
      options: [
        `B says the crosswalks would not help at all`,
        `B agrees in part but prefers a different plan`,
        `B adds proof that the paint slows drivers down`,
        `B argues that children should avoid the park`
      ],
      correctAnswer: 1,
      explanation: `Passage B agrees that bright crosswalks "do help drivers see," then says a crossing guard "would do more," so it agrees in part and prefers another plan. Saying the crosswalks would not help at all is contradicted by B's first sentence. B says drivers "still speed past," which is the reverse of proof that paint slows them down.`
    }
  ]
}
