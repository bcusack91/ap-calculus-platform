/**
 * SAT vocabulary deck — words in context for the Digital SAT.
 *
 * Scope (owner rule: not on the exam = not in the program): the Craft &
 * Structure "Words in Context" questions ask for the word that fits a precise
 * academic sentence, or for what a common word means in THIS sentence. So the
 * deck is Tier-2 academic vocabulary that shows up in college-level science,
 * history, social-science and literature passages, plus everyday words used in
 * a secondary sense (novel, qualify, yield, check). No obscure GRE-style words.
 *
 * Every sentence is original. The headword appears bolded in its sentence,
 * sometimes inflected (assert → asserted). The back gives the meaning in that
 * context, one synonym, and, when there is one, the wrong meaning a test-taker
 * is most likely to pick.
 *
 * Seeded as Flashcard rows on the 'sat-words-in-context-blanks' topic
 * ("Words in Context: Completing the Text") by scripts/seed-sat-vocabulary.ts.
 * The topic's strategy cards unlock with its lesson + exit quiz like any
 * topic's cards; the WORD cards trickle in instead, in this list's order
 * (src/lib/vocab-release.ts: 30 for Words in Context, 15 per other SAT
 * topic, or released by the teacher of an SAT class). Until 2026-12-07 the deck sat on
 * 'sat-vocabulary-context', which was cut into two one-hour lessons
 * (src/lib/sat-topic-split.ts); prisma/split-sat-rw.ts moves the existing rows,
 * and a pass on the old topic still unlocks them (satCreditSlugs).
 */
import type { SeedFlashcard } from './types'

export type SatVocabPos = 'n.' | 'v.' | 'adj.' | 'adv.'

export interface SatVocabWord {
  word: string
  pos: SatVocabPos
  /** Original sentence with the word (or an inflection of it) wrapped in **bold**. */
  sentence: string
  /** What the word means in this sentence. */
  definition: string
  synonym: string
  /** A tempting wrong meaning, when the word has one. */
  trap?: string
}

export const SAT_VOCAB_TOPIC_SLUG = 'sat-words-in-context-blanks'
/** Where the deck was seeded before the topic was cut in two (the seed script still finds rows there). */
export const SAT_VOCAB_LEGACY_TOPIC_SLUG = 'sat-vocabulary-context'

const w = (word: string, pos: SatVocabPos, sentence: string, definition: string, synonym: string, trap?: string): SatVocabWord =>
  trap ? { word, pos, sentence, definition, synonym, trap } : { word, pos, sentence, definition, synonym }

export const SAT_VOCABULARY: SatVocabWord[] = [
  // ── Everyday words in a secondary sense (the classic Words in Context trap) ──
  w('novel', 'adj.', 'The team took a **novel** approach, tracking bees with tiny radio tags instead of paint marks.', 'New and original; not done before.', 'innovative', 'Not "related to books."'),
  w('qualify', 'v.', 'The author **qualifies** her praise, noting that the study used only twelve participants.', 'To limit or add reservations to a statement.', 'limit', 'Not "to become eligible."'),
  w('yield', 'v.', 'The excavation **yielded** hundreds of pottery fragments from the same century.', 'To produce or provide as a result.', 'produce', 'Not "to give way" or "to surrender."'),
  w('check', 'v.', 'Cold winters once **checked** the spread of the beetle into northern forests.', 'To hold back or stop the progress of.', 'restrain', 'Not "to verify."'),
  w('sanction', 'v.', 'The city council **sanctioned** the mural, giving the artists official permission to paint.', 'To approve or authorize officially.', 'endorse', 'It can also mean "to penalize"; the sentence decides which.'),
  w('temper', 'v.', 'She **tempered** her criticism by acknowledging how difficult the survey had been to run.', 'To make less strong or less extreme.', 'soften', 'Not "to lose one\'s temper."'),
  w('appreciate', 'v.', 'Few readers at the time **appreciated** how radical the poem\'s structure was.', 'To fully understand or recognize.', 'grasp', 'Not only "to be grateful for."'),
  w('arrest', 'v.', 'The new treatment **arrested** the disease before it reached the roots.', 'To stop or halt.', 'halt', 'Not "to take into police custody."'),
  w('concrete', 'adj.', 'The proposal stayed vague until the planners offered **concrete** figures on cost.', 'Specific and real rather than abstract.', 'specific', 'Not "made of cement."'),
  w('command', 'n.', 'Her **command** of three regional dialects made her an ideal interviewer.', 'Thorough knowledge or mastery.', 'mastery', 'Not "an order."'),
  w('grave', 'adj.', 'The report raised **grave** concerns about the bridge\'s aging supports.', 'Serious and worrying.', 'severe', 'Not "a burial place."'),
  w('impart', 'v.', 'Grandparents in the village **impart** traditional fishing methods to children.', 'To pass on knowledge or a quality.', 'convey'),
  w('realize', 'v.', 'Only after decades did the architect **realize** her plan for a floating library.', 'To make real; to achieve.', 'accomplish', 'Not just "to become aware of."'),
  w('reflect', 'v.', 'The town\'s architecture **reflects** its history as a trading port.', 'To show or reveal.', 'indicate', 'Not "to think deeply."'),
  w('conceive', 'v.', 'Early astronomers could not **conceive** of a universe without a fixed center.', 'To imagine or form an idea of.', 'envision'),
  w('account', 'n.', 'The sailor\'s diary offers a vivid **account** of the storm.', 'A description or report of events.', 'narrative', 'Not "a bank account."'),
  w('bear', 'v.', 'Later experiments **bear out** the theory\'s main prediction.', '"Bear out": to confirm or support.', 'corroborate', 'Not "to carry" or "to tolerate."'),
  w('charge', 'n.', 'The committee\'s **charge** was to review every grant awarded since 2010.', 'An assigned duty or task.', 'mandate', 'Not "a price" or "an accusation."'),
  w('conduct', 'v.', 'Copper wires **conduct** electricity far better than rubber.', 'To transmit or allow to pass through.', 'transmit', 'Not "to lead an orchestra."'),
  w('cultivate', 'v.', 'The mentor program aims to **cultivate** curiosity in young scientists.', 'To develop or encourage.', 'foster', 'Not only "to grow crops."'),
  w('discount', 'v.', 'Historians once **discounted** the letters as forgeries, but new tests confirmed them.', 'To dismiss as unimportant or untrue.', 'disregard', 'Not "to reduce a price."'),
  w('exhaust', 'v.', 'The settlers soon **exhausted** the valley\'s supply of timber.', 'To use up completely.', 'deplete', 'Not "to tire out."'),
  w('figure', 'n.', 'Douglass was a central **figure** in the abolitionist movement.', 'A person, especially an important one.', 'notable person', 'Not "a number" or "a diagram."'),
  w('harbor', 'v.', 'Some voters **harbored** doubts about the new tax even after it passed.', 'To keep a feeling or thought in your mind, often privately.', 'hold', 'Not "a port."'),
  w('keen', 'adj.', 'Owls have **keen** hearing that lets them hunt in total darkness.', 'Sharp and highly sensitive.', 'acute', 'Not "eager," although it can mean that elsewhere.'),
  w('marked', 'adj.', 'There was a **marked** drop in crime after the streetlights were installed.', 'Clearly noticeable.', 'pronounced', 'Not "written on."'),
  w('measured', 'adj.', 'Despite the hostile questions, the senator gave a **measured** reply.', 'Careful and restrained.', 'deliberate', 'Not "sized with a ruler."'),
  w('moderate', 'v.', 'Coastal breezes **moderate** summer temperatures in the city.', 'To make less extreme.', 'soften', 'Not "to host a debate."'),
  w('pedestrian', 'adj.', 'Critics found the film\'s dialogue **pedestrian**, full of familiar lines.', 'Dull and ordinary.', 'mundane', 'Not "someone walking."'),
  w('reserve', 'n.', 'His usual **reserve** vanished when he talked about birds.', 'Restraint in showing feelings.', 'reticence', 'Not "a backup supply."'),
  w('sound', 'adj.', 'The reviewers judged the study\'s methods **sound**.', 'Reliable and well founded.', 'valid', 'Not "a noise."'),
  w('spare', 'adj.', 'The poet\'s **spare** style uses few adjectives and no rhyme.', 'Plain and economical; without excess.', 'austere', 'Not "extra" or "leftover."'),
  w('stem', 'v.', 'Volunteers piled sandbags to **stem** the flow of water into the streets.', 'To stop or hold back.', 'curb', '"Stem from" means "to originate"; this is different.'),
  w('strike', 'v.', 'What **strikes** the reader first is the narrator\'s calm tone.', 'To make a strong impression on.', 'impress', 'Not "to hit."'),
  w('subject', 'v.', 'The samples were **subjected** to extreme heat to test their strength.', 'To cause to undergo something.', 'expose'),
  w('suspend', 'v.', 'The league **suspended** play until the field could be repaired.', 'To stop temporarily.', 'pause', 'Not "to hang."'),
  w('uphold', 'v.', 'The court **upheld** the earlier ruling.', 'To confirm or support.', 'affirm'),
  w('wanting', 'adj.', 'The evidence for the claim was found **wanting**.', 'Lacking; not good enough.', 'deficient', 'Not "desiring."'),
  w('compromise', 'v.', 'A single cracked beam can **compromise** the safety of the whole structure.', 'To weaken or endanger.', 'undermine', 'Not "to reach an agreement."'),
  w('dismiss', 'v.', 'The scientist **dismissed** the rumor as a misreading of her data.', 'To reject as not worth considering.', 'reject', 'Not "to let leave."'),
  w('fragment', 'v.', 'Highways **fragment** forests into patches too small for some species.', 'To break into separate parts.', 'divide'),
  w('hold', 'v.', 'The theory **holds** that languages change faster in isolated groups.', 'To maintain or claim.', 'maintain', 'Not "to grasp."'),
  w('occasion', 'v.', 'The mayor\'s remark **occasioned** a long debate in the council.', 'To cause or bring about.', 'prompt', 'Not "a special event."'),
  w('plastic', 'adj.', 'Young brains are highly **plastic**, reorganizing as children learn.', 'Easily shaped or changed.', 'malleable', 'Not "made of plastic."'),
  w('tender', 'v.', 'After the scandal, the director **tendered** her resignation.', 'To offer formally.', 'submit', 'Not "gentle."'),
  w('capital', 'n.', 'The founders used their savings as **capital** for the first factory.', 'Money used to start or run a business.', 'funds', 'Not "a capital city."'),
  w('champion', 'v.', 'She **championed** the rights of migrant farmworkers for decades.', 'To support or defend a cause.', 'advocate', 'Not "a winner."'),
  w('register', 'v.', 'The instrument can **register** tremors too faint for people to feel.', 'To detect and record.', 'record'),
  w('betray', 'v.', 'His trembling voice **betrayed** his nervousness.', 'To reveal without meaning to.', 'reveal', 'Not "to be disloyal."'),
  w('entertain', 'v.', 'The panel refused to **entertain** the idea of delaying the launch.', 'To consider an idea.', 'consider', 'Not "to amuse."'),
  w('afford', 'v.', 'The hilltop **affords** a clear view of the river delta.', 'To provide or offer.', 'provide', 'Not "to have enough money for."'),
  w('assume', 'v.', 'In the second act, the shy clerk **assumes** the role of leader.', 'To take on a role or quality.', 'adopt', 'Not "to suppose."'),
  w('cast', 'v.', 'The new evidence **casts** doubt on the official timeline.', 'To direct or throw (doubt, light) onto.', 'throw'),
  w('chart', 'v.', 'The biography **charts** her rise from clerk to senator.', 'To trace or record the course of.', 'trace', 'Not "to draw a graph."'),
  w('claim', 'v.', 'The flood **claimed** dozens of homes along the river.', 'To destroy or take.', 'destroy', 'Not "to assert."'),
  w('coin', 'v.', 'The biologist **coined** the term "keystone species" in 1969.', 'To invent a new word or phrase.', 'invent', 'Not "money."'),
  w('pressing', 'adj.', 'Clean water was the region\'s most **pressing** need.', 'Urgent; needing immediate attention.', 'urgent', 'Not "pushing down."'),
  w('rehearse', 'v.', 'The essay **rehearses** familiar arguments before offering a new one.', 'To repeat or list again.', 'recount', 'Not "to practice a performance."'),
  w('settle', 'v.', 'The new fossil should **settle** the debate over when the species appeared.', 'To resolve or decide.', 'resolve'),
  w('telling', 'adj.', 'It is **telling** that the company never released the full report.', 'Revealing; significant.', 'revealing', 'Not "saying out loud."'),
  w('undergo', 'v.', 'The neighborhood **underwent** rapid change after the subway opened.', 'To experience or go through.', 'experience'),
  w('want', 'n.', 'For **want** of reliable records, the founding date remains uncertain.', 'Lack or absence.', 'lack', 'Not "desire."'),
  w('arresting', 'adj.', 'The painting\'s **arresting** colors draw viewers across the gallery.', 'Striking; catching attention.', 'striking'),
  w('anticipate', 'v.', 'The novelist **anticipated** later debates about privacy and technology.', 'To come before and foreshadow.', 'foreshadow', 'Not only "to look forward to."'),
  w('discriminating', 'adj.', 'A **discriminating** listener can hear the difference between the two recordings.', 'Able to judge fine differences.', 'discerning', 'Not "treating people unfairly."'),
  w('exacting', 'adj.', 'The watchmaker\'s **exacting** standards meant months of work per piece.', 'Demanding great care or precision.', 'rigorous'),
  w('fashion', 'v.', 'Residents **fashioned** shelters from driftwood and canvas.', 'To make or shape.', 'construct', 'Not "clothing style."'),
  w('foster', 'v.', 'Shared gardens can **foster** trust among neighbors.', 'To encourage the development of.', 'promote'),
  w('intimate', 'v.', 'The letter **intimates** that the two scientists had quarreled.', 'To suggest indirectly.', 'imply', 'Not "close and personal."'),
  w('grounded', 'adj.', 'Her argument is **grounded** in decades of field data.', 'Based firmly on.', 'founded'),
  w('kindle', 'v.', 'A visit to the observatory **kindled** his lifelong interest in astronomy.', 'To spark or arouse.', 'ignite'),
  w('muted', 'adj.', 'Public reaction to the announcement was **muted**.', 'Restrained; not strong.', 'subdued', 'Not "silenced completely."'),
  w('negotiate', 'v.', 'The hikers carefully **negotiated** the narrow ridge.', 'To travel successfully along or through.', 'navigate', 'Not "to bargain."'),

  // ── Tier-2 academic vocabulary ──
  w('advocate', 'v.', 'The authors **advocate** replacing lawns with native plants.', 'To publicly support or recommend.', 'promote'),
  w('ambivalent', 'adj.', 'Many residents felt **ambivalent** about the stadium: excited by jobs, worried about traffic.', 'Having mixed or conflicting feelings.', 'conflicted', 'Not "indifferent."'),
  w('anomaly', 'n.', 'A warm week in January was an **anomaly** in the long cooling trend.', 'Something that departs from the usual pattern.', 'irregularity'),
  w('arbitrary', 'adj.', 'The boundary seemed **arbitrary**, ignoring rivers, hills and languages alike.', 'Based on chance or whim rather than reason.', 'random'),
  w('assert', 'v.', 'The historian **asserts** that the treaty was signed under pressure.', 'To state firmly.', 'claim'),
  w('bolster', 'v.', 'Data from a second site **bolstered** the team\'s conclusion.', 'To support or strengthen.', 'reinforce'),
  w('candid', 'adj.', 'In a **candid** interview, the coach admitted the strategy had failed.', 'Honest and direct.', 'frank'),
  w('catalyst', 'n.', 'The drought was a **catalyst** for new irrigation methods.', 'Something that causes or speeds up change.', 'spark'),
  w('circumvent', 'v.', 'Traders **circumvented** the tariff by shipping goods through a neighboring port.', 'To find a way around an obstacle or rule.', 'bypass'),
  w('coherent', 'adj.', 'The final chapter ties the scattered episodes into a **coherent** story.', 'Logical and consistent; well organized.', 'unified'),
  w('complacent', 'adj.', 'After years without a flood, the town grew **complacent** about its levees.', 'Too satisfied to notice danger or the need to improve.', 'self-satisfied'),
  w('comprehensive', 'adj.', 'The atlas gives a **comprehensive** survey of the region\'s birds.', 'Complete; including everything.', 'thorough'),
  w('concede', 'v.', 'The critic **concedes** that the novel is beautifully written but finds its plot thin.', 'To admit something is true, often reluctantly.', 'acknowledge'),
  w('constrain', 'v.', 'A small budget **constrained** the scope of the survey.', 'To limit or restrict.', 'restrict'),
  w('contend', 'v.', 'Some linguists **contend** that the two languages share a common ancestor.', 'To argue or claim.', 'maintain', 'It can also mean "to struggle"; read the sentence.'),
  w('contentious', 'adj.', 'Water rights remain a **contentious** issue between the two states.', 'Causing disagreement.', 'controversial'),
  w('contingent', 'adj.', 'Funding for the second phase is **contingent** on the pilot\'s success.', 'Dependent on something else happening.', 'conditional'),
  w('convey', 'v.', 'The composer uses low, slow notes to **convey** grief.', 'To communicate or express.', 'express'),
  w('corroborate', 'v.', 'Tree-ring records **corroborate** the chronicle\'s account of a long drought.', 'To confirm with additional evidence.', 'confirm'),
  w('credible', 'adj.', 'The witness gave a **credible** account that matched the photographs.', 'Believable; trustworthy.', 'plausible'),
  w('cursory', 'adj.', 'A **cursory** reading misses the poem\'s hidden second meaning.', 'Hasty and not thorough.', 'superficial'),
  w('daunting', 'adj.', 'Cataloging a million insect specimens was a **daunting** task.', 'Seeming so hard that it discourages you.', 'intimidating'),
  w('deference', 'n.', 'Out of **deference** to the elders, the council waited for them to speak first.', 'Polite respect for others\' wishes or judgment.', 'respect'),
  w('deliberate', 'adj.', 'The painter made **deliberate** choices to leave parts of the canvas bare.', 'Done on purpose; carefully considered.', 'intentional'),
  w('depict', 'v.', 'The mural **depicts** the town\'s founding as a peaceful event.', 'To represent or show.', 'portray'),
  w('deter', 'v.', 'Bright lights **deter** deer from entering the orchard.', 'To discourage or prevent.', 'discourage'),
  w('diminish', 'v.', 'The river\'s flow **diminished** as upstream farms drew more water.', 'To become or make smaller.', 'decrease'),
  w('discern', 'v.', 'Without a microscope, it is hard to **discern** the two species.', 'To detect or tell apart.', 'distinguish'),
  w('disparate', 'adj.', 'The anthology gathers **disparate** voices, from sailors to queens.', 'Very different; not alike.', 'dissimilar', 'Not "desperate."'),
  w('dispel', 'v.', 'The museum\'s exhibit aims to **dispel** myths about wolves.', 'To make a belief or feeling disappear.', 'banish'),
  w('disseminate', 'v.', 'Pamphlets helped **disseminate** the reformers\' ideas across the colonies.', 'To spread widely.', 'circulate'),
  w('divergent', 'adj.', 'The two researchers reached **divergent** conclusions from the same data.', 'Different; moving apart.', 'differing'),
  w('elicit', 'v.', 'The survey questions were designed to **elicit** honest answers.', 'To draw out a response.', 'evoke', 'Not "illicit" (illegal).'),
  w('eloquent', 'adj.', 'Her **eloquent** speech persuaded even skeptical delegates.', 'Fluent and persuasive in speaking or writing.', 'articulate'),
  w('empirical', 'adj.', 'The claim lacked **empirical** support; no one had measured it.', 'Based on observation or experiment.', 'observational'),
  w('emulate', 'v.', 'Young architects tried to **emulate** her use of natural light.', 'To imitate in order to match or surpass.', 'imitate'),
  w('endorse', 'v.', 'Several medical groups **endorsed** the new guidelines.', 'To declare public approval of.', 'support'),
  w('enhance', 'v.', 'Adding compost **enhances** the soil\'s ability to hold water.', 'To improve or increase.', 'improve'),
  w('entail', 'v.', 'Restoring the wetland would **entail** removing two old dams.', 'To involve as a necessary part.', 'require'),
  w('ephemeral', 'adj.', 'Chalk drawings on the sidewalk are **ephemeral**, gone after the first rain.', 'Lasting a very short time.', 'fleeting'),
  w('erode', 'v.', 'Repeated delays **eroded** public trust in the project.', 'To wear away gradually.', 'undermine'),
  w('evoke', 'v.', 'The smell of cedar **evokes** the author\'s childhood summers.', 'To bring a memory or feeling to mind.', 'summon'),
  w('exacerbate', 'v.', 'Paving over wetlands **exacerbated** the flooding.', 'To make a problem worse.', 'worsen'),
  w('exemplify', 'v.', 'The bridge **exemplifies** the engineer\'s love of simple forms.', 'To be a typical example of.', 'illustrate'),
  w('explicit', 'adj.', 'The contract makes **explicit** who owns the recordings.', 'Stated clearly and directly.', 'unambiguous'),
  w('facilitate', 'v.', 'Translators **facilitated** talks between the two delegations.', 'To make easier.', 'ease'),
  w('feasible', 'adj.', 'Engineers doubted that a tunnel under the bay was **feasible**.', 'Possible to do; practical.', 'viable'),
  w('fluctuate', 'v.', 'Fish populations **fluctuate** with water temperature.', 'To rise and fall irregularly.', 'vary'),
  w('hinder', 'v.', 'Heavy fog **hindered** the rescue effort.', 'To slow or get in the way of.', 'impede'),
  w('hypothesize', 'v.', 'The team **hypothesized** that the birds navigate by smell.', 'To propose an explanation to be tested.', 'theorize'),
  w('illuminate', 'v.', 'The newly found letters **illuminate** the poet\'s final years.', 'To clarify or shed light on.', 'clarify'),
  w('impede', 'v.', 'Fallen trees **impeded** traffic on the mountain road.', 'To obstruct or delay.', 'obstruct'),
  w('implicit', 'adj.', 'The speech contained an **implicit** warning to rival nations.', 'Suggested but not stated directly.', 'implied'),
  w('incentive', 'n.', 'Tax credits gave farmers an **incentive** to plant cover crops.', 'Something that motivates an action.', 'motivation'),
  w('inherent', 'adj.', 'Every forecast has some **inherent** uncertainty.', 'Existing as a natural, permanent part.', 'intrinsic'),
  w('innovative', 'adj.', 'The school\'s **innovative** schedule lets students design their own projects.', 'Introducing new ideas or methods.', 'inventive'),
  w('integral', 'adj.', 'Oral storytelling is **integral** to the community\'s identity.', 'Essential to the whole.', 'essential'),
  w('intricate', 'adj.', 'The weavers produced **intricate** patterns using only three colors.', 'Very detailed and complicated.', 'elaborate'),
  w('intrinsic', 'adj.', 'She valued learning for its **intrinsic** rewards, not for grades.', 'Belonging to the thing itself.', 'inherent'),
  w('invoke', 'v.', 'The lawyer **invoked** an old treaty to defend the tribe\'s fishing rights.', 'To cite or appeal to as support.', 'cite'),
  w('mitigate', 'v.', 'Planting trees along streets can **mitigate** summer heat.', 'To make less severe.', 'alleviate'),
  w('mundane', 'adj.', 'The diary records **mundane** details like the price of bread.', 'Ordinary; not exciting.', 'commonplace'),
  w('negligible', 'adj.', 'The difference between the two samples was **negligible**.', 'So small it can be ignored.', 'insignificant'),
  w('notion', 'n.', 'Early studies challenged the **notion** that plants cannot respond to sound.', 'An idea or belief.', 'concept'),
  w('obscure', 'v.', 'Heavy editing **obscured** the original meaning of the letter.', 'To hide or make unclear.', 'conceal'),
  w('offset', 'v.', 'Gains in solar power **offset** the loss of the old coal plant.', 'To balance or make up for.', 'counterbalance'),
  w('paradox', 'n.', 'It is a **paradox** that adding roads can make traffic worse.', 'A situation that seems contradictory but may be true.', 'contradiction'),
  w('peripheral', 'adj.', 'The memo dealt with **peripheral** issues, ignoring the main problem.', 'Minor; at the edge rather than the center.', 'marginal'),
  w('persist', 'v.', 'The custom **persisted** long after its original purpose was forgotten.', 'To continue to exist.', 'endure'),
  w('plausible', 'adj.', 'Volcanic ash is a **plausible** explanation for the cold summer.', 'Reasonable and believable.', 'credible'),
  w('pragmatic', 'adj.', 'The mayor took a **pragmatic** approach, fixing the worst roads first.', 'Practical rather than idealistic.', 'practical'),
  w('precede', 'v.', 'A sharp drop in pressure usually **precedes** the storm.', 'To come before.', 'predate', 'Not "proceed" (to go forward).'),
  w('predominant', 'adj.', 'Oak is the **predominant** tree in these hills.', 'Most common or most powerful.', 'prevailing'),
  w('presume', 'v.', 'The authors **presume** that readers already know the basic chemistry.', 'To suppose without proof.', 'assume'),
  w('prevalent', 'adj.', 'The belief was **prevalent** among sailors of the era.', 'Widespread.', 'common'),
  w('profound', 'adj.', 'The printing press had a **profound** effect on European religion.', 'Very great or far-reaching.', 'deep'),
  w('prolific', 'adj.', 'A **prolific** inventor, she filed more than eighty patents.', 'Producing a great deal.', 'productive'),
  w('proponent', 'n.', '**Proponents** of the plan say it will cut commute times.', 'A person who supports an idea.', 'supporter'),
  w('provisional', 'adj.', 'The council approved a **provisional** budget until the audit was finished.', 'Temporary; for now.', 'interim'),
  w('reconcile', 'v.', 'The biographer struggles to **reconcile** the poet\'s gentle verse with his harsh letters.', 'To make two things consistent.', 'harmonize'),
  w('refute', 'v.', 'Careful measurements **refuted** the claim that the lake was shrinking.', 'To prove wrong.', 'disprove'),
  w('reinforce', 'v.', 'Each new finding **reinforced** the original hypothesis.', 'To strengthen or support.', 'strengthen'),
  w('relegate', 'v.', 'The museum **relegated** the paintings to a storage room for decades.', 'To move to a lower position.', 'demote'),
  w('render', 'v.', 'The flood **rendered** the bridge useless.', 'To cause to become.', 'make'),
  w('replicate', 'v.', 'Other labs could not **replicate** the surprising result.', 'To repeat and get the same outcome.', 'reproduce'),
  w('resilient', 'adj.', 'Coral that survived the heat wave proved unusually **resilient**.', 'Able to recover quickly from difficulty.', 'hardy'),
  w('robust', 'adj.', 'The finding was **robust**, holding up across five different samples.', 'Strong and reliable.', 'sturdy'),
  w('scrutinize', 'v.', 'Editors **scrutinized** every quotation for accuracy.', 'To examine closely.', 'inspect'),
  w('skeptical', 'adj.', 'Many geologists were **skeptical** of the theory at first.', 'Doubtful; not easily convinced.', 'doubtful'),
  w('sparse', 'adj.', 'Vegetation is **sparse** on the windy upper slopes.', 'Thinly scattered.', 'scant'),
  w('speculate', 'v.', 'Scholars can only **speculate** about why the city was abandoned.', 'To form a theory without firm evidence.', 'conjecture'),
  w('stagnant', 'adj.', 'Wages remained **stagnant** while prices rose.', 'Not growing or changing.', 'static'),
  w('subordinate', 'adj.', 'In the novel, romance is **subordinate** to the theme of survival.', 'Less important; secondary.', 'secondary'),
  w('subtle', 'adj.', 'The changes in the bird\'s song are **subtle** but measurable.', 'Slight and hard to notice.', 'faint'),
  w('supplant', 'v.', 'Digital maps have largely **supplanted** paper ones.', 'To replace.', 'replace'),
  w('sustain', 'v.', 'The spring can **sustain** a small village through the dry season.', 'To keep going; to support.', 'maintain'),
  w('tentative', 'adj.', 'The scientists offered a **tentative** explanation pending more tests.', 'Not certain or fixed.', 'provisional'),
  w('tenuous', 'adj.', 'The link between the two events is **tenuous** at best.', 'Weak or slight.', 'flimsy'),
  w('ubiquitous', 'adj.', 'Smartphones became **ubiquitous** within a decade.', 'Found everywhere.', 'pervasive'),
  w('undermine', 'v.', 'Conflicts of interest can **undermine** trust in research.', 'To weaken gradually.', 'weaken'),
  w('uniform', 'adj.', 'Temperatures in the cave stay **uniform** all year.', 'The same throughout; unchanging.', 'constant'),
  w('viable', 'adj.', 'Only a few of the seeds were still **viable** after a century.', 'Capable of working or living.', 'able to grow'),
  w('vindicate', 'v.', 'Later discoveries **vindicated** the once-mocked explorer.', 'To show to be right.', 'prove right'),
  w('volatile', 'adj.', 'Grain prices were **volatile** during the war years.', 'Likely to change suddenly.', 'unstable'),
  w('wary', 'adj.', 'Farmers were **wary** of the new seed until neighbors tried it.', 'Cautious; on guard.', 'cautious'),
  w('acknowledge', 'v.', 'The author **acknowledges** that her sample was small.', 'To admit or recognize.', 'admit'),
  w('adept', 'adj.', 'Crows are **adept** at solving puzzles to reach food.', 'Very skilled.', 'proficient'),
  w('adverse', 'adj.', 'The drug had few **adverse** effects in trials.', 'Harmful or unfavorable.', 'harmful', 'Not "averse" (unwilling).'),
  w('aesthetic', 'adj.', 'The bridge was built for strength, but its **aesthetic** appeal made it famous.', 'Relating to beauty or art.', 'artistic'),
  w('allude', 'v.', 'The title **alludes** to a well-known myth.', 'To refer to indirectly.', 'hint', 'Not "elude" (to escape).'),
  w('ambiguous', 'adj.', 'The ending is **ambiguous**: readers cannot tell whether the hero survives.', 'Open to more than one meaning.', 'unclear'),
  w('amplify', 'v.', 'Social media **amplified** the protest\'s message.', 'To increase in strength or reach.', 'magnify'),
  w('apprehensive', 'adj.', 'Investors were **apprehensive** about the new regulations.', 'Anxious that something bad will happen.', 'uneasy'),
  w('attribute', 'v.', 'Researchers **attribute** the decline to habitat loss.', 'To regard as caused by.', 'ascribe'),
  w('augment', 'v.', 'The library **augmented** its collection with rare maps.', 'To add to; to increase.', 'expand'),
  w('benevolent', 'adj.', 'The novel\'s **benevolent** landlord forgives his tenants\' debts.', 'Kind and well meaning.', 'charitable'),
  w('bias', 'n.', 'Surveying only city residents introduced a **bias** into the results.', 'A tendency that distorts judgment or data.', 'slant'),
  w('collaborate', 'v.', 'Two rival labs **collaborated** to map the gene.', 'To work together.', 'cooperate'),
  w('commemorate', 'v.', 'A statue **commemorates** the workers who built the canal.', 'To honor the memory of.', 'honor'),
  w('compelling', 'adj.', 'The prosecutor presented **compelling** evidence.', 'Convincing; powerful.', 'persuasive'),
  w('compile', 'v.', 'Volunteers **compiled** a list of every bird seen in the park.', 'To collect and put together.', 'assemble'),
  w('conform', 'v.', 'Not every species **conforms** to the general rule.', 'To follow or match a pattern or rule.', 'comply'),
  w('consensus', 'n.', 'There is broad **consensus** among climatologists on the cause.', 'General agreement.', 'agreement'),
  w('conspicuous', 'adj.', 'The bright red frog is **conspicuous** against the green leaves.', 'Easy to notice.', 'noticeable'),
  w('conventional', 'adj.', 'The architect rejected **conventional** designs in favor of curved walls.', 'Traditional; usual.', 'customary'),
  w('cumulative', 'adj.', 'The **cumulative** effect of small changes was dramatic.', 'Increasing by adding up over time.', 'accumulated'),
  w('curtail', 'v.', 'The city **curtailed** water use during the drought.', 'To reduce or cut short.', 'reduce'),
  w('debunk', 'v.', 'The documentary **debunks** several myths about sharks.', 'To expose as false.', 'discredit'),
  w('deficient', 'adj.', 'Soils in the region are **deficient** in iron.', 'Lacking something needed.', 'lacking'),
  w('delineate', 'v.', 'The treaty **delineated** the border along the river.', 'To describe or mark out precisely.', 'outline'),
  w('denote', 'v.', 'In the diagram, dotted lines **denote** trade routes.', 'To indicate or stand for.', 'signify'),
  w('derive', 'v.', 'Many English words **derive** from Latin.', 'To come from a source.', 'originate'),
  w('detrimental', 'adj.', 'Noise can be **detrimental** to whales\' ability to communicate.', 'Harmful.', 'damaging'),
  w('deviate', 'v.', 'The ship **deviated** from its course to avoid the storm.', 'To depart from a usual path or standard.', 'diverge'),
  w('didactic', 'adj.', 'The fable is openly **didactic**, ending with a moral lesson.', 'Intended to teach.', 'instructive'),
  w('discrepancy', 'n.', 'Auditors found a **discrepancy** between the two sets of records.', 'A difference that should not exist.', 'inconsistency'),
  w('distinct', 'adj.', 'The two dialects are **distinct**, with different words for basic objects.', 'Clearly different or separate.', 'separate'),
  w('dubious', 'adj.', 'The study\'s funding source made its claims **dubious**.', 'Doubtful; questionable.', 'questionable'),
  w('elusive', 'adj.', 'The snow leopard is famously **elusive**.', 'Hard to find or catch.', 'evasive'),
  w('embody', 'v.', 'For many, the park **embodies** the city\'s spirit.', 'To be an expression of an idea or quality.', 'personify'),
  w('encompass', 'v.', 'The reserve **encompasses** forests, marshes and dunes.', 'To include.', 'contain'),
  w('enduring', 'adj.', 'The myth\'s **enduring** appeal is clear from its many retellings.', 'Lasting a long time.', 'lasting'),
  w('esoteric', 'adj.', 'The lecture covered **esoteric** details known only to specialists.', 'Understood by only a small group.', 'obscure'),
  w('evident', 'adj.', 'It was **evident** from the tracks that a bear had passed.', 'Clearly seen or understood.', 'obvious'),
  w('exclusive', 'adj.', 'The two explanations are not mutually **exclusive**; both may be true.', 'Not able to exist together.', 'incompatible'),
  w('exhaustive', 'adj.', 'An **exhaustive** search of the archive turned up no copy.', 'Including every possibility; thorough.', 'thorough', 'Not "tiring."'),
  w('extraneous', 'adj.', 'The editor cut **extraneous** details to keep the story moving.', 'Not relevant; unnecessary.', 'irrelevant'),
  w('fortuitous', 'adj.', 'A **fortuitous** discovery, mold on a forgotten dish, led to penicillin.', 'Happening by lucky chance.', 'accidental'),
  w('fundamental', 'adj.', 'Trust is **fundamental** to any working partnership.', 'Forming a necessary base.', 'basic'),
  w('futile', 'adj.', 'Efforts to stop the spread were **futile** without a vaccine.', 'Useless; producing no result.', 'pointless'),
  w('heterogeneous', 'adj.', 'The class was **heterogeneous**, with students from twelve countries.', 'Made of different kinds.', 'diverse'),
  w('hierarchy', 'n.', 'Wolves in a pack follow a clear **hierarchy**.', 'A ranking system of levels.', 'ranking'),
  w('homogeneous', 'adj.', 'The rock sample was **homogeneous**, with no visible layers.', 'The same throughout.', 'uniform'),
  w('impartial', 'adj.', 'An **impartial** judge reviewed both proposals.', 'Fair; not favoring one side.', 'unbiased'),
  w('imperative', 'adj.', 'It is **imperative** that the samples stay frozen.', 'Absolutely necessary.', 'essential'),
  w('implement', 'v.', 'The school **implemented** a new reading program in the fall.', 'To put a plan into effect.', 'execute'),
  w('incongruous', 'adj.', 'A modern glass tower looked **incongruous** among the old stone houses.', 'Out of place; not fitting.', 'mismatched'),
  w('indifferent', 'adj.', 'The public seemed **indifferent** to the debate over the new flag.', 'Not interested or concerned.', 'apathetic', 'Not "undecided."'),
  w('indispensable', 'adj.', 'Volunteers are **indispensable** to the festival.', 'Absolutely necessary.', 'essential'),
  w('inevitable', 'adj.', 'Given the drought, crop losses were **inevitable**.', 'Certain to happen.', 'unavoidable'),
  w('infer', 'v.', 'From the worn steps, we can **infer** that the temple was busy for centuries.', 'To conclude from evidence.', 'deduce', 'Not "imply" (the speaker suggests; the listener infers).'),
  w('insight', 'n.', 'The interviews offer **insight** into how nurses cope with long shifts.', 'Deep understanding.', 'understanding'),
  w('intermittent', 'adj.', '**Intermittent** rain slowed the harvest.', 'Stopping and starting.', 'sporadic'),
  w('interpret', 'v.', 'Scholars **interpret** the symbol in very different ways.', 'To decide or explain what something means.', 'understand'),
  w('juxtapose', 'v.', 'The exhibit **juxtaposes** ancient tools with modern ones.', 'To place side by side for comparison.', 'contrast'),
  w('lucid', 'adj.', 'The textbook offers a **lucid** explanation of tides.', 'Clear and easy to understand.', 'clear'),
  w('meticulous', 'adj.', 'Her **meticulous** notes allowed others to repeat the experiment.', 'Extremely careful and precise.', 'painstaking'),
  w('mimic', 'v.', 'Some harmless snakes **mimic** the colors of venomous ones.', 'To imitate.', 'imitate'),
  w('nuanced', 'adj.', 'The documentary gives a **nuanced** portrait of the leader, flaws included.', 'Showing subtle differences.', 'subtle'),
  w('objective', 'adj.', 'Reporters try to give an **objective** account of events.', 'Not influenced by personal feelings.', 'impartial', 'As a noun it means "a goal."'),
  w('ominous', 'adj.', 'Dark clouds gave the afternoon an **ominous** feel.', 'Suggesting something bad is coming.', 'threatening'),
  w('opaque', 'adj.', 'The agency\'s decision process was **opaque** to outsiders.', 'Hard to understand; not transparent.', 'unclear'),
  w('perpetuate', 'v.', 'Old textbooks can **perpetuate** outdated ideas.', 'To make something continue.', 'prolong'),
  w('pervasive', 'adj.', 'A **pervasive** smell of smoke filled the valley.', 'Spreading throughout.', 'widespread'),
  w('pivotal', 'adj.', 'The battle was a **pivotal** moment in the war.', 'Of crucial importance.', 'crucial'),
  w('precarious', 'adj.', 'The climbers were in a **precarious** position on the ledge.', 'Unstable; dangerous.', 'insecure'),
  w('precedent', 'n.', 'The ruling set a **precedent** for later cases.', 'An earlier example used as a guide.', 'model'),
  w('preliminary', 'adj.', '**Preliminary** results suggest the drug is safe.', 'Coming before the main part; early.', 'initial'),
  w('preserve', 'v.', 'Cold, dry air **preserved** the ancient manuscripts.', 'To keep in its original state.', 'protect'),
  w('proliferate', 'v.', 'Coffee shops **proliferated** along the avenue.', 'To increase rapidly in number.', 'multiply'),
  w('prominent', 'adj.', 'A **prominent** scientist led the review panel.', 'Important and well known.', 'eminent'),
  w('prudent', 'adj.', 'It seemed **prudent** to test the bridge before opening it.', 'Wise and careful.', 'sensible'),
  w('rationale', 'n.', 'The report explains the **rationale** behind the new speed limits.', 'The reasons for a decision.', 'reasoning'),
  w('redundant', 'adj.', 'With the new sensor, the old alarm became **redundant**.', 'No longer needed; repeating something already there.', 'superfluous'),
  w('rigorous', 'adj.', 'Every drug goes through **rigorous** testing.', 'Extremely thorough and strict.', 'meticulous'),
  w('salient', 'adj.', 'The summary lists the **salient** points of the agreement.', 'Most noticeable or important.', 'prominent'),
  w('scrupulous', 'adj.', 'The bookkeeper was **scrupulous** about recording every expense.', 'Very careful to be correct or honest.', 'conscientious'),
  w('substantiate', 'v.', 'No records **substantiate** the legend of the buried gold.', 'To support with proof.', 'verify'),
  w('succinct', 'adj.', 'Her **succinct** summary fit on a single page.', 'Brief and clear.', 'concise'),
  w('superficial', 'adj.', 'The two birds share only a **superficial** resemblance.', 'On the surface only; not deep.', 'shallow'),
  w('susceptible', 'adj.', 'Young trees are **susceptible** to frost damage.', 'Easily affected or harmed.', 'vulnerable'),
  w('synthesize', 'v.', 'The review **synthesizes** fifty years of studies.', 'To combine into a whole.', 'integrate'),
  w('transient', 'adj.', 'The pain was **transient**, fading within minutes.', 'Lasting only a short time.', 'temporary'),
  w('undercut', 'v.', 'The mayor\'s own spending **undercut** her call for budget cuts.', 'To weaken or contradict.', 'undermine'),
  w('unprecedented', 'adj.', 'The heat wave was **unprecedented** in the city\'s records.', 'Never done or seen before.', 'unparalleled'),
  w('validate', 'v.', 'Field tests **validated** the computer model\'s predictions.', 'To confirm as correct.', 'confirm'),
  w('verify', 'v.', 'Reporters **verified** each claim with two sources.', 'To check that something is true.', 'confirm'),
  w('vivid', 'adj.', 'The memoir paints a **vivid** picture of life on the farm.', 'Producing clear, strong images.', 'graphic'),
  w('zealous', 'adj.', 'The **zealous** volunteers knocked on every door in town.', 'Showing great energy for a cause.', 'fervent'),
  w('accentuate', 'v.', 'The lighting **accentuates** the sculpture\'s curves.', 'To make more noticeable.', 'emphasize'),
  w('alleviate', 'v.', 'New bus routes **alleviated** crowding on the trains.', 'To make less severe.', 'ease'),
  w('austere', 'adj.', 'The monks lived in **austere** rooms with only a bed and a desk.', 'Plain and without comfort or decoration.', 'stark'),
  w('cohesive', 'adj.', 'The team became more **cohesive** after the retreat.', 'United; working well together.', 'unified'),
  w('dichotomy', 'n.', 'The essay rejects a simple **dichotomy** between nature and culture.', 'A division into two opposed parts.', 'division'),
  w('discredit', 'v.', 'The forged letter was used to **discredit** the candidate.', 'To damage the reputation or believability of.', 'disgrace'),
  w('disrupt', 'v.', 'The strike **disrupted** shipping for a week.', 'To interrupt or throw into disorder.', 'interrupt'),
  w('eclectic', 'adj.', 'The café\'s **eclectic** menu mixes Korean and Mexican dishes.', 'Drawing from many different sources.', 'varied'),
  w('elucidate', 'v.', 'The appendix **elucidates** the statistical methods.', 'To explain clearly.', 'clarify'),
  w('impetus', 'n.', 'The fire gave **impetus** to new building codes.', 'Force or motivation that drives action.', 'stimulus'),
  w('incremental', 'adj.', 'Progress was **incremental**, a few meters of tunnel each day.', 'Happening in small steps.', 'gradual'),
  w('meager', 'adj.', 'The **meager** harvest left little to sell.', 'Lacking in amount; scanty.', 'scant'),
  w('nascent', 'adj.', 'The **nascent** industry had only a handful of firms.', 'Just beginning to develop.', 'emerging'),
  w('obsolete', 'adj.', 'Typewriters became **obsolete** in most offices.', 'No longer used; out of date.', 'outdated'),
  w('paramount', 'adj.', 'Safety is **paramount** on a construction site.', 'More important than anything else.', 'supreme'),
  w('reticent', 'adj.', 'The usually **reticent** inventor spoke for an hour about her work.', 'Not revealing one\'s thoughts readily.', 'reserved'),
  w('stifle', 'v.', 'Strict rules can **stifle** creativity.', 'To hold back or suppress.', 'suppress'),
  w('tangible', 'adj.', 'The program produced **tangible** results: fewer missed school days.', 'Real and measurable.', 'concrete'),
]

/**
 * The card a word becomes. Front: the word, its part of speech and the
 * sentence. Back: the meaning in that sentence, a synonym, and the trap.
 */
export function satVocabCard(item: SatVocabWord): SeedFlashcard {
  const back = [`**${item.definition}**`, `Synonym: *${item.synonym}*`]
  if (item.trap) back.push(`Trap: ${item.trap}`)
  return {
    front: `**${item.word}** (${item.pos})\n\n${item.sentence}`,
    back: back.join('\n\n'),
  }
}

/** Stable Flashcard id for a word, so re-seeding updates instead of duplicating. */
export function satVocabCardId(word: string): string {
  return `sat-vocab-${word.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`
}

/** The headword of a card front: "**Bolster** (v.)\n\n…" or "Advocate (v.)" → "bolster" / "advocate". */
export function vocabHeadword(front: string): string {
  const first = front.split('\n')[0] ?? ''
  return first.replace(/\*\*/g, '').replace(/\([^)]*\)/g, '').trim().toLowerCase()
}

export const SAT_VOCAB_CARDS: SeedFlashcard[] = SAT_VOCABULARY.map(satVocabCard)
