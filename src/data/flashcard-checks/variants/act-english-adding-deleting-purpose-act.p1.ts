import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-english-adding-deleting-purpose-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`An add question has two choices that begin 'Yes' and two that begin 'No.' What do you decide first, and how?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A paragraph explains how the town of Garrow trains its volunteer firefighters: twelve weeks of evening classes, then drills at an old barn. The writer considers adding this sentence: "Garrow's fire station was built of red brick in 1931." Which line of reasoning about the addition is correct?`,
        options: [
          r`Leave it out: the station's history is not the paragraph's focus, training.`,
          r`Add it: the fact is true and tells readers more about the fire station.`,
          r`Add it: any detail about firefighting supports a paragraph on firefighters.`,
          r`Leave it out: the paragraph has already said when the station was built.`,
        ],
        correctAnswer: 0,
        explanation: r`The focus is how Garrow trains its volunteers, and the building date of the station is about something else, so the sentence stays out. Being true does not earn a place, and a loose link to firefighting is not the same as supporting the focus. The paragraph never gave the station's date, so it is not being repeated.`,
      },
      {
        question: r`The Kell Island post office delivers mail by boat. Each morning a carrier loads the day's letters into a small skiff and stops at the island's six docks.

The writer is considering adding the following sentence at the end of the paragraph:

When ice closes the harbor in winter, the carrier makes the rounds on skis.

Should the writer make this addition?`,
        options: [
          r`No, because it moves the focus from mail delivery to winter sports.`,
          r`No, because it repeats how the carrier stops at each of the docks.`,
          r`Yes, because it shows how the mail still arrives when boats cannot.`,
          r`Yes, because it explains why the island has exactly six docks.`,
        ],
        correctAnswer: 2,
        explanation: r`The paragraph's focus is how the island's mail is delivered, and the skis show how delivery goes on when the boat cannot run, so the answer is Yes. The skis are a way to carry mail, not a sport, and no dock route is repeated. The sentence gives no reason for the number of docks.`,
      },
    ],
  },
  [r`You have decided Yes or No on an add question. How do you choose between the two reasons that remain?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Weaver Hana Ito dyes her wool with plants from her own fields: onion skins for gold, walnut hulls for brown, and madder root for red.

The writer is considering adding the following sentence at the end of the paragraph:

Her brother runs a bicycle shop in the next town.

Should the writer make this addition?`,
        options: [
          r`Yes, because it names one more color that Ito makes from plants.`,
          r`No, because it repeats the list of plants that Ito uses for dye.`,
          r`Yes, because it explains how Ito carries her plants to the loom.`,
          r`No, because it shifts from Ito's dyes to her brother's business.`,
        ],
        correctAnswer: 3,
        explanation: r`The paragraph is about Ito's plant dyes and the bicycle shop is not, so the answer is No. Of the two No reasons, "repeats the list of plants" is false: the sentence names no plants at all. Both Yes reasons describe a sentence about colors or carrying plants, which is not the sentence offered.`,
      },
      {
        question: r`The Avery Street bakery opens at 4 a.m., and its ovens hold sixty loaves at a time. A writer considers adding this sentence: "By 7 a.m., all sixty loaves of the first batch are usually sold."

Which statement about the proposed sentence is NOT true?`,
        options: [
          r`It refers back to the sixty loaves the ovens hold.`,
          r`It tells how much the bakery charges for a loaf.`,
          r`It gives a time of day, as the first sentence does.`,
          r`It tells how quickly the first batch sells out.`,
        ],
        correctAnswer: 1,
        explanation: r`Checking each claim against the sentence itself, it mentions no price at all, so the claim about what a loaf costs is false. It does refer back to the sixty loaves, it does give a time of day (7 a.m.), and it does say how fast the first batch sells. A reason built on the price would describe a sentence that is not there.`,
      },
    ],
  },
  [r`'Should the sentence be kept or deleted?' What two faults mean it goes, and what two jobs mean it stays?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Many English words were borrowed from other languages. [The word "ketchup," for instance, probably comes from the name of a fish sauce used in southern China.] Borrowed words often change their spelling as they settle into English.

The writer is considering deleting the bracketed sentence. Should the sentence be kept or deleted?`,
        options: [
          r`Deleted, because it shifts the focus from words to cooking.`,
          r`Deleted, because it repeats the claim in the first sentence.`,
          r`Kept, because it gives an example of a borrowed word.`,
          r`Kept, because it explains how borrowed words change spelling.`,
        ],
        correctAnswer: 2,
        explanation: r`The first sentence claims that English borrows words, and "ketchup" is an example of one, so the sentence is kept. The sauce is mentioned only to trace the word, so the focus stays on language. It gives a case rather than restating the claim, and it says nothing about spelling changes.`,
      },
      {
        question: r`The Hadley ice road opens each January across Lake Morrow. ________ Trucks may cross only after it measures at least sixteen inches.

Which of the following, placed in the blank, should the writer keep because the next sentence depends on it?`,
        options: [
          r`The town of Hadley is home to about four hundred people.`,
          r`The road opens in January, once the lake has frozen over.`,
          r`Lake Morrow is a popular spot for swimming in summer.`,
          r`Crews drill into the ice daily to check its thickness.`,
        ],
        correctAnswer: 3,
        explanation: r`The last sentence says trucks may cross once "it measures" sixteen inches, and only the sentence about crews checking the ice's thickness tells the reader what is being measured. The January opening repeats the first sentence, so it is redundant. The town's population and summer swimming are off-topic.`,
      },
    ],
  },
  [r`What is the deletion test for a bracketed sentence?`]: {
    kind: 'concept',
    more: [
      {
        question: r`[1] The Okoro twins opened a bike repair stand at the farmers' market in May. [2] Their stand at the market got its start that May. [3] By July, they were fixing a dozen bikes every Saturday.

A reader applies the deletion test to Sentence 2. What does the test show?`,
        options: [
          r`Sentence 3 would mention bikes that were never introduced.`,
          r`Nothing is missing, so Sentence 2 should be deleted.`,
          r`The paragraph would lose the month the stand opened.`,
          r`The claim in Sentence 1 would lose its only support.`,
        ],
        correctAnswer: 1,
        explanation: r`Read without Sentence 2, the paragraph still says the stand opened in May and still introduces bike repair, so nothing is missing and the sentence goes. Sentence 1 already names the bikes and the month. Sentence 1 is a plain statement of fact that needs no support from a sentence that only repeats it.`,
      },
      {
        question: r`[1] The Ashby marsh is a busier stopover for migrating birds than most people realize. [2] Last spring, volunteers counted more than 40,000 shorebirds there in a single week. [3] The marsh is open to visitors from dawn to dusk.

According to the deletion test, should Sentence 2 be kept or deleted?`,
        options: [
          r`Kept, because the claim in Sentence 1 would lose its only support.`,
          r`Kept, because Sentence 3 would mention visitors never introduced.`,
          r`Deleted, because nothing is missing when the paragraph is reread.`,
          r`Deleted, because it repeats the number given in Sentence 1.`,
        ],
        correctAnswer: 0,
        explanation: r`Without Sentence 2, the claim that the marsh is unusually busy has nothing to back it up, so the count must stay. Sentence 3 introduces visitors on its own and does not depend on Sentence 2. Sentence 1 gives no number, so the count repeats nothing, and something is clearly missing when it is cut.`,
      },
    ],
  },
  [r`A stem asks 'Should the sentence be deleted?' and the choices begin 'Yes' and 'No.' What does 'Yes' mean here?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Lowell Puppet Theater builds every puppet in its own workshop. Carvers shape the heads from linden wood, and tailors sew each costume by hand. [The theater's gift shop also sells postcards.] A single puppet can take three weeks to finish.

Should the writer delete the bracketed sentence?`,
        options: [
          r`Yes, because it breaks into the account of how puppets are made.`,
          r`Yes, because it repeats the detail about the hand-sewn costumes.`,
          r`No, because it explains how long one puppet takes to finish.`,
          r`No, because it gives an example of a puppet the carvers made.`,
        ],
        correctAnswer: 0,
        explanation: r`The paragraph is about how the puppets are made, and the gift shop interrupts that account, so the sentence should go. Because the stem asks whether to delete, that means Yes. It does not mention costumes, and the three weeks and the carving come from other sentences, so the No reasons describe a different sentence.`,
      },
      {
        question: r`Owls can hunt in total darkness. [In one test, a barn owl caught mice in a room with no light at all, guided only by their rustling.] Their ears sit at different heights, which helps them pinpoint a sound.

Should the writer delete the bracketed sentence?`,
        options: [
          r`Yes, because it turns from owls to the mice they hunt.`,
          r`Yes, because it repeats that owls hunt in the dark.`,
          r`No, because it explains why owls' ears sit unevenly.`,
          r`No, because it gives evidence for the opening claim.`,
        ],
        correctAnswer: 3,
        explanation: r`The test with the barn owl proves the first sentence's claim, so the sentence should stay, and on a "Should the writer delete" stem that means No. A test that proves a claim is evidence, not a repetition of it, and the mice are only part of the test. The uneven ears are explained by the next sentence, not this one.`,
      },
    ],
  },
  [r`A question asks what the paragraph 'would primarily lose' without a sentence, or what a phrase 'serves to' do. What is the method?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Sledding was banned on Carver Hill in 2015[, after two children were hurt colliding with a fence at the bottom].

The bracketed phrase primarily serves to:`,
        options: [
          r`describe the fence that now stands at the bottom`,
          r`give an example of how popular the hill once was`,
          r`explain the reason the hill was closed to sleds`,
          r`argue that the hill should open to sleds again`,
        ],
        correctAnswer: 2,
        explanation: r`In plain words, the phrase says why sledding was banned: children were hurt. That is a reason, and it is about the closing. The fence appears only as part of that reason, the phrase says nothing about popularity, and it makes no argument for reopening.`,
      },
      {
        question: r`Most spiders spin a new web every night. [The bolas spider spins no web at all; instead it swings a single sticky thread at passing moths.] Scientists are still learning how it lures the moths close.

If the writer deleted the bracketed sentence, the paragraph would primarily lose:`,
        options: [
          r`a reason that most spiders spin a new web each night`,
          r`an exception to the pattern stated in the first sentence`,
          r`a description of how scientists study the bolas spider`,
          r`evidence that moths are the most common prey of spiders`,
        ],
        correctAnswer: 1,
        explanation: r`Said plainly, the sentence names a spider that does not spin webs, which is an exception to "most spiders spin a new web every night." It gives no reason for nightly webs, and the scientists belong to the last sentence. Nothing claims moths are the most common prey.`,
      },
    ],
  },
  [r`'The red dye is cheap and bright[, but it fades after a few washes].' What job do the bracketed words do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The new trail is the fastest route to the summit ________.

The writer wants to add a phrase that limits this praise of the trail. Which choice best accomplishes this?`,
        options: [
          r`, and it offers fine views of the valley`,
          r`, though it is closed whenever snow falls`,
          r`, since it climbs straight up the ridge`,
          r`, which the park opened just last summer`,
        ],
        correctAnswer: 1,
        explanation: r`A limit names a drawback that holds back the praise, and "though it is closed whenever snow falls" does that. Fine views add more praise, and climbing straight up the ridge explains why the trail is fast. The opening date is background, not a limit.`,
      },
      {
        question: r`In which sentence do the bracketed words add a limit to the praise before them?`,
        options: [
          r`The café's coffee is strong[, and its pastries are fresh].`,
          r`The café's coffee is strong[, so many students study there].`,
          r`The café's coffee is strong[, though its prices are high].`,
          r`The café's coffee is strong[, like the coffee my aunt brews].`,
        ],
        correctAnswer: 2,
        explanation: r`"Though its prices are high" sets a drawback against the strong coffee, so it limits the praise. Fresh pastries add more praise, the students studying there are a result of the praise, and the aunt's coffee is a comparison. Only the "though" phrase pulls back on the claim.`,
      },
    ],
  },
  [r`A bracketed phrase follows an unfamiliar word and begins with 'meaning that.' What does it primarily serve to do?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Each spring the river floods the valley's bottomland[, meaning the low, flat ground along its banks], leaving a layer of rich silt behind.

The bracketed phrase primarily serves to:`,
        options: [
          r`give a reason the valley's soil is so rich`,
          r`describe how the farmers plant their crops`,
          r`argue that the floods help the farmers most`,
          r`tell readers what the word "bottomland" means`,
        ],
        correctAnswer: 3,
        explanation: r`"Meaning" introduces a definition: the phrase tells readers what "bottomland" is. The rich soil comes from the silt in the rest of the sentence, not from the phrase. The phrase mentions no farmers, so it neither describes planting nor argues for anything.`,
      },
      {
        question: r`The ship lay at anchor in the roadstead[, meaning a sheltered stretch of water outside a harbor], waiting for the tide to turn.

If the writer deleted the bracketed phrase, the sentence would primarily lose:`,
        options: [
          r`a definition of a sailing term readers may not know`,
          r`the reason the ship was waiting for the tide`,
          r`a description of the harbor the ship would enter`,
          r`evidence that the ship had sailed a long way`,
        ],
        correctAnswer: 0,
        explanation: r`"Meaning" signals that the phrase defines "roadstead," a word many readers will not know. It gives no reason for waiting on the tide. It mentions a harbor only to say where a roadstead lies, and it says nothing about the voyage.`,
      },
    ],
  },
  [r`On a 'would primarily lose' question, a choice is true of the paragraph. Why might it still be wrong?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Tarn Valley choir has sung at every town festival since 1952. [Its members range in age from twelve to ninety.] This year, for the first time, the choir will perform a piece written by one of its own singers.

Each choice below is true of the paragraph. Which one would still be in the paragraph if the bracketed sentence were deleted?`,
        options: [
          r`the fact that the youngest singer is twelve`,
          r`the fact that the choir will sing a member's piece`,
          r`the fact that members span a wide range of ages`,
          r`the fact that the oldest singer is ninety`,
        ],
        correctAnswer: 1,
        explanation: r`The new piece by a member comes from the last sentence, which stays, so cutting the bracketed sentence would not lose it. The youngest and oldest singers and the wide range of ages all come from the bracketed sentence and would go with it. This is why a true fact from another sentence is never what the paragraph "would lose."`,
      },
      {
        question: r`The Blue Door bookshop closed last month after forty years. [Its rent had tripled in five years.] Regulars left notes of thanks taped to the window.

If the writer deleted the bracketed sentence, the paragraph would primarily lose:`,
        options: [
          r`an example of a note that a regular customer left`,
          r`a description of how the shop looked inside`,
          r`a likely reason the bookshop had to close`,
          r`the length of time the bookshop stayed open`,
        ],
        correctAnswer: 2,
        explanation: r`Placed right after the closing, a rent that tripled reads as the likely reason the shop closed. The forty years and the notes are true of the paragraph, but they come from the first and last sentences, which stay. The paragraph never describes the shop's inside.`,
      },
    ],
  },
  [r`'Given that all the choices are true, which one provides the most relevant information at this point?' What do you judge, and where do you look?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The coach moved practice to [6 a.m.], so the team could train before the afternoon heat.

Given that all the choices are true, which choice is most relevant at this point in the sentence?`,
        options: [r`NO CHANGE`, r`the park`, r`a new field`, r`Tuesdays`],
        correctAnswer: 0,
        explanation: r`The words after the brackets, "before the afternoon heat," call for a time of day, and the original "6 a.m." supplies it, so NO CHANGE is right. The park and a new field are places, which do not explain beating the heat. "Tuesdays" is a day, not a time before the heat.`,
      },
      {
        question: r`Dogs at the Brantley shelter are trained to ring a bell when they need to go outside. ________ Within a month, most dogs ring it without being asked.

Given that all the choices are true, which sentence placed in the blank provides the most relevant information at this point?`,
        options: [
          r`The shelter was founded by two retired teachers.`,
          r`The shelter houses about forty dogs at a time.`,
          r`Many of the dogs are adopted within six weeks.`,
          r`Trainers ring the bell each time they open the door.`,
        ],
        correctAnswer: 3,
        explanation: r`The sentence before is about training dogs to ring a bell and the sentence after says they learn to ring it on their own, so the focus is the bell training. Only the trainers ringing the bell at the door is about that. The founders, the number of dogs and adoption times are true facts about the shelter, not the training.`,
      },
    ],
  },
  [r`On a most-relevant-information question, all four choices mention the paragraph's subject. How do you break the tie?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Ellery museum is devoted to the town's fire department. ________ The oldest of those engines was pulled by a team of horses.

Given that all the choices are true, which sentence placed in the blank is most relevant at this point?`,
        options: [
          r`The museum is open every day except Monday.`,
          r`The museum was once the town's main post office.`,
          r`The museum's main hall holds six antique fire engines.`,
          r`The museum charges no fee for children under ten.`,
        ],
        correctAnswer: 2,
        explanation: r`Every choice is about the museum, so look ahead: "those engines" needs engines to point back to, and only the main hall's six antique fire engines provides them. The opening days, the building's past as a post office and the free entry for children are true facts about other sides of the museum.`,
      },
      {
        question: r`Every loaf at the Ridley bakery rises [for two full days], and that long wait gives the bread its sour bite.

Given that all the choices are true, which one is most relevant at this point in the sentence?`,
        options: [r`NO CHANGE`, r`in a basket`, r`near the oven`, r`on wide shelves`],
        correctAnswer: 0,
        explanation: r`The words after the brackets refer to "that long wait," and only the original "for two full days" sets up a wait, so the original is already on focus and NO CHANGE is right. A basket, the oven and the shelves are places the bread might rise, and none of them gives "that long wait" anything to refer to.`,
      },
    ],
  },
  [r`A stem asks 'Which choice gives the most specific detail about how the bread is made?' What do you do first?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The village holds its kite festival ________.

Which choice gives the most specific information about when the festival takes place?`,
        options: [
          r`at a time of year when the winds are strong`,
          r`on a wide, grassy hill just south of town`,
          r`every year, as it has for a long time now`,
          r`on the first Sunday of April each year`,
        ],
        correctAnswer: 3,
        explanation: r`The goal words are "most specific" and "when," and only "the first Sunday of April" pins down a date. The windy time of year and "every year" are about when but stay vague. The grassy hill is specific, but it tells where, not when.`,
      },
      {
        question: r`When the last sandbag was in place, the volunteers ________.

Which choice most clearly shows how the volunteers felt?`,
        options: [
          r`had filled more than three thousand bags`,
          r`slumped against the wall, too tired to cheer`,
          r`had worked along the river for nine hours`,
          r`stood on the levee as the water rose`,
        ],
        correctAnswer: 1,
        explanation: r`The goal is about the volunteers' feelings, and slumping "too tired to cheer" shows their exhaustion. Three thousand bags and nine hours are specific, but they measure the work, not the feeling. Standing on the levee describes where they were, not how they felt.`,
      },
    ],
  },
  [r`On a stated-goal question, what does the most tempting wrong choice usually look like?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The hikers reached a meadow ________.

The writer wants the choice that most vividly describes the flowers in the meadow. Which choice is vivid but fails this goal because it describes the wrong thing?`,
        options: [
          r`where blue lupine and orange poppies covered the slope`,
          r`where a cold creek tumbled white over black stones`,
          r`where many flowers of different kinds were growing`,
          r`where there were a lot of pretty flowers to see`,
        ],
        correctAnswer: 1,
        explanation: r`The creek tumbling white over black stones is a vivid picture, but of water, not flowers, so it is the tempting choice that fails the goal. The lupine and poppies are the vivid flower description the goal asks for. The other two are about flowers but vague, so they fail for a different reason.`,
      },
      {
        question: r`By eight o'clock, the subway car ________.

Which choice best emphasizes how crowded the subway car was?`,
        options: [
          r`was painted with bright murals of the city's parks`,
          r`rattled loudly over the old tracks under the river`,
          r`had a lot of people riding in it that morning`,
          r`held riders pressed shoulder to shoulder at every door`,
        ],
        correctAnswer: 3,
        explanation: r`Riders "pressed shoulder to shoulder at every door" make the crowding vivid. The bright murals and the rattling tracks are vivid too, but about how the car looks and sounds. "A lot of people" is about crowding but too vague to emphasize it.`,
      },
    ],
  },
  [r`A stem asks for the choice that best emphasizes 'both the speed and the danger of the river.' How do you pick?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Quayside fish market ________.

The writer wants to emphasize both that the market is old and that it is still busy. Which choice best accomplishes this goal?`,
        options: [
          r`has filled one stone hall since 1790, and buyers still crowd it at dawn`,
          r`has stood in one stone hall since 1790, beside the old harbor wall`,
          r`draws hundreds of buyers who crowd its aisles every morning at dawn`,
          r`sells cod, hake, and mussels caught that morning by local boats`,
        ],
        correctAnswer: 0,
        explanation: r`The goal has two halves, old and busy, and only the choice with the hall "since 1790" and buyers who "still crowd it at dawn" does both. The harbor wall choice shows age but not business, and the hundreds of buyers show business but not age. The list of fish shows neither half.`,
      },
      {
        question: r`The writer wants a choice that emphasizes both the size and the age of the oak in the town square. A student picks this one: "stands so wide that four people with joined hands cannot circle its trunk."

What is wrong with the student's choice?`,
        options: [
          r`It is vague about how large the oak is.`,
          r`It is about the square, not about the oak.`,
          r`It shows the oak's size but not its age.`,
          r`It shows the oak's age but not its size.`,
        ],
        correctAnswer: 2,
        explanation: r`Four people unable to circle the trunk is a specific picture of size, but nothing in it says how old the tree is, so it does only one half of the goal. It is not vague about size, and it is about the oak, not the square. It says nothing about age, so the reverse claim is wrong.`,
      },
    ],
  },
  [r`'Suppose the writer's primary purpose had been to [goal]. Would this essay accomplish that purpose?' How do you decide Yes or No?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An essay profiles Ama Boateng, who repairs watches in a small shop on Dorset Lane, describing her tools and one antique pocket watch she restored.

Suppose the writer's primary purpose had been to give an overview of how watchmaking developed over three centuries. Would this essay accomplish that purpose?`,
        options: [
          r`Yes, because it describes the tools that Boateng uses in her shop.`,
          r`Yes, because it shows Boateng restoring an antique pocket watch.`,
          r`No, because it never says what Boateng charges for her repairs.`,
          r`No, because it profiles one repairer, not centuries of watchmaking.`,
        ],
        correctAnswer: 3,
        explanation: r`In one line, the essay is a profile of one watch repairer, while the goal is the history of a whole craft over three centuries: far broader, so No. Both Yes reasons are true of the essay but do not reach that history. Repair prices have nothing to do with the goal.`,
      },
      {
        question: r`An essay argues that the town of Ferris should build a public swimming pool, citing the long drive to the nearest pool, a survey in which most parents supported one, and the number of swimmers rescued from the river each summer.

Suppose the writer's primary purpose had been to persuade local readers to support a community project. Would this essay accomplish that purpose?`,
        options: [
          r`Yes, because it makes a case for building a pool in Ferris.`,
          r`Yes, because it explains how the pool would be designed.`,
          r`No, because it is about one town rather than many towns.`,
          r`No, because it does not say how much the pool would cost.`,
        ],
        correctAnswer: 0,
        explanation: r`The essay argues for a pool in its own town, which is persuading local readers to back a community project: same kind of writing and same scope, so Yes. It never describes the pool's design, so that Yes reason is false. The goal is local, so one town is the right scope, and the cost is not required by the goal.`,
      },
    ],
  },
  [r`On a 'Would this essay accomplish that purpose?' question, a 'Yes' reason is true of the essay. Is that enough?`]: {
    kind: 'concept',
    more: [
      {
        question: r`An essay recounts the writer's first season working on a fishing boat off Maine: the seasickness of the first week, learning to mend nets from an older deckhand, and the morning the crew hauled in a record catch.

Suppose the writer's primary purpose had been to explain how commercial fishing affects ocean wildlife. Would this essay accomplish that purpose?`,
        options: [
          r`Yes, because it describes the crew hauling in a record catch.`,
          r`Yes, because it shows how the writer learned to mend fishing nets.`,
          r`No, because it tells of one season at work, not effects on wildlife.`,
          r`No, because it never names the boat that the writer worked on.`,
        ],
        correctAnswer: 2,
        explanation: r`The essay is a personal story of one season, and the goal is an explanation of fishing's effects on ocean wildlife, so No. Both Yes reasons are true of the essay, but a record catch and mending nets do not explain any effect on wildlife. The boat's name is a missing detail the goal never asked for.`,
      },
      {
        question: r`An essay explains how the city of Lorne cut its traffic deaths by half in five years by lowering speed limits and adding raised crosswalks. Along the way, it notes that Lorne's main street is lined with old maples, that the mayor grew up in the city, and that Lorne was founded in 1851.

Suppose the writer's primary purpose had been to show how one city made its streets safer. The essay does accomplish this purpose. Which reason best explains why?`,
        options: [
          r`It notes that Lorne's main street is lined with old maples.`,
          r`It shows the changes that halved Lorne's traffic deaths.`,
          r`It mentions that Lorne's mayor grew up in the city.`,
          r`It gives the year in which Lorne was first founded.`,
        ],
        correctAnswer: 1,
        explanation: r`Every choice is true of the essay, but only the changes that halved traffic deaths connect it to the goal of making streets safer. The maples, the mayor's childhood and the founding year are real details from the essay that have nothing to do with safety. A true reason has to be tied to the goal to explain a Yes.`,
      },
    ],
  },
}
