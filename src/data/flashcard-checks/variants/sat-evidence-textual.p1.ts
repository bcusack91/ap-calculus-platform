import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-evidence-textual`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`Before you read the options on a support or weaken question, which three pieces of the claim do you pin down?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text states this claim: children who learn an instrument before age seven remember spoken lists better as adults. One option reads: 'Adults who learned an instrument before age seven scored higher on a test of remembering faces.'

Which piece of the claim does the option miss?`,
        options: [r`Who is studied: adults, not young children`, r`The direction: higher scores, not lower ones`, r`No piece: it matches the claim in full`, r`What is measured: faces, not spoken lists`],
        correctAnswer: 3,
        explanation: r`The claim is about memory for spoken lists, and the option measures memory for faces, so it misses what the claim says happens. The group is right, since the claim is about adults who learned early, and the direction (better, higher) is right too. An option has to match every piece, so this one cannot support the claim.`,
      },
      {
        question: r`A study reports this finding: ant colonies fed sugar water dug their tunnels twice as fast as ant colonies fed plain water.

Which hypothesis does the finding most directly support?`,
        options: [r`Sugar in the diet slows down tunnel digging in ants.`, r`Sugar in the diet lengthens the lives of worker ants.`, r`Sugar in the diet speeds up tunnel digging in ants.`, r`Sugar in the diet speeds up tunnel digging in termites.`],
        correctAnswer: 2,
        explanation: r`The finding is about ants, tunnel digging and a faster rate, so it supports the hypothesis with those same three pieces. The hypothesis about slowing down has the direction backward, the one about longer lives names something the study did not measure, and the one about termites names an animal the study did not use.`,
      },
    ],
  },
  [r`The stem asks which finding would 'most directly support' a claim. What one question do you ask of each option?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Historian Aiko Mori claims that one harbor town grew rich in the 1700s mainly from its trade in salted fish.

Which finding, if true, would most directly support Mori's claim?`,
        options: [r`Tax rolls show that wool merchants paid most of the town's taxes in the 1700s.`, r`Tax rolls show that fish merchants paid most of the town's taxes in the 1700s.`, r`Maps show that the town's harbor was deep enough for large ships in the 1700s.`, r`Letters show that fishing was dangerous work along that coast in the 1700s.`],
        correctAnswer: 1,
        explanation: r`If fish merchants paid most of the taxes, the fish trade was where the town's money was, which makes the claim more likely. Wool merchants paying most of the taxes points to a different source of wealth. A deep harbor and dangerous fishing are on the topic, but neither shows where the town's wealth came from.`,
      },
      {
        question: r`Researchers claim that street trees lower summer electricity use in nearby homes. A student finds that homes on tree-lined streets used less electricity in July than similar homes on streets with no trees.

How does the student's finding bear on the claim?`,
        options: [r`It makes the claim less likely: this is the opposite of the result.`, r`It leaves the claim untouched: it measures a different variable.`, r`It leaves the claim untouched: it studies a different group.`, r`It makes the claim more likely: this is the result the claim predicts.`],
        correctAnswer: 3,
        explanation: r`The claim predicts lower summer electricity use near trees, and the finding shows exactly that in similar homes, so the claim becomes more likely. The result is not the opposite one. The finding measures the claim's own variable (summer electricity use) in the claim's own group (homes near street trees).`,
      },
    ],
  },
  [r`A claim has a result and a reason ('X happens because of Y'). Why is a finding that shows only the result weak support?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text grants that towns with a weekly market have more small farms, and claims that this is because the market gives farmers a place to sell directly to buyers. One option reads: 'Towns with a weekly market have more small farms than towns without one.'

Why is this option weak support for the claim?`,
        options: [r`It gives the opposite of the result in the claim.`, r`It repeats the result that the text already grants.`, r`It studies a different group from the one claimed.`, r`It offers a rival reason for the result claimed.`],
        correctAnswer: 1,
        explanation: r`The option restates the result (more small farms in market towns) and says nothing about the reason, direct selling. It is not the opposite result, it is about the same towns and farms, and it offers no other reason. Support for a claim with a 'because' has to show the reason at work.`,
      },
      {
        question: r`Students who take notes by hand score higher on essay tests than students who type their notes. Psychologist Nora Lindgren claims that this is because writing by hand forces students to put ideas into their own words.

Which finding, if true, would most directly support Lindgren's claim?`,
        options: [r`Students who wrote by hand outscored typists again on a second essay test.`, r`Students who wrote by hand copied lectures word for word and still scored higher.`, r`Typists told to rephrase every idea scored as high as students who wrote by hand.`, r`Students who wrote by hand said they enjoyed the lectures more than typists did.`],
        correctAnswer: 2,
        explanation: r`The reason given is rephrasing, so the best finding shows rephrasing raising scores even without handwriting. Outscoring typists again only repeats the result. Scoring higher while copying word for word cuts against the reason, since no rephrasing happened, and enjoying the lectures is a different measure.`,
      },
    ],
  },
  [r`A finding gives a different reason for the same result that a claim explains. Does the finding support the claim or weaken it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Graduates of a coding course earn more than other workers do, and the course's founder claims this is because of the skills the course teaches. A reporter finds that the course admits only applicants who already hold high-paying jobs.

What does the reporter's finding do to the founder's claim?`,
        options: [r`It supports the claim by showing the claimed reason at work.`, r`It weakens the claim by giving a rival reason for the result.`, r`It supports the claim by repeating the result that is granted.`, r`It weakens the claim by showing the opposite of the result.`],
        correctAnswer: 1,
        explanation: r`If the course admits only people who already earn a lot, their high pay has a different explanation, so the claim that the skills raise pay is weaker. The finding does not show the skills at work, and it does not repeat or reverse the result: graduates still earn more. It changes the likely reason.`,
      },
      {
        question: r`Ecologist Sara Okoye claims that the fish in a lake grew larger because a new law cut the amount of fishing there. A critic replies that warmer water is the real reason.

Which finding, if true, would best answer the critic?`,
        options: [r`The lake's water temperature did not change in the years when the fish grew larger.`, r`The lake's water temperature rose steadily in the years when the fish grew larger.`, r`The lake's fish were larger after the law took effect than they had been before it.`, r`The lake's visitors said that they supported the law in the years it was in force.`],
        correctAnswer: 0,
        explanation: r`The critic offers a rival reason, warmer water. If the temperature did not change, the rival reason is ruled out and Okoye's claim is stronger. A steady rise in temperature helps the critic. Larger fish after the law is the result both sides accept, and visitors' opinions do not bear on fish size.`,
      },
    ],
  },
  [r`A hypothesis says that A, and not B, causes a result. What kind of finding supports it best?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A restaurant owner thinks that customers tip more because of live music, and not because of the dim lighting that the restaurant always uses on music nights.

Which comparison would test the owner's idea best?`,
        options: [r`Nights with music against nights without, with the lighting kept the same`, r`Nights with music and dim light against nights with neither of the two`, r`Nights with dim light against bright nights, with the music kept the same`, r`Nights at this restaurant against nights at another restaurant nearby`],
        correctAnswer: 0,
        explanation: r`To choose music over lighting, hold the lighting the same and change only the music. Comparing nights with both against nights with neither cannot tell the two apart. Changing the lighting while keeping the music tests the explanation the owner rejects, and a different restaurant changes many things at once.`,
      },
      {
        question: r`Biologists hypothesize that migrating thrushes set their direction by the stars, and not by Earth's magnetic field.

Which finding, if true, would most directly weaken the hypothesis?`,
        options: [r`Under a clear sky with every star in view, thrushes set off in the usual direction.`, r`Under a planetarium's star map that had been rotated, thrushes turned to match it.`, r`Under thick cloud that hid every star, thrushes still set off in the usual direction.`, r`Under a clear sky, thrushes flew farther each night than they did under thick cloud.`],
        correctAnswer: 2,
        explanation: r`With the stars hidden and only the magnetic field left, the birds still find their direction, so the stars cannot be what they need. A clear sky offers both cues and decides nothing. Turning with a rotated star map supports the hypothesis, and distance flown per night is not about direction.`,
      },
    ],
  },
  [r`The stem says 'weaken' or 'undermine.' What question do you ask of each option, and which wrong option is most tempting?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A city claims that a new bus lane shortened riders' commutes. The stem asks which finding would most directly undermine the claim, and a student chooses: 'Riders' average commute fell by six minutes after the lane opened.'

What went wrong?`,
        options: [r`The choice supports the claim, and the stem asked for the reverse.`, r`The choice is about the wrong group, since the claim is about drivers.`, r`The choice measures the wrong thing, since the claim is about fares.`, r`Nothing went wrong, since a six-minute drop undermines the claim.`],
        correctAnswer: 0,
        explanation: r`A six-minute drop in riders' commutes is what the claim predicts, so the choice supports the claim when the stem asked for a finding that undermines it. The group (riders) and the measure (commute time) both match the claim. The student did not check the verb in the stem.`,
      },
      {
        question: r`An engineer claims that a new coating slows the rusting of steel bolts kept outdoors.

Which finding, if true, would most directly undermine the engineer's claim?`,
        options: [r`Coated bolts rusted through in twice as many months as uncoated bolts did.`, r`Coated bolts cost about three times as much to produce as uncoated bolts did.`, r`Coated bolts rusted through in the same number of months as uncoated bolts did.`, r`Coated copper pipes stayed bright for longer than uncoated copper pipes did.`],
        correctAnswer: 2,
        explanation: r`If coated and uncoated bolts rust through in the same time, the coating did not slow rusting, so the claim is less likely. Taking twice as many months to rust through means rusting was slower, which supports the claim. Cost is a different measure, and copper pipes are a different material from the steel bolts in the claim.`,
      },
    ],
  },
  [r`A weakening finding usually takes one of three forms. What are they?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Biologists hypothesize that the frogs in one pond begin calling each spring because the water has warmed.

Which finding, if true, would most directly weaken the hypothesis?`,
        options: [r`In a year when the water warmed early, the frogs began calling before the usual date.`, r`In most years, the frogs call more loudly at night than they do during the day.`, r`In a year when the water stayed cold, the frogs began calling on the usual date.`, r`In a pond nearby, toads began calling in the week when the water there warmed.`],
        correctAnswer: 2,
        explanation: r`Calling on the usual date in a cold year is the effect without the claimed cause, so warm water cannot be what starts the calling. Earlier calling in an early-warming year is what the hypothesis predicts. Loudness at night is a different measure, and toads in another pond are a different group.`,
      },
      {
        question: r`A historian claims that a medieval village paid its taxes in coins that were struck in the village itself.

Which finding, if true, would most directly weaken the historian's claim?`,
        options: [r`Digs across the whole village have found no trace of a mint or of minting tools.`, r`Digs across the whole village have found coins stamped with the village's name.`, r`Digs across the whole village have found that most houses had floors of stone.`, r`Records from a larger town nearby show that it paid its own taxes in grain.`],
        correctAnswer: 0,
        explanation: r`Striking coins in the village requires a mint, and finding no trace of one removes something the claim needs. Coins stamped with the village's name would support the claim. Stone floors are beside the point, and how a different town paid its taxes says nothing about this village.`,
      },
    ],
  },
  [r`A claim says that a change caused a result. What 'rival explanation' finding weakens it most?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A gym claims that its new phone app caused members to exercise more often during the spring.

Which piece of information would best test the claim for a rival explanation?`,
        options: [r`Whether members with the app said that they enjoyed using it each week`, r`Whether members with the app exercised more than the gym had expected`, r`Whether members without the app also exercised more in the same months`, r`Whether the app cost the gym more to build than its older website did`],
        correctAnswer: 2,
        explanation: r`If members without the app also exercised more, the rise happened without the claimed cause, and something else, such as spring weather, could explain it. Whether members liked the app, whether the rise beat expectations and what the app cost do not show whether the rise would have happened anyway.`,
      },
      {
        question: r`A school added a daily reading hour, and its reading scores rose by 8 points that year. Scores at the district's other schools, which added no reading hour, also rose by 8 points.

Which conclusion is most reasonable?`,
        options: [r`The reading hour probably raised the scores across the district.`, r`The reading hour probably lowered the scores at the one school.`, r`Something other than reading scores should have been measured.`, r`Something other than the reading hour probably raised the scores.`],
        correctAnswer: 3,
        explanation: r`Scores rose by the same amount at schools with no reading hour, so the result appeared without the change, and another cause is likely. The other schools never had the reading hour, so it cannot have raised their scores. Nothing shows scores falling, and reading scores are the right thing to measure.`,
      },
    ],
  },
  [r`Wrong options are usually on the topic but miss the claim. What are the three near misses?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text claims that honeybee colonies fed a probiotic survive the winter at higher rates. One option reads: 'Colonies fed the probiotic produced more honey the following summer than colonies that were not fed it.'

Which near miss is this option?`,
        options: [r`Wrong variable: honey, not winter survival`, r`Wrong group: wasps, not honeybee colonies`, r`Wrong direction: lower survival, not higher`, r`No miss: more honey is higher survival`],
        correctAnswer: 0,
        explanation: r`The option is about the right colonies and sounds favorable, but it measures honey production, which the claim never mentions. The claim is about surviving the winter. The group is still honeybee colonies, and nothing in the option reverses the direction of the claim.`,
      },
      {
        question: r`A text claims that river otters returned to a valley because the river's water became cleaner. The stem asks for support, and the options are four findings.

Which option measures a variable (a kind of result) that the claim never mentions?`,
        options: [r`Otters returned first to the stretches where pollution had fallen the most.`, r`Otters returned first to the stretches where pollution had fallen the least.`, r`Beavers returned first to the stretches where pollution had fallen the most.`, r`Otters in the valley now weigh more than otters there did a century ago.`],
        correctAnswer: 3,
        explanation: r`The claim is about otters returning as the water got cleaner, and the weight of otters is a variable it never mentions. Returning first where pollution fell most is the supporting finding. Returning where it fell least has the direction wrong, and the beaver finding has the wrong group, but both still measure returning and pollution.`,
      },
    ],
  },
  [r`An option is on the topic, but if it were true the claim would be neither more nor less likely. Can it be the answer to a weaken question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Researchers claim that a population of harbor seals fell because the fish that the seals eat had been overfished.

Which finding, if true, would most directly weaken the researchers' claim?`,
        options: [r`The seals' main prey fish was as plentiful after the decline as it had been before.`, r`The seals' main prey fish was far scarcer after the decline than it had been before.`, r`The adult seals in the population are heavier than the young seals of the same sex.`, r`The seals in the population rest on rocks near the shore for several hours a day.`],
        correctAnswer: 0,
        explanation: r`If the prey fish was as plentiful as ever, the shortage the claim depends on did not exist, so the claim is less likely. Scarcer prey supports the claim. The findings about adult weight and resting on rocks are about seals but leave the claim exactly as likely as before, so neither can be a weakener.`,
      },
      {
        question: r`A text claims that students who eat breakfast score higher on morning tests than students who skip it.

Which finding would have no bearing on the claim, neither supporting nor weakening it?`,
        options: [r`Students who eat breakfast scored higher on morning tests than those who skip it.`, r`Students who eat breakfast choose cereal far more often than they choose eggs.`, r`Students who eat breakfast scored lower on morning tests than those who skip it.`, r`Students who skip breakfast scored the same on morning tests as those who eat it.`],
        correctAnswer: 1,
        explanation: r`What students choose for breakfast tells nothing about test scores, so the claim is neither more nor less likely. Higher scores for breakfast eaters support the claim. Lower scores and equal scores both weaken it, since the claim predicts a difference in favor of those who eat.`,
      },
    ],
  },
  [r`A claim about a character has two parts joined by 'while,' 'yet' or 'although.' What must the right quotation do, and what is the half-right trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student claims that in a novel Mr. Dace is feared by his clerks although he never raises his voice. One option reads: 'Mr. Dace never raised his voice; he asked for the ledger as softly as another man might ask for the salt.'

Why does this quotation fail to illustrate the claim?`,
        options: [r`It shows the clerks' fear of him but not his quiet voice.`, r`It shows his quiet voice but not the clerks' fear of him.`, r`It shows the opposite of the quiet voice in the claim.`, r`It shows the opposite of the clerks' fear in the claim.`],
        correctAnswer: 1,
        explanation: r`The quotation shows one part of the claim, that Mr. Dace speaks softly, and says nothing about how the clerks feel, so it is half right. It does not show the fear, and it does not contradict either part. A quotation has to show every part of a two-part claim.`,
      },
      {
        question: r`In an 1899 essay, the gardener Maud Ellery writes about weeds. A student claims that Ellery admires wild plants while admitting that they ruin her vegetable beds.

Which quotation from the essay most effectively illustrates the claim?`,
        options: [r`'The bindweed has strangled my beans again, and I have nothing to say of it that could be printed.'`, r`'I stood a full minute admiring the white trumpets of the bindweed that grows along the lane.'`, r`'My neighbor keeps her beds free of every weed, and I admire her patience more than her garden.'`, r`'The bindweed has strangled my beans again, and I stood a full minute admiring its white trumpets.'`],
        correctAnswer: 3,
        explanation: r`Only the quotation in which the bindweed strangles the beans and Ellery stops to admire its flowers shows both the damage and the admiration. The quotation with nothing printable shows the damage without admiration, and the one set along the lane shows admiration without damage. The line about her neighbor admires a person, not a wild plant.`,
      },
    ],
  },
  [r`What extra step do quotations from poems need before you judge them against the claim?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a poem addressed to winter, a student claims, the speaker welcomes the season as a time of rest.

Which quotation from the poem most effectively illustrates the claim?`,
        options: [r`'Come, frost, and do your worst upon the field; / I shall not grant you one more inch of yield.'`, r`'The frost came early, silvering the wheat, / and caught the reapers with their work half done.'`, r`'O for the loud green mornings of July, / when every hedge was busy and awake by five.'`, r`'Come, frost, and lay the furrows down to sleep; / I too have earned the quiet that you keep.'`],
        correctAnswer: 3,
        explanation: r`In plain words, the quotation with "lay the furrows down to sleep" invites the frost to put the fields to sleep and says the speaker has earned the same quiet: a welcome, and rest. The quotation that dares the frost to do its worst resists winter. The early frost catching the reapers is an unwelcome interruption, and the July lines long for summer.`,
      },
      {
        question: r`A student claims that the speaker of a poem cannot stop thinking about the home they left. One option reads: 'I shut the gate; the gate has not shut me: / it swings in every dream I have at sea.'

Put into plain words, does the quotation illustrate the claim?`,
        options: [r`Yes: it says they plan to sail home and open the gate once again.`, r`Yes: it says the gate they closed keeps coming back to them in dreams.`, r`No: it says they closed the gate and have not thought of it since.`, r`No: it says the gate was closed against them by somebody else.`],
        correctAnswer: 1,
        explanation: r`In plain words: I closed the gate when I left, but it has not let me go, and I dream of it constantly. That is a speaker who keeps thinking of home. The lines mention no plan to return, they say the opposite of forgetting, and the speaker is the one who shut the gate.`,
      },
    ],
  },
  [r`What is the echo trap in quotation questions, and how do you avoid it?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A student claims that the narrator of a memoir believes patience mattered more to her success than talent did. Another student picks this quotation because it contains the word 'talent': 'Talent was the word on every tongue in that school, and I heard it until I was sick of it.'

What is the problem with the choice?`,
        options: [r`It repeats the claim in full, which makes it too obvious to be the answer.`, r`It repeats a word from the claim but never says that patience mattered more.`, r`It shows that patience mattered but leaves out any mention of talent.`, r`It has no problem, since sharing a key word with the claim is enough.`],
        correctAnswer: 1,
        explanation: r`The quotation echoes 'talent' from the claim, but its meaning is only that the narrator was tired of hearing the word. It says nothing about patience or about which mattered more. It does not state the claim, it does not mention patience, and a shared word is never enough: the meaning has to match.`,
      },
      {
        question: r`In a 1908 novel, old Tobias built the stone bridge below the village. A student claims that Tobias is proud of the bridge.

Which quotation from the novel most effectively illustrates the claim?`,
        options: [r`'Tobias walked his grandsons across it every Sunday, and had them count the stones he had set.'`, r`'Pride, said Tobias, was what had brought the old bridge down, and he wanted no part of it.'`, r`'Tobias had been proud of his orchard once, before the blight came and took the pear trees.'`, r`'The bridge was built in a dry summer, when the river ran low enough for a child to wade.'`],
        correctAnswer: 0,
        explanation: r`Making his grandsons count the stones he set shows pride in the bridge without using the word. The quotation that begins with 'Pride' echoes the claim but has Tobias rejecting pride, and the orchard quotation is proud of the wrong thing. The dry summer is only background about when the bridge was built.`,
      },
    ],
  },
}
