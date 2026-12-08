import type { CardCheckVariants } from '@/lib/flashcard-check-core'

/**
 * Further card-check questions for part of `sat-words-in-context-meaning`, keyed by the card's exact
 * front text (the card's first question is in the set's own check file).
 * calc cards: 6 more; concept cards: 2 more. Gate: scripts/flashcard-checks/validate-variants.ts.
 */
const r = String.raw

export const variants: Record<string, CardCheckVariants> = {
  [r`'As used in the text, what does the word most nearly mean?' What is the method for this question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Mina is answering a "most nearly means" question on the sentence "The umpire's ruling was fair to both teams". She covers "fair" and says "even-handed". What is her next step?`,
        options: [r`Put each option into the sentence in place of "fair"`, r`Pick whichever option is the best-known sense of "fair"`, r`Pick the option closest to the topic of sports and games`, r`Check which option has the same word length as "fair"`],
        correctAnswer: 0,
        explanation: r`After saying her own word, she substitutes each option into the full sentence and keeps the one that leaves the meaning unchanged. The best-known sense of a word is the most common wrong answer, so choosing by familiarity is a mistake. Matching the topic or the length of the word tests nothing about meaning.`,
      },
      {
        question: r`The crew's command of the ship's old engines impressed the inspector: they could name every valve and repair any of them in the dark. As used in the text, what does the word "command" most nearly mean?`,
        options: [r`instruction`, r`leadership`, r`mastery`, r`demand`],
        correctAnswer: 2,
        explanation: r`The words after the colon show deep knowledge and skill, and "the crew's mastery of the ship's old engines" keeps the sentence's meaning. "Instruction" and "demand" come from the sense of giving an order, and "leadership" from commanding people. Substituted into the sentence, none of them fits "of the ship's old engines" or the evidence about valves and repairs.`,
      },
    ],
  },
  [r`In a 'most nearly means' question, which wrong answer is the most common?`]: {
    kind: 'concept',
    more: [
      {
        question: r`After the storm, the crew found that the mast had a slight list, and they shifted cargo to the other side to bring the boat upright again. As used in the text, what does the word "list" most nearly mean?`,
        options: [r`record`, r`menu`, r`crack`, r`tilt`],
        correctAnswer: 3,
        explanation: r`The crew moves cargo to bring the boat "upright", so the mast was leaning: a "tilt". "Record" and "menu" come from the everyday meaning of a list of items, which a mast cannot have. "Crack" is storm damage a reader might expect, but shifting cargo would not mend a crack.`,
      },
      {
        question: r`A text reads: "The scientist's findings met with a cool reception at the conference: few questions and thin applause." Here "cool" means "unfriendly". Which wrong option would be the everyday-meaning trap?`,
        options: [r`eager and welcoming`, r`low in temperature`, r`short and hurried`, r`crowded and noisy`],
        correctAnswer: 1,
        explanation: r`The everyday meaning is the first sense that comes to mind, and for "cool" that is temperature. It is a real meaning of the word that this sentence is not using. "Eager and welcoming" would be a reversed option, while "short and hurried" and "crowded and noisy" are not meanings of "cool" at all.`,
      },
    ],
  },
  [r`What is a 'context word' trap in a 'most nearly means' question?`]: {
    kind: 'concept',
    more: [
      {
        question: r`A text reads: "The pitcher's delivery was so smooth that batters rarely guessed where the ball would go." For "delivery", the options are "motion", "shipment", "birth" and "accuracy". Which one is a context word, not a meaning of "delivery" at all?`,
        options: [r`shipment`, r`accuracy`, r`motion`, r`birth`],
        correctAnswer: 1,
        explanation: r`"Accuracy" belongs to the topic of pitching, but "delivery" never means accuracy, so it is the context word. "Shipment" and "birth" are real meanings of "delivery" that this sentence is not using. "Motion" is the meaning the text does use: the way the pitcher throws.`,
      },
      {
        question: r`The river's current is strongest in April, when snowmelt from three valleys pours into it at once. As used in the text, what does the word "current" most nearly mean?`,
        options: [r`modern`, r`charge`, r`flood`, r`flow`],
        correctAnswer: 3,
        explanation: r`The text is about moving river water, so "current" means "flow". "Modern" is the everyday adjective meaning and "charge" comes from electric current; both are real senses that fail in this sentence. "Flood" is a context word suggested by snowmelt pouring in: the word "current" cannot mean a flood, and the text never says the river overflows.`,
      },
    ],
  },
  [r`A text from the 1800s uses a familiar word such as 'fortune'. Which meaning is probably the trap?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Before engaging the new steward, my father wrote to the man's last employer and received in reply an excellent character of him, which settled the matter. As used in the text, what does the word "character" most nearly mean?`,
        options: [r`personality`, r`performer`, r`reference`, r`handwriting`],
        correctAnswer: 2,
        explanation: r`Something written by a past employer and "received in reply" is a testimonial: a "reference". "Personality" is the modern meaning, but a personality cannot arrive by post. "Performer" comes from a character in a play, and "handwriting" from a written character; neither is what an employer sends about a servant.`,
      },
      {
        question: r`Lady Ashby received the tenants with great condescension, asking after each child by name, and they went home delighted by her kindness. As used in the text, what does the word "condescension" most nearly mean?`,
        options: [r`graciousness`, r`arrogance`, r`reluctance`, r`suspicion`],
        correctAnswer: 0,
        explanation: r`The tenants go home "delighted by her kindness", so in this older text the word names courtesy shown by a person of high rank: "graciousness". "Arrogance" is the modern meaning, which the tenants' delight rules out. "Reluctance" and "suspicion" are contradicted by a hostess who asks after each child by name.`,
      },
    ],
  },
  [r`In older or formal writing, what can 'want' and 'sensible of' mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`She was sensible of a change in the room the moment she entered: the talk had stopped, and no one would meet her eye. As used in the text, what does the word "sensible" most nearly mean?`,
        options: [r`reasonable`, r`cautious`, r`fearful`, r`conscious`],
        correctAnswer: 3,
        explanation: r`She notices the silence and the turned-away eyes at once, so she is aware, or "conscious", of the change. "Reasonable" is the modern meaning and cannot be followed by "of a change". "Cautious" and "fearful" are feelings the scene might produce, but the sentence says only that she perceived the change.`,
      },
      {
        question: r`Which sentence uses "want" in its older sense of "lack"?`,
        options: [r`The scheme failed for want of funds.`, r`They want a house with a garden.`, r`He did not want to leave so soon.`, r`The children want their supper.`],
        correctAnswer: 0,
        explanation: r`In "failed for want of funds", the scheme fails because funds are missing, so "want" means lack. In the other three sentences, people wish for a house, wish to stay and wish for supper, which is the modern meaning, desire.`,
      },
    ],
  },
  [r`In older writing, what can 'intelligence', 'humour' and 'discover' mean?`]: {
    kind: 'concept',
    more: [
      {
        question: r`My uncle came down to breakfast in an ill humour, and we children knew better than to speak until he had finished his tea and read his letters. As used in the text, what does the word "humour" most nearly mean?`,
        options: [r`comedy`, r`joking`, r`temper`, r`health`],
        correctAnswer: 2,
        explanation: r`The children keep silent around him, so he is in a bad mood: "temper". "Comedy" and "joking" come from the modern meaning, which makes no sense with "ill" and wary children. "Health" is a context word suggested by "ill", but a man who is merely unwell is no reason for children to fear speaking.`,
      },
      {
        question: r`Though she smiled and spoke calmly, a slight tremor in her voice discovered her fear to everyone at the table. As used in the text, what does the word "discovered" most nearly mean?`,
        options: [r`located`, r`revealed`, r`invented`, r`concealed`],
        correctAnswer: 1,
        explanation: r`"Though" sets her calm manner against the tremor, which let everyone see her fear: it "revealed" it. "Located" is the modern meaning of finding something, but the tremor shows the fear "to everyone"; it does not find it. "Invented" is another modern sense, and "concealed" is the reverse.`,
      },
    ],
  },
  [r`Literal or figurative? What do you ask before you test the options?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Years of small disagreements had poisoned the partnership, and by spring the two founders spoke to each other only through their lawyers. As used in the text, what does the word "poisoned" most nearly mean?`,
        options: [r`soured`, r`sickened`, r`dosed`, r`healed`],
        correctAnswer: 0,
        explanation: r`The word is attached to "partnership", an idea, so nothing was physically poisoned: the relationship turned bitter, or "soured". "Sickened" and "dosed" are the physical meanings, which need a body. "Healed" is the reverse of founders who speak only through lawyers.`,
      },
      {
        question: r`In the sentence "The committee weighed the two proposals for a month", what is "weighed" attached to, and so what does it mean?`,
        options: [r`Proposals, which are objects, so it means "put on a scale"`, r`A month, which is a time, so it means "lasted"`, r`The committee, which is people, so it means "burdened"`, r`Proposals, which are ideas, so it means "considered"`],
        correctAnswer: 3,
        explanation: r`"Weighed" acts on the proposals, and proposals are ideas, so the use is figurative: the committee considered them. Treating the proposals as objects gives the literal meaning, which is the trap in a text about decisions. "Lasted" and "burdened" attach the word to the wrong part of the sentence.`,
      },
    ],
  },
  [r`In a science text, which meaning of a word like 'culture' or 'fault' is often the right one?`]: {
    kind: 'concept',
    more: [
      {
        question: r`The seedlings were raised in a sterile medium of sand and peat so that no soil fungus could reach their roots. As used in the text, what does the word "medium" most nearly mean?`,
        options: [r`midpoint`, r`material`, r`broadcast`, r`moisture`],
        correctAnswer: 1,
        explanation: r`A medium "of sand and peat" in which roots grow is a physical substance: a "material". "Midpoint" comes from the sense of something in the middle, and "broadcast" from news media; neither can be made of sand. "Moisture" is a context word about growing plants, not a meaning of "medium".`,
      },
      {
        question: r`The telescope's resolution is fine enough to separate two stars that older instruments showed as a single point of light. As used in the text, what does the word "resolution" most nearly mean?`,
        options: [r`decision`, r`ending`, r`sharpness`, r`pledge`],
        correctAnswer: 2,
        explanation: r`An instrument that separates two close stars has fine detail, so the technical meaning applies: "sharpness". "Decision" and "pledge" are the idea meanings (a firm resolution, a New Year's resolution), which a telescope cannot have. "Ending" comes from the resolution of a story.`,
      },
    ],
  },
  [r`Tone blank: the options share one core meaning (firm, stubborn, determined). How do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Residents who opposed the new tower called its design ______, complaining that the mirrored glass and gold trim were there only to be noticed. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`striking`, r`elegant`, r`showy`, r`modest`],
        correctAnswer: 2,
        explanation: r`The blank reports the view of opponents who are "complaining", so the word for eye-catching must carry a minus sign: "showy". "Striking" and "elegant" present an eye-catching design with approval, the wrong sign. "Modest" is the reverse of mirrored glass and gold trim.`,
      },
      {
        question: r`The biographer plainly admires the explorer, yet she reports that his rivals found him ______, a man who would stake his crew's lives on a guess. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`daring`, r`reckless`, r`fearless`, r`timid`],
        correctAnswer: 1,
        explanation: r`The blank reports the rivals' opinion, not the biographer's, and staking lives "on a guess" is a criticism, so the minus word is needed: "reckless". "Daring" and "fearless" praise the same risk-taking and would suit the biographer's own voice. "Timid" is the reverse.`,
      },
    ],
  },
  [r`Two options point the same way, but one goes further (weakened, destroyed; suggests, proves). How do you choose?`]: {
    kind: 'concept',
    more: [
      {
        question: r`Only one of the twenty wells tested showed any trace of the solvent, and that trace was far below the legal limit. The report describes the contamination as ______. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`severe`, r`rampant`, r`absent`, r`slight`],
        correctAnswer: 3,
        explanation: r`One well in twenty with a trace far below the limit is a small amount of contamination: "slight". "Severe" and "rampant" are too strong for those numbers. "Absent" goes too far the other way, because one well did show a trace.`,
      },
      {
        question: r`In every one of the 300 trials, without exception, the alloy kept its shape at 900 degrees. The results ______ that the alloy can withstand that temperature. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`establish`, r`suggest`, r`dispute`, r`assume`],
        correctAnswer: 0,
        explanation: r`"In every one" of 300 trials and "without exception" earn the strong word: the results "establish" the claim. "Suggest" points the right way but is weaker than this evidence supports, so it is less precise. "Dispute" is the reverse, and results cannot "assume" anything.`,
      },
    ],
  },
  [r`What do 'not X but ______' and 'less X than ______' ask for?`]: {
    kind: 'concept',
    more: [
      {
        question: r`For most of the town, the storm was less a disaster than ______: a few fences came down, and the power was out for an hour. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`a catastrophe`, r`a nuisance`, r`a blessing`, r`a mystery`],
        correctAnswer: 1,
        explanation: r`"Less a disaster than" asks for a weaker neighbor of "disaster". Fallen fences and an hour without power are a minor bother: "a nuisance". "A catastrophe" is as strong as the word being rejected. Nothing good came of the storm and nothing about it was unexplained.`,
      },
      {
        question: r`Calling the discovery "helpful" undersells it. For the field it was not merely helpful but ______: every textbook written since has been organized around it. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`convenient`, r`adequate`, r`foundational`, r`damaging`],
        correctAnswer: 2,
        explanation: r`"Not merely helpful but" says "helpful" does not go far enough and asks for a stronger neighbor. A discovery that every later textbook is built around is "foundational". "Convenient" and "adequate" are no stronger than "helpful", and "damaging" is the reverse.`,
      },
    ],
  },
  [r`What is register, and how does it rule out an option?`]: {
    kind: 'concept',
    more: [
      {
        question: r`In a formal letter to the board, the director wrote that the delay was ______ and that a revised schedule would follow within the week. Which choice completes the text with the most logical and precise word or phrase?`,
        options: [r`regrettable`, r`a real drag`, r`heartbreaking`, r`hilarious`],
        correctAnswer: 0,
        explanation: r`A formal letter about a delay calls for a formal, measured word: "regrettable". "A real drag" has the right meaning but a casual register that does not belong in a letter to a board. "Heartbreaking" is too dramatic for a schedule slip, and "hilarious" has the wrong attitude altogether.`,
      },
      {
        question: r`A journal article reports, in careful language, that a medicine lowered fevers slightly faster than a placebo did. Why is "miraculous" the wrong word for the result?`,
        options: [r`It is too casual for an article in a journal`, r`It reverses what the article says happened`, r`It cannot describe the effect of a medicine`, r`It is far more dramatic than the text around it`],
        correctAnswer: 3,
        explanation: r`The article is measured and the effect is small, so a word as dramatic as "miraculous" does not match its register. The word is not casual, and it points the same way as the result, since the medicine did help. It can describe a medicine's effect; it is simply far too large a word for this one.`,
      },
    ],
  },
}
