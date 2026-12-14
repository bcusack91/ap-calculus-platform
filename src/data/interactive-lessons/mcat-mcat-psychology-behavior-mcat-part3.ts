export const mcatPsychBehavPart3Data = {
  topicSlug: 'mcat-psychology-behavior-mcat',
  sections: [
    {
      id: 'pb3-intro',
      type: 'text' as const,
      content: `# Psychology & Behavior for the MCAT

**Part 3 of 7 — Motivation, Emotion & Stress**

### Theories of Motivation

| Theory | Key Idea | AAMC angle |
|--------|----------|------------|
| **Instinct** | Innate, fixed behavioral patterns | Limited explanatory power for complex behavior |
| **Drive reduction** | A physiological need creates a drive (tension) that behavior reduces to restore **homeostasis** | Explains primary drives (hunger, thirst); weak for novelty-seeking |
| **Arousal (optimal-arousal)** | Organisms seek an optimal level of arousal (**Yerkes–Dodson**) | Inverted-U; not just need reduction |
| **Incentive** | External rewards **pull** behavior (vs. drives that push) | Explains eating dessert when already full |
| **Maslow's hierarchy** | Physiological → Safety → Love/belonging → Esteem → Self-actualization | Lower needs generally precede higher |
| **Self-determination theory** | Intrinsic motivation from **autonomy, competence, relatedness** | Distinguishes intrinsic vs. extrinsic |`
    },
    {
      id: 'pb3-intro-2',
      type: 'text' as const,
      content: `### Yerkes–Dodson Law (Arousal vs. Performance)

- Performance is best at **moderate** arousal → inverted-U.
- **Simple/well-learned** tasks: optimal arousal is HIGHER.
- **Complex/novel** tasks: optimal arousal is LOWER (high arousal disrupts them).

### Intrinsic vs. Extrinsic Motivation & the Overjustification Effect

- **Intrinsic:** doing something for its inherent satisfaction. **Extrinsic:** for an external reward/avoiding punishment.
- **Overjustification effect:** giving an extrinsic reward for an already-intrinsically-enjoyed activity can REDUCE intrinsic motivation (the person re-attributes their behavior to the reward).

### Theories of Emotion (Know the Sequence)

| Theory | Sequence | One-line distinction |
|--------|----------|----------------------|
| **James–Lange** | Stimulus → **physiological/bodily response** → emotion | "I'm afraid BECAUSE I tremble"; bodily state comes first |
| **Cannon–Bard** | Stimulus → arousal **AND** emotion **simultaneously** | Thalamus relays both at once |
| **Schachter–Singer (two-factor)** | Stimulus → arousal → **cognitive label** → emotion | Same arousal + different label = different emotion |
| **Lazarus (cognitive-appraisal)** | Stimulus → **appraisal** → arousal + emotion | Appraisal can precede/define the emotion |

- The three **components of emotion**: physiological, behavioral (expression), and cognitive (subjective experience/appraisal).

### Neurobiology of Emotion

- **Amygdala**: rapid detection of threat/fear and fear learning.
- **Limbic system** (amygdala, hippocampus, hypothalamus) generates emotion; the **prefrontal cortex** regulates and moderates it.

<!-- yield:low -->
- Fear has two routes to the amygdala: a "low road" (thalamus → amygdala) that is fast and crude, and a "high road" (thalamus → cortex → amygdala) that is slower and accurate.
- The prefrontal cortex is partly lateralized for valence (left more for approach/positive emotion, right more for withdrawal/negative emotion).
<!-- /yield -->

- **Autonomic signature**: sympathetic "fight-or-flight" → ↑HR, ↑BP, pupil dilation, ↓digestion (epinephrine from adrenal medulla).

### Stress — Appraisal and Response

- **Primary appraisal** (is this a threat/challenge/harm?) → **secondary appraisal** (can I cope?). Stress arises when demands exceed perceived resources.
- **Stressors**: cataclysmic events, personal life changes, daily hassles.

### General Adaptation Syndrome (Selye) & the HPA Axis

1. **Alarm**: acute fight-or-flight (sympathetic + adrenal medulla → epinephrine).
2. **Resistance**: sustained coping via the **HPA axis** — hypothalamus (CRH) → pituitary (ACTH) → adrenal cortex (**cortisol**).
3. **Exhaustion**: prolonged cortisol depletes resources → immunosuppression, illness, burnout.

$$\\text{Hypothalamus (CRH)} \\to \\text{Anterior pituitary (ACTH)} \\to \\text{Adrenal cortex (cortisol)}$$`
    },
    {
      id: 'pb3-quiz1',
      type: 'multiple-choice' as const,
      content: `**Motivation, Emotion & Stress** 🎯`,
      exercise: {
        questions: [
          {
            question: `In a classic experiment, participants injected with epinephrine but told nothing about its effects were placed in a room with either a euphoric or an angry confederate; they reported emotions matching the confederate, whereas correctly-informed participants did not. These results most directly support:`,
            options: [`Schachter–Singer two-factor theory — arousal is labeled using situational cues`, `James–Lange theory — each distinct emotion has a unique, pre-determined physiological signature`, `Cannon–Bard theory — emotion and arousal arise simultaneously and independently of cognition`, `Drive-reduction theory — the injection created a biological need that behavior reduced`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `This is the Schachter–Singer (Schachter & Singer, 1962) paradigm. Uninformed participants had unexplained, undifferentiated arousal and used the social context (the confederate) as a COGNITIVE LABEL, producing different emotions from identical physiology — exactly two-factor theory. James–Lange predicts a UNIQUE bodily pattern per emotion, which is contradicted because the SAME injection yielded different emotions. Cannon–Bard denies a cognitive labeling step, but labeling is precisely what drove the result. Drive reduction is a motivation theory, not relevant to emotional labeling.`
          },
          {
            question: `A child who loves drawing for fun is then paid a cash reward each time she draws. After the rewards stop, she draws far less than before they began. This decline is best explained by:`,
            options: [`The overjustification effect — the reward undermined her intrinsic interest`, `The Yerkes–Dodson law — the reward raised arousal past the optimal point`, `Drive reduction — the reward met a biological need, removing the drive`, `Negative reinforcement — removing the reward strengthened the behavior`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `When an activity is already intrinsically rewarding and an EXTRINSIC reward is added, people may re-attribute their behavior to the reward; removing it then leaves less motivation than at baseline — the overjustification effect. Yerkes–Dodson concerns arousal-performance, not the source of motivation. Drive reduction applies to biological needs, not a hobby. Negative reinforcement would PREDICT more behavior, the opposite of what occurred, and is mis-defined here.`
          },
          {
            question: `A researcher measures salivary cortisol in participants two weeks into a month-long high-stakes stressor. Cortisol is elevated and sustained, and the participants are still coping and performing at their usual level. Which physiological pathway and General Adaptation Syndrome stage best describe this state?`,
            options: [`The HPA axis (adrenal cortex, cortisol) during the resistance stage`, `The sympathetic–adrenal-medullary pathway (epinephrine) during the alarm stage`, `The parasympathetic pathway during the exhaustion stage`, `The HPA axis during the alarm stage, mediated entirely by epinephrine`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `SUSTAINED cortisol elevation is the signature of the **HPA axis** (hypothalamus→CRH→pituitary→ACTH→adrenal CORTEX→cortisol), and sustained coping while the body still keeps up with the demand is the **resistance** stage of Selye's GAS. The alarm stage is the acute, epinephrine-driven sympathetic–adrenal-medullary burst, which is brief, not weeks long. Exhaustion is marked by depleted resources, illness and breakdown, not by participants still performing normally, and the parasympathetic pathway is "rest-and-digest," not the stress response. Attributing HPA output to epinephrine is also wrong — the HPA's product is cortisol.`
          }
        ]
      }
    },
    {
      id: 'pb3-worked-examples',
      type: 'text' as const,
      content: `### Worked Examples — Motivation, Emotion & Stress

<details>
<summary><b>Example 1: Distinguish the emotion theories on one scenario</b></summary>

**Question:** A hiker sees a snake, her heart pounds, and she feels fear. State what each major theory claims about the ORDER of these events.

**Solution:**
1. **James–Lange:** snake → bodily response (pounding heart) → THEN fear. The emotion is the perception of the bodily state. ✓
2. **Cannon–Bard:** snake → pounding heart AND fear arise simultaneously and independently (thalamic relay). ✓
3. **Schachter–Singer:** snake → arousal → she labels the arousal as "fear" using context (a snake!) → fear. Same arousal labeled differently in another context could be excitement. ✓
4. **Lazarus:** snake → cognitive **appraisal** ("danger!") → arousal + fear; appraisal can come first.

**MCAT note:** The discriminating question is always: does the bodily response, the cognition, or both-at-once come first?
</details>

<details>
<summary><b>Example 2: Apply Yerkes–Dodson to task difficulty</b></summary>

**Question:** Two students take exams under high pressure (high arousal): one faces a simple multiplication drill, the other a novel proof-based problem set. Predict who performs better and why.

**Solution:**
1. Yerkes–Dodson: performance vs. arousal is an inverted-U, and the optimal arousal level DEPENDS on task complexity. ✓
2. **Simple/well-learned task** (multiplication): optimal arousal is HIGH, so high pressure helps or is neutral → that student does fine.
3. **Complex/novel task** (proofs): optimal arousal is LOW, so high pressure pushes past the peak → performance DROPS. ✓
4. Conclusion: the multiplication student is least harmed by the high arousal.

**Key idea:** "Moderate arousal is best" is shorthand — the true peak shifts with task difficulty.
</details>

<details>
<summary><b>Example 3: Map a stress response onto GAS and physiology</b></summary>

**Question:** A medical resident works grueling shifts for months, then develops frequent infections and exhaustion. Trace the General Adaptation Syndrome stages and the dominant hormone in each.

**Solution:**
1. **Alarm** (first shifts): acute sympathetic + adrenal-medulla activation → **epinephrine/norepinephrine** → ↑HR, ↑BP, mobilized glucose. ✓
2. **Resistance** (weeks of sustained demand): the **HPA axis** dominates → **cortisol** sustains glucose and suppresses inflammation while the body keeps coping. ✓
3. **Exhaustion** (months): chronic cortisol depletes resources and suppresses immunity → frequent infections, fatigue, burnout. ✓

**Connection:** Acute stress = epinephrine (fast); chronic stress = cortisol via the HPA axis (slow). Prolonged cortisol explains the immunosuppression and illness.
</details>`
    },
    {
      id: 'pb3-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 3

- Emotion theories differ on ORDER: James–Lange (body first), Cannon–Bard (simultaneous), Schachter–Singer (arousal + cognitive label), Lazarus (appraisal first).
- Yerkes–Dodson: moderate arousal is best, but the optimum is HIGHER for simple and LOWER for complex tasks.
- Overjustification effect: extrinsic rewards can undermine intrinsic motivation.
- GAS: Alarm (epinephrine, sympathetic) → Resistance (cortisol, HPA axis) → Exhaustion (immunosuppression, illness).
- Amygdala drives rapid fear detection; cortisol is the chronic-stress hormone.

<!-- yield:low -->
- Low-yield extras: the amygdala's "low road" (thalamus → amygdala, fast) vs "high road" (via cortex, slower, accurate); left/right prefrontal lateralization of emotional valence
<!-- /yield -->`
    }
  ]
};
