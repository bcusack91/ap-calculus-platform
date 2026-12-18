/**
 * MCAT competitive questions: the application tier (Dec 2026).
 *
 * Written to fill the bank's missing hard end: short scenarios that need two or
 * more reasoning steps. Every key was confirmed by a blind solve, and each
 * `difficulty` is the BLIND SOLVER'S rating, not the author's.
 *
 * Competitive mode only: registered in mcat-bank.ts and deliberately NOT in
 * exit-quizzes/mcat-authored-pool.ts, so exit quizzes are unchanged.
 * Source batches and briefs: ~/.claude/projects/<project>/mcat-comp-hard/.
 */
import type { McatBankQuestion } from './mcat-question-types'

export const hardPsychSocQuestions: McatBankQuestion[] = [
  {
    "subtopicSlug": "mcat-psych-sensation-perception-mcat",
    "question": "Radiologists read 200 scans, half of which contain a small tumor. In week 1 they correctly flag 60% of the tumors and wrongly flag 10% of the clean scans. After the hospital announces a penalty for every missed tumor, they flag 85% of the tumors and 35% of the clean scans. Which description of the change is best supported?",
    "options": [
      "Greater sensitivity to tumors with no change in response criterion",
      "A more conservative response criterion with a loss of sensitivity",
      "A more liberal response criterion with little change in sensitivity",
      "A lower absolute threshold for tumors produced by perceptual learning"
    ],
    "correctAnswer": 2,
    "explanation": "Hits and false alarms rose together by about the same amount, which is the signature of a shift in the readers' willingness to say \"tumor\", not of better discrimination. The penalty changed the payoff for misses, so the criterion became more liberal. Reading the higher hit rate alone as improved sensitivity ignores the matching rise in false alarms.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-sensation-perception-mcat",
    "question": "At the start of a session, a participant can just barely tell a 400 g weight from a 408 g weight and easily tells 200 g from 206 g. At the end of the session she cannot tell 1000 g from 1015 g. The researcher concludes that fatigue has dulled her discrimination. Which additional result would most weaken this conclusion?",
    "options": [
      "Rested the next morning, she can tell 1000 g from 1030 g",
      "At the end of the session, she cannot tell 200 g from 203 g",
      "Rested the next morning, she cannot tell 1000 g from 1015 g",
      "At the end of the session, she cannot tell 400 g from 410 g"
    ],
    "correctAnswer": 2,
    "explanation": "Her threshold is a constant 2% of the starting weight (8 out of 400), and 15 g is only 1.5% of 1000 g, so she should fail that pair even when fresh. Showing the same failure when rested removes any need for fatigue. Failing 400 g versus 410 g (2.5%) at the end would actually support fatigue, and the other two results are expected under either account. The trap is treating 15 g as large because it exceeds the 8 g she detected earlier.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-sensation-perception-mcat",
    "question": "With only her left eye open, a patient sees nothing to the left of the point she is looking at. With only her right eye open, she sees nothing to the right of it. Each eye sees the other half of its field normally. With both eyes open and her gaze fixed on a central cross, a word is flashed just to the left of the cross. What is expected?",
    "options": [
      "She sees it through the right eye's temporal retina, via the right hemisphere",
      "She sees it through the right eye's nasal retina, via the left hemisphere",
      "She sees it through the left eye's temporal retina, via the left hemisphere",
      "She does not see it, since both eyes have lost the left half of the field"
    ],
    "correctAnswer": 0,
    "explanation": "Each eye has lost its outer field, which falls on the nasal retina, so the crossing nasal fibers are damaged at the chiasm. A word left of fixation lands on the right eye's temporal retina, whose uncrossed fibers are intact and run to the right hemisphere. Saying she cannot see it confuses losing the outer field of each eye with losing the same side of space in both eyes.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-sensation-perception-mcat",
    "question": "After 30 minutes in the dark, people detect dimmer flashes 20 degrees from the fovea than at the fovea. One explanation is that each rod is more sensitive to light than each cone. A second is that many rods feed one ganglion cell, so their signals add. Which finding in the dark-adapted peripheral retina would most specifically support the second explanation?",
    "options": [
      "Flashes of blue-green light are detected at lower energy than flashes of red light",
      "Flashes become detectable at lower and lower energy across the first 30 minutes",
      "A single rod, recorded alone, gives a measurable response to a single photon",
      "A fixed amount of light is detected equally well in a tiny spot or a wider patch"
    ],
    "correctAnswer": 3,
    "explanation": "If many rods pool onto one ganglion cell, what matters is the total light falling within that pool, not how tightly it is focused, so spreading the same light over a wider patch should not hurt detection. The color and dark-adaptation findings reflect rod pigment and fit either explanation. A single rod responding to one photon supports the first explanation, the sensitivity of each receptor, which is the tempting but opposite choice.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-sensation-perception-mcat",
    "question": "In a dark room, a participant with one eye patched views two glowing discs of unknown size placed at different distances. With her head fixed in a chin rest she cannot say which disc is nearer. When she is allowed to sway her head from side to side, she answers correctly on nearly every trial. Which depth cue is she most likely using?",
    "options": [
      "Retinal disparity",
      "Convergence",
      "Relative size",
      "Motion parallax"
    ],
    "correctAnswer": 3,
    "explanation": "With one eye patched, both binocular cues (retinal disparity and convergence) are unavailable. Relative size fails because the true sizes are unknown, and it would not depend on head movement anyway. Moving the head makes the nearer disc sweep farther across the retina than the farther one, which is motion parallax.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-sensation-perception-mcat",
    "question": "Participants wear a vibrating wristband for 20 minutes. Recordings from the skin's afferent fibers show an unchanged firing rate the whole time, but reports of noticing the vibration fall to nearly zero. Right after an unexpected loud tone, participants again report feeling the vibration strongly. Which process best accounts for the decline in noticing?",
    "options": [
      "Habituation, a central decrease in response that a novel stimulus can reverse",
      "Sensory adaptation, a decrease in receptor output during constant stimulation",
      "A rising difference threshold, since the vibration intensity became the baseline",
      "A conservative shift in response criterion caused by fatigue over the session"
    ],
    "correctAnswer": 0,
    "explanation": "The receptors kept firing at the same rate, so the decline happened centrally, and the rebound after an unrelated stimulus is dishabituation. Both point to habituation. Sensory adaptation is the tempting choice for any fading sensation, but it would require the afferent firing rate to drop and would not be undone by a tone.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-sensation-perception-mcat",
    "question": "An antibiotic damages cochlear hair cells progressively, starting at the end of the basilar membrane nearest the oval window and moving toward the far end of the cochlea. A patient in the earliest stage of this damage would most likely first report which problem?",
    "options": [
      "Trouble hearing low-pitched sounds such as distant thunder or bass",
      "Spinning dizziness and loss of balance when the head is turned",
      "Trouble hearing high-pitched sounds such as the consonants s and f",
      "Equal loss at every pitch, noticed first for very quiet sounds"
    ],
    "correctAnswer": 2,
    "explanation": "The end of the basilar membrane next to the oval window is the base, which is narrow and stiff and responds to high frequencies. Damage that starts there removes high-pitched hearing first. Choosing low pitches reverses the tonotopic map, which places low frequencies at the wide, flexible apex.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-sensation-perception-mcat",
    "question": "A patient walks normally in a lit room but sways and nearly falls when he stands with his eyes closed. With eyes closed he also cannot tell whether the examiner has bent his big toe up or down. He has no vertigo, his eyes move normally when his head is rotated, and his movements are smooth when he watches his limbs. Which is most likely impaired?",
    "options": [
      "Rotation signals from hair cells of the semicircular canals",
      "Proprioceptive signals from muscle and joint receptors",
      "Linear acceleration signals from the utricle and saccule",
      "Coordination output from the cerebellum to the motor cortex"
    ],
    "correctAnswer": 1,
    "explanation": "He can balance only when vision substitutes for a missing sense, and he cannot sense joint position, so proprioception is lost. Normal eye responses to head rotation and the absence of vertigo argue against a vestibular cause. Cerebellar damage would produce clumsy movement even with the eyes open.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-sensation-perception-mcat",
    "question": "Rubbing a bumped shin reduces the pain. Researchers want to know whether this relief comes from touch fibers closing a \"gate\" in the spinal cord or from the release of endogenous opioids. Which result would most strongly favor the spinal gate explanation?",
    "options": [
      "Relief survives naloxone but vanishes when large touch fibers are blocked",
      "Relief vanishes with naloxone but survives when large touch fibers are blocked",
      "Relief is just as large when the opposite, uninjured shin is rubbed instead",
      "Relief grows steadily over an hour of rubbing and outlasts it by many hours"
    ],
    "correctAnswer": 0,
    "explanation": "Gate control says large-diameter touch fibers activate spinal interneurons that inhibit pain transmission, so the relief should need those fibers and should not need opioid receptors. Naloxone blocks opioid receptors, so relief that survives it is not opioid based. Relief from rubbing the other leg would point to a widespread, not a segmental, mechanism.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-sensation-perception-mcat",
    "question": "After a stroke, a patient reads normally, names colors, and recognizes faces. However, tea being poured looks to her like a series of frozen snapshots, and she cannot judge the speed of approaching cars. What does this pattern most directly show about visual processing?",
    "options": [
      "Feature detectors for edges and lines in primary visual cortex have failed",
      "Perceptual constancy fails once retinal images change faster than normal",
      "Motion is analyzed by a pathway separate from those for form and color",
      "Attention is too limited to register changes between successive scenes"
    ],
    "correctAnswer": 2,
    "explanation": "Losing motion perception while form, color, and recognition stay intact shows that these features are handled in parallel by different pathways. Failed edge and line detectors would disrupt reading and face recognition, which are normal here. The deficit is specific to one feature, not a general limit of attention.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-learning-memory-mcat",
    "question": "Pigeon A receives grain after a number of pecks that varies unpredictably around 50. In a linked chamber, grain becomes available to pigeon B at each moment A earns grain, and B collects it with its next single peck. Both birds therefore eat equally often and at nearly the same unpredictable times. After many sessions, how should their pecking compare?",
    "options": [
      "A pecks much faster, since only its own rate controls how soon grain comes",
      "B pecks much faster, since it must keep checking for grain it cannot predict",
      "They peck at similar rates, since grain arrives equally often for both birds",
      "Both pause after each feeding, then peck faster as the next grain time nears"
    ],
    "correctAnswer": 0,
    "explanation": "A is on a variable-ratio schedule, where faster pecking brings grain sooner. B is in effect on a variable-interval schedule, where extra pecks earn nothing and a steady moderate rate is enough. Equal reinforcement frequency does not give equal response rates, which is the tempting error, and pausing then accelerating belongs to fixed schedules.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-learning-memory-mcat",
    "question": "In a checkout line, a toddler screams until his mother hands him candy, and the screaming stops at once. Over the following weeks the toddler starts screaming sooner on each trip, and the mother hands over candy faster. Which pair of operant processes best describes the two changes?",
    "options": [
      "Toddler: positive reinforcement. Mother: negative reinforcement",
      "Toddler: negative reinforcement. Mother: positive reinforcement",
      "Toddler: positive reinforcement. Mother: positive punishment",
      "Toddler: negative reinforcement. Mother: negative punishment"
    ],
    "correctAnswer": 0,
    "explanation": "Both behaviors increase, so both are reinforced. Screaming is followed by something added (candy), which is positive reinforcement, while giving candy is followed by something unpleasant being removed (the screaming), which is negative reinforcement. Calling the mother's change punishment mistakes an unpleasant situation for a decrease in her behavior.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-learning-memory-mcat",
    "question": "A child's dental drilling was painful, and she now tenses at the sound of a drill. On later visits when her own teeth are not drilled, the same waiting-room song always plays just before she hears a drill start in the next room. She now tenses when that song comes on in a grocery store. Which process best explains her response to the song?",
    "options": [
      "Stimulus generalization",
      "Spontaneous recovery",
      "Sensitization",
      "Second-order conditioning"
    ],
    "correctAnswer": 3,
    "explanation": "The song was never paired with pain. It was paired with the drill sound, an already conditioned stimulus, so it became a conditioned stimulus one step removed. Stimulus generalization is tempting, but it applies to stimuli that resemble the original one, and a song does not resemble a drill.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-learning-memory-mcat",
    "question": "Thirsty rats drink sweetened water from a tube that also sets off a flashing light and a click with each lick. Half are then made nauseous by radiation, and the other half receive a foot shock. Later, each rat is offered sweetened water with no light or click, and plain water with the light and click. Which result is expected?",
    "options": [
      "Nauseated rats avoid the light and click; shocked rats avoid the sweet water",
      "Both groups avoid the sweet water and also avoid the light and click",
      "Nauseated rats avoid the sweet water; shocked rats avoid the light and click",
      "Both groups avoid the light and click but drink the sweet water freely"
    ],
    "correctAnswer": 2,
    "explanation": "Animals are biologically prepared to link illness with taste and external pain with sights and sounds. All three cues were paired equally with each outcome, yet each group learns only the prepared association. Predicting that both groups avoid everything assumes any stimulus conditions equally well to any outcome.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-learning-memory-mcat",
    "question": "Children watch a film of an adult hitting a doll and then being scolded. In a playroom afterward, they rarely hit the doll. When the experimenter then offers stickers for every filmed action they can reproduce, they reproduce nearly all of the actions accurately on the first try. What do the results most directly show?",
    "options": [
      "The actions were learned by watching; consequences governed only performance",
      "Seeing the scolding prevented the actions from being encoded in the first place",
      "The stickers shaped the actions through reinforced successive approximations",
      "The scolding extinguished a response that the stickers then reconditioned"
    ],
    "correctAnswer": 0,
    "explanation": "Accurate reproduction on the first try shows the behavior had already been acquired through observation, without any direct reinforcement. The vicarious punishment suppressed performance, not learning. Shaping cannot explain it, because shaping builds a behavior gradually across many reinforced attempts.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-learning-memory-mcat",
    "question": "Students learn 40 word pairs after taking caffeine or a placebo, and are tested the next day after caffeine or a placebo. Testing in the original room or in a new room made no difference.\n\n| Study | Test | Recall |\n|---|---|---|\n| Caffeine | Caffeine | 80% |\n| Caffeine | Placebo | 55% |\n| Placebo | Caffeine | 56% |\n| Placebo | Placebo | 79% |\n\nWhich conclusion is best supported?",
    "options": [
      "Recall depends on matching external context at study and test",
      "Caffeine taken at study strengthens encoding of the word pairs",
      "Caffeine taken at test strengthens retrieval of the word pairs",
      "Recall depends on matching internal state at study and test"
    ],
    "correctAnswer": 3,
    "explanation": "Recall is high whenever the drug condition matches (80% and 79%) and low whenever it does not, which is state-dependent memory. Caffeine itself gives no benefit, since placebo with placebo does as well as caffeine with caffeine. The room made no difference, which rules out an external context effect.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-learning-memory-mcat",
    "question": "Group 1 learns a list of 20 fruit names, then a second list of 20 different fruit names, and is tested on the second list. Group 2 rests, then learns and is tested on only the second list. Group 1 recalls fewer words, and most of its errors are words from the first list. The deficit disappears when the first list is made of tool names. What explains Group 1's deficit?",
    "options": [
      "Retroactive interference from similar, later-learned material",
      "Proactive interference from similar, earlier-learned material",
      "Faster decay of the second list across the retention interval",
      "Shallow encoding of the second list caused by mental fatigue"
    ],
    "correctAnswer": 1,
    "explanation": "Older material (list 1) is intruding on recall of newer material (list 2), which is proactive interference, and it depends on similarity between the lists. Retroactive interference would be shown by testing the first list after learning the second. Fatigue or decay would not vanish simply because the first list changed category.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-learning-memory-mcat",
    "question": "A bank teller gets a brief look at the man who robs her. That evening she watches an unrelated news story about a local coach. A week later she confidently picks the coach out of a lineup as the robber, and her description of the coach's face is accurate in every detail. No one has suggested to her that the coach was involved. Which memory error best fits?",
    "options": [
      "Misinformation effect",
      "Confabulation",
      "Source monitoring error",
      "Flashbulb memory"
    ],
    "correctAnswer": 2,
    "explanation": "Her memory of the coach's face is accurate, but she has attached it to the wrong origin (the robbery instead of the newscast), which is a source monitoring error. The misinformation effect requires misleading information about the event that changes the remembered content, and none was given. Confabulation would involve invented details, not an accurate memory misplaced.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-learning-memory-mcat",
    "question": "After a week of daily mirror-tracing practice, Patient X, with hippocampal damage, traces quickly but denies ever seeing the apparatus. Patient Y, with basal ganglia and cerebellar damage, recalls every session but traces no better than on day 1. A researcher argues that Y's data are essential for concluding that skill learning and event memory rely on separate systems. Why?",
    "options": [
      "X alone could mean that skill learning depends on an intact hippocampus",
      "X alone could mean event recall is simply the harder task for a damaged brain",
      "X alone could mean that the cerebellum stores the memories of past events",
      "Y alone could mean that event memories fade faster than practiced skills do"
    ],
    "correctAnswer": 1,
    "explanation": "With only Patient X, a single memory system could explain the data if recalling events simply demands more of that system than tracing does. Patient Y shows the reverse pattern, which a single system with one harder task cannot produce, so two systems are needed. X's preserved skill learning argues against the hippocampus being needed for skills, so that option reverses the finding.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-learning-memory-mcat",
    "question": "Participants hear 20 words at a rate of one word every 2 seconds and recall them immediately, showing strong primacy and recency effects. The experiment is repeated with one word every half second, again followed by immediate recall. Which outcome is most likely?",
    "options": [
      "Primacy shrinks while recency stays about the same",
      "Recency shrinks while primacy stays about the same",
      "Primacy and recency both shrink by a similar amount",
      "Primacy grows while recency shrinks noticeably"
    ],
    "correctAnswer": 0,
    "explanation": "Primacy comes from extra rehearsal of early words, which moves them into long-term memory, and a fast presentation rate removes the time for that rehearsal. Recency comes from the last words still being held in short-term memory at immediate recall, which rate does not change. Recency is the effect removed by a filled delay before recall, not by faster presentation.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-cognition-language-mcat",
    "question": "A tumor is present in 1 of every 1000 patients with high blood pressure. A triad of headaches, sweating and a racing heart occurs in 90% of patients with the tumor and in 10% of hypertensive patients without it. A resident who has never seen a case meets a hypertensive patient with the triad and says the chance of the tumor is about 80%. What is the actual chance, and which error best explains his estimate?",
    "options": [
      "About 1%; availability heuristic",
      "About 9%; representativeness heuristic",
      "About 1%; representativeness heuristic",
      "About 90%; anchoring and adjustment"
    ],
    "correctAnswer": 2,
    "explanation": "Of 1000 hypertensive patients, about 1 has the tumor and the triad, while about 100 of the other 999 also have the triad, so the chance is roughly 1 in 100. He judged by how well the patient matches the textbook picture and ignored the base rate, which is representativeness. Availability would not inflate the estimate here, since he has no remembered cases, and 90% confuses the chance of the triad given the tumor with the chance of the tumor given the triad.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-cognition-language-mcat",
    "question": "Patients asked whether their surgical risk is above or below 40% later estimate higher risks than patients asked about 2%. A critic argues that patients simply treat the number as a hint about the true risk, which is reasonable inference and not a bias. Which finding would best support an anchoring account over the critic's account?",
    "options": [
      "The shift is larger when the surgeon personally supplies the number",
      "The shift persists when patients roll dice to produce the number",
      "The shift disappears when risk is described as a rate of survival",
      "The shift is smaller among patients who score higher on numeracy"
    ],
    "correctAnswer": 1,
    "explanation": "If the number comes from the patient's own dice roll, it cannot carry any information about the true risk, so a persisting shift cannot be reasonable inference and must be anchoring. A larger shift when the surgeon supplies the number is what the critic's hint account predicts. A change with survival wording would be a framing effect, a different phenomenon.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-cognition-language-mcat",
    "question": "A 9-year-old correctly says that juice poured into a taller glass is still the same amount, orders sticks by length, and sorts animals into nested groups. Asked \"If hitting a glass with a feather broke it, and I hit this glass with a feather, what happens?\", she insists nothing happens because feathers cannot break glass. Which task would she most likely also fail?",
    "options": [
      "Varying one factor at a time to find what sets a pendulum's rate",
      "Recognizing that a flattened ball of clay still has the same mass",
      "Describing what a doll seated across the table from her can see",
      "Finding a toy after watching it moved between two hiding places"
    ],
    "correctAnswer": 0,
    "explanation": "Conservation, seriation, and classification place her in the concrete operational stage, and her refusal to reason from a premise that contradicts experience shows she lacks formal operations. Systematic, hypothetical testing of variables is a formal operational skill. Conservation of mass and perspective taking are already within concrete operations.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-cognition-language-mcat",
    "question": "At age 2 a child says \"went\" and \"feet\". At age 3 she starts saying \"goed\" and \"foots\", although no adult around her uses these forms and her parents correct them every time. By age 5 she is back to \"went\" and \"feet\". What does the age 3 pattern most directly show?",
    "options": [
      "She lost earlier words through interference from new vocabulary",
      "She passed the critical period, so irregular forms were unlearned",
      "She extracted grammar rules, which imitation alone cannot explain",
      "Her parents' corrections acted as punishment that suppressed speech"
    ],
    "correctAnswer": 2,
    "explanation": "She produces forms she has never heard and that are corrected, so they cannot come from imitation or reinforcement. They come from applying the regular past tense and plural rules too widely, which shows rule extraction. Interference would produce forgetting, not systematic, rule-based new forms.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-cognition-language-mcat",
    "question": "After a small stroke, a patient speaks in fluent, meaningful sentences and follows complex spoken instructions without error. When asked to repeat \"the nurse gave the child a red balloon\", he produces jumbled fragments, notices his mistakes, and tries again without success. Damage is most likely located in which structure?",
    "options": [
      "Wernicke's area",
      "Arcuate fasciculus",
      "Broca's area",
      "Primary auditory cortex"
    ],
    "correctAnswer": 1,
    "explanation": "Fluent speech rules out Broca's area and intact comprehension rules out Wernicke's area, leaving the connection between them. Damage to the arcuate fasciculus produces conduction aphasia, in which repetition fails while production and comprehension are spared. Wernicke's area is tempting because speech is fluent, but its damage makes speech meaningless and impairs understanding.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-cognition-language-mcat",
    "question": "Speakers of a language with separate basic words for light blue and dark blue sort color chips faster than English speakers when two chips fall on opposite sides of that boundary. When all participants silently rehearse a string of digits during the task, the advantage disappears. Which conclusion is best supported?",
    "options": [
      "Language permanently determines which colors a person can perceive",
      "Color categories are innate and unaffected by a speaker's vocabulary",
      "Working memory load slows color sorting equally in every language",
      "Language influences color discrimination as the task is performed"
    ],
    "correctAnswer": 3,
    "explanation": "The advantage exists only when the verbal system is free, so language is helping discrimination in the moment, which fits the weak form of linguistic relativity. If language had permanently fixed perception, tying up verbal rehearsal would not remove the advantage. A purely innate account cannot explain why the advantage follows the vocabulary boundary at all.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-cognition-language-mcat",
    "question": "Residents learn a five-step formula for dosing a drug in patients with kidney disease and apply it to 30 practice cases. They are then given cases of patients with normal kidneys, for whom a single multiplication gives the correct dose. Most residents still work through all five steps, and several run out of time. Which concept best explains this?",
    "options": [
      "Mental set",
      "Functional fixedness",
      "Belief perseverance",
      "Confirmation bias"
    ],
    "correctAnswer": 0,
    "explanation": "The residents keep using a strategy that worked before even though a simpler one is now available, which is a mental set. Functional fixedness is the tempting choice, but it refers to seeing an object only in terms of its usual use, not to reusing a solution procedure. No belief was discredited and no evidence was being evaluated.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-cognition-language-mcat",
    "question": "In a twin study, the heritability of IQ is estimated at 0.7 among children raised in affluent homes and 0.1 among children raised in severe poverty. Mean IQ is also lower in the poverty sample. Which interpretation is most justified?",
    "options": [
      "About 70% of an affluent child's IQ comes from genes and 30% from upbringing",
      "The gap in mean IQ between the two samples is mostly genetic in origin",
      "In deprived settings, environmental differences drive most IQ variation",
      "Children raised in poverty inherit fewer of the gene variants that raise IQ"
    ],
    "correctAnswer": 2,
    "explanation": "Heritability is the share of variation within a population that is linked to genetic differences, and it changes with the environment. Low heritability in poverty means environmental differences there account for most of the variation. It says nothing about the share of one child's IQ due to genes, and within-group values cannot explain a difference between groups.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-cognition-language-mcat",
    "question": "Adults name the ink color of color words more slowly when word and ink conflict, as with the word RED printed in blue ink. The task is given to 5-year-olds who name colors quickly but can read words only by slowly sounding out each letter. Compared with adults, how should the conflict condition affect these children's color naming?",
    "options": [
      "Less slowing, since their word reading is not yet automatic",
      "More slowing, since their inhibitory control is still immature",
      "Equal slowing, since the conflict arises in color perception",
      "Faster naming, since conflict increases arousal and attention"
    ],
    "correctAnswer": 0,
    "explanation": "The interference arises because skilled readers process the word automatically, and its meaning competes with the ink color. Children who must sound words out do not read them automatically, so there is little to interfere. Predicting more slowing from weak inhibition overlooks that there is no automatic response for them to inhibit.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-cognition-language-mcat",
    "question": "Participants judge which of 25 suicide notes are real. Half are told they scored far above average and half far below, but the feedback is random. All are then shown the random assignment sheet and say they accept it. Asked to predict their score on a new set, the \"above\" group still predicts much higher scores than the \"below\" group. Which concept best explains this?",
    "options": [
      "Self-serving bias",
      "Belief perseverance",
      "Overconfidence effect",
      "Hindsight bias"
    ],
    "correctAnswer": 1,
    "explanation": "Both groups hold on to a belief about their ability after the evidence for it has been fully discredited, which is belief perseverance. Self-serving bias and overconfidence could fit the group told it did well, but neither explains why the other group keeps a low opinion of its ability.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-motivation-emotion-personality-mcat",
    "question": "Men ride an exercise bike hard for 2 minutes and then rate the attractiveness of photographed strangers. Those who rate immediately, while still panting, give the same ratings as rested controls. Those who rate 5 minutes later, when they say they feel recovered but their heart rate is still elevated, give much higher ratings. Which account of emotion best predicts this pattern?",
    "options": [
      "Schachter-Singer theory",
      "James-Lange theory",
      "Cannon-Bard theory",
      "Yerkes-Dodson law"
    ],
    "correctAnswer": 0,
    "explanation": "Arousal changed the emotion only when the men no longer attributed it to exercise and so labeled it as attraction. That requirement of arousal plus a cognitive label is the two-factor theory. James-Lange is tempting because arousal matters, but it predicts an effect in both groups, since both were aroused.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-motivation-emotion-personality-mcat",
    "question": "Preschoolers who love drawing are assigned to three conditions. Group 1 is promised a certificate for drawing and receives it. Group 2 draws and then receives the same certificate as a surprise. Group 3 draws with no certificate. Two weeks later, observers record how much free-play time each child spends drawing, with no rewards available. Which result is expected?",
    "options": [
      "Groups 1 and 2 draw less than they did before the study",
      "Only Group 3 draws less than it did before the study",
      "Only Group 1 draws less than it did before the study",
      "Only Group 2 draws less than it did before the study"
    ],
    "correctAnswer": 2,
    "explanation": "An expected reward leads children to see drawing as something done for the reward, which undermines intrinsic motivation (the overjustification effect). A surprise reward cannot have been the reason for drawing, so Group 2 is unaffected. Predicting a drop in both rewarded groups treats the result as simple extinction after reward removal.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-motivation-emotion-personality-mcat",
    "question": "Volunteers receive a low, moderate, or high dose of a stimulant and then complete either a simple letter-cancellation task or a novel multi-step reasoning task. Performance on the simple task peaks at the moderate dose. At which dose is performance on the reasoning task most likely to peak, and why?",
    "options": [
      "Moderate, since the inverted-U peaks at the same arousal for any task",
      "High, since harder tasks demand more activation to sustain effort",
      "High, since performance rises steadily as the drive level increases",
      "Low, since harder tasks have a lower optimal level of arousal"
    ],
    "correctAnswer": 3,
    "explanation": "The Yerkes-Dodson relationship is an inverted U whose peak shifts with task difficulty: complex or unfamiliar tasks are done best at lower arousal than simple ones. With the simple task peaking at the moderate dose, the reasoning task should peak below it. Answering moderate recalls the inverted U but misses that its peak moves.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-motivation-emotion-personality-mcat",
    "question": "A man feels strong resentment toward his new stepson but is not aware of it. He begins showering the boy with gifts, tells friends he has never loved anyone more, and lectures other parents about the need to show patience with children. Which defense mechanism best describes his behavior?",
    "options": [
      "Projection",
      "Reaction formation",
      "Sublimation",
      "Displacement"
    ],
    "correctAnswer": 1,
    "explanation": "He turns an unacceptable feeling into its exaggerated opposite, which is reaction formation. Projection is tempting because he lectures others, but projection would mean accusing other people of resenting the boy. Displacement would redirect the hostility at a safer target, and sublimation would channel it into a socially valued activity.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-motivation-emotion-personality-mcat",
    "question": "A shy first-year student believes she is socially awkward, so she skips study groups. Classmates stop inviting her, she gets little practice at conversation, and her next attempt goes badly, which strengthens her original belief. Which concept best captures the whole pattern?",
    "options": [
      "A stable introversion trait expressed consistently across settings",
      "Negative reinforcement of avoidance by relief from social anxiety",
      "Reciprocal determinism among thoughts, behavior, and environment",
      "Conditions of worth producing a gap between real and ideal selves"
    ],
    "correctAnswer": 2,
    "explanation": "Her belief shapes her behavior, her behavior changes how others treat her, and that environment feeds back into her belief. This three-way loop is Bandura's reciprocal determinism. Negative reinforcement may explain why avoidance persists, but it leaves out the roles of her beliefs and of her classmates' responses.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-motivation-emotion-personality-mcat",
    "question": "Group A hears loud noise bursts that stop when a button is pressed. Each Group B participant is yoked to a Group A partner and hears exactly the same bursts, but B's button does nothing. Later, in a new task where moving a lever stops the noise, Group B mostly sits passively. Which alternative explanation does the yoking procedure rule out?",
    "options": [
      "That the deficit stems from the total amount of noise endured",
      "That the deficit stems from an expectation that acting is futile",
      "That the deficit stems from traits the two groups had beforehand",
      "That the deficit stems from fatigue after pressing buttons longer"
    ],
    "correctAnswer": 0,
    "explanation": "Yoking gives both groups identical noise exposure, so the amount of aversive stimulation cannot explain why only Group B becomes passive. The groups differ only in control. The expectation that acting is futile is the learned helplessness explanation the study supports, not one it rules out, and preexisting traits are handled by random assignment, not by yoking.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-motivation-emotion-personality-mcat",
    "question": "Two nursing students learn that their licensing exam has been moved up by a month. Both say the change seriously threatens their plans to graduate on time. Ana feels calm because she believes her study schedule can absorb the change. Ben feels panicked because he believes he cannot possibly catch up. The difference in their stress responses arises mainly from which process?",
    "options": [
      "Primary appraisal",
      "Emotion-focused coping",
      "Problem-focused coping",
      "Secondary appraisal"
    ],
    "correctAnswer": 3,
    "explanation": "Both students judge the event as a threat, so their primary appraisals match. They differ in their judgment of whether they have the resources to cope, which is secondary appraisal. Problem-focused coping is tempting because Ana mentions her schedule, but neither student has yet done anything about the stressor.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-motivation-emotion-personality-mcat",
    "question": "Two strains of obese mice overeat constantly. Strain X has almost no leptin in its blood. Strain Y has leptin levels far above those of lean mice. Both strains receive daily leptin injections for two weeks. Which outcome is most likely?",
    "options": [
      "Y eats less and loses weight; X shows no change",
      "X eats less and loses weight; Y shows no change",
      "Both strains eat less and lose weight steadily",
      "Neither strain changes its eating or its weight"
    ],
    "correctAnswer": 1,
    "explanation": "Leptin is released by fat cells and signals the hypothalamus to reduce feeding. Strain X cannot make leptin, so replacing it restores the signal. Strain Y already has excess leptin and still overeats, so its defect is in detecting the signal, and adding more does nothing. Expecting both to respond overlooks what the high leptin level in Y implies.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-motivation-emotion-personality-mcat",
    "question": "Researchers score 300 children for honesty in 20 unsupervised situations. Honesty in one situation correlates only 0.2 with honesty in another, but a child's average over 10 situations correlates 0.8 with her average over the other 10. For which outcome would a child's 20-situation average be LEAST useful as a predictor?",
    "options": [
      "Whether she copies on one quiz with the answer key left in her view",
      "Whether she copies on one quiz with the teacher standing at her desk",
      "How often she copies across ten quizzes taken with no adult present",
      "How honest she is on average in ten new situations at her home"
    ],
    "correctAnswer": 1,
    "explanation": "Traits predict averages well and single acts weakly, and they predict least of all when the situation is so constraining that nearly every child behaves the same way. With the teacher at her desk almost no child copies, so there is no variation left for the trait to explain. The single unsupervised quiz is predicted only weakly, but children still differ there, and the two aggregated outcomes are predicted well.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-motivation-emotion-personality-mcat",
    "question": "A patient has bilateral amygdala damage with an intact hippocampus. In a conditioning study, a blue square is repeatedly followed by a loud, startling noise, while a yellow square never is. Skin conductance is recorded throughout, and afterward the patient is asked what he noticed. Which result is most likely?",
    "options": [
      "He states the blue-noise link but shows no conductance rise to blue",
      "He shows a conductance rise to blue but cannot state the blue-noise link",
      "He states the blue-noise link and shows a conductance rise to blue",
      "He cannot state the blue-noise link and shows no conductance rise to blue"
    ],
    "correctAnswer": 0,
    "explanation": "The intact hippocampus supports explicit memory for the fact that blue predicts the noise. The amygdala is needed to acquire the conditioned fear response, so the autonomic reaction to blue never develops. The reverse pattern, a conditioned response without awareness of the link, is what hippocampal damage with an intact amygdala produces.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-consciousness-sleep-mcat",
    "question": "A man who has drunk heavily every night for a year stops abruptly. For the next week he wakes repeatedly in the last hours of the night from long, vivid, frightening dreams whose plots he can describe in detail. Which explanation is most likely?",
    "options": [
      "Night terrors arising from a rebound of deep slow-wave sleep",
      "Hypnagogic hallucinations caused by sleep-onset REM periods",
      "Sleep apnea arousals as alcohol's muscle relaxation persists",
      "REM rebound after long-term suppression of REM sleep by alcohol"
    ],
    "correctAnswer": 3,
    "explanation": "Alcohol suppresses REM sleep, and when it is withdrawn the brain makes up the deficit with longer, more intense REM periods, which produce vivid, well-remembered dreams late in the night. Night terrors are the tempting alternative, but they arise from slow-wave sleep early in the night and leave little or no recall.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-consciousness-sleep-mcat",
    "question": "A 6-year-old sits up screaming about 90 minutes after falling asleep, with a racing pulse and dilated pupils. He does not respond to his parents, settles after 10 minutes, and remembers nothing in the morning. An EEG recorded just before such an episode would most likely show which pattern?",
    "options": [
      "High-amplitude, low-frequency delta waves",
      "Low-amplitude, mixed-frequency sawtooth waves",
      "Sleep spindles and K-complexes on a theta background",
      "Low-amplitude, high-frequency beta waves"
    ],
    "correctAnswer": 0,
    "explanation": "Early timing, unresponsiveness, and no memory of the event mark a night terror, which arises from stage 3 slow-wave sleep with its delta waves. The frightening content tempts students toward the REM pattern, but a REM nightmare occurs later in the night, wakes the child fully, and is remembered.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-consciousness-sleep-mcat",
    "question": "Two groups of totally blind adults report no conscious light perception. Group A had both eyes surgically removed. Group B has intact eyes but lost all rods and cones to a degenerative disease. Group B keeps a stable 24-hour sleep schedule, while Group A's sleep times drift about 30 minutes later each day. Which explanation best fits both findings?",
    "options": [
      "Social cues such as mealtimes and alarm clocks are what set the body's clock",
      "Retinal cells other than rods and cones signal light to the body's clock",
      "The pineal gland senses light directly and resets the body's clock each day",
      "The body's clock keeps an exact 24-hour period unless optic nerves are cut"
    ],
    "correctAnswer": 1,
    "explanation": "Group B stays entrained without rods, cones, or conscious vision, and Group A does not, so the eyes must supply a light signal to the suprachiasmatic nucleus by a route separate from image-forming vision. Social cues are available to both groups and so cannot explain the difference. Group A's steady drift shows the internal period is slightly longer than 24 hours.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-consciousness-sleep-mcat",
    "question": "A woman has taken a prescription sleep aid every night for two years. Two days after stopping abruptly she develops tremor, severe anxiety, and a seizure, all of which resolve when she is given another drug from the same class. Before she stopped, she would most likely have shown a reduced response to which other substance?",
    "options": [
      "Heroin",
      "Cocaine",
      "Ethanol",
      "Nicotine"
    ],
    "correctAnswer": 2,
    "explanation": "Withdrawal marked by anxiety, tremor, and seizures points to a depressant that enhances GABA activity, such as a benzodiazepine or barbiturate. Alcohol acts on the same receptor system, so tolerance to one carries over to the other. Heroin is tempting because it is also sedating, but it acts on opioid receptors and its withdrawal does not typically cause seizures.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-consciousness-sleep-mcat",
    "question": "In a brain slice, drugs A and B each raise the dopamine level in the synaptic cleft. When a toxin is added that stops all action potentials, drug A no longer raises dopamine but drug B still does. Without action potentials these terminals release no dopamine on their own, and neither drug binds to dopamine receptors. Which mechanisms best fit these results?",
    "options": [
      "A blocks dopamine reuptake; B causes firing-independent dopamine release",
      "A causes firing-independent dopamine release; B blocks dopamine reuptake",
      "A inhibits dopamine breakdown; B blocks dopamine reuptake in terminals",
      "A causes firing-independent dopamine release; B inhibits dopamine breakdown"
    ],
    "correctAnswer": 0,
    "explanation": "A reuptake blocker, like cocaine, can only raise synaptic dopamine if neurons are still firing and releasing it, so its effect disappears when action potentials stop. A drug that pushes dopamine out of the terminal directly, like amphetamine, does not depend on firing. Reversing the two ignores that blocking reuptake does nothing when nothing is being released.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-consciousness-sleep-mcat",
    "question": "Rats receive heroin daily in Room A for 30 days. A large test dose then kills far fewer of them in Room A than in unfamiliar Room B. A new group, after identical training, receives saline injections in Room A for 20 days and then dies at a high rate when given the test dose in Room A. Which comparison group is most needed to conclude that this group's protection was lost through extinction of a learned response?",
    "options": [
      "Trained rats given heroin in Room A for 20 more days, then tested there",
      "Trained rats left in home cages for 20 days, then tested in Room A",
      "Trained rats given saline in Room A for 40 days, then tested in Room A",
      "Untrained rats given saline in Room A for 20 days, then tested in Room A"
    ],
    "correctAnswer": 1,
    "explanation": "The saline group differs from the original rats in two ways: Room A cues were presented without the drug, and 20 drug-free days passed. Rats that simply wait 20 days in home cages isolate the passage of time, so if they stay protected, the loss in the saline group reflects extinction of the conditioned response to the room. Continuing heroin changes drug exposure too, and untrained rats were never tolerant.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-consciousness-sleep-mcat",
    "question": "Neurologists describe two groups of patients. Those with damage to the pons lose nearly all REM sleep, yet still report dreams when awakened. Those with damage to certain forebrain regions have normal REM sleep but report that they no longer dream at all. These findings pose the greatest problem for which account of dreaming?",
    "options": [
      "Wish-fulfillment theory",
      "Activation-synthesis theory",
      "Problem-solving theory",
      "Memory consolidation theory"
    ],
    "correctAnswer": 1,
    "explanation": "Activation-synthesis holds that dreams are the cortex's interpretation of random signals from the brainstem during REM sleep. Dreaming without the pontine REM generator, and REM without dreaming, both break that link. The other accounts concern what dreams are for or what they mean and make no claim that brainstem REM activity is their source.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-consciousness-sleep-mcat",
    "question": "A 19-year-old's knees buckle whenever she laughs hard, though she stays fully aware. She sees vivid images as she drifts off and sometimes cannot move for a minute after waking. She falls asleep in lectures despite 8 hours of sleep every night. A daytime nap study would most likely show which finding?",
    "options": [
      "Breathing pauses with repeated drops in blood oxygen",
      "Abrupt partial arousals out of slow-wave sleep",
      "REM sleep beginning within minutes of sleep onset",
      "A long delay before any sleep stage is reached"
    ],
    "correctAnswer": 2,
    "explanation": "Cataplexy with laughter, hypnagogic hallucinations, and sleep paralysis are all REM features intruding into wakefulness, which defines narcolepsy. Its laboratory marker is REM sleep at or near sleep onset instead of after about 90 minutes. Sleep apnea also causes daytime sleepiness, but it does not produce emotion-triggered loss of muscle tone.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-consciousness-sleep-mcat",
    "question": "A resident who normally sleeps from 11 pm to 7 am is woken at 3 am for an emergency and stays awake for the rest of the night. Compared with her usual full night, which statement best describes the sleep she obtained?",
    "options": [
      "Most of her REM sleep but well under half of her slow-wave sleep",
      "Most of her slow-wave sleep but well under half of her REM sleep",
      "About half of her slow-wave sleep and about half of her REM sleep",
      "Mostly stage 1 and 2 sleep, with little slow-wave or REM sleep"
    ],
    "correctAnswer": 1,
    "explanation": "Sleep cycles are not identical across the night: slow-wave sleep is concentrated in the first cycles, and REM periods lengthen toward morning. Sleeping only the first half therefore keeps most slow-wave sleep and loses most REM. Assuming each 90-minute cycle has the same makeup leads to the half-and-half answer.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-consciousness-sleep-mcat",
    "question": "A student who has drunk six cups of coffee a day for months quits abruptly. For several days she is unusually drowsy and has headaches, more so than classmates who never used caffeine. Caffeine blocks adenosine receptors, and adenosine promotes sleepiness. Which explanation is most likely?",
    "options": [
      "Adenosine receptors lost during use now leave adenosine ineffective",
      "Dopamine stores depleted by forced release now need days to refill",
      "Caffeine metabolites stored in fat now act as GABA receptor agonists",
      "Extra adenosine receptors made during use are now left unblocked"
    ],
    "correctAnswer": 3,
    "explanation": "Long-term blockade by an antagonist leads cells to make more receptors. When caffeine is removed, normal adenosine acts on this larger receptor population and produces more sleepiness than in a nonuser. A loss of receptors is the adaptation to a long-term agonist, and it would make her less drowsy, not more.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-disorders-mcat",
    "question": "A 28-year-old with two past episodes of major depression describes the last 5 days: she sleeps 3 hours a night without feeling tired, talks rapidly, and has started three projects. Coworkers notice the change, but her work has improved, she has no delusions, and she has not needed hospital care. No drugs are involved. Which diagnosis fits best?",
    "options": [
      "Bipolar I disorder",
      "Cyclothymic disorder",
      "Bipolar II disorder",
      "Major depressive disorder"
    ],
    "correctAnswer": 2,
    "explanation": "A noticeable elevated period lasting at least 4 days without marked impairment, psychosis, or hospitalization is hypomania, and hypomania plus a history of major depressive episodes is bipolar II disorder. Bipolar I requires a full manic episode. Cyclothymic disorder is excluded because she has had full major depressive episodes.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-disorders-mcat",
    "question": "A man with schizophrenia starts a first-generation antipsychotic. After a month his voices have stopped, but he still shows flat affect and little motivation, and he has developed a resting tremor, rigidity, and a shuffling walk. The new motor signs most directly reflect which change?",
    "options": [
      "Reduced dopamine signaling in the nigrostriatal pathway",
      "Excess dopamine signaling in the mesolimbic pathway",
      "Loss of cholinergic neurons in the basal forebrain",
      "Worsening negative symptoms progressing to catatonia"
    ],
    "correctAnswer": 0,
    "explanation": "First-generation antipsychotics block D2 receptors everywhere. In the mesolimbic pathway this relieves hallucinations, but in the nigrostriatal pathway it mimics the dopamine loss of Parkinson's disease, producing tremor and rigidity. Reading the motor signs as worsening schizophrenia misses that they began with the drug and match parkinsonism, not catatonia.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-disorders-mcat",
    "question": "A graduate student has had six episodes of pounding heart, trembling, and fear of fainting. Each came just before presenting to her lab group or eating at a formal dinner, and she fears others will see her shaking and think she is incompetent. She has never had an episode when alone or without warning. Which diagnosis fits best?",
    "options": [
      "Panic disorder",
      "Agoraphobia",
      "Generalized anxiety disorder",
      "Social anxiety disorder"
    ],
    "correctAnswer": 3,
    "explanation": "Her attacks are cued only by situations in which she may be scrutinized, and her fear is of negative evaluation, which defines social anxiety disorder. Panic disorder requires recurrent unexpected attacks and worry about the attacks themselves. Agoraphobia centers on places where escape or help is difficult, not on being judged.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-disorders-mcat",
    "question": "Ten days after surviving an apartment fire, a man has intrusive images of the flames, nightmares, an exaggerated startle response, poor sleep, trouble concentrating, irritability, low mood and a sense that his surroundings are unreal, and he refuses to walk past or talk about the building. He has no psychiatric history. Which diagnosis applies at this point?",
    "options": [
      "Posttraumatic stress disorder",
      "Acute stress disorder",
      "Adjustment disorder",
      "Specific phobia"
    ],
    "correctAnswer": 1,
    "explanation": "Intrusion, avoidance, and arousal symptoms after a life-threatening event that have lasted between 3 days and 1 month meet the criteria for acute stress disorder. The symptom pattern matches posttraumatic stress disorder, but that diagnosis requires a duration of more than 1 month. Adjustment disorder is used when a stressor response does not meet criteria for a more specific disorder.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-disorders-mcat",
    "question": "The day after seeing her brother badly injured, a woman cannot move her right arm. Reflexes and nerve conduction are normal, and when the examiner drops the limp arm above her face, it swerves to miss. She seems oddly unworried, has no lawsuit or disability claim, and testing shows no sign that she is producing the symptom on purpose. Which diagnosis fits best?",
    "options": [
      "Conversion disorder",
      "Factitious disorder",
      "Illness anxiety disorder",
      "Somatic symptom disorder"
    ],
    "correctAnswer": 0,
    "explanation": "A neurological deficit that is incompatible with medical findings, begins after a stressor, and is not intentionally produced is conversion disorder. Factitious disorder is tempting because the findings are inconsistent, but it requires deliberate falsification. Somatic symptom and illness anxiety disorders both involve excessive worry, and she shows little concern.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-disorders-mcat",
    "question": "A student reviewing antidepressant pharmacology claims that major depression is caused simply by too little serotonin in the synaptic cleft, and that restoring the level is all that treatment requires. Which observation is hardest to reconcile with that claim?",
    "options": [
      "Drugs that deplete stored monoamines can bring on depressed mood",
      "MAO inhibitors, which slow monoamine breakdown, relieve symptoms",
      "SSRIs raise synaptic serotonin in hours, yet mood lifts only in weeks",
      "Some depressed patients have low serotonin metabolites in spinal fluid"
    ],
    "correctAnswer": 2,
    "explanation": "If low synaptic serotonin were the whole cause, correcting it should relieve symptoms as fast as the level rises. The delay of weeks implies that slower downstream changes, such as receptor regulation, matter. The other three observations are the classic evidence in favor of the monoamine hypothesis, not against it.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-disorders-mcat",
    "question": "Identical twins are about 48% concordant for schizophrenia. Researchers study pairs in which only one twin is affected and follow the children of both twins. If the unaffected twins carry the same genetic liability without expressing it, what should the researchers find?",
    "options": [
      "Children of unaffected twins show only the population risk",
      "Children of both twins show a similar, clearly elevated risk",
      "Children of unaffected twins show half their cousins' risk",
      "Children of both twins show a risk of roughly 48 percent"
    ],
    "correctAnswer": 1,
    "explanation": "Identical twins have the same genes, so an unaffected twin who carries the liability passes it on just as often as the affected twin, and both sets of children share the same raised risk. This fits a diathesis-stress view in which genes are necessary but not sufficient. Predicting population-level risk assumes an unaffected parent has no liability to transmit.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-disorders-mcat",
    "question": "A 34-year-old man works alone on night shifts and has no close friends. He turns down every invitation from coworkers. In an interview he says he longs for friendship and a partner, but he is certain people would find him boring and mock him, so he stays away. His speech and beliefs are otherwise ordinary. Which personality disorder fits best?",
    "options": [
      "Schizoid",
      "Schizotypal",
      "Paranoid",
      "Avoidant"
    ],
    "correctAnswer": 3,
    "explanation": "He wants relationships but avoids them out of feelings of inadequacy and fear of ridicule, which defines avoidant personality disorder. Schizoid personality disorder looks the same from outside, but the person has no desire for closeness. Paranoid personality disorder involves suspicion that others intend harm, not fear of being judged inferior.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-disorders-mcat",
    "question": "For three months a medical student has had spells in which she feels she is watching herself from outside her body, and the ward looks flat and dreamlike. She says, \"I know it is not real, it just feels that way.\" She recalls each spell fully, hears no voices, and her heart rate stays normal throughout. Which feature most clearly separates her condition from a psychotic disorder?",
    "options": [
      "Intact reality testing during the spells",
      "Intact memory for the spells afterward",
      "Normal heart rate during the spells",
      "A duration of longer than one month"
    ],
    "correctAnswer": 0,
    "explanation": "Her symptoms are depersonalization and derealization, and what separates them from psychosis is that she recognizes the experiences as not real. Intact memory separates her condition from dissociative amnesia, and a normal heart rate argues against panic attacks, but neither bears on psychosis. Psychotic disorders can also last longer than a month.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-disorders-mcat",
    "question": "For the past 3 years a teacher has felt \"down\" on most days, with low energy and poor self-esteem, but normal sleep, appetite, and concentration. She has never gone 2 months without these symptoms, has never had an elevated or irritable period, and has kept working throughout. Which diagnosis fits best?",
    "options": [
      "Major depressive disorder",
      "Cyclothymic disorder",
      "Persistent depressive disorder",
      "Adjustment disorder with depressed mood"
    ],
    "correctAnswer": 2,
    "explanation": "Depressed mood on most days for at least 2 years with a few additional symptoms and no symptom-free stretch of 2 months is persistent depressive disorder. She has too few symptoms for a major depressive episode, which needs five. Cyclothymic disorder is chronic as well, but it requires periods of hypomanic symptoms, which she has never had.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-social-psychology-mcat",
    "question": "Participants freely write an essay opposing their own view for a payment of either 1 dollar or 20 dollars, and the 1-dollar group later shifts its attitude toward the essay. Cognitive dissonance theory and self-perception theory both predict this shift. In a follow-up, some 1-dollar participants first take a placebo pill. Which result would support dissonance theory over self-perception theory?",
    "options": [
      "The shift is matched by observers who only read about the 1-dollar writers",
      "The shift is unchanged when the pill is said to cause feelings of tension",
      "The shift vanishes when the pill is said to cause feelings of tension",
      "The shift grows when the essay topic is assigned instead of freely chosen"
    ],
    "correctAnswer": 2,
    "explanation": "Dissonance theory says attitude change is driven by unpleasant arousal, so letting people blame that arousal on a pill should remove the change; self-perception theory involves no arousal and predicts no effect of the pill. The tempting option about observers matching the shift is the classic evidence for self-perception theory, not against it.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-social-psychology-mcat",
    "question": "A nurse, Dana, complains loudly about a new electronic charting system. Her manager wants to know whether the cause lies in the system itself and not in Dana or in a passing circumstance. Which set of observations most strongly supports attributing the complaint to the system?",
    "options": [
      "Most nurses complain about it; Dana rarely complains about other software; she complains every shift",
      "Few nurses complain about it; Dana often complains about other software; she complains on every shift",
      "Most nurses complain about it; Dana rarely complains about other software; she complained only once",
      "Few nurses complain about it; Dana rarely complains about other software; she complains every shift"
    ],
    "correctAnswer": 0,
    "explanation": "Attribution to the stimulus requires high consensus (others react the same way), high distinctiveness (Dana does not react this way to other software) and high consistency (she reacts this way every time). The option with low consistency is tempting because it has the first two, but a one-time complaint points to a passing circumstance.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-psychology-mcat",
    "question": "After a failed group presentation, students explain their own poor performance by citing a confusing rubric but explain a teammate's poor performance by citing laziness. A researcher notes that the actor-observer bias and the self-serving bias could each produce this pattern. Which additional data would best distinguish between the two?",
    "options": [
      "How the students explain a stranger's poor performances",
      "How the students explain their own later poor performances",
      "How the teammates explain the students' poor performances",
      "How the students explain their own strong performances"
    ],
    "correctAnswer": 3,
    "explanation": "The two biases make the same prediction for one's own failures (situational causes) but opposite predictions for one's own successes: actor-observer bias still predicts situational explanations, while self-serving bias predicts dispositional ones. More data on failures, one's own or other people's, cannot separate them.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-social-psychology-mcat",
    "question": "Participants complete a simple maze or a complex maze. When an evaluator watches each person's score, simple-maze times improve and complex-maze times worsen relative to working alone. In a third condition, scores are pooled so that no individual can be identified. One account says pooling simply makes people try less; another says pooling lowers evaluation pressure and therefore arousal. Compared with the watched condition, which pooled result would favor the second account over the first?",
    "options": [
      "Slower on the simple maze, faster on the complex maze",
      "Slower on the simple maze, slower on the complex maze",
      "Faster on the simple maze, slower on the complex maze",
      "Faster on the simple maze, faster on the complex maze"
    ],
    "correctAnswer": 0,
    "explanation": "Lower arousal weakens the dominant response, which hurts a simple task but helps a complex task where the dominant response is usually wrong. Reduced effort, the social loafing account, predicts worse performance on both mazes, so the two accounts differ only on the complex maze. Choosing slower times on both mazes treats every pooled-score effect as loafing.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-social-psychology-mcat",
    "question": "In a line-judgment task with an obvious correct answer, 35% of participants' spoken answers match a unanimous incorrect majority, but only 10% do so when answers are written privately. In a new spoken version, each participant is told that a large cash prize depends on his or her own accuracy. Compared with the original spoken condition, conformity in the new version should:",
    "options": [
      "decrease, because the original conformity was mostly normative",
      "increase, because high stakes raise reliance on others' judgment",
      "stay the same, because a unanimous majority overrides incentives",
      "increase, because incentives raise arousal and dominant responses"
    ],
    "correctAnswer": 0,
    "explanation": "The drop from 35% to 10% in private shows that people knew the right answer and went along publicly to avoid disapproval, which is normative influence. An accuracy incentive gives them a reason to say what they see. Higher stakes increase conformity only when the task is ambiguous and others are a source of information.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-psychology-mcat",
    "question": "Students fill out a survey in a room that slowly fills with smoke. Alone, 75% report the smoke within minutes; seated with two calm confederates, only 10% do. Researchers want to show that the drop reflects pluralistic ignorance and not diffusion of responsibility. Which finding from interviews with non-reporters would best support that claim?",
    "options": [
      "They said someone else had probably reported it already",
      "They said reporting it was the experimenter's job, not theirs",
      "They said the smoke was probably harmless steam or vapor",
      "They said they were too absorbed in the survey to notice it"
    ],
    "correctAnswer": 2,
    "explanation": "Pluralistic ignorance means each person reads the calm of others as evidence that nothing is wrong, so the event is never interpreted as an emergency. Assuming someone else already reported it is diffusion of responsibility, which happens after the event has been judged an emergency. Failing to notice the smoke at all is a different step of the bystander model and would not involve the other people in the room.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-social-psychology-mcat",
    "question": "Mock jurors who individually favor a mild penalty favor an even milder one after group discussion. One explanation is that members hear new arguments for the side they already lean toward; another is that members compare positions and shift in order to be seen favorably. Which follow-up result would best support the first explanation over the second?",
    "options": [
      "The shift occurs after learning others' positions with their arguments hidden",
      "The shift occurs after reading others' arguments with their positions hidden",
      "The shift occurs only when members expect to be identified by name afterward",
      "The shift occurs only when the group is required to reach a unanimous verdict"
    ],
    "correctAnswer": 1,
    "explanation": "If arguments alone, stripped of who holds which position, still produce polarization, then persuasive arguments are sufficient and social comparison is not needed. The reverse design, positions without arguments, is the evidence for the social comparison explanation.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-social-psychology-mcat",
    "question": "Group X hears strong arguments for a new campus policy from a non-expert and is told the policy will affect them next year. Group Y hears weak arguments from a renowned expert and is told the policy will affect a different campus in ten years. Both groups show equal agreement immediately afterward. One week later, after both groups read a rebuttal, which outcome is most likely?",
    "options": [
      "Group Y agrees more, because its attitude came from a credible authority",
      "Both agree equally, because their initial attitudes were equally strong",
      "Group X agrees less, because personal relevance amplifies the rebuttal",
      "Group X agrees more, because its attitude came from weighing arguments"
    ],
    "correctAnswer": 3,
    "explanation": "High personal relevance pushes Group X to the central route, and attitudes formed by scrutinizing strong arguments are durable and resist counterpersuasion. Group Y's agreement rests on a peripheral cue (expertise), which produces change of equal size at first but fades and yields easily to a rebuttal.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-psychology-mcat",
    "question": "Before a difficult math test, half of a sample of women with equal prior math scores are told that the test reveals gender differences; the other half are told that it does not. Which subgroup should show the largest drop in scores in the first condition relative to the second?",
    "options": [
      "Women who see math as irrelevant to their future goals",
      "Women who see math ability as central to their identity",
      "Women who have never heard of the gender stereotype",
      "Women who believe test scores depend mostly on luck"
    ],
    "correctAnswer": 1,
    "explanation": "Stereotype threat is strongest in people who care most about the domain, because confirming the stereotype threatens something central to the self. People who are disengaged from math, unaware of the stereotype, or who discount the test have little at stake, so the counterintuitive result is that the most invested students lose the most.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-psychology-mcat",
    "question": "Participants deliver shocks to a learner while wearing either hooded robes that resemble those of a hate group or nurses' uniforms. Half of the participants in each costume are also made anonymous. Anonymous participants in robes give stronger shocks than identifiable ones, while anonymous participants in nurses' uniforms give weaker shocks than identifiable ones. Which conclusion is best supported?",
    "options": [
      "Anonymity heightens responsiveness to norms cued by the situation",
      "Anonymity lowers self-awareness and so releases aggressive impulses",
      "Anonymity diffuses responsibility and so lowers effort on the task",
      "Anonymity raises arousal and so strengthens the dominant response"
    ],
    "correctAnswer": 0,
    "explanation": "Anonymity moved behavior in opposite directions depending on the costume, so it cannot simply release aggression; it made people follow whichever norm the setting cued. The classic deindividuation account (lost restraint leads to aggression) fits the robes but is contradicted by the nurses' uniforms.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-sociology-social-structure-mcat",
    "question": "Medical residency is designed to turn graduates into licensed physicians through supervised practice. A sociologist using a functionalist lens lists several consequences of residency programs. Which consequence is best classified as a latent function, as opposed to a manifest function or a latent dysfunction?",
    "options": [
      "Residents gain supervised clinical skill before working alone",
      "Residents form peer networks that later ease patient referrals",
      "Residents' long shifts raise rates of error and of burnout",
      "Residents are certified as competent for state licensing boards"
    ],
    "correctAnswer": 1,
    "explanation": "A latent function is an unintended consequence that still helps the system work; referral networks were never the purpose of residency but they benefit health care. Burnout and errors are also unintended, which makes that option tempting, but they harm the system and so are latent dysfunctions.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-sociology-social-structure-mcat",
    "question": "A researcher observes hospital rounds. Nurses phrase recommendations as questions, physicians restate them as orders, and both describe this as simply how rounds work. The researcher's report analyzes how these repeated exchanges lead each party to define who counts as a decision maker. The report most clearly reflects which perspective?",
    "options": [
      "Conflict theory, since physicians hold power over a subordinate group",
      "Functionalism, since the division of labor keeps the rounds efficient",
      "Feminist theory, since nursing is a historically gendered occupation",
      "Symbolic interactionism, since status is built in everyday exchanges"
    ],
    "correctAnswer": 3,
    "explanation": "The analysis is micro-level: it traces how shared definitions of roles are created and maintained in everyday interaction, which is the focus of symbolic interactionism. Conflict theory is tempting because a hierarchy is present, but a conflict analysis would center on competition for resources and structural power, not on how meaning is negotiated in talk.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-sociology-social-structure-mcat",
    "question": "Pharmacist X accepts the cultural goal of wealth but, blocked from promotion, sells diverted medications to pay for a luxury home. Former pharmacist Y has quit the profession, rejects both wealth and conventional careers, and organizes barter communes meant to replace the market economy. In Merton's typology of adaptations to strain, the two are best classified as:",
    "options": [
      "X shows innovation; Y shows rebellion",
      "X shows innovation; Y shows retreatism",
      "X shows rebellion; Y shows retreatism",
      "X shows ritualism; Y shows rebellion"
    ],
    "correctAnswer": 0,
    "explanation": "X keeps the approved goal but uses illegitimate means, which is innovation. Y rejects both goals and means, which looks like retreatism, but Y also substitutes new goals and new means, and that substitution is what defines rebellion.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-sociology-social-structure-mcat",
    "question": "Among teens caught for a first minor offense, those who were formally charged commit more offenses over the next two years than those released with a warning. The authors conclude that the official label itself promoted further deviance. Which finding would most weaken this conclusion?",
    "options": [
      "Charged teens lost more conventional friends than warned teens",
      "Charged teens more often came to describe themselves as delinquents",
      "Charged teens had more prior undetected offenses than warned teens",
      "Charged teens were dropped from school teams more than warned teens"
    ],
    "correctAnswer": 2,
    "explanation": "If the charged teens were already more delinquent before any label was applied, their later offending can be explained by selection and not by the label. The other findings (lost friends, a delinquent self-image, exclusion from activities) are the very mechanisms through which labeling theory says secondary deviance develops, so they strengthen the conclusion.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-sociology-social-structure-mcat",
    "question": "A first-generation college student has a full scholarship, strong grades, and a scholarship office that introduces her to alumni physicians. Still, she never attends office hours, is unsure how to request a recommendation letter, and feels that she does not know the unwritten rules of academic settings. Which program targets the resource she most lacks?",
    "options": [
      "A mixer that connects her with physicians who can vouch for her",
      "A seminar that teaches the implicit norms of dealing with faculty",
      "A stipend that covers her test fees and application expenses",
      "A tutoring course that strengthens her science coursework skills"
    ],
    "correctAnswer": 1,
    "explanation": "Her money, grades and contacts are in place; what she lacks is cultural capital, the tacit knowledge of how to behave in an institution. The networking mixer is tempting, but it supplies social capital, which the scholarship office already provides.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-sociology-social-structure-mcat",
    "question": "In one country, 60% of adults now hold higher-status occupations than their parents did, up from 30% a generation earlier. A commentator concludes that the society has become more open, so that family origin now matters less for where a person ends up. Which finding would most undermine this conclusion?",
    "options": [
      "Most upward moves covered only one step on the occupational scale",
      "Fewer adults fell below their parents' status than a generation ago",
      "The odds of reaching top jobs differ by family origin as much as before",
      "Many upward movers rose during their careers, not at their first job"
    ],
    "correctAnswer": 2,
    "explanation": "Openness is about relative chances: if children of high-status and low-status families are as unequal in their odds as before, the rise in upward movement is structural, produced by growth in higher-status jobs. The other findings describe the size, direction or timing of moves but say nothing about whether origin matters less.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-sociology-social-structure-mcat",
    "question": "A free clinic is founded as a collective with rotating leadership and open votes. Fifteen years later, the same four coordinators set every agenda because only they understand the grant systems, and elections go uncontested. Members remain free to speak, protocols are flexible, and care is still tailored to each patient. Which concept best describes the change?",
    "options": [
      "McDonaldization, as efficiency and control displace human judgment",
      "Bureaucratic ritualism, as rule following displaces the mission",
      "Groupthink, as pressure for cohesion suppresses open dissent",
      "Iron law of oligarchy, as expertise concentrates control in a few"
    ],
    "correctAnswer": 3,
    "explanation": "Even democratic organizations tend to drift toward rule by a small group whose specialized knowledge makes them hard to replace. The details rule out the alternatives: care is not standardized (McDonaldization), rules are flexible (ritualism), and members are free to dissent (groupthink).",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-sociology-social-structure-mcat",
    "question": "A district assigns students to academic tracks in sixth grade. A functionalist argues that tracking efficiently matches instruction to ability. Researchers obtain fifth-grade test scores, family income, track placement, and later achievement for every student. Which finding most directly challenges the functionalist argument?",
    "options": [
      "With test scores equal, lower-income students were placed in lower tracks",
      "Students in lower tracks had lower achievement in eighth grade than others",
      "Students in lower tracks were taught by teachers with less experience",
      "Students in lower tracks reported weaker attachment to their schools"
    ],
    "correctAnswer": 0,
    "explanation": "The functionalist claim is that placement reflects ability, so showing that income predicts placement among students of equal measured ability contradicts it directly. Lower later achievement in the lower tracks is tempting, but it is exactly what sorting by ability would also produce.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-sociology-social-structure-mcat",
    "question": "A premedical student from a rural town shadows surgeons one afternoon a week. Although she has no personal ties to them, she adopts their vocabulary, style of dress, and opinions on health policy. She spends most of her time with childhood friends, to whom she feels closest. Which statement about her groups is best supported?",
    "options": [
      "The surgeons are a primary group because they shape her values",
      "The friends are a secondary group because her goals lie elsewhere",
      "The surgeons are a reference group to which she does not belong",
      "The surgeons are an in-group because she identifies with them"
    ],
    "correctAnswer": 2,
    "explanation": "A reference group supplies standards for self-evaluation and behavior and does not require membership, which fits anticipatory socialization toward a future role. Shaping values does not make a group primary; primary groups are defined by close, enduring personal ties, which describes the friends.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-sociology-social-structure-mcat",
    "question": "Diagnoses of a childhood attention disorder tripled in one country over 20 years. A sociologist argues that the increase reflects medicalization and not a true rise in the underlying behavior. Which finding would best support the sociologist's argument?",
    "options": [
      "Diagnoses rose fastest in regions that gained the most pediatricians",
      "Ratings on a fixed behavior scale stayed flat as criteria widened",
      "Prescriptions for the disorder rose in step with the new diagnoses",
      "Diagnoses rose at similar rates among boys and girls in every region"
    ],
    "correctAnswer": 1,
    "explanation": "Medicalization means that the boundary of what counts as a medical problem moved, so the key evidence is stable behavior measured against a fixed yardstick while the diagnostic definition expanded. More diagnoses where there are more pediatricians is tempting, but it could equally reflect better detection of true cases.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-identity-self-concept-mcat",
    "question": "A college junior has planned to become a dentist since age eight because both parents are dentists. She has never considered another career, reports high certainty and low anxiety, and dismisses a counselor's suggestion to shadow other professions. In Marcia's framework, which pairing gives her current identity status and the next step expected on a path to identity achievement?",
    "options": [
      "Achievement; no change, since her commitment is firm",
      "Moratorium; end exploration and settle on one path",
      "Diffusion; make a first commitment to some career",
      "Foreclosure; explore alternatives before recommitting"
    ],
    "correctAnswer": 3,
    "explanation": "She has commitment without exploration, which is foreclosure, and achievement requires a period of exploration (moratorium) followed by a chosen commitment. Her certainty and calm make achievement tempting, but those feelings follow from commitment in both statuses; only the history of exploration separates them.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-identity-self-concept-mcat",
    "question": "A five-year-old pretends to be a doctor, then a patient, taking one role at a time. In a team game, however, she chases the ball wherever it goes and ignores her assigned position. Which new behavior would best indicate that she has reached the next stage in Mead's account of the development of the self?",
    "options": [
      "Holding her position because she anticipates what each teammate expects",
      "Copying a parent's gestures with a toy stethoscope without any storyline",
      "Switching between doctor and nurse roles within one session of pretend",
      "Feeling proud after imagining how one parent would judge her drawing"
    ],
    "correctAnswer": 0,
    "explanation": "She is in the play stage, taking the role of one specific other at a time. The game stage requires holding the expectations of many others at once, the basis of the generalized other. Switching between two roles in sequence is still play-stage behavior, and pure imitation belongs to the earlier preparatory stage.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-identity-self-concept-mcat",
    "question": "Two nurses witness a colleague's unreported medication error. Nurse X stays silent, explaining that loyal coworkers protect one another and that the team would think less of her otherwise. Nurse Y reports the error, explaining only that she would be fired if her silence were discovered. In Kohlberg's theory, their reasoning is best classified as:",
    "options": [
      "X preconventional; Y conventional",
      "X preconventional; Y postconventional",
      "X conventional; Y preconventional",
      "X conventional; Y postconventional"
    ],
    "correctAnswer": 2,
    "explanation": "Kohlberg classifies the justification, not the choice. X appeals to approval and loyalty within her group, which is conventional reasoning, while Y appeals only to avoiding punishment, which is preconventional. Rating Y higher because reporting seems the more ethical act is the trap.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-identity-self-concept-mcat",
    "question": "A student believes that course grades depend on what students do, not on luck or on instructors. She also doubts that she personally can master organic chemistry mechanisms however much she studies, although she rates herself a worthwhile and likable person. After a poor first exam in organic chemistry, which response is most likely?",
    "options": [
      "She blames her own lack of effort and puts in more effort",
      "She blames her own lack of ability and puts in less effort",
      "She blames an unfairly written exam and puts in less effort",
      "She blames bad luck on the day and keeps her effort the same"
    ],
    "correctAnswer": 1,
    "explanation": "An internal locus of control means she will look to herself, not to the exam or to luck, for the cause. Low self-efficacy for this specific task means she expects more effort to fail, so she attributes the result to ability and withdraws. Internal locus alone makes the option about increased effort tempting, but that response requires high self-efficacy; her global self-esteem is irrelevant.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-identity-self-concept-mcat",
    "question": "Participants with negative self-views and participants with positive self-views each receive two written evaluations of themselves, one favorable and one unfavorable, and then choose which evaluator to meet. A researcher wants evidence that people seek confirmation of their self-concept, not simply praise. Which result provides that evidence?",
    "options": [
      "Those with positive self-views mostly choose the favorable evaluator",
      "Both groups mostly choose to meet the favorable evaluator",
      "Both groups rate the favorable evaluation as the more pleasant one to read",
      "Those with negative self-views mostly choose the unfavorable evaluator"
    ],
    "correctAnswer": 3,
    "explanation": "Only people with negative self-views separate the two motives: seeking praise predicts the favorable evaluator, while seeking confirmation predicts the unfavorable one. People with positive self-views choosing favorable feedback fits both motives equally, so it cannot serve as evidence for either.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-identity-self-concept-mcat",
    "question": "Two seven-year-olds each solve puzzles rated for age eight on their own. With hints from an older peer, Maya solves puzzles rated for age twelve, while Leo solves puzzles rated for age nine. A tutor can teach one set of lessons to each child. Based on Vygotsky's view of development, which plan should produce the most learning?",
    "options": [
      "Guided age-ten puzzles for both, since both score the same alone",
      "Guided age-ten puzzles for Maya and guided age-nine puzzles for Leo",
      "Unguided age-eight puzzles for both, since both solve them alone",
      "Unguided age-twelve puzzles for both, to stretch each child fully"
    ],
    "correctAnswer": 1,
    "explanation": "Instruction is most effective inside the zone of proximal development, between what a child does alone and what the child does with help. Maya's zone runs from age eight to age twelve and Leo's only from eight to nine, so equal independent scores do not justify the same lessons; age-ten puzzles are beyond what Leo can do even with help.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-identity-self-concept-mcat",
    "question": "A 27-year-old has changed careers, religious affiliations, and political views several times and says he becomes a different person with each partner. He ends every relationship once it turns serious, explaining that he fears losing himself. From Erikson's perspective, the relationship pattern most directly reflects:",
    "options": [
      "an intimacy crisis unrelated to how earlier stages resolved",
      "an early mistrust of caregivers that blocks every later stage",
      "an unresolved identity crisis that undermines later intimacy",
      "a generativity crisis expressed as a refusal to commit to others"
    ],
    "correctAnswer": 2,
    "explanation": "Erikson held that each stage builds on the last, and that real intimacy requires a secure identity because closeness otherwise feels like a loss of self. His age makes intimacy versus isolation the tempting label, but the shifting commitments and fear of being absorbed point to identity versus role confusion carried forward.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-identity-self-concept-mcat",
    "question": "In a staff break room, residents trade dark jokes about difficult cases. At the bedside, the same residents are composed and formal. One day a group of visiting premedical students is seated in the break room, and the residents immediately adopt their bedside manner. In dramaturgical terms, the break room during the visit is best described as:",
    "options": [
      "front stage, because an audience for the professional role is present",
      "back stage, because the room remains closed to patients and families",
      "back stage, because the visitors are future members of the profession",
      "front stage, because the residents' authentic selves are on display"
    ],
    "correctAnswer": 0,
    "explanation": "Front stage and back stage are defined by whether an audience for the performance is present, not by the physical location. Once outsiders who expect professional conduct arrive, the residents perform, so the room becomes front stage. Front stage is where impressions are managed, not where the authentic self is shown.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-identity-self-concept-mcat",
    "question": "Participants are praised for a high score on problems that were in fact unsolvable, so they cannot tell why they succeeded. Before a second test, most choose a drug said to impair performance over one said to enhance it. Compared with a participant who takes no drug and earns the same second-test score, how will a participant who took the impairing drug most likely rate his or her own ability?",
    "options": [
      "Higher after a low score; lower after a high score",
      "Higher after a low score; higher after a high score",
      "Lower after a low score; lower after a high score",
      "Lower after a low score; higher after a high score"
    ],
    "correctAnswer": 1,
    "explanation": "Self-handicapping changes the attribution for either outcome. A low score can be blamed on the drug, so ability is discounted as a cause, and a high score earned despite the drug implies even more ability than the same score earned without it. Treating the handicap as useful only after failure misses the second benefit, which is why the choice protects self-image whatever happens.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-identity-self-concept-mcat",
    "question": "Two students have identical standardized test scores. One enrolls in a highly selective program where her score is below the class average; the other enrolls in a program where the same score is well above average. A year later, with their measured performance still equal, which difference in academic self-concept is most likely, and why?",
    "options": [
      "Higher in the selective program, due to identifying with a valued group",
      "Equal in both programs, due to equal objective evidence of ability",
      "Lower in the selective program, due to comparison with stronger peers",
      "Lower in the selective program, due to fear of confirming a stereotype"
    ],
    "correctAnswer": 2,
    "explanation": "Self-concept is built largely by social comparison with the immediate reference group, so equally able students feel less able among stronger classmates. Pride in belonging to a prestigious group exists, which makes that option tempting, but it is typically outweighed by daily upward comparison; no stereotype about either student is described.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-inequality-mcat",
    "question": "Adults with schizophrenia are overrepresented in the lowest income group. One explanation holds that poverty raises the risk of the disorder; another holds that the disorder moves people down the class ladder. Which finding would best support the second explanation?",
    "options": [
      "Children raised in poor households have higher adult rates of the disorder",
      "Rates of the disorder rise in towns after a major employer shuts down",
      "Patients hold lower-status jobs than their parents, who are average",
      "Poor patients go longer without treatment than wealthy patients do"
    ],
    "correctAnswer": 2,
    "explanation": "If the patients' families of origin look like the general population and the patients themselves have fallen, low status followed the illness, which is social selection (downward drift). Higher rates among those raised poor, or after economic shocks, show poverty coming first and so support social causation.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-inequality-mcat",
    "question": "Before the health risks of smoking were publicized, lung cancer deaths differed little by socioeconomic status. Afterward, a steep gradient emerged, with higher death rates at lower status. A theorist attributes this to flexible resources such as knowledge, money, and connections, which are used whenever a health advantage becomes available. Which further prediction follows from this account?",
    "options": [
      "Gradients will be smallest for diseases with no known prevention or cure",
      "Gradients will vanish once smoking rates are equal across all classes",
      "Gradients will be smallest for diseases whose prevention is best understood",
      "Gradients will vanish once all classes have the same insurance coverage"
    ],
    "correctAnswer": 0,
    "explanation": "If advantage comes from deploying resources, then resources cannot help where nothing can be done, so gradients should be weakest for diseases that cannot be prevented or treated and steepest for the most preventable ones. Removing a single mechanism such as smoking or insurance is tempting, but the account predicts that new mechanisms replace old ones.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-social-inequality-mcat",
    "question": "A country defines relative poverty as household income below half the national median and absolute poverty as income below a fixed cost of basic needs. Over ten years, after adjusting for inflation, incomes in the bottom fifth rise 10%, the median income rises 30%, and incomes in the top fifth rise 40%. How did the two poverty rates most likely change?",
    "options": [
      "Absolute poverty fell; relative poverty fell",
      "Absolute poverty fell; relative poverty rose",
      "Absolute poverty rose; relative poverty rose",
      "Absolute poverty was flat; relative poverty rose"
    ],
    "correctAnswer": 1,
    "explanation": "Real incomes at the bottom rose while the absolute line stayed fixed, so fewer households fall below it. The relative line is tied to the median, which rose 30% while low incomes rose only 10%, so more households fall below half the median. Assuming that rising incomes at the bottom must lower both rates ignores the moving line.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-inequality-mcat",
    "question": "Identical resumes that differ only in the applicant's name are sent to employers. Callback rates are shown.\n\n| Applicant | Callback rate |\n|---|---|\n| White men | 20% |\n| White women | 18% |\n| Black men | 16% |\n| Black women | 8% |\n\nWhich feature of the data best supports an intersectional account over one that treats race and gender effects as separate and additive?",
    "options": [
      "Black women's rate is the lowest of the four groups in the experiment",
      "The race gap among men is twice the gender gap among White applicants",
      "Black women's rate is 12 points below the rate found for White men",
      "Black women's rate is 6 points below what adding the two gaps predicts"
    ],
    "correctAnswer": 3,
    "explanation": "An additive model subtracts the gender gap (2 points) and the race gap (4 points) from 20%, predicting 14% for Black women. The observed 8% shows that the combination produces a penalty that neither category explains alone. Having the lowest rate is not enough, because an additive model also predicts that Black women rank last.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-social-inequality-mcat",
    "question": "A hospital system requires applicants for administrative posts to have completed an unpaid internship. Audits with blinded applications show that hiring managers rate equally qualified candidates the same regardless of background. Yet applicants from low-income families are hired at half the rate of others, mostly because few of them have such internships. Which change would most reduce the disparity?",
    "options": [
      "Requiring implicit bias training for every hiring manager",
      "Replacing the internship rule with a paid skills assessment",
      "Removing names and home addresses from all applications",
      "Adding staff from low-income backgrounds to hiring panels"
    ],
    "correctAnswer": 1,
    "explanation": "The disparity comes from a neutral-looking policy that screens out people who could not afford to work unpaid, which is institutional discrimination. Bias training, blinding and panel changes all target individual prejudice, which the audits show is not driving the outcome.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-inequality-mcat",
    "question": "Foreign-born Hispanic adults in the United States have lower recorded death rates than US-born White adults despite lower average income. One camp credits protective cultural factors such as strong family networks; another argues that the advantage is partly an artifact of how deaths are counted. Which finding would best support the artifact explanation?",
    "options": [
      "The advantage shrinks among the immigrants' US-born children and grandchildren",
      "The advantage is largest in neighborhoods with many residents of shared origin",
      "Immigrants smoke less and eat more home-cooked meals than US-born adults do",
      "Seriously ill immigrants often return to their birth country before dying"
    ],
    "correctAnswer": 3,
    "explanation": "If sick immigrants leave before death, their deaths are missing from US records and the recorded death rate is biased downward without any real health advantage. A shrinking advantage across generations and a larger one in ethnic enclaves both point to real cultural protection that erodes with acculturation.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-inequality-mcat",
    "question": "Families in high-poverty public housing enter a lottery. Winners receive vouchers usable only in low-poverty neighborhoods; the others stay. Ten years later, adults in winning families have lower rates of obesity and diabetes than adults in the other families, but the two groups do not differ in earnings or employment. Which conclusion is best supported?",
    "options": [
      "Neighborhood conditions affect health apart from individual income gains",
      "Healthier families were more likely to seek out better neighborhoods",
      "Moving improved health mainly by raising the adults' economic standing",
      "Neighborhood poverty matters little once family traits are held constant"
    ],
    "correctAnswer": 0,
    "explanation": "Random assignment by lottery rules out self-selection, so the health difference is an effect of the neighborhood, and because earnings did not change, the effect cannot run through individual income. Selection of healthier families is the standard objection to observational studies and is exactly what the lottery removes.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-inequality-mcat",
    "question": "Researchers match Black and White households on income, parental education, and occupation, yet the children still differ in college completion. The gap is concentrated among families that faced a job loss or medical emergency while the child was a teenager. Which unmeasured factor most plausibly accounts for the remaining gap?",
    "options": [
      "Household cultural capital, which eases the fit with schools",
      "Parental social networks, which supply contacts for hiring",
      "Household net worth, which cushions sudden losses of income",
      "Parental occupational prestige, which shapes aspirations"
    ],
    "correctAnswer": 2,
    "explanation": "Income and wealth are different: families with equal incomes can hold very different assets, and savings or home equity let a family absorb a shock without pulling a child out of school. The concentration of the gap after financial shocks points to wealth, not to cultural or social capital, and occupation was already matched.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-social-inequality-mcat",
    "question": "A researcher proposes that cumulative exposure to discrimination-related stress, at every income level, accelerates physiological aging in Black women. In White women, low birth weight is least common among mothers in their late twenties. If the proposal is correct, which pattern should appear when Black and White mothers are compared?",
    "options": [
      "The gap narrows with maternal age as income and education accumulate",
      "The gap is constant across maternal ages and vanishes among graduates",
      "The gap widens with maternal age but vanishes among college graduates",
      "The gap widens with maternal age and persists among college graduates"
    ],
    "correctAnswer": 3,
    "explanation": "If stress accumulates, each added year of exposure adds physiological wear, so outcomes for Black mothers should worsen with age while White mothers are still improving, widening the gap. Because the stress is tied to discrimination and not to poverty, education should not erase it, which is the step missed by the option where the gap vanishes among graduates.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-social-inequality-mcat",
    "question": "In a study of government office workers, all of whom have stable jobs, salaries above the poverty line, and the same health coverage, heart disease mortality rises at each step down the employment ladder, from senior administrators to clerks. Which conclusion is best supported?",
    "options": [
      "Health gaps between classes stem mainly from unequal access to care",
      "Health follows rank even where no one is materially deprived",
      "Health gaps appear only below a threshold of absolute poverty",
      "Health gaps between grades stem mainly from unequal job security"
    ],
    "correctAnswer": 1,
    "explanation": "A stepwise gradient among people who are all employed, insured and above the poverty line shows that health tracks position across the whole hierarchy, not just deprivation at the bottom. The access and poverty-threshold explanations are common accounts of disparities, but the design holds both constant and the gradient remains.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-demographics-social-change-mcat",
    "question": "County X has a crude death rate of 12 per 1,000 residents per year; County Y has a crude death rate of 6 per 1,000. Yet within every ten-year age bracket, the death rate in County X is lower than in County Y. Which statement best reconciles these facts?",
    "options": [
      "County X has an older population, and its age-adjusted rate is higher",
      "County X has an older population, and its age-adjusted rate is lower",
      "County X has a younger population, and its age-adjusted rate is higher",
      "County X has a larger population, and its age-adjusted rate is equal"
    ],
    "correctAnswer": 1,
    "explanation": "A crude rate mixes age-specific risk with age structure. If County X has lower risk at every age yet more deaths per person, more of its people must be in the old, high-risk brackets, and adjusting to a common age structure will show County X with the lower rate. Reading the crude rate as a measure of risk leads to the option with the higher adjusted rate.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-demographics-social-change-mcat",
    "question": "Country X has a total fertility rate of 1.9 and a median age of 20. Country Y has a total fertility rate of 1.6 and a median age of 47. Both have negligible migration and similar life expectancy. Over the next 15 years, births minus deaths will most likely be:",
    "options": [
      "negative in both X and Y",
      "positive in both X and Y",
      "negative in X and positive in Y",
      "positive in X and negative in Y"
    ],
    "correctAnswer": 3,
    "explanation": "Both countries are below replacement fertility, which suggests decline in both, but age structure decides the near term. Country X has large young cohorts entering their childbearing years and few elderly, so births exceed deaths for decades (population momentum). Country Y has few women of childbearing age and many elderly, so deaths exceed births.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-demographics-social-change-mcat",
    "question": "The table shows a country's crude birth and death rates per 1,000 people.\n\n| Year | Births | Deaths |\n|---|---|---|\n| 1900 | 42 | 39 |\n| 1950 | 40 | 15 |\n| 2000 | 17 | 8 |\n| 2020 | 9 | 11 |\n\nIgnoring migration, which statement gives the highest annual growth rate among these years and the reason for it?",
    "options": [
      "2.5% in 1950, because deaths fell before births did",
      "25% in 1950, because deaths fell before births did",
      "4.2% in 1900, because the birth rate was at its peak",
      "2.5% in 1950, because births rose faster than deaths"
    ],
    "correctAnswer": 0,
    "explanation": "Natural increase is births minus deaths: 3, 25, 9 and negative 2 per 1,000. A rate of 25 per 1,000 is 2.5% per year, not 25%. It peaked in 1950 because mortality had dropped sharply while fertility was still near its old level, the hallmark of the early stage of the demographic transition; births did not rise.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-demographics-social-change-mcat",
    "question": "A country's total fertility rate falls from 6 to 2 between 1970 and 1990 and then stays at 2, while life expectancy rises steadily. Assuming little migration, how should its total dependency ratio (children plus elderly, relative to working-age adults) change from 1990 to 2010 and then from 2030 to 2050?",
    "options": [
      "Rise at first, then fall as small cohorts start working",
      "Fall in both periods as births stay near replacement",
      "Fall at first, then rise as large cohorts reach old age",
      "Rise in both periods as life expectancy keeps climbing"
    ],
    "correctAnswer": 2,
    "explanation": "After fertility drops, there are fewer children while the large cohorts born earlier fill the working ages, so the ratio falls for a few decades (the demographic dividend). Those same large cohorts then pass 65 while the smaller cohorts behind them support them, so the ratio climbs. Rising life expectancy alone does not raise the ratio in the first period, because the child share is shrinking faster.",
    "difficulty": "hard"
  },
  {
    "subtopicSlug": "mcat-psych-demographics-social-change-mcat",
    "question": "A city's population pyramid shows a pronounced bulge at ages 20 to 34, with 130 men per 100 women in that band, a narrow base of children, and few residents over 65. The national pyramid is roughly triangular, with a balanced sex ratio at every age. Which explanation best fits the city's pyramid?",
    "options": [
      "A local baby boom two to three decades ago that has since ended",
      "Sex-selective practices at birth that have recently intensified",
      "Falling fertility in the city along with rising elderly mortality",
      "Labor migration that draws young men into the city from elsewhere"
    ],
    "correctAnswer": 3,
    "explanation": "A bulge confined to young working ages together with a skewed sex ratio in that band only is the signature of age-selective and sex-selective in-migration for work. A past baby boom could create the bulge, but births are close to balanced by sex, so it cannot explain 130 men per 100 women.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-demographics-social-change-mcat",
    "question": "Protests erupt in a region after a decade of rising living standards is followed by a sudden downturn; poorer regions with no such reversal stay quiet. One scholar reads this as relative deprivation. A rival scholar favors resource mobilization theory. Which finding would best support the rival?",
    "options": [
      "Among equally aggrieved towns, only those with funded unions protested",
      "Among equally poor towns, only those with dashed expectations protested",
      "Among equally poor towns, only those near a wealthy city protested",
      "Among equally organized towns, only those with viral rumors protested"
    ],
    "correctAnswer": 0,
    "explanation": "Resource mobilization theory holds that grievances are common and that movements arise where money, organizers and existing organizations are available. Holding grievance constant and finding that organization decides the outcome supports it. Dashed expectations and comparison with a wealthy neighbor are both forms of relative deprivation.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-demographics-social-change-mcat",
    "question": "In one urban neighborhood, median rent rose 60% in a decade, the share of residents who had lived there for ten years fell from 70% to 35%, and the poverty rate fell from 30% to 15%. A city official claims that the neighborhood's revival lifted its poor residents out of poverty. Which data would most directly test this claim?",
    "options": [
      "Current incomes of today's residents, compared with the city median",
      "Counts of new businesses opened there, compared with nearby areas",
      "Current incomes of the original residents, wherever they now live",
      "Current poverty rates in the city overall, compared with a decade ago"
    ],
    "correctAnswer": 2,
    "explanation": "The fall in long-term residents shows that the population itself changed, so a lower poverty rate may reflect poor residents being replaced by wealthier newcomers (gentrification and displacement) and not anyone's income rising. Only following the original residents separates those two stories; data on today's residents describe a different group of people.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-demographics-social-change-mcat",
    "question": "A low-income country exports unprocessed minerals to wealthy nations and imports finished electronics. Foreign firms own most of its mines. One scholar argues that such ties block development; another argues that ties to wealthy economies spread the capital and practices that development requires. Which finding would best support the second scholar?",
    "options": [
      "Most mining profits leave the country instead of being reinvested",
      "Similar countries with more such trade ties industrialized sooner",
      "Local elites grow wealthy by partnering with foreign mine owners",
      "Mineral prices fall over time relative to prices of electronics"
    ],
    "correctAnswer": 1,
    "explanation": "The second scholar is voicing modernization theory, which predicts that contact with developed economies speeds development, so faster industrialization among more connected countries supports it. Profit outflow, elite partnerships and worsening terms of trade are the mechanisms that dependency and world-systems theories use to explain why such ties hold poor countries back.",
    "difficulty": "easy"
  },
  {
    "subtopicSlug": "mcat-psych-demographics-social-change-mcat",
    "question": "Malthus argued that population tends to outgrow the food supply until famine, disease, or war raises mortality. A historian compiles records from several societies over three centuries to evaluate this argument. Which observation is most difficult to reconcile with it?",
    "options": [
      "Birth rates fell as income and food per person rose in industrial nations",
      "Population grew after new crops raised farm yields in an agrarian region",
      "Famine followed decades of rapid population growth on a small island",
      "Death rates rose after harvests failed in a densely settled river valley"
    ],
    "correctAnswer": 0,
    "explanation": "Malthus expected more food to mean more people, with growth checked mainly by rising mortality. Fertility falling voluntarily as prosperity rose, the later stages of the demographic transition, is what his argument did not anticipate. Population growing after yields improve seems to refute scarcity, but it is what he predicted.",
    "difficulty": "medium"
  },
  {
    "subtopicSlug": "mcat-psych-demographics-social-change-mcat",
    "question": "In a historical population, life expectancy at birth was 40 years, yet people who reached age 15 lived on average another 45 years. A public health planner with funds for one program wants the largest gain in life expectancy at birth. Which target is best, and why?",
    "options": [
      "Deaths near age 40, since that is when the typical person died",
      "Deaths after age 60, since most deaths occurred at those ages",
      "Deaths at ages 15 to 40, since adults had few years remaining",
      "Deaths before age 5, since early deaths lower the average most"
    ],
    "correctAnswer": 3,
    "explanation": "Survivors to age 15 lived to about 60, so an average of 40 at birth means that many people died in infancy and early childhood. Each early death removes decades from the average, so preventing those deaths raises life expectancy at birth the most. Reading a life expectancy of 40 as the typical age at death is the error.",
    "difficulty": "medium"
  }
]
