export const satCrossTextConnectionsPart3Data = {
  topicSlug: 'sat-cross-text-connections',
  sections: [
    {
      id: 'ctc3-intro',
      type: 'text' as const,
      content: `# How Would Text 2 Respond to Text 1?

**Part 3 of 7 — The Most Common Cross-Text Question**

### Four Steps

1. **Pin down the target.** The stem names one thing in Text 1: a claim, a finding, a recommendation. Reread just that.
2. **Find what Text 2 says that bears on it.**
3. **Predict before reading the choices:** [agree / disagree / qualify] + [with what] + [because of what in Text 2].
4. **Match.** The right choice says your prediction in other words. It is usually measured: "accepts X but questions Y," "holds only for...."

### Worked Example

> **Text 1:** Studies of lottery winners are sometimes cited to show that money cannot buy happiness: a well-known 1978 study found that winners were no happier than other people a year or so after their win.
>
> **Text 2:** Larger recent studies have found that lottery winners report greater satisfaction with their lives than nonwinners do even years later, though their day-to-day moods are no better. Economist Erik Lindahl suggests that money may improve how people evaluate their lives without changing how they feel from moment to moment.

**Question:** Based on the texts, how would Lindahl (Text 2) most likely respond to the conclusion drawn from the 1978 study in Text 1?

**Prediction:** *Qualify* + the conclusion that money cannot buy happiness + because winners rate their lives higher, though their moods do not change.

| Choice | Verdict |
|---|---|
| By arguing that the conclusion overlooks a kind of well-being that money may improve | **Correct**: the prediction, reworded |
| By agreeing that winning money has no effect on any measure of a person's well-being | Ignores life satisfaction |
| By claiming that lottery winners are in better moods every day than nonwinners are | Reverses Text 2 on mood |
| By recommending that researchers stop using lottery winners to study happiness | No one recommends this |`,
    },
    {
      id: 'ctc3-quiz',
      type: 'multiple-choice' as const,
      content: '**Practice: Predict the Response**',
      exercise: {
        questions: [
          {
            question: `Text 1: Many people believe that reading on screens harms comprehension. A 2018 review of studies found that readers understood informational texts slightly better on paper than on screens, especially when they were under time pressure.

Text 2: Educational researcher Noemi Castellan found that the screen disadvantage disappeared when students were taught to slow down and take notes while reading digitally. The problem, she argues, lies less in the screen itself than in the hurried way people tend to read on it.

Based on the texts, how would Castellan (Text 2) most likely respond to the findings in Text 1?`,
            options: [
              `By rejecting the findings because the review did not include any informational texts`,
              `By arguing that screens improve comprehension for readers who are under time pressure`,
              `By accepting the gap but tracing it to how people read on screens, not to the screens`,
              `By agreeing that screens themselves make it harder for people to understand what they read`,
            ],
            correctAnswer: 2,
            explanation: `Castellan does not deny the gap; she shows it disappeared when students read more carefully, so she attributes it to reading habits rather than to the screen. The review did study informational texts. Screens are never said to improve comprehension under time pressure, and agreeing that screens themselves cause the problem contradicts her argument.`,
          },
          {
            question: `Text 1: Because many students struggle with fractions, education researcher Paula Brandt recommends delaying fractions until fifth grade, when students' arithmetic skills are stronger.

Text 2: Studies that followed students for several years have found that understanding fractions in the early grades strongly predicts later success in algebra. Researchers in these studies argue that the difficulty of fractions is a reason to introduce the idea early and gradually, using visual models, rather than to postpone it.

Based on the texts, how would the researchers in Text 2 most likely respond to Brandt's recommendation?`,
            options: [
              `By arguing that the difficulty of fractions supports an earlier, gradual start`,
              `By agreeing that fractions should wait until students have mastered arithmetic`,
              `By claiming that most students find fractions easier than whole-number arithmetic`,
              `By suggesting that algebra should be taught before students ever study fractions`,
            ],
            correctAnswer: 0,
            explanation: `Brandt and the researchers agree that fractions are hard but draw opposite conclusions: Brandt would delay them, while the researchers say the difficulty is a reason to begin early and go slowly. Agreeing to delay contradicts Text 2. No one says fractions are easier than whole-number arithmetic, and teaching algebra first reverses the order the researchers describe.`,
          },
        ],
      },
    },
    {
      id: 'ctc3-text2',
      type: 'text' as const,
      content: `## The Reverse Direction

Some stems flip the question: "how would **[the person in Text 1]** most likely respond to [the reasoning in Text 2]?" Now Text 1's view is applied to Text 2.

- **Check who is responding, and to what,** before anything else.
- **The responder can use only what their own text says.** Look in Text 1 for a sentence that already answers Text 2's point. It is often a side remark: "although...," "few...."

### Worked Example

> **Text 1:** Agronomist Tessa Holloway argues that farmers on dry land should plant cover crops, such as clover, between harvests. The roots hold soil in place during windstorms, she notes, and although cover crops do drink some water, the shade they cast slows evaporation enough to make up for it.
>
> **Text 2:** Farm adviser Joel Abbott tells growers in dry regions to leave their fields bare between harvests. Any plant growing in the off-season, he reasons, uses up water that the next cash crop will need.

**Question:** Based on the texts, how would Holloway (Text 1) most likely respond to Abbott's reasoning in Text 2?

- **Who responds?** Holloway. **Target:** off-season plants use up water.
- **Her text on water:** cover crops drink some, but their shade makes up for it.
- **Prediction:** *Qualify. They use water, but the loss is made up.*

| Choice | Verdict |
|---|---|
| By conceding that cover crops use water but holding that slower evaporation offsets the loss | **Correct**: her "although" remark |
| By agreeing that off-season plants leave too little water in the soil for the next cash crop | Wrong direction: Abbott's view |
| By claiming that clover and similar cover crops draw no water at all from dry-land fields | Too strong: they "do drink some" |
| By arguing that bare fields hold their soil in windstorms as well as planted fields do | Reverses her point about roots |`,
    },
    {
      id: 'ctc3-quiz2',
      type: 'multiple-choice' as const,
      content: '**Practice: The Reverse Direction**',
      exercise: {
        questions: [
          {
            question: `Text 1: Historian Elena Petrov argues that the Silk Road is better understood as a web of short local routes than as a single highway. Few merchants, she notes, traveled its full length; goods passed from trader to trader, each covering only a small stretch.

Text 2: Records of a ninth-century merchant named Rashid show that he traveled from Baghdad to the edge of China and back, a journey of several years. Such accounts are sometimes cited as proof that long-distance travel along the Silk Road was common.

Based on the texts, how would Petrov (Text 1) most likely respond to the claim in the last sentence of Text 2?`,
            options: [
              `By agreeing that Rashid's journey shows that most merchants traveled the full route`,
              `By arguing that Rashid's records must be forged because no merchant ever traveled that far`,
              `By claiming that the Silk Road was in fact a single highway used by most merchants`,
              `By noting that one merchant's long journey does not show such journeys were typical`,
            ],
            correctAnswer: 3,
            explanation: `Petrov says "few" merchants traveled the full length, which allows for some who did, so she would answer that one long journey does not make such journeys common. Agreeing that most merchants traveled the whole route contradicts her. She never says no one made the trip, and the single-highway view is the one she rejects.`,
          },
          {
            question: `Text 1: Linguist Amara Ndiaye argues that children learn grammar mainly by hearing it used, not by being corrected. Parents, she notes, rarely correct their children's grammar outright, yet nearly all children master it by age five.

Text 2: In a recent study, toddlers whose parents often repeated their sentences back in correct form, without pointing out any mistake ("Yes, the dog ran away"), learned certain grammatical forms faster than toddlers whose parents rarely did so.

Based on the texts, how would Ndiaye (Text 1) most likely respond to the study in Text 2?`,
            options: [
              `She would say the study proves that children cannot learn grammar at all unless they are corrected.`,
              `She would say the repeated sentences let children hear correct grammar, consistent with her view.`,
              `She would reject the finding because the toddlers in the study were all younger than five years old.`,
              `She would say that parents should correct their children's grammar more often and more directly.`,
            ],
            correctAnswer: 1,
            explanation: `The parents in Text 2 did not stop to correct their children; they repeated the children's sentences in correct form, which gives the children more correct grammar to hear. Ndiaye could therefore treat the finding as support for learning by hearing. "Cannot learn grammar at all" is far too strong. The children's age is not a reason to reject the study, and urging more direct correction contradicts her view.`,
          },
        ],
      },
    },
    {
      id: 'ctc3-summary',
      type: 'text' as const,
      content: `## Part 3 Summary

| Step | Rule |
|---|---|
| Target | Reread exactly what the stem names |
| Predict | [Agree / disagree / qualify] + [with what] + [because of what] |
| Reverse stems | Check who responds; use only that author's own text |`,
    },
  ],
}
