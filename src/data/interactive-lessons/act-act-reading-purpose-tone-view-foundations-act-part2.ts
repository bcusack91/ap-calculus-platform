export const lessonData = {
  topicSlug: 'act-reading-purpose-tone-view-foundations-act',
  sections: [
    {
      id: 'rptf2-teach',
      type: 'text' as const,
      content: `# Purpose, Tone & Point of View: Foundations

**Part 2 of 2 — Tone and Whose View It Is**

**Tone** is the author's feeling about the subject. You find it in the **words the author picks**, not in the topic.

### Step 1: which direction?

Find two or three words that show feeling. "Delicious," "kind," "beloved" are **positive**. "Sadly," "a waste," "dull" are **negative**. If no words show feeling, the tone is **objective**: neutral, just facts.

### Step 2: how strong?

"Liked" is mild. "Adored" is strong. Pick a tone word as strong as the passage's own words, no stronger.

| Positive | Negative | Neutral |
|---|---|---|
| fond, admiring, **nostalgic** (missing the past) | critical, bitter, worried | objective, informative |

### Worked example 1

> Every Saturday my aunt took me to the same diner. I always ordered pancakes, and she always stole my bacon. The diner closed years ago, but I still think of those Saturdays whenever I smell coffee.

The narrator's tone is best described as:
- angry and bitter
- fond and nostalgic
- neutral and factual
- worried and nervous

**Step 1.** "Always" and "I still think of those Saturdays" are warm memories: positive. **Step 2.** The feeling is gentle, and it looks back at the past. Fond and nostalgic. The diner's closing is told without blame, so it is not bitter.

### Two-part tone choices

Some choices have two halves, like "happy with it, though one thing is missing." Check **each half**. Words such as "but," "my only wish," or "it is a shame" usually bring in the complaint.

### Actions show feelings

In stories, a character may say one thing and do another. Someone who calls a puppy "fine, I guess" and then plays with it all day **likes** it. Trust the actions.

### Whose view is it?

Authors often report what other people think. "Some people believe" or "many say" means the idea belongs to **those people**, not to the author. Then look for a turn: "but," "in fact," "actually." What comes after it is usually the author's own view.

### Worked example 2

> Many people think goldfish remember things for only three seconds. In fact, scientists have trained goldfish to push a lever for food and found that they still remember the trick months later.

In the passage, the belief that goldfish remember for only three seconds is held by:
- the author and the scientists.
- the scientists, but not the author.
- many people, but not the author.
- the author, but not the scientists.

**Step 1.** "Many people think" tags the belief. **Step 2.** "In fact" turns to the author, who reports evidence against it. The third choice. The scientists' results go against the belief, so the choices that give it to them are wrong.

### The beginner's trap

The trap is picking a view just because it **appears** in the passage. Before you answer, ask **whose** view it is.`
    },
    {
      id: 'rptf2-q1',
      type: 'quiz' as const,
      question: `Sand dunes move. Wind picks up grains of sand from the gentle slope on one side of a dune and carries them over the top, where they slide down the steeper side. Grain by grain, the whole dune creeps forward in the direction the wind blows. In some deserts, a dune can travel several meters in a single year, slowly covering roads and fences that stand in its path.

The tone of the passage is best described as:`,
      options: [
        `playful and lighthearted`,
        `sad and regretful`,
        `neutral and informative`,
        `fearful and anxious`
      ],
      correctAnswer: 2,
      explanation: `The passage explains how dunes move using plain, factual words and no words of feeling, so its tone is neutral and informative. The covered roads are reported calmly, with no word such as "danger," so "fearful and anxious" reads in a feeling the passage does not show. Nothing in the passage jokes, and the author looks back on no loss, which rules out the other two.`
    },
    {
      id: 'rptf2-q2',
      type: 'quiz' as const,
      question: `Mia told everyone she did not want a little brother. When baby Leo came home from the hospital, she announced that he was too loud and that he smelled like milk. But that first night she dragged her blanket into the hallway and slept outside his door. In the morning, she asked her father whether Leo could come to her school for show-and-tell.

The passage suggests that Mia regards Leo with:`,
      options: [
        `a fondness she does not say out loud.`,
        `the dislike she said she would feel.`,
        `fear that he will take over her room.`,
        `boredom with all the attention he gets.`
      ],
      correctAnswer: 0,
      explanation: `Mia's words are negative, but her actions, sleeping outside Leo's door and wanting to show him off at school, show that she cares about him. "The dislike she said she would feel" trusts her words and ignores her actions. Nothing in the passage mentions her room or boredom, so those two choices are unsupported.`
    },
    {
      id: 'rptf2-q3',
      type: 'quiz' as const,
      question: `The new skate park by the river is everything we hoped for. The ramps are smooth, the bowl is deep, and the lights stay on until ten, so students can skate after team practice. My only wish is that the city had added a water fountain. On hot days, skaters have to walk six blocks to buy a drink.

Which choice best describes the author's attitude toward the skate park?`,
      options: [
        `disappointed, except for liking the lights`,
        `angry about the long walk for a drink`,
        `neutral, listing facts with no feeling`,
        `happy with it, though it lacks one thing`
      ],
      correctAnswer: 3,
      explanation: `"Everything we hoped for" is strong praise, and "My only wish" brings in one small complaint, so both halves of "happy with it, though it lacks one thing" fit. "Disappointed" has the wrong direction for the first half. "Angry" is far too strong for a gentle wish, and words like "everything we hoped for" are not neutral.`
    },
    {
      id: 'rptf2-q4',
      type: 'quiz' as const,
      question: `Many people believe that cracking your knuckles causes arthritis, a disease that makes joints stiff and sore. Doctors who have studied the habit have not found that link. In one study, people who had cracked their knuckles for decades were no more likely to have arthritis in their hands than people who never had. The popping sound comes from small bubbles of gas in the fluid around the joint.

Which choice best describes the author's view of the idea that cracking knuckles causes arthritis?`,
      options: [
        `The author accepts it because many people believe it.`,
        `The author reports it but does not agree with it.`,
        `The author says that doctors first proposed it.`,
        `The author thinks it is true for older people only.`
      ],
      correctAnswer: 1,
      explanation: `"Many people believe" tags the idea as other people's, and the author then reports a study that found no link, so the author does not share it. "Accepts it because many people believe it" mistakes a reported belief for the author's own. The doctors' study went against the idea, so they did not propose it, and age is never mentioned.`
    }
  ]
}
