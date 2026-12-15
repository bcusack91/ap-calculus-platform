import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-central-ideas-details-core-skills`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * All concept cards: 2 more each. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`What does a central idea question ask for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Marcus used to skip breakfast and feel tired by ten o'clock. In March he started eating oatmeal before school. Since then he has stayed awake in his morning classes, and his grades have gone up.

A student says the central idea is "Marcus used to skip breakfast." Why is this answer not good enough?`,
        options: [
          r`It leaves out how Marcus's mornings changed.`,
          r`It says something the passage never states.`,
          r`It flips what the passage says about him.`,
          r`It covers more than the passage does.`,
        ],
        correctAnswer: 0,
        explanation: r`A central idea must cover the whole passage, and most of this one is about the change: he starts eating breakfast and does better. The student's answer stops at the first sentence. The passage does state that he skipped breakfast, so the answer is neither made up nor flipped. It covers too little, not too much.`,
      },
      {
        question: r`Hermit crabs do not grow their own large shells. They move into empty shells left behind by sea snails. As a crab gets bigger, its shell becomes tight, so it must find a larger one and move again.

Which title fits the whole passage best?`,
        options: [
          r`Why Sea Snails Leave Empty Shells Behind`,
          r`What Hermit Crabs Eat as They Get Bigger`,
          r`How Hermit Crabs Grow Their Own Big Shells`,
          r`How Hermit Crabs Find and Change Their Homes`,
        ],
        correctAnswer: 3,
        explanation: r`A good title works like a central idea: it covers every sentence. Here each sentence is about a crab getting a shell or trading it for a larger one. The passage never explains why snails leave shells or what crabs eat, and it says crabs do not grow their own large shells, so that title is backwards.`,
      },
    ],
  },
  [r`What does a detail question ask for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ms. Ortiz walks three dogs each day. Biscuit goes out at 7 a.m., Pepper at noon, and Duke at 5 p.m. Duke's walk is the longest because he is still a puppy with lots of energy.

According to the passage, why is Duke's walk the longest?`,
        options: [
          r`He is the biggest of the three dogs.`,
          r`He is a young dog with lots of energy.`,
          r`He is the last of the three to go out.`,
          r`He is the only one who likes to walk.`,
        ],
        correctAnswer: 1,
        explanation: r`Find the line about the longest walk: it is the longest "because he is still a puppy with lots of energy." Duke does go out last, but the passage does not give that as the reason. His size and what the dogs like are never mentioned.`,
      },
      {
        question: r`The Mill Road bridge was built in 1931. Last fall, a worker found a crack in one beam. Crews closed the road and fixed the beam in nine days. About 400 cars now cross the bridge each day.

A question asks, "According to the passage, how long did the repair take?" Which sentence should a student go back to?`,
        options: [
          r`The one about when it was built`,
          r`The one about finding the crack`,
          r`The one about crews closing the road`,
          r`The one about the cars each day`,
        ],
        correctAnswer: 2,
        explanation: r`A detail question is answered by finding the right line. The sentence that begins "Crews closed the road" also says the beam was fixed "in nine days." The other sentences give a year, the crack, and a number of cars, and none of them says how long the repair took.`,
      },
    ],
  },
  [r`How do you tell a central idea question from a detail question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After reading a passage about whales, Lena sees this question: "According to the text, how long can this whale hold its breath?"

What should Lena do to answer it?`,
        options: [
          r`Pick the choice that covers every sentence.`,
          r`Sum up the whole passage in her own words.`,
          r`Choose a time that fits what she has heard.`,
          r`Go back and find the line that gives the time.`,
        ],
        correctAnswer: 3,
        explanation: r`"According to the text" plus a fact means this is a detail question, so she should find the line with the time. Summing up the passage or looking for a choice that covers every sentence is the plan for a main idea question. What she has heard elsewhere does not count.`,
      },
      {
        question: r`Rosa's bakery was losing money. She began selling bread at the train station each morning, and 200 people now stop by every day. The bakery is doing well again.

One question about this passage has the answer "Selling at the station saved Rosa's bakery." Which question was it?`,
        options: [
          r`Which choice best states the central idea of the text?`,
          r`According to the text, how many people stop by daily?`,
          r`According to the text, where does Rosa sell her bread?`,
          r`According to the text, when does Rosa sell her bread?`,
        ],
        correctAnswer: 0,
        explanation: r`The answer joins the bakery's trouble, the new plan and the good result, so it belongs to a central idea question. The other three questions each ask for one fact. Their answers would be "200," "at the train station," and "each morning."`,
      },
    ],
  },
  [r`What is the "too small" wrong answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Ants often walk in a line. The first ant leaves a scent on the ground when it finds food. Other ants follow the scent, and each one makes it stronger.

A student picks "The first ant leaves a scent on the ground" as the central idea. What is wrong with this choice?`,
        options: [
          r`It is not mentioned in the passage.`,
          r`It says the opposite of the passage.`,
          r`It is true but covers just one sentence.`,
          r`It is true but covers too many ideas.`,
        ],
        correctAnswer: 2,
        explanation: r`The choice comes straight from the second sentence, so it is true and it is in the text. It is too small because it leaves out the line of ants and how the others follow the scent and make it stronger. It does not flip anything, and it covers too little, not too much.`,
      },
      {
        question: r`The new Westside pool has a shallow splash area for little kids. Swimmers can train in six long lanes. Adults who work late can come too, since the pool is open until nine.

A student writes this central idea: "The pool is open until nine." Which change would fix it?`,
        options: [
          r`Say what time the pool opens in the morning.`,
          r`Say that the pool works for many kinds of people.`,
          r`Say how many lanes there are for the swimmers.`,
          r`Say that the pool is meant for little kids only.`,
        ],
        correctAnswer: 1,
        explanation: r`The student's answer is too small because it matches one part of the last sentence. The passage covers little kids, swimmers and adults who work late, so the fix is to say the pool works for many kinds of people. An opening time is not in the passage, the number of lanes is one more small detail, and "little kids only" goes against the passage.`,
      },
    ],
  },
  [r`What are the three common wrong-answer shapes on these questions?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Owls hunt at night. Their soft feathers let them fly almost without a sound, so mice do not hear them coming. Many owls catch several mice before the sun comes up.

Which choice is wrong because the text never talks about that subject?`,
        options: [
          r`Owls are hard for a mouse to hear.`,
          r`Owls lay their eggs inside old barns.`,
          r`Owls make a loud noise as they fly.`,
          r`Owls do their hunting after dark.`,
        ],
        correctAnswer: 1,
        explanation: r`The passage never mentions eggs or barns, so that choice is not in the text. Being hard to hear and hunting after dark are both stated. The choice about a loud noise is about something the passage does discuss, but it says the opposite, so its problem is being backwards.`,
      },
      {
        question: r`A new bus route cut Tom's trip to work from an hour to twenty minutes. He now sleeps later and gets home in time for dinner. He says he feels like a new person.

On a main idea question, Ava crosses out one choice as too small, one as not in the text, and one as backwards. Which choice does she keep?`,
        options: [
          r`Tom gets home from work in time for dinner.`,
          r`Tom has become friends with the bus driver.`,
          r`The new route made Tom's trip to work longer.`,
          r`The new route made Tom's daily life better.`,
        ],
        correctAnswer: 3,
        explanation: r`"The new route made Tom's daily life better" covers the shorter trip, the extra sleep, the dinners and how he feels. Getting home for dinner is one detail, so it is too small. The driver is never mentioned, and the trip got shorter, so "longer" is backwards.`,
      },
    ],
  },
  [r`Where in a short passage is the main idea usually stated?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Dev forgot his lines twice. His hat fell off during the big song. A door on the set got stuck, so he had to climb through a window. Even with all these problems, Dev's show was a hit.

What does the last sentence do in this passage?`,
        options: [
          r`It states the main idea of the passage.`,
          r`It gives one more problem in the show.`,
          r`It repeats what the first sentence says.`,
          r`It moves on to a subject that is new.`,
        ],
        correctAnswer: 0,
        explanation: r`The last sentence pulls everything together: there were many problems, and the show still went well. Main ideas often sit in the first or last sentence. It does not add a new problem or repeat the forgotten lines, and it is still about Dev's show.`,
      },
      {
        question: r`Nadia is looking for the main idea of a five-sentence passage. She checks the first sentence, but it only says, "It was raining on Monday."

Main ideas in short passages tend to sit in certain places. Where should she check next?`,
        options: [
          r`The second sentence`,
          r`The middle sentence`,
          r`The last sentence`,
          r`The longest sentence`,
        ],
        correctAnswer: 2,
        explanation: r`The main idea is usually in the first or last sentence. The first one only sets the scene here, so the last sentence is the next best place to look. The second and middle sentences usually hold support, and the length of a sentence tells her nothing about its job.`,
      },
    ],
  },
  [r`What if the passage says something different from what you already know about the topic?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Bananas from the Soto farm are picked while they are still green. They ride in cool trucks for four days. They turn yellow after they reach the store.

Mia has learned that bananas are a healthy snack, so she picks a choice that says this. Why is her choice wrong?`,
        options: [
          r`It gives a fact about bananas that is false.`,
          r`It matches only one sentence in the passage.`,
          r`It says the reverse of what the passage says.`,
          r`The passage never says it, even if it is true.`,
        ],
        correctAnswer: 3,
        explanation: r`Answers must come from what is written, and this passage is about picking, shipping and ripening. Health never comes up, so a true fact from class is still wrong here. The fact is not false, it matches none of the sentences, and it does not flip anything the passage says.`,
      },
      {
        question: r`A passage says that evening practice helped one team run faster. A question asks, "According to the passage, when did practice help the team?"

Which student is answering the right way?`,
        options: [
          r`Raj picks morning, since his own team does.`,
          r`Ana picks evening, since the passage says so.`,
          r`Kim picks morning, since a video said so.`,
          r`Leo picks noon, since he likes to run then.`,
        ],
        correctAnswer: 1,
        explanation: r`Ana uses what is written: the passage says evening practice helped. Raj uses his own team, Kim uses a video, and Leo uses what he likes. None of those is in the passage, so none of them can decide the answer.`,
      },
    ],
  },
  [r`What should you do before looking at the choices on a central idea question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Tia reads a passage and tells herself, "Small parks help people feel calmer." Then she looks at the choices.

Which choice is closest to what she said?`,
        options: [
          r`Very large parks cost cities a lot of money.`,
          r`Small parks can make a busy street noisier.`,
          r`Time in a little park can lower people's stress.`,
          r`People feel calmer when they get more sleep.`,
        ],
        correctAnswer: 2,
        explanation: r`After you say the point in your own words, pick the choice that means the same thing. "A little park" matches "small parks," and "lower people's stress" matches "feel calmer." The other choices share a word or two with Tia's sentence but are about cost, noise or sleep.`,
      },
      {
        question: r`Luis has just read a short passage, and the question asks for its main idea. He is about to start reading the four choices.

What should he do first?`,
        options: [
          r`Say the passage's point in his own words.`,
          r`Learn every number in the passage by heart.`,
          r`Pick the choice that sounds the smartest.`,
          r`Cross out the two choices that are longest.`,
        ],
        correctAnswer: 0,
        explanation: r`If Luis says the point himself first, he knows what he is looking for and is harder to fool. Numbers are details, not the main idea. Picking what sounds smart or judging choices by length skips the passage, which is the only thing that can show which choice is right.`,
      },
    ],
  },
}
