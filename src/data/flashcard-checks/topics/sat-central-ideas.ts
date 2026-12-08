import type { CardCheck } from '@/lib/flashcard-check-core'

/**
 * Card-check questions for the cards of `sat-central-ideas`: one per card, keyed by the
 * card's exact front text. Each asks the student to use the card's idea in a
 * new situation. Gate: scripts/flashcard-checks/validate.ts.
 */
const r = String.raw

export const checks: Record<string, CardCheck> = {
  [r`What two tests must the right answer to a main-idea question pass?`]: {
    question: r`Leafcutter ants do not eat the leaves they carry home. They chew the leaves into a paste and grow a fungus on it, and the fungus is their food. Colonies weed and fertilize these gardens much as farmers tend fields.

Which choice best states the main idea of the text?`,
    options: [
      r`Leafcutter ants chew the leaves they cut into a paste.`,
      r`Leafcutter ants are the most skilled farmers of all insects.`,
      r`Leafcutter ants farm a fungus on cut leaves for their food.`,
      r`Insects of many kinds find their food in surprising ways.`,
    ],
    correctAnswer: 2,
    explanation: r`Only the choice about farming a fungus for food covers the whole text (the leaves, the fungus and the tending) and claims nothing more. Chewing leaves into a paste is one step. "The most skilled farmers of all insects" claims more than the text says, and the choice about insects of many kinds is about a wider subject than leafcutter ants.`,
  },
  [r`A main-idea choice is true according to the text. Why can it still be wrong?`]: {
    question: r`Barn owls hunt in near-total darkness. Their dish-shaped faces funnel sound to ears set at slightly different heights, which lets them pinpoint a mouse by hearing alone.

A choice reads: "Many birds have senses suited to the way they hunt." What is wrong with this choice as the main idea of the text?`,
    options: [
      r`It is too broad: the text is about one kind of bird only.`,
      r`It is too narrow: it gives just one detail from the text.`,
      r`It is reversed: the text says the opposite about owls.`,
      r`It is too strong: the text is more cautious about owls.`,
    ],
    correctAnswer: 0,
    explanation: r`The text is about how barn owls hunt by sound, and the choice talks about many birds, a wider subject than the text covers, so it is too broad. It is not a single detail from the text, so it is not too narrow. Nothing in it reverses the text, and it has no strong word such as "all" or "never".`,
  },
  [r`A text opens with what people usually believe, then turns with 'however', 'but' or 'yet'. Where is the main idea?`]: {
    question: r`Camels are widely thought to store water in their humps. However, the hump is fat, an energy reserve. A camel gets through dry spells because its body loses very little water.

Which choice best states the main idea of the text?`,
    options: [
      r`Camels keep a large supply of water stored inside their humps.`,
      r`Camels never need to drink any water at all while in the desert.`,
      r`Camels have humps that are widely admired by desert travelers.`,
      r`Camels carry fat in their humps and survive by conserving water.`,
    ],
    correctAnswer: 3,
    explanation: r`The turn is "However": what follows it is the point, that the hump is fat and the camel survives by losing little water. The choice about water stored in the hump is the belief the text corrects. "Never need to drink any water at all" is stronger than "loses very little water", and the text says nothing about travelers admiring humps.`,
  },
  [r`Which words in a main-idea choice should make you check its strength against the text?`]: {
    question: r`In a trial at one clinic, patients who were sent text reminders missed 30 percent fewer appointments than patients who were not.

Which choice matches the strength of the text?`,
    options: [
      r`Text reminders ensure that patients never miss appointments.`,
      r`Text reminders cut missed appointments at one clinic.`,
      r`Text reminders are proven to work at all clinics.`,
      r`Clinics should send text reminders to all patients.`,
    ],
    correctAnswer: 1,
    explanation: r`The text reports fewer missed appointments at one clinic, and only the choice about one clinic stays at that strength. "Never" turns 30 percent fewer into none. "Proven" and "all clinics" go beyond a single trial, and "should" is a recommendation that the text does not make.`,
  },
  [r`No single sentence states the main idea, or the text reports two findings. What must the right choice do?`]: {
    question: r`Chef Amadou Keita tested how resting affects bread dough. Dough rested overnight in a refrigerator had more flavor than dough rested for two hours on the counter. But dough left for three nights turned sour and baked flat.

Which choice best states the main idea of the text?`,
    options: [
      r`Dough that was left for three nights turned sour and baked flat.`,
      r`A longer rest always gives bread dough a better flavor than before.`,
      r`An overnight rest improved the dough, but a far longer one harmed it.`,
      r`Bread dough should never be kept in a refrigerator before baking.`,
    ],
    correctAnswer: 2,
    explanation: r`The text reports two findings, and the right choice holds both: overnight rest helped, three nights hurt. The choice about three nights gives only the last finding. "Always gives a better flavor" ignores the second finding, and the text never advises against the refrigerator, where the best dough rested.`,
  },
  [r`'According to the text, what is true about X?' What are the three steps?`]: {
    question: r`Glassblower Ren Aoki trained in Osaka before opening a studio in Lisbon. His sister Mai, a chemist, mixes the colored powders he uses, and his apprentice Tiago packs each finished piece.

According to the text, what is true about Mai?`,
    options: [
      r`She trained in Osaka before moving to Lisbon.`,
      r`She prepares the pigments that Ren works with.`,
      r`She packs each piece of glass once it is done.`,
      r`She opened a glass studio of her own in Lisbon.`,
    ],
    correctAnswer: 1,
    explanation: r`The key word is "Mai", and the line about her says she "mixes the colored powders he uses", which "prepares the pigments that Ren works with" says in different words. Training in Osaka and opening a studio are said of Ren, and packing the finished pieces is Tiago's job.`,
  },
  [r`What is the most common trap in a detail question?`]: {
    question: r`Botanist Ama Owusu collected the seeds in Ghana, and her colleague Luis Prado grew them in a greenhouse in Madrid. A student, Jin, later photographed the flowers.

The stem asks what is true about Prado. Which choice uses the text's own words about the wrong person?`,
    options: [
      r`He collected the seeds in Ghana.`,
      r`He grew the seeds in a greenhouse.`,
      r`He sold the seeds to a museum.`,
      r`He disliked working in Madrid.`,
    ],
    correctAnswer: 0,
    explanation: r`"Collected the seeds in Ghana" comes straight from the text, but it is said of Owusu, not Prado: right words, wrong person. Growing the seeds in a greenhouse is what Prado did, so that is the correct detail, not a trap. Selling seeds to a museum and disliking Madrid are not in the text at all.`,
  },
  [r`'Based on the text, why ...?' Which words in the text point to the answer?`]: {
    question: r`The builders of Venice drove thousands of alder trunks into the mud of the lagoon. Because the mud held no oxygen, the wood did not rot, and over centuries it hardened into a base like stone.

Based on the text, why did the wooden trunks last?`,
    options: [
      r`They were cut from alder, the hardest wood in Europe.`,
      r`They were replaced by the builders every hundred years.`,
      r`They hardened over centuries into a base like stone.`,
      r`They stood in mud that lacked the oxygen rot requires.`,
    ],
    correctAnswer: 3,
    explanation: r`The reason word is "Because": the mud held no oxygen, so the wood did not rot. Hardening like stone is what happened later, a result and not the reason. The text names alder but never calls it the hardest wood, and it says nothing about replacing the trunks.`,
  },
  [r`What is a reversed choice in a detail question?`]: {
    question: r`Early pencils used pure graphite, which was soft and broke easily. In 1795 Nicolas Conté mixed powdered graphite with clay, and the clay made the cores hard enough to sharpen to a point.

Which choice reverses what the text says?`,
    options: [
      r`Clay made pencil cores harder than pure graphite was.`,
      r`Conté changed the way pencil cores were made in 1795.`,
      r`Graphite made pencil cores harder than pure clay was.`,
      r`Pure graphite was soft and broke fairly easily.`,
    ],
    correctAnswer: 2,
    explanation: r`The text says clay was added to harden soft graphite. The choice in which graphite does the hardening names the same two materials and swaps their roles, so it is reversed. The other three choices each match a statement in the text.`,
  },
  [r`The stem asks why something happens. A choice states a true result of it. Right or wrong?`]: {
    question: r`Beavers build dams because deep water lets them swim to their food and their lodge without crossing open ground, where wolves hunt. The ponds that form behind the dams also become homes for ducks and frogs.

Based on the text, why do beavers build dams?`,
    options: [
      r`To create ponds where ducks and frogs can live`,
      r`To reach food and shelter safely by water`,
      r`To stop streams from flooding the forest`,
      r`To trap the fish that gather in deep ponds`,
    ],
    correctAnswer: 1,
    explanation: r`The reason follows "because": deep water lets beavers reach food and their lodge away from wolves. Homes for ducks and frogs are a true result of the dams, but a result is not the reason the stem asks for. Flooding and trapping fish are not mentioned in the text.`,
  },
  [r`What is the main idea of a story excerpt, and where do you usually find it?`]: {
    question: r`The following text is from a short story.

Priya had begged for the night shift at the observatory, sure it would be thrilling. By the third hour she had logged forty identical readings and eaten all her biscuits. Then the needle jumped, and she forgot she had ever been bored.

Which choice best states the main idea of the text?`,
    options: [
      r`Priya finds the night shift dull until a sudden reading excites her.`,
      r`Priya regrets asking for the night shift and decides to give it up.`,
      r`Priya logs forty identical readings in three hours at the observatory.`,
      r`Priya is thrilled by every single hour of her first night shift.`,
    ],
    correctAnswer: 0,
    explanation: r`The feeling shifts at "Then": boredom gives way to excitement, and the right choice holds both sides. Nothing shows regret or a decision to quit. The forty readings are one detail, and "thrilled by every single hour" ignores the dull hours before the needle jumped.`,
  },
  [r`A choice for a story or poem states a lesson about life, such as 'hard work is always rewarded'. Keep or reject?`]: {
    question: r`The following text is from a short story.

Halima ran the mile every morning for a year and still finished last at the spring meet. She laced her shoes again the next day.

Which choice should be rejected because it states a moral instead of the main idea of the text?`,
    options: [
      r`Halima keeps on training even after a disappointing race.`,
      r`Halima finishes last at the spring meet after a year of work.`,
      r`Halima goes back to her running the day after the meet.`,
      r`Those who refuse to give up will always succeed in the end.`,
    ],
    correctAnswer: 3,
    explanation: r`"Those who refuse to give up will always succeed" is a lesson about people in general, and the text does not even show Halima succeeding. The other three choices are all statements about Halima and what she does in this text, which is what a main-idea question asks for.`,
  },
  [r`How do you find the main idea of a poem?`]: {
    question: r`The following text is a short poem.

The tide has taken every mark / I pressed into the sand today; / and yet I walk back in the dark / content to have it washed away.

Which choice best states the main idea of the text?`,
    options: [
      r`The speaker is upset that the tide has erased their footprints.`,
      r`The speaker calmly accepts that the marks they made do not last.`,
      r`The speaker walks the beach at night in order to avoid the tide.`,
      r`The speaker warns that the sea destroys whatever people build.`,
    ],
    correctAnswer: 1,
    explanation: r`In plain words: the tide wiped out my marks, and yet I go home content. The turn at "and yet" gives the speaker's feeling, which is acceptance. "Upset" is the wrong feeling, the night walk is not a way of avoiding the tide, and a warning about the sea is a general lesson the speaker never gives.`,
  },
  [r`A poem calls falling petals 'a pink rain'. A choice says the speaker was caught in a storm. What went wrong?`]: {
    question: r`The following text is from a poem.

My grandmother's kitchen was a harbor; / every storm I sailed through ended there.

Which choice best states the main idea of the text?`,
    options: [
      r`The speaker's grandmother lived beside a busy harbor.`,
      r`The speaker often sailed small boats through bad storms.`,
      r`The speaker's grandmother cooked for visiting sailors.`,
      r`The speaker found safety in their grandmother's kitchen.`,
    ],
    correctAnswer: 3,
    explanation: r`"Harbor" and "storm" are images: the kitchen was a safe place to come to after troubles. The choices about a real harbor, real boats and visiting sailors all read those images literally, as if the poem were about the sea.`,
  },
}
