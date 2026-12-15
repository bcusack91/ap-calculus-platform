import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-command-evidence-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * All concept cards: 2 more each. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What does it mean for evidence to be "relevant"?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Jo claims that the soup at the Blue Cafe is healthier than the soup at the Red Cafe. As evidence, she points out that the Blue Cafe opened in 1950. Her date is correct.

Why does her evidence not help?`,
        options: [
          r`It is about the Red Cafe, not the Blue Cafe.`,
          r`It is a false fact, so it cannot be used here.`,
          r`It is an old fact, and only new facts count.`,
          r`It is about the cafe's age, not healthy soup.`,
        ],
        correctAnswer: 3,
        explanation: r`Evidence must be about the same thing as the claim. Jo's claim is about healthy soup, and an opening date says nothing about that. The date is true and it is about the Blue Cafe, so those are not the problem. Facts do not stop counting because they are old.`,
      },
      {
        question: r`A student has this fact: "In a test, drivers saw bikes with the new light from twice as far away."

The fact is relevant to which claim?`,
        options: [
          r`The new light makes it safer to ride at night.`,
          r`The new light costs less than the other lights.`,
          r`The new light is easy to put on an old bike.`,
          r`The new light lasts longer than other lights.`,
        ],
        correctAnswer: 0,
        explanation: r`The fact is about how well drivers can see a bike, and being seen is part of riding safely at night. The other claims are about cost, how easy the light is to put on and how long it lasts. A test of how far away drivers see a bike does not speak to any of those.`,
      },
    ],
  },
  [r`What is the first step when you see "Which choice best supports the claim?"`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student has underlined this claim: "Shorter meetings give workers more time for their projects." He has not read the choices yet.

What should he ask himself next?`,
        options: [
          r`Which choice uses the most difficult words?`,
          r`What would show that workers gained time?`,
          r`How long have the workers had these jobs?`,
          r`Do I like going to long meetings myself?`,
        ],
        correctAnswer: 1,
        explanation: r`After finding the claim, ask what you would need to see to believe it. Here that would be something showing workers got more time for projects. Hard words do not make good support, the workers' years on the job are off the subject, and his own feelings about meetings are not evidence.`,
      },
      {
        question: r`A passage claims that some whales use songs to find each other. Rae goes straight to the choices and picks "Whales can weigh more than a bus" because it is a fun fact.

Which step did Rae skip?`,
        options: [
          r`choosing the fact that was the most fun`,
          r`reading the choices from top to bottom`,
          r`checking how much a bus usually weighs`,
          r`finding the claim she needed to support`,
        ],
        correctAnswer: 3,
        explanation: r`Rae never stopped to see what had to be supported: that whales use songs to find each other. If she had, she would have known that a fact about weight could not help. Picking the fun fact is what she did do, and the order of the choices and the weight of a bus do not matter.`,
      },
    ],
  },
  [r`What kinds of evidence are considered strong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student claims that Nora, a character in a story, is generous.

Which piece of evidence from the story is the strongest?`,
        options: [
          r`Nora has a nice smile and lives near a park.`,
          r`Nora seems like someone who would be nice.`,
          r`Nora gives her only coat to a cold stranger.`,
          r`Nora gives readers a warm feeling inside.`,
        ],
        correctAnswer: 2,
        explanation: r`For a story, strong evidence is a specific action or quote from the text. Giving away her only coat is an action that shows she is generous. A smile and a home near a park do not show giving, and what she "seems like" or how readers feel is only an opinion.`,
      },
      {
        question: r`A science class claims that salt water freezes at a lower temperature than plain water.

Which plan would give the strongest evidence?`,
        options: [
          r`Ask one student which kind of water looks colder.`,
          r`Freeze both kinds and write down each temperature.`,
          r`Tell the class how it feels to hold a piece of ice.`,
          r`Say that most people would agree with the claim.`,
        ],
        correctAnswer: 1,
        explanation: r`Measured temperatures from a test are strong evidence, because another person could do the test again and check them. One student's guess, the feeling of holding ice and what people would agree with are not measurements. They do not show when either kind of water freezes.`,
      },
    ],
  },
  [r`What kinds of evidence are considered weak?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Dan claims that a certain tea keeps people from catching colds. His evidence is that his uncle drinks it and has not had a cold this year.

Why is Dan's evidence weak?`,
        options: [
          r`It is only one person's story.`,
          r`It is about the wrong kind of tea.`,
          r`It argues against Dan's claim.`,
          r`It has too many numbers in it.`,
        ],
        correctAnswer: 0,
        explanation: r`One uncle's good year does not show what the tea does for people in general. He may just have been lucky. The evidence is about the same tea and it leans toward Dan's claim, so it is not off topic or backwards, and it has no numbers at all.`,
      },
      {
        question: r`A poster says the animal shelter needs a bigger building.

Which line on the poster only plays on people's feelings and gives no fact?`,
        options: [
          r`The shelter has 40 cages for its 65 animals.`,
          r`The shelter turned away 120 animals last year.`,
          r`Picture their sad little eyes looking up at you!`,
          r`Two dogs now share each cage in the back room.`,
        ],
        correctAnswer: 2,
        explanation: r`The line about sad little eyes tries to make you feel something, but there is nothing in it to check. The other three lines give facts about cages, animals turned away and dogs sharing space. Those facts could be checked, and they show that the building is too small.`,
      },
    ],
  },
  [r`What should you read first when a question includes a graph or table?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A question asks how many books students borrowed in 2024. Ivan sees a bar graph and uses the tallest bar. Then he reads the title: "Books Borrowed in 2019."

What went wrong?`,
        options: [
          r`The tallest bar is always a wrong answer.`,
          r`The graph is about books, not students.`,
          r`The question needed a table, not a graph.`,
          r`The graph is about a different year.`,
        ],
        correctAnswer: 3,
        explanation: r`The title says the graph shows 2019, so it cannot answer a question about 2024. Ivan would have seen this if he had read the title first. The tallest bar is sometimes the right one, and a graph of books borrowed is on the right subject. The type of chart is not the problem.`,
      },
      {
        question: r`A graph has "Hours of practice" along the bottom and "Free throws made" up the side. One dot is at 5 along the bottom and 14 up the side.

What does the dot show?`,
        options: [
          r`5 hours of practice and 14 free throws made`,
          r`14 hours of practice and 5 free throws made`,
          r`5 free throws made and 14 free throws missed`,
          r`5 players who each made 14 of their free throws`,
        ],
        correctAnswer: 0,
        explanation: r`The labels tell you what each number means. The bottom is hours of practice, so 5 is hours, and the side is free throws made, so 14 is free throws. "14 hours of practice" mixes up the two labels. Missed shots and the number of players are not on the graph at all.`,
      },
    ],
  },
  [r`What is a counterexample?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A store owner claims that playing loud music brings in more shoppers.

Which finding would weaken this claim?`,
        options: [
          r`More people came in on loud music days.`,
          r`Fewer people came in on loud music days.`,
          r`The owner picks new songs every morning.`,
          r`The speakers in the store are quite new.`,
        ],
        correctAnswer: 1,
        explanation: r`To weaken a claim, find a fact that works against it. Fewer shoppers on loud music days is the opposite of what the owner says should happen. More shoppers on those days would support the claim. Who picks the songs and the age of the speakers have nothing to do with how many people come in.`,
      },
      {
        question: r`Here is a fact: "Penguins are birds, but they cannot fly."

The fact is a counterexample to which claim?`,
        options: [
          r`Some birds are able to swim.`,
          r`Some birds are not able to fly.`,
          r`All penguins are kinds of birds.`,
          r`All birds are able to fly.`,
        ],
        correctAnswer: 3,
        explanation: r`Penguins are birds that cannot fly, so the claim that all birds can fly must be false. The fact agrees with the claim that some birds cannot fly and with the claim that penguins are birds. It says nothing about swimming, so it does not work against that claim.`,
      },
    ],
  },
  [r`What are the three common wrong-answer shapes on evidence questions?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Claim: A new kind of paint keeps houses cooler in the summer.

Which choice fails to support the claim because it is off topic?`,
        options: [
          r`Houses with the paint were five degrees cooler.`,
          r`Houses with the paint were hotter than others.`,
          r`The new paint is sold in more than thirty colors.`,
          r`The new paint seems to do something for houses.`,
        ],
        correctAnswer: 2,
        explanation: r`The number of colors has nothing to do with how cool a house stays, so it is off topic. Houses being five degrees cooler does support the claim. Houses being hotter is about heat, but it goes against the claim, and "does something for houses" is too vague.`,
      },
      {
        question: r`Claim: A tutoring program raised math scores at Hill School.

Which choice fails to support the claim because it is too vague?`,
        options: [
          r`Math scores rose 12 points after it started.`,
          r`The program made some kind of difference there.`,
          r`Math scores fell 12 points after it started.`,
          r`The art room at the school got new paint.`,
        ],
        correctAnswer: 1,
        explanation: r`"Some kind of difference" does not say what changed or whether it was good, so it is too vague. A 12-point rise is clear support. A 12-point drop is clear too, but it is backwards, and paint in the art room is off topic.`,
      },
    ],
  },
  [r`What is a claim, and what is evidence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Night Owl Books is the best place in town to study. It has 30 desks, and it stays open until midnight.

Which choice is the evidence the writer gives?`,
        options: [
          r`It has 30 desks and is open until midnight.`,
          r`It is the best place in town for studying.`,
          r`It has free coffee for all of its customers.`,
          r`It is a much nicer place than the library.`,
        ],
        correctAnswer: 0,
        explanation: r`The evidence is the facts that back up the claim: 30 desks and late hours. "The best place in town" is the claim itself, the thing the writer needs to back up. The passage never mentions free coffee or the library.`,
      },
      {
        question: r`Sentence 1: "Skateboarding is good exercise."
Sentence 2: "In a class test, students' hearts beat as fast while skateboarding as they did while jogging."

Which choice labels the two sentences correctly?`,
        options: [
          r`The second is a claim, and the first backs it up.`,
          r`Both are claims, and there is no evidence here.`,
          r`The first is a claim, and the second backs it up.`,
          r`Both are evidence for a claim about jogging shoes.`,
        ],
        correctAnswer: 2,
        explanation: r`"Skateboarding is good exercise" is something someone says is true, so it is the claim. The result of the class test is a fact that backs it up, so it is the evidence. The first sentence has no fact that could back up the second, and jogging shoes never come up.`,
      },
    ],
  },
}
