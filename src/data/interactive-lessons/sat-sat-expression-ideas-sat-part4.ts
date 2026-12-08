export const satExpressionPart4Data = {
  topicSlug: 'sat-expression-ideas-sat',
  sections: [
    {
      id: 'ei4-intro',
      type: 'text' as const,
      content: `# Rhetorical Synthesis

**Part 1 of 3 — Reading the Goal**

Every Rhetorical Synthesis question gives a list of notes and ends: "The student wants to ___. Which choice most effectively uses relevant information from the notes to accomplish this goal?" The blank decides the answer. All four choices are usually accurate; only one does the job.

### Turn the Goal into a Checklist

Read the goal **before** the notes.

| The student wants to… | The correct sentence must… |
|---|---|
| **emphasize** X (an achievement, a size, a date) | put X at its center |
| **introduce** X **to an audience unfamiliar with it** | say what X is |
| **explain why / how** | give the reason or the mechanism |
| **present a study's finding** | state the result |

### Worked Example

> While researching a topic, a student has taken the following notes:
> - Mary Anning (1799–1847) was a fossil collector in Lyme Regis, England.
> - In 1823, she discovered the first complete plesiosaur skeleton.
> - As a woman, she was barred from joining the Geological Society of London.
> - Scientists often published descriptions of her finds without crediting her.
>
> The student wants to introduce Mary Anning to an audience unfamiliar with her. Which choice most effectively uses relevant information from the notes to accomplish this goal?

**Checklist:** who Anning was.

| Choice | Verdict |
|---|---|
| "Mary Anning, an English fossil collector of the 1800s, discovered the first complete plesiosaur skeleton." | **Correct.** It says who she was. |
| "In 1823, Anning discovered the first complete skeleton of a plesiosaur in Lyme Regis." | Wrong. Names her but never says who she was. |
| "Scientists often published descriptions of Anning's finds without giving her any credit." | Wrong. True, but a different job. |
| "As a woman, Anning could not join the Geological Society of London." | Wrong. An obstacle she faced. |

Change the goal to "emphasize that Anning's work went unrecognized," and the third sentence wins.`
    },
    {
      id: 'ei4-quiz',
      type: 'multiple-choice' as const,
      content: '**Goal-Reading Practice**',
      exercise: {
        questions: [
          {
            question: `While researching a topic, a student has taken the following notes:
- The Voyager 1 space probe was launched by NASA in 1977.
- In 2012, it became the first human-made object to enter interstellar space.
- It carries a gold-plated record with sounds and images from Earth.
- It is powered by a generator whose output drops a little each year.

The student wants to emphasize an achievement of Voyager 1. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['Voyager 1 carries a gold-plated record that holds sounds and images from Earth.', 'In 2012, Voyager 1 became the first human-made object in interstellar space.', 'Launched by NASA in 1977, Voyager 1 is powered by an onboard generator.', 'The power output of the generator on Voyager 1 drops a little every year.'],
            correctAnswer: 1,
            explanation: `An achievement is something the probe accomplished, and reaching interstellar space first is the only accomplishment in the notes. The record is something the probe carries, the launch and power source are background facts, and the falling power output is a limitation.`
          },
          {
            question: `While researching a topic, a student has taken the following notes:
- The Great Green Wall is an African-led project launched in 2007.
- It aims to restore degraded land across the Sahel, a region just south of the Sahara.
- It is planned to stretch about 8,000 kilometers across the continent.
- Supporters hope it will create jobs and slow the spread of the desert.

The student wants to introduce the Great Green Wall to an audience unfamiliar with it. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['Supporters hope the Great Green Wall will create jobs and slow the desert\'s spread.', 'The Sahel, a region just south of the Sahara, is where the Great Green Wall lies.', 'The Great Green Wall is an African-led project to restore land in the Sahel.', 'Since 2007, work on the Great Green Wall has continued across much of the continent.'],
            correctAnswer: 2,
            explanation: `An unfamiliar reader needs to know what the Great Green Wall is: an African-led project to restore land. The supporters sentence and the since-2007 sentence assume the reader already knows what the project is, and the Sahel sentence identifies the region, not the project.`
          }
        ]
      }
    },
    {
      id: 'ei4-text2',
      type: 'text' as const,
      content: `## Study Goals and Audience

| Goal says… | The sentence must give… |
|---|---|
| present the study's **aim** (or research question) | what the researchers wanted to find out |
| describe the study's **method** | what the researchers did |
| present the study's **finding** (or result) | what the researchers learned |

- An audience **unfamiliar** with X needs X identified: "Obsidian, a volcanic glass once used for blades, …"
- An audience **already familiar** with X needs the specifics. A sentence that explains what X is fails.

### Worked Example

> While researching a topic, a student has taken the following notes:
> - Archaeologist Mei Tanaka wanted to learn where the obsidian in tools from a 9,000-year-old village had come from.
> - Each volcanic source of obsidian has its own chemical signature.
> - Her team measured trace elements in 60 tools and compared them with samples from five volcanoes.
> - Of the 60 tools, 52 matched a volcano 250 kilometers from the village.
>
> The student wants to present the study's finding. Which choice most effectively uses relevant information from the notes to accomplish this goal?

**Checklist:** the result.

| Choice | Verdict |
|---|---|
| "Tanaka's team found that 52 of the 60 tools matched a volcano 250 kilometers from the village." | **Correct.** What the team learned. |
| "Tanaka's team measured trace elements in 60 tools and compared them with samples from five volcanoes." | Wrong. The method. |
| "Tanaka wanted to learn where the obsidian in tools from a 9,000-year-old village had come from." | Wrong. The aim. |
| "Each volcanic source of obsidian has its own chemical signature." | Wrong. Background known before the study. |`
    },
    {
      id: 'ei4-quiz2',
      type: 'multiple-choice' as const,
      content: '**Study Goals and Audience Challenge**',
      exercise: {
        questions: [
          {
            question: `While researching a topic, a student has taken the following notes:
- Many plants, including coffee and citrus, make nectar with small amounts of caffeine.
- In a 2013 study, Geraldine Wright's team trained honeybees to link a floral scent with a sugar reward.
- Some bees received sugar laced with caffeine; others received plain sugar.
- Bees given caffeine were three times as likely to remember the scent 24 hours later.

The student wants to present the study's main finding. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['Wright\'s team trained honeybees to link a floral scent with a reward of sugar water.', 'In the study, some bees got sugar laced with caffeine, and others got plain sugar.', 'Coffee and citrus plants make nectar that contains small amounts of caffeine.', 'Bees given caffeine were three times as likely to recall the scent a day later.'],
            correctAnswer: 3,
            explanation: `A finding is what the researchers learned: caffeine made bees three times as likely to remember the scent. The training sentence and the two-groups sentence describe the method, and the coffee-and-citrus sentence is background that was known before the study.`
          },
          {
            question: `While researching a topic, a student has taken the following notes:
- CRISPR is a gene-editing tool adapted from a bacterial defense system.
- It uses a guide molecule to find a specific DNA sequence and an enzyme to cut it.
- In 2023, the first CRISPR-based therapy was approved in the United Kingdom and the United States.
- The therapy, which treats sickle cell disease, edits a patient's own blood stem cells.

The student wants to present a recent development to an audience already familiar with CRISPR. Which choice most effectively uses relevant information from the notes to accomplish this goal?`,
            options: ['In 2023, a CRISPR therapy that edits blood stem cells was approved for sickle cell disease.', 'CRISPR, a gene-editing tool adapted from a bacterial defense system, can cut specific DNA.', 'CRISPR uses a guide molecule to find a specific DNA sequence and an enzyme to cut it.', 'Adapted from a bacterial defense system, CRISPR is a tool that scientists use to edit genes.'],
            correctAnswer: 0,
            explanation: `Two requirements: the information must be recent, and it must not spend a familiar reader's time on basics. Only the 2023 approval is recent. The other three explain what CRISPR is or how it works, which a familiar audience already knows.`
          }
        ]
      }
    }
  ]
};
