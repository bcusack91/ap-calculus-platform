import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `act-english-adding-deleting-purpose-act`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`An add question has two choices that begin 'Yes' and two that begin 'No.' What do you decide first, and how?`]: {
    question: r`Every winter, the town of Hollis floods its baseball field to make a free skating rink. Volunteers spray thin layers of water each night for a week until the ice is four inches thick. On weekends, as many as three hundred skaters circle the field.

The writer is considering adding the following sentence at the end of the paragraph:

Speed skating first appeared at the Winter Olympics in 1924.

Should the writer make this addition?`,
    options: [
      r`Yes, because it shows how popular skating on the rink has become.`,
      r`Yes, because it explains why the volunteers build the ice in layers.`,
      r`No, because it repeats the detail about how thick the ice must be.`,
      r`No, because it leaves the Hollis rink for skating's Olympic history.`,
    ],
    correctAnswer: 3,
    explanation: r`The paragraph's focus is the homemade rink in Hollis, and an Olympic date is true but about a different subject, so the answer is No. The sentence says nothing about the rink's popularity or about building the ice in layers, so both Yes reasons are false. It mentions no thickness, so it repeats nothing.`,
  },
  [r`You have decided Yes or No on an add question. How do you choose between the two reasons that remain?`]: {
    question: r`Joaquin Reyes runs the cable ferry across the Sable River. Its flat wooden deck holds two cars, and a small engine pulls it along a steel cable stretched from bank to bank.

The writer is considering adding the following sentence at the end of the paragraph:

On a calm day, the trip from one bank to the other takes four minutes.

Should the writer make this addition?`,
    options: [
      r`Yes, because it explains how the engine pulls the deck along the cable.`,
      r`Yes, because it adds a detail about the crossing the ferry makes.`,
      r`No, because it repeats the point that the deck can hold two cars.`,
      r`No, because it turns from the ferry to the weather on the river.`,
    ],
    correctAnswer: 1,
    explanation: r`The paragraph describes how the ferry works, and the length of a crossing adds to that picture, so the answer is Yes. Of the two Yes reasons, only "adds a detail about the crossing" is true of the sentence: it never explains how the engine pulls the deck. It does not repeat the two cars, and "on a calm day" only sets the conditions of the trip rather than turning to the weather.`,
  },
  [r`'Should the sentence be kept or deleted?' What two faults mean it goes, and what two jobs mean it stays?`]: {
    question: r`Since March, the Lisle Community Pool has opened at 5 a.m. so that swimmers can train before work. By 5:15, every lap lane is usually taken.

The writer is considering inserting one of the following sentences between these two. Which one should the writer leave out because it is redundant?`,
    options: [
      r`The pool now opens its doors at five each morning.`,
      r`The early hours were added after a petition drive.`,
      r`The pool's snack bar sells fruit and hot cocoa.`,
      r`Some swimmers arrive before the doors open.`,
    ],
    correctAnswer: 0,
    explanation: r`The first sentence already says the pool opens at 5 a.m., so a sentence saying it opens at five each morning only repeats it. The snack bar sentence should also be left out, but for a different fault: it is off-topic, not redundant. The petition drive and the swimmers who arrive early are new details about the early hours.`,
  },
  [r`What is the deletion test for a bracketed sentence?`]: {
    question: r`[1] Fire lookout Nell Prager spends each summer in a glass-walled cabin on top of Mount Arkin. [2] She keeps a logbook in which she records every lightning strike she sees. [3] By August, the book usually holds more than four hundred entries.

If the writer deleted Sentence 2, what would happen to the paragraph?`,
    options: [
      r`Sentence 1 would no longer say where the lookout cabin stands.`,
      r`Nothing would be missing, since Sentence 2 repeats Sentence 1.`,
      r`Sentence 3 would mention "the book" before any book was introduced.`,
      r`The paragraph would lose its claim that lightning is dangerous.`,
    ],
    correctAnswer: 2,
    explanation: r`Read the paragraph without Sentence 2: Sentence 3 now refers to "the book" and its entries with no book ever introduced, so Sentence 2 must stay. Sentence 1 is untouched by the cut, and Sentence 2 repeats nothing from it. The paragraph never claims lightning is dangerous.`,
  },
  [r`A stem asks 'Should the sentence be deleted?' and the choices begin 'Yes' and 'No.' What does 'Yes' mean here?`]: {
    question: r`The Brandt Planetarium shows its star programs on a dome sixty feet wide. [Because the dome curves overhead, visitors watch from seats that tilt back.] Some first-time guests fall asleep in the reclined seats before the show ends.

Should the writer delete the bracketed sentence?`,
    options: [
      r`Yes, because it shifts the focus from the dome to the seats.`,
      r`Yes, because it repeats the detail about the dome's width.`,
      r`No, because it sets up the seats mentioned in the next sentence.`,
      r`No, because it describes the stars shown during the program.`,
    ],
    correctAnswer: 2,
    explanation: r`The stem asks whether to delete, so No means the sentence stays. It should stay: without it, "the reclined seats" in the last sentence arrive with nothing to explain them. The seats follow from the dome's shape, so the focus has not shifted, the width is not repeated, and no stars are described.`,
  },
  [r`A question asks what the paragraph 'would primarily lose' without a sentence, or what a phrase 'serves to' do. What is the method?`]: {
    question: r`For ninety years, the Tamsin Foundry cast church bells by hand. [Each bell was tuned by shaving metal from its inner wall until it rang the right note.] The foundry closed in 2009, and its last bell hangs in the town hall.

If the writer deleted the bracketed sentence, the paragraph would primarily lose:`,
    options: [
      r`a description of one step in how the bells were made`,
      r`an explanation of why the foundry closed its doors`,
      r`a detail about where the foundry's last bell now hangs`,
      r`evidence that the foundry's bells sold around the world`,
    ],
    correctAnswer: 0,
    explanation: r`In plain words, the sentence tells how each bell was tuned, which is one step in making the bells. The paragraph never says why the foundry closed, and the town hall bell is in the last sentence, which would remain. Nothing in the paragraph mentions sales abroad.`,
  },
  [r`'The red dye is cheap and bright[, but it fades after a few washes].' What job do the bracketed words do?`]: {
    question: r`The new library app lets patrons renew books from their phones[, although it does not yet work on older tablets].

The bracketed clause primarily serves to:`,
    options: [
      r`give an example of something the app lets patrons do`,
      r`explain why the library decided to build the app`,
      r`describe the steps for renewing a book by phone`,
      r`qualify the praise of the app with one drawback`,
    ],
    correctAnswer: 3,
    explanation: r`"Although" introduces a limit: the app is useful, but it fails on older tablets, so the clause qualifies the praise with a drawback. A drawback is not an example of what the app does. The clause gives no reason for building the app and no steps for renewing.`,
  },
  [r`A bracketed phrase follows an unfamiliar word and begins with 'meaning that.' What does it primarily serve to do?`]: {
    question: r`The potter fired the bowls in a kiln.

The writer wants to add a phrase after "kiln" that tells readers who do not know the word what it means. Which choice best accomplishes this?`,
    options: [
      r`, a kiln that she built by herself in 2015`,
      r`, meaning an oven hot enough to harden clay`,
      r`, although it takes a full day to cool down`,
      r`, the same one that her teacher once used`,
    ],
    correctAnswer: 1,
    explanation: r`Only "meaning an oven hot enough to harden clay" says what a kiln is, so it is the definition the writer wants. The phrase about building it in 2015 and the one about her teacher give the kiln's history without saying what it is. The "although" phrase adds a limit, which is a different job from defining.`,
  },
  [r`On a 'would primarily lose' question, a choice is true of the paragraph. Why might it still be wrong?`]: {
    question: r`The Corran Street murals were painted by students from Lakeview High. [Each mural shows a moment from the neighborhood's past, such as the 1938 flood.] Tours of the murals now leave from the library every Sunday.

If the writer deleted the bracketed sentence, the paragraph would primarily lose:`,
    options: [
      r`a detail about who painted the murals`,
      r`a description of what the murals depict`,
      r`information about when the mural tours leave`,
      r`an explanation of why the murals were painted`,
    ],
    correctAnswer: 1,
    explanation: r`The bracketed sentence tells what the murals show, so that is what the paragraph would lose. Who painted them and when the tours leave are true of the paragraph, but they come from the first and last sentences, which stay. The sentence gives no reason for painting the murals, so that choice has the right topic and the wrong job.`,
  },
  [r`'Given that all the choices are true, which one provides the most relevant information at this point?' What do you judge, and where do you look?`]: {
    question: r`The Tilden community fridge stands outside the laundromat on Bay Street. ________ Anyone who needs food may take what they like, no questions asked.

Given that all the choices are true, which sentence placed in the blank provides the most relevant information at this point?`,
    options: [
      r`The laundromat on Bay Street has twenty machines.`,
      r`Bay Street was paved with brick in the 1920s.`,
      r`The fridge hums loudly on hot summer afternoons.`,
      r`Neighbors stock it each day with spare groceries.`,
    ],
    correctAnswer: 3,
    explanation: r`The sentence before introduces the community fridge and the sentence after says anyone may take food from it, so the focus is how the fridge shares food. Only neighbors stocking it with groceries is on that focus. The laundromat and the brick street are facts about the location, and the humming is about the fridge but not about sharing food.`,
  },
  [r`On a most-relevant-information question, all four choices mention the paragraph's subject. How do you break the tie?`]: {
    question: r`The Wren Hill orchard grows apples that few stores carry. ________ These old varieties were nearly lost before the owners began collecting cuttings from abandoned farms in 1990.

Given that all the choices are true, which sentence placed in the blank is most relevant at this point?`,
    options: [
      r`Its rows hold forty kinds of apple first grown in the 1800s.`,
      r`Its farm stand opens on weekends from May through October.`,
      r`Its owners bought the land from a dairy farmer in 1987.`,
      r`Its hillside faces south and catches the afternoon sun.`,
    ],
    correctAnswer: 0,
    explanation: r`All four choices are about the orchard, so that settles nothing. The next sentence begins "These old varieties," and only the choice naming forty kinds of apple from the 1800s gives that phrase something to point to. The farm stand, the land purchase and the sunny hillside are true facts about other sides of the orchard.`,
  },
  [r`A stem asks 'Which choice gives the most specific detail about how the bread is made?' What do you do first?`]: {
    question: r`At the spring concert, the choir sang ________.

Which choice gives the most specific information about what the choir sang?`,
    options: [
      r`songs that brought the whole audience to its feet`,
      r`a wide range of music from many different places`,
      r`two Welsh hymns and a Zulu folk song about rain`,
      r`for nearly two hours without a single break`,
    ],
    correctAnswer: 2,
    explanation: r`The goal words are "most specific" and "what the choir sang," and only the choice naming two Welsh hymns and a Zulu folk song identifies the music. "A wide range of music" is about the right thing but vague. The standing audience is about the reaction, and two hours without a break is about the length of the concert, not what was sung.`,
  },
  [r`On a stated-goal question, what does the most tempting wrong choice usually look like?`]: {
    question: r`The old ferry engine ________ as we left the dock.

Which choice most vividly conveys the sound of the engine?`,
    options: [
      r`coughed and clattered like a can of loose bolts`,
      r`was painted a bright, glossy shade of red`,
      r`had been rebuilt by hand three different times`,
      r`made a loud noise that everyone could hear`,
    ],
    correctAnswer: 0,
    explanation: r`The goal is a vivid picture of the engine's sound, and "coughed and clattered like a can of loose bolts" lets the reader hear it. The glossy red paint is vivid, but about how the engine looks, and three rebuilds are specific, but about its history. "A loud noise" is about the sound but gives no picture.`,
  },
  [r`A stem asks for the choice that best emphasizes 'both the speed and the danger of the river.' How do you pick?`]: {
    question: r`The trail to the falls ________.

The writer wants to emphasize both how steep the trail is and how slippery it is. Which choice best accomplishes this goal?`,
    options: [
      r`climbs so sharply that hikers grab roots to pull up`,
      r`is coated in wet moss that sends boots sliding`,
      r`winds through a quiet forest of hemlock and fern`,
      r`rises sharply over rocks kept slick by the falls' spray`,
    ],
    correctAnswer: 3,
    explanation: r`The goal has two halves, steep and slippery, and only the trail that "rises sharply over rocks kept slick" by spray shows both. The roots choice shows steepness with nothing slippery, and the wet moss choice shows slipperiness on what could be flat ground. The quiet forest shows neither half.`,
  },
  [r`'Suppose the writer's primary purpose had been to [goal]. Would this essay accomplish that purpose?' How do you decide Yes or No?`]: {
    question: r`An essay describes how the writer's cousin restored a 1950s typewriter: cleaning each key, replacing the ribbon, and typing a first letter on it to their grandmother.

Suppose the writer's primary purpose had been to persuade readers that typewriters are better than computers for writing. Would this essay accomplish that purpose?`,
    options: [
      r`Yes, because it shows the cousin typing a letter on the restored machine.`,
      r`No, because it describes one restoration and makes no case for typewriters.`,
      r`Yes, because it explains each step the cousin took to restore the machine.`,
      r`No, because it never says which brand of typewriter the cousin restored.`,
    ],
    correctAnswer: 1,
    explanation: r`In one line, the essay describes a restoration, while the goal is to argue that typewriters beat computers: a different kind of writing, so No. Both Yes reasons are true of the essay but make no argument. The brand of the typewriter has nothing to do with the goal.`,
  },
  [r`On a 'Would this essay accomplish that purpose?' question, a 'Yes' reason is true of the essay. Is that enough?`]: {
    question: r`An essay traces how the town of Rook Falls changed after its paper mill closed in 1994: shops on Main Street emptied, and then a kayak outfitter and two cafes opened as visitors came for the river. The essay also notes that the mill's old smokestack still stands.

Suppose the writer's primary purpose had been to show how a town recovered from the loss of its main employer. Would this essay accomplish that purpose?`,
    options: [
      r`Yes, because it notes that the mill's old smokestack still stands today.`,
      r`No, because it never says how many workers lost jobs when the mill closed.`,
      r`Yes, because it shows new businesses filling the town after the mill closed.`,
      r`No, because it covers a single town rather than towns across the country.`,
    ],
    correctAnswer: 2,
    explanation: r`The essay follows one town from its mill's closing to new businesses, which matches the goal, so the answer is Yes. The smokestack is true of the essay but says nothing about recovery, so that Yes reason fails to connect the essay to the goal. The goal never asks for job counts, and it names "a town," so one town is the right scope.`,
  },
}
