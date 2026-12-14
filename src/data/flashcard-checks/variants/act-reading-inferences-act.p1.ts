import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `act-reading-inferences-act`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`A stem reads 'It can reasonably be inferred that...'. How far beyond the passage's words may the right answer go?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Since the Linden Avenue bridge closed for repairs in April, the diner at its east end has cut its hours from 6 a.m. to 9 p.m. down to 6 a.m. to 2 p.m. Its owner says the dinner crowd, mostly drivers who used to cross the bridge on their way home from work, "just isn't there now."

Which inference takes only one short step from the passage?`,
        options: [
          r`The diner will close for good if the repairs run late.`,
          r`Fewer drivers pass the diner while the bridge is shut.`,
          r`The owner will raise prices to make up the lost sales.`,
          r`The city should have kept one lane of the bridge open.`,
        ],
        correctAnswer: 1,
        explanation: r`The owner says the dinner crowd of bridge drivers is gone since the closing, so fewer drivers passing by is one short step from the text. Closing for good and raising prices are predictions that need a chain of guesses. What the city should have done is an opinion the passage never offers.`,
      },
      {
        question: r`The 1851 census of Harl Parish lists Ewan Doyle as a weaver. The census of 1861 lists him as a railway porter, living in the same cottage, and notes that both of the parish's weaving sheds had closed in 1858. His eldest son, also listed as a weaver in 1851, is recorded in 1861 as a porter too.

It can reasonably be inferred from the passage that Ewan Doyle:`,
        options: [
          r`was forced from his cottage when the sheds closed.`,
          r`earned more as a porter than he had as a weaver.`,
          r`had moved to the parish to work on the railway.`,
          r`likely left weaving once the local sheds closed.`,
        ],
        correctAnswer: 3,
        explanation: r`He was a weaver before the sheds closed and a porter after, so leaving weaving when the work ended is one short step. He lived in the same cottage, so being forced out is contradicted, and he was already in the parish in 1851, before he worked on the railway. Wages are never mentioned, so comparing them reaches past the text.`,
      },
    ],
  },
  [r`In the prove-it test, what sentence do you finish for each inference choice, and what must fill the blank?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Volunteers at the Brindle Animal Shelter began reading aloud to the dogs in 2022. The shelter's records show that dogs read to three times a week barked less during visiting hours and were adopted, on average, nine days sooner than dogs had been the year before.

A student supports the choice "The dogs who were read to grew calmer" by writing: "I know this because the passage says reading aloud soothes animals." What is wrong with this prove-it test?`,
        options: [
          r`The choice contradicts what the shelter's records show.`,
          r`The passage never mentions how the dogs behaved.`,
          r`The blank holds a general belief, not the passage's words.`,
          r`The blank should name the volunteers who did the reading.`,
        ],
        correctAnswer: 2,
        explanation: r`The passage never says that reading soothes animals; that is a belief the student brought in, so the blank fails. The right completion would quote the records: the dogs "barked less during visiting hours." That same detail shows the passage does describe the dogs' behavior and does not contradict the choice, and naming the volunteers is not what the test needs.`,
      },
      {
        question: r`The Orla Island ferry carried 52,000 passengers in 2019. In 2020 the island's only hotel closed for renovation, and ferry traffic fell to 31,000. When the hotel reopened in 2022 with twice as many rooms, traffic climbed to 64,000, and the ferry company added a second evening crossing.

Which statement can be proved with words from the passage?`,
        options: [
          r`Ferry traffic rose after the hotel reopened with more rooms.`,
          r`Every hotel guest arrives on the island by the ferry.`,
          r`The second evening crossing usually sails nearly full.`,
          r`Islanders dislike the crowds the larger hotel brought.`,
        ],
        correctAnswer: 0,
        explanation: r`The passage gives traffic of 31,000 while the hotel was closed and 64,000 after it reopened with twice the rooms, so the blank can be filled with those figures. Nothing says the ferry is the only way to the island, how full the evening crossing runs, or how islanders feel, so none of those can be proved.`,
      },
    ],
  },
  [r`A passage mentions a dusty trophy case and, separately, that the newest championship banner is dated 1987. How do inference answers usually get built?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The Quill Street library keeps a sign-up sheet for its six public computers. On school days the sheet stays nearly empty until 3:15, when every slot for the next two hours fills within ten minutes. The middle school, the librarian mentions, lets out at 3:00 and sits a five-minute walk away.

Joining two details from the passage, which inference is best supported?`,
        options: [
          r`Many students head to the library computers after school.`,
          r`The library should buy more computers for its patrons.`,
          r`Students prefer the library's computers to their own.`,
          r`The librarian limits each patron to two hours a day.`,
        ],
        correctAnswer: 0,
        explanation: r`The slots fill just after 3:15, and the nearby middle school lets out at 3:00, five minutes away; joined, those details point to students coming over after school. Whether the library should buy more computers is an opinion the passage does not give. Students' own computers are never mentioned, and the two-hour window describes when slots fill, not a limit per patron.`,
      },
      {
        question: r`Every morning for a month, the jar of sunflower seeds on Mr. Haddad's porch rail was found tipped over and empty. He blamed the neighborhood children and began bringing the jar inside after dark, but it was still emptied on the mornings he forgot. He has not yet thought to look closely at the rail itself.

Which added detail would join with the emptied jar to best support the inference that an animal, not a child, empties it?`,
        options: [
          r`The children walk past the porch on their way to school.`,
          r`Mr. Haddad bought the seeds at a store on Main Street.`,
          r`Tiny claw marks and seed shells line the porch railing.`,
          r`The jar was once a gift from Mr. Haddad's late sister.`,
        ],
        correctAnswer: 2,
        explanation: r`Claw marks and shells beside a jar emptied at night join into a clear case for an animal eating the seeds. Children walking past points the other way, toward Mr. Haddad's own suspicion. Where the seeds were bought and who gave him the jar say nothing about who empties it.`,
      },
    ],
  },
  [r`An inference choice would very likely be true in real life (a new bridge could bring tourists), but no sentence in the passage points to it. Keep it or cross it out?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Sea otters had been hunted out of Morrow Bay by 1900. When a small group was released there in 1995, the bay floor was covered with sea urchins and held almost no kelp. Divers now report thick kelp beds in every part of the bay where the otters feed, and few urchins anywhere the otters go.

Which statement is supported by the passage, rather than just likely to be true?`,
        options: [
          r`Kelp forests store large amounts of carbon from the air.`,
          r`Otters eat more urchins than any other kind of food.`,
          r`Fishing in the bay improved once the kelp grew back.`,
          r`Kelp has recovered where the released otters feed.`,
        ],
        correctAnswer: 3,
        explanation: r`Divers report thick kelp where the otters feed in a bay that once held almost none, so the recovery is supported by the text. Kelp storing carbon may be true, but the passage never mentions it. Nothing ranks the otters' foods, and fishing is never discussed, so those choices are realistic but unsupported.`,
      },
      {
        question: r`After the town of Abbot painted bright crosswalks and added flashing signs at its four busiest intersections in 2021, crashes involving pedestrians at those corners fell from fourteen in 2020 to five in 2022. Crashes at the town's other intersections stayed about the same.

A student is judging the choice "Drivers now drive more slowly all through town." Which reasoning is correct?`,
        options: [
          r`Keep it: slower driving is the usual reason crashes fall.`,
          r`Cross it out: no words support slower driving town-wide.`,
          r`Keep it: the drop from fourteen to five crashes proves it.`,
          r`Cross it out: the passage says drivers sped up in town.`,
        ],
        correctAnswer: 1,
        explanation: r`The passage gives crash counts at four corners and says nothing about driving speed anywhere, so the choice has no words behind it. Slower driving being a common cause is outside knowledge, and a drop at four corners cannot prove anything about the whole town, where other crashes stayed level. The passage never says drivers sped up either.`,
      },
    ],
  },
  [r`Two inference choices point the same way, but one says 'every' and the other says 'many'. A trend held in five of six years. Which wording wins, and why?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Records from the Tallis free clinic show that visits rose from November to February in eight of the last nine winters. The exception was the winter of 2020, when the clinic was closed for six weeks for repairs. In the other months of the year, visits stayed fairly steady.

Based on the records, clinic visits ___ during the winter months. Which completion is best supported?`,
        options: [
          r`rose every single winter`,
          r`held steady in most winters`,
          r`rose in most recent winters`,
          r`rose because of the flu`,
        ],
        correctAnswer: 2,
        explanation: r`Eight of nine winters supports "most," the modest wording. "Every single winter" ignores the 2020 exception, and "held steady" is reversed for the winter months. The records never give a reason such as the flu, so "because of" claims more than the passage shows.`,
      },
      {
        question: r`A gardening club compared two tomato beds over one summer. One bed got a layer of straw mulch; the other did not. The mulched bed needed water about half as often and produced somewhat more fruit. The club notes that the mulched bed also got an extra hour of afternoon sun.

Which rewording of the club's result does the passage support?`,
        options: [
          r`Straw mulch always means a larger harvest of tomatoes.`,
          r`Straw mulch made no difference to the tomato harvest.`,
          r`Straw mulch lets tomatoes grow with no water at all.`,
          r`The mulched bed was linked to a somewhat larger harvest.`,
        ],
        correctAnswer: 3,
        explanation: r`One summer, two beds, and a second difference in sunlight support only the modest claim that mulch went along with somewhat more fruit. "Always" turns one comparison into a rule, and "no water at all" stretches "half as often." "No difference" is reversed, since the mulched bed did produce more.`,
      },
    ],
  },
  [r`What are the three kinds of wrong answer on an inference question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a taste test at Corbin High, 120 students tried two versions of the cafeteria's chili, one made with beans and one without. Seventy-four preferred the version with beans. The cafeteria manager says she will serve the bean version twice a month starting in March.

What is wrong with the choice "Every student at Corbin High prefers chili made with beans"?`,
        options: [
          r`Too strong: the test showed a majority, not everyone.`,
          r`Reversed: most students preferred chili without beans.`,
          r`Outside the text: the passage never compares recipes.`,
          r`Nothing: the test results prove this in a single step.`,
        ],
        correctAnswer: 0,
        explanation: r`Seventy-four of 120 is a majority leaning the same way as the choice, but "every student" claims far more, so it is too strong. It is not reversed, since most tasters did prefer beans. The passage does compare the two recipes, and 46 tasters disagreeing means the results cannot prove "every."`,
      },
      {
        question: r`In 2023 the Weller Museum moved its dinosaur skeleton from a back hall into the main lobby, where it can be seen from the street. That year attendance rose by 18 percent, and the gift shop sold out of its toy dinosaur models twice.

A choice reads: "Interest in dinosaurs among children has grown over the past few decades." What kind of wrong answer is it?`,
        options: [
          r`Reversed: the passage shows interest in dinosaurs falling.`,
          r`Outside the text: it may be true, but the passage is silent.`,
          r`Too strong: it overstates a rise the passage does report.`,
          r`Supported: it follows in one step from the sales of models.`,
        ],
        correctAnswer: 1,
        explanation: r`The passage covers one museum in one year and says nothing about children's interest over decades, so the choice is outside the text. It is not reversed, since nothing shows interest falling, and not merely too strong, because the passage reports no decades-long trend to overstate. Toy sales in one year cannot support a claim about decades.`,
      },
    ],
  },
  [r`A study finds two things together (frogs did better at ponds beside unmowed fields), and the scientist names another possible reason. What may the supported answer say?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A city survey found that neighborhoods with more public benches had more residents who said they knew their neighbors by name. The survey's authors point out that the benches were mostly in older neighborhoods, where many residents had lived in the same house for decades.

Three of these statements are supported by the passage. Which one claims more than the survey shows?`,
        options: [
          r`More benches went along with residents knowing neighbors.`,
          r`The benches were mostly in the city's older neighborhoods.`,
          r`Many residents of older areas had lived there for decades.`,
          r`Adding benches will help residents get to know neighbors.`,
        ],
        correctAnswer: 3,
        explanation: r`The survey found benches and neighborliness together, and the authors name another reason, long residence, so a claim that adding benches will help treats a link as a cause. The link itself is supported. The location of the benches and the long residence of many people are both stated in the passage.`,
      },
      {
        question: r`Over ten years, the town of Harrow found that streets with speed bumps had fewer car crashes than streets without them. A traffic engineer noted that the bumps had been installed almost entirely on short residential streets, while the bump-free streets included the town's busy main roads.

Why does the engineer's note matter to the claim that speed bumps prevent crashes?`,
        options: [
          r`It proves that speed bumps have no effect on crashes.`,
          r`It shows that main roads need more speed bumps installed.`,
          r`It offers another reason the bumped streets had fewer crashes.`,
          r`It shows that the crash counts on the streets were wrong.`,
        ],
        correctAnswer: 2,
        explanation: r`Short residential streets may have fewer crashes than busy main roads whatever their bumps, so the note gives a second explanation and leaves only a link. It does not prove the bumps do nothing; that overcorrects. Nothing recommends bumps for main roads or questions the accuracy of the counts.`,
      },
    ],
  },
  [r`A narrative question asks what a character feels. What do you do before reading the answer choices?`]: {
    kind: 'concept',
    more: [
      {
        question: r`During the long assembly, Dani tapped her foot and checked the wall clock every few minutes. When the principal began reading the names of this year's essay winners, she sat up straight and gripped the edge of her seat. At her own name, she let out a breath she seemed to have been holding for an hour.

A student says Dani simply feels bored. Which detail does that feeling fail to explain?`,
        options: [
          r`She taps her foot during the long assembly.`,
          r`She grips her seat as the winners are read.`,
          r`She checks the wall clock every few minutes.`,
          r`She sits through an assembly that runs long.`,
        ],
        correctAnswer: 1,
        explanation: r`A bored student would not grip her seat when the winners' names begin; that detail, with the held breath, shows tense waiting for a result. Foot tapping, clock checking, and a long assembly all fit boredom as well as nerves, so they do not test it. The one feeling that explains every clue is anxious hope about the essay prize.`,
      },
      {
        question: r`Grandpa Tibor unwrapped the package slowly, folding the paper into a neat square before he looked inside. It was the pocketknife he had lost in the lake forty years earlier, found by a diver and traced through the initials on the handle. He turned it over, opened each blade, and for a while said nothing at all. Then he laughed and called his brother.

Which single feeling best explains Tibor's reaction to the package?`,
        options: [
          r`Moved and glad to have the old knife back`,
          r`Upset that a stranger handled his property`,
          r`Puzzled about where the knife had come from`,
          r`Embarrassed at having lost the knife at all`,
        ],
        correctAnswer: 0,
        explanation: r`Handling each blade, a long silence, then a laugh and a call to his brother all fit someone moved and happy at a lost thing's return. Being upset clashes with the laugh. The passage explains how the knife was traced, so puzzlement has no support, and nothing shows embarrassment.`,
      },
    ],
  },
  [r`A character says the recital 'didn't matter' but practices the same bars before six and cannot eat breakfast. Which do you trust, the words or the actions?`]: {
    kind: 'concept',
    more: [
      {
        question: r`"I can't stand that dog," Mrs. Kemp told anyone who would listen after her son left his terrier with her for the summer. Yet the neighbors saw her walk it twice a day in the rain, and she bought a cushion for the window seat so it could watch the street. When her son came to collect it in September, she asked whether it might stay another month.

It can reasonably be inferred that Mrs. Kemp:`,
        options: [
          r`has grown fond of the dog despite what she says.`,
          r`wants her son to take the dog home right away.`,
          r`walks the dog only because her son asked her to.`,
          r`plans to adopt a dog of her own in the autumn.`,
        ],
        correctAnswer: 0,
        explanation: r`Her words are harsh, but the rainy walks, the window cushion, and asking to keep the dog longer show fondness, and actions outweigh words. Wanting the dog gone takes her complaint at face value, so it is reversed. No request from her son and no plan to adopt appear in the passage.`,
      },
      {
        question: r`"Honestly, I'm glad it's over," Theo said when the band broke up after six years. That night he sat on the porch with his guitar but did not play it. For a week he left the band's rehearsal schedule pinned to the fridge, and when his sister finally took it down, he asked her to put it back.

Which choice makes the error of trusting Theo's words over his actions?`,
        options: [
          r`Theo is sadder about the breakup than he admits.`,
          r`Theo still feels tied to the band he was part of.`,
          r`Theo cannot bring himself to let go of the band.`,
          r`Theo is relieved that the band has finally ended.`,
        ],
        correctAnswer: 3,
        explanation: r`"Relieved" repeats what Theo says, "glad it's over," and ignores what he does: holding the guitar without playing it and asking for the old schedule back. The other three choices all follow those actions, so each is a fair reading. When words and actions disagree, the actions decide.`,
      },
    ],
  },
  [r`A man goes pale while reading a letter. What may you infer, and what is the tempting wrong answer?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Rafael opened the envelope at the kitchen table. As he read, his shoulders dropped and he smiled at no one in particular. He read the page a second time, then folded it carefully, tucked it into his shirt pocket, and patted the pocket once before he went back to his breakfast.

Why is the choice "Rafael has been accepted to his first-choice college" not supported?`,
        options: [
          r`It reverses the feeling that Rafael's actions show.`,
          r`It ignores Rafael's words, which say how he feels.`,
          r`It adds what the letter said, which no clue shows.`,
          r`It is too modest for how strongly Rafael reacts.`,
        ],
        correctAnswer: 2,
        explanation: r`The clues show relief and pleasure, nothing more; naming a college acceptance adds a second step about the letter's contents. The choice matches the happy feeling, so it is not reversed. Rafael says nothing in the passage, and the problem with the choice is that it claims too much, not too little.`,
      },
      {
        question: r`When Ms. Lyle came out of the principal's office, she walked past her own classroom without seeming to see it. In the staff room she poured a cup of coffee, set it down, and forgot it. A colleague asked whether she was all right, and she said, "Fine, just thinking," and went on staring out the window.

Which conclusion about Ms. Lyle goes no further than the clues?`,
        options: [
          r`She has been told she will lose her teaching job.`,
          r`Something in the meeting left her preoccupied.`,
          r`She is angry at the principal and plans to quit.`,
          r`She learned that a student of hers is in trouble.`,
        ],
        correctAnswer: 1,
        explanation: r`Walking past her room, forgetting her coffee, and staring out the window show only that the meeting left her absorbed in thought. Losing her job and a student in trouble each guess at what was said, a second step the passage never takes. Anger and a plan to quit add both a feeling and a prediction with no clue behind them.`,
      },
    ],
  },
  [r`A stem asks why a character most likely does something ('in order to...'). Where in the passage do you look for the motive?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Before the storm reached the coast, Mr. Osei drove to the hardware store and bought every flashlight battery on the shelf. The clerk raised an eyebrow. That evening, when the power went out along his street, Mr. Osei walked from door to door, handing batteries to the elderly neighbors who lived alone.

Which detail from after the purchase best shows why Mr. Osei bought so many batteries?`,
        options: [
          r`The clerk raised an eyebrow at the size of his purchase.`,
          r`The storm was about to reach the coast that afternoon.`,
          r`He drove to the hardware store before the storm came.`,
          r`He handed batteries to elderly neighbors living alone.`,
        ],
        correctAnswer: 3,
        explanation: r`What the action leads to reveals its purpose: he gives the batteries to neighbors who live alone, so he bought them to share. The storm's approach comes before the purchase, and the drive to the store is the action itself. The clerk's reaction happens at the store and only shows that the purchase was unusual.`,
      },
      {
        question: r`Lucía had always taken the window seat on the school bus. On Sunday her neighbor mentioned that his son Pablo, who had broken his arm, would start riding the bus that week. On Monday Lucía took the aisle seat instead. At the next stop Pablo climbed on, and she waved him in beside her, where he rested his cast on the windowsill.

Lucía most likely takes the aisle seat in order to:`,
        options: [
          r`leave Pablo a seat where his cast would be safe.`,
          r`get off the bus more quickly at her own stop.`,
          r`avoid the sun that shines through the window.`,
          r`sit farther from Pablo during the long ride.`,
        ],
        correctAnswer: 0,
        explanation: r`Before the action she learns that Pablo, with a broken arm, will ride the bus; after it, she waves him into the window seat where he rests his cast. Saving him that seat fits both. Her stop and the sun are never mentioned, and waving him in beside her is the reverse of keeping her distance.`,
      },
    ],
  },
  [r`A shopkeeper who 'could find any bolt in the dark' keeps asking his grandson where things are, and by March the boy knows the whole store. Why is 'his memory is failing' the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Every Saturday, Mr. Rhee, a retired accountant who still did his neighbors' taxes for fun, handed his granddaughter Min the restaurant bill and asked her to work out the tip. He waited while she counted on her fingers, then checked her answer in his head. By summer she could figure fifteen percent of any bill faster than he could.

A reader guesses that Mr. Rhee hands Min the bill because he finds arithmetic hard. Which detail rules out that guess?`,
        options: [
          r`He waits while Min counts the tip on her fingers.`,
          r`He still does his neighbors' taxes for the fun of it.`,
          r`He takes Min out to the restaurant every Saturday.`,
          r`By summer Min can figure the tip faster than he can.`,
        ],
        correctAnswer: 1,
        explanation: r`A man who does taxes for fun does not find a tip hard, so the sentence before the action rules out the first guess and points to teaching. Waiting while Min counts and the weekly outing do not speak to his own skill. Min growing faster than him shows the result of the lessons, not that he struggles with numbers.`,
      },
      {
        question: r`Coach Dalla, a former champion who still swam two miles every morning before the team arrived, stood on the deck in street clothes at every practice. When the new swimmers asked her to show them a flip turn, she only described it, then had them try it again and again while she called out corrections. By the end of the season, each of them could explain the turn to the next newcomer.

Coach Dalla most likely describes the flip turn instead of showing it in order to:`,
        options: [
          r`hide that she can no longer swim a flip turn well.`,
          r`keep her street clothes dry during the practice.`,
          r`make the swimmers work out the turn themselves.`,
          r`save her energy for her own swim the next morning.`,
        ],
        correctAnswer: 2,
        explanation: r`The result, swimmers who can each explain the turn, shows she wanted them to work it out through their own tries. Losing her skill is the reason the action alone suggests, but her two-mile morning swims rule it out. Dry clothes and saving energy are surface guesses that the ending does not support.`,
      },
    ],
  },
  [r`A stem asks what a scientist's conclusion 'depends on the assumption that...'. What question do you ask to find the assumption?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Historian Amara Quist found that letters written from the mill town of Selby in the 1880s mention fevers far less often than letters written from nearby farm villages in the same years. She concludes that Selby's residents suffered fewer fevers than the villagers did during that decade.

Quist's conclusion assumes that the letters:`,
        options: [
          r`mention fevers about as often as fevers occurred.`,
          r`were mostly written by doctors and their nurses.`,
          r`were all saved by families in the mill town.`,
          r`describe every illness suffered in the region.`,
        ],
        correctAnswer: 0,
        explanation: r`Her evidence is how often letters mention fevers, and her conclusion is how often fevers struck. That works only if the letters reflect real illness; if mill workers simply wrote less about sickness, the gap would mean nothing. Doctors as writers and who saved the letters are not needed, and "every illness" is stronger than the argument requires.`,
      },
      {
        question: r`Our school should replace its paper planners with a phone app. Last year, teachers reported that more than half of the paper planners handed out in September had been lost by December. An app cannot be left on a bus or in a locker, so students would always have their schedules with them.

The author's argument depends on the assumption that students:`,
        options: [
          r`prefer using apps to writing things down by hand.`,
          r`lost their planners because the planners were cheap.`,
          r`will need fewer reminders once they use the app.`,
          r`nearly always have their phones with them at school.`,
        ],
        correctAnswer: 3,
        explanation: r`The evidence is lost paper planners, and the conclusion is that an app means schedules are always at hand. That link needs students to have their phones with them; if phones were often left behind, the app would fail the same way. Preferences, the price of planners, and fewer reminders are not part of the reasoning.`,
      },
    ],
  },
  [r`How do you test whether an answer choice is the assumption an argument needs?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Volunteer Imre Szabo counted monarch butterflies in a park meadow before and after the city stopped mowing it in summer. In the two summers before, he counted about 40 monarchs a week; in the two summers after, about 110. He concludes that leaving the meadow unmowed drew more monarchs to the park.

Which choice can be denied without harming Szabo's conclusion, so that it is NOT an assumption he needs?`,
        options: [
          r`He counted with the same care before and after.`,
          r`Monarchs were not more common region-wide later.`,
          r`Monarchs prefer this meadow to all others nearby.`,
          r`The counting weeks fell at similar times of year.`,
        ],
        correctAnswer: 2,
        explanation: r`If monarchs do not prefer this meadow to every other one, it can still be true that stopping the mowing drew more of them here, so the conclusion survives. Deny any of the others and it falls: a careless early count, a region-wide rise, or counts made in different seasons could each explain the jump without the mowing.`,
      },
      {
        question: r`The town of Ferris wants to cut traffic downtown. Planner Jo Nadeau proposes doubling the fee for downtown parking, arguing that many drivers will then take the bus instead. She points out that the downtown bus lines run every ten minutes and still have empty seats at rush hour.

A student denies each choice in turn. Which denial would make Nadeau's argument fall apart?`,
        options: [
          r`Many downtown drivers live near a bus line.`,
          r`Bus fares in Ferris are the lowest in the state.`,
          r`Every driver dislikes paying to park downtown.`,
          r`The buses could add more lines in the future.`,
        ],
        correctAnswer: 0,
        explanation: r`If few downtown drivers lived near a bus line, a higher parking fee could not move them onto buses, and the plan collapses. Deny the lowest fares in the state or "every driver" and the argument still works; both are stronger than it needs. Future bus lines play no part in her reasoning.`,
      },
    ],
  },
  [r`A stem says 'Based on the passage, X can best be described as...'. What must the right answer do with the details?`]: {
    kind: 'concept',
    more: [
      {
        question: r`At the Corley Nature Center, the guide Benedict Ames answers questions with questions. When a child asked why leaves change color, he asked what she had noticed about the days getting shorter. When a man asked the name of a bird, Ames asked him to describe its beak and its song first. Visitors often leave having worked out answers they did not know they could reach.

Based on the pattern in the passage, if a visitor asked Ames why a pond froze before the river did, he would most likely:`,
        options: [
          r`give a short, exact answer and move to the next visitor.`,
          r`ask the visitor what differs between a pond and a river.`,
          r`hand the visitor a printed guide to the center's waters.`,
          r`admit that he does not know and promise to find out.`,
        ],
        correctAnswer: 1,
        explanation: r`Every example shows Ames turning a question back into one that leads the visitor to the answer, so he would ask what differs between a pond and a river. A short, exact answer is the reverse of that pattern. Printed guides and admitting ignorance appear nowhere in the details.`,
      },
      {
        question: r`In the Varga Hills, plants on the south-facing slopes, which get the most sun, have small, waxy leaves. Plants on the north-facing slopes have broad, thin leaves. One shrub, the hill laurel, grows on both sides of the hills: on the south slopes its leaves are small and waxy, and on the north slopes they are broad and thin.

Which generalization covers every detail in the passage?`,
        options: [
          r`Plants on north slopes grow faster than those on south slopes.`,
          r`The hill laurel is the only plant that grows on both slopes.`,
          r`Small, waxy leaves are found only on the hill laurel shrub.`,
          r`Leaf shape on these hills tends to follow how much sun a slope gets.`,
        ],
        correctAnswer: 3,
        explanation: r`Small waxy leaves on sunny south slopes, broad thin leaves on north slopes, and a laurel that switches by slope all fit leaf shape following sunlight. Growth speed is never measured. The passage names the laurel as one shrub on both sides, not the only one, and small waxy leaves appear on all the south-slope plants.`,
      },
    ],
  },
  [r`A description of a person or pattern fits the passage's most vivid detail but clashes with two other details. Is it the generalization?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Aunt Mireille kept the household accounts to the penny and made each of us write down what we spent. Yet when the roof leaked, she paid the roofer double to come that same day, and every winter she sent a large check, unsigned, to the shelter in town. Once, she sent back a restaurant meal because it cost a dollar more than the menu said.

A reader calls Mireille "stingy," based mostly on the restaurant meal. Which detail clashes most with that description?`,
        options: [
          r`She kept the household accounts to the penny.`,
          r`She sent a large, unsigned check to the shelter.`,
          r`She made everyone write down what they spent.`,
          r`She sent back a meal that cost a dollar too much.`,
        ],
        correctAnswer: 1,
        explanation: r`A stingy person would not give a large gift with no name on it, so the unsigned check breaks the "stingy" reading. Exact accounts, written spending records, and the returned meal all fit a careful or even stingy person; the meal is the vivid detail the trap is built on. The pattern that fits everything is careful with money but generous where it matters.`,
      },
      {
        question: r`In the village of Orsk, every house along the river is built on wooden stilts at least two meters high. The village grain store, on the same bank, sits on stone pillars even higher. The only building set directly on the ground is the old chapel, which stands on a rocky rise that the river has never reached.

Which generalization fits every building in the passage, including the chapel?`,
        options: [
          r`Orsk's builders preferred wood to stone for every building.`,
          r`The village's oldest buildings were all placed on stilts.`,
          r`Buildings were kept above the reach of the river's floods.`,
          r`Only the homes in Orsk were raised up off the riverbank.`,
        ],
        correctAnswer: 2,
        explanation: r`Houses on stilts, a grain store on high pillars, and a chapel on a rise the river never reaches all sit above the water's reach, so that pattern covers even the exception. The stone grain store breaks the claim about wood and the claim that only homes were raised. The chapel, the old building, stands on the ground, not on stilts.`,
      },
    ],
  },
}
