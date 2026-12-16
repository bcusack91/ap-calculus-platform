export const govPublicOpinionPart5Data = {
  topicSlug: 'gov-public-opinion',
  sections: [
    {
      id: 'govpubli5-intro',
      type: 'text' as const,
      content: `
# 📊 Public Opinion & Political Socialization

**Part 5 of 7: Change Over Time**

---

In this part you will learn:

- how polling improved after famous mistakes
- why some opinions change quickly and others hardly change
- what happened to trust in government

> 🔑 Key idea: The country's opinion can change in two ways. People can change their minds, or older generations can be replaced by younger ones with different views.
      `
    },
    {
      id: 'govpubli5-content',
      type: 'text' as const,
      content: `
## Learning From Mistakes

**1936: A biased sample.** The *Literary Digest* got more than 2 million replies and predicted the wrong winner. Its mailing lists overrepresented wealthier people. George Gallup got it right with a far smaller sample. *Lesson: a good sample beats a big one.*

**1948: Stopping too soon.** Major polls said that Thomas Dewey would easily beat President Harry Truman. The pollsters told interviewers to fill **quotas**, such as a certain number of women and farmers, and let them pick the people. They also stopped polling weeks before the election, so they missed voters who decided late. Truman won. *Lesson: choose people at random, and keep polling until the end.*
      `
    },
    {
      id: 'govpubli5-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: two lessons**`,
      exercise: {
        questions: [
          {
            question: "A pollster tells interviewers to question 50 men and 50 women of their choice at a mall. Which lesson from 1948 is being ignored?",
            options: [
              "Polls should include only voters who have already made up their minds",
              "Polls should question at least 2 million people to be reliable",
              "Interviewers should use the telephone, never speak in person",
              "People should be selected at random, not chosen by the interviewer"
            ],
            correctAnswer: 3,
            explanation: "Filling a quota with convenient people is not random. Shoppers at a mall, and the ones whom an interviewer feels like approaching, may differ from everyone else."
          }
        ]
      }
    },
    {
      id: 'govpubli5-content-2',
      type: 'text' as const,
      content: `
**2016 and 2020: Missing voters.** National polls in 2016 were close: they showed Hillary Clinton ahead by about 3 points, and she won the popular vote by 2. But polls in Michigan, Pennsylvania and Wisconsin missed narrow wins by Donald Trump. In 2020 polls showed Joe Biden ahead by about 8 points nationally, and he won by about 4.5.

The main problem seems to have been **nonresponse**. Some of Trump's supporters were less likely to answer polls. In 2016 many state polls also failed to weight by education, so they had too many college graduates. By 2024 most pollsters weighted by education, and many also weighted by how people had voted before. Polls that year came closer, although they still underestimated Trump slightly.

## Opinions on Race

Few views have changed more than those about race. Gallup first asked about marriage between Black and white Americans in 1958, and only **4 percent** approved. By 2021, **94 percent** did.

Sometimes the government moved before opinion did. President Truman ordered the armed forces desegregated in 1948. The Supreme Court ruled against school segregation in *Brown v. Board of Education* in 1954, and *Loving v. Virginia* ended bans on interracial marriage in 1967. In each case, approval kept growing afterward.

Agreement on a principle does not mean agreement on policy. Americans still disagree sharply about affirmative action and policing.
      `
    },
    {
      id: 'govpubli5-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: why the polls missed**`,
      exercise: {
        questions: [
          {
            question: "In 2016 many state polls included too many college graduates and did not adjust for it. Why did that make Trump look weaker than he was?",
            options: [
              "Voters without degrees favored Clinton, so a sample with too few of them understated her support",
              "Voters without degrees favored Trump, so a sample with too few of them understated his support",
              "Voters with degrees refused to say whom they supported, so their answers could not be counted",
              "Voters with degrees changed their minds on Election Day, after the final polls were finished"
            ],
            correctAnswer: 1,
            explanation: "If a group that favors one candidate is missing from the sample, the poll will underestimate that candidate. Weighting by education corrects the balance."
          }
        ]
      }
    },
    {
      id: 'govpubli5-content-3',
      type: 'text' as const,
      content: `
## Fast Change and Slow Change

**Fast: same-sex marriage.** In Gallup polls, support rose from 27 percent in 1996 to 71 percent in 2022. In 1996 Congress passed the **Defense of Marriage Act** by large majorities in both parties. It let states refuse to recognize same-sex marriages from other states. In 2015 the Supreme Court ruled in *Obergefell v. Hodges* that same-sex couples have a right to marry.

Several causes worked together:

- More people came out, so more Americans knew a gay friend or relative.
- Younger, more supportive generations replaced older ones.
- Leaders and courts changed their positions.

Opinion can move back too. By 2026 support had slipped to 65 percent, mostly because fewer Republicans approved.

**Slow: abortion.** For decades, about 6 in 10 Americans said that *Roe v. Wade* should stand. The number hardly moved, even though the two parties moved far apart.

**High support, little action: background checks.** Most people have favored them for years, but the intensity of opponents and the rules of the Senate have blocked a law. In 2022 Congress did pass a narrower gun safety law after a school shooting in Uvalde, Texas.
      `
    },
    {
      id: 'govpubli5-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: how opinion changes**`,
      exercise: {
        questions: [
          {
            question: "Researchers find that people born in 1950 support a policy at the same rate today as in 1990. But overall support has risen from 35 to 60 percent. What best explains the rise?",
            options: [
              "People born in 1950 have changed their minds as they grew older",
              "Pollsters have raised the margin of error since the first survey",
              "Younger generations with different views have replaced older ones",
              "Support always rises when a question is asked again and again"
            ],
            correctAnswer: 2,
            explanation: "If each generation's views stay the same, the total can change only because the mix of generations changes. This is generational replacement."
          }
        ]
      }
    },
    {
      id: 'govpubli5-input',
      type: 'input-boxes' as const,
      content: `**Check: opinion becomes law**`,
      exercise: {
        questions: [
          {
            prompt: "In 1996, when most Americans opposed same-sex marriage, Congress passed a law letting states refuse to recognize it: the Defense of ___ Act.",
            answer: "Marriage",
            acceptableAnswers: ["Marriage", "marriage", "defense of marriage act"],
            hint: "The law is often called DOMA."
          }
        ]
      }
    },
    {
      id: 'govpubli5-content-4',
      type: 'text' as const,
      content: `
## Trust in Government

Since 1958, surveys have asked how often people trust the government in Washington to do what is right.

| Year | Trust "always" or "most of the time" |
|---|---|
| 1958 | 73% |
| 1964 | 77% (highest) |
| 1980 | below 30% |
| 2024 | 22% |
| 2025 | 17% |

The steepest fall came between the mid-1960s and 1980. Americans learned that leaders had misled them about the war in **Vietnam**. Then the **Watergate** scandal forced President Nixon to resign. High inflation added to the gloom.

Trust jumped after the attacks of September 11, 2001, because people often rally around the government in a crisis. The effect faded within a few years.

Trust also depends on who is in charge. People trust the government more when their own party holds the White House. That is party identification at work again.
      `
    },
    {
      id: 'govpubli5-content-5',
      type: 'text' as const,
      content: `
## Why Trust Matters

**Political efficacy** is the belief that your participation can make a difference. People who trust the government less often feel that nobody is listening, and people with low efficacy are less likely to vote.

Campaigns follow short-term changes with **tracking polls**, which ask the same questions again and again.

> 🔑 Key takeaway: Opinions change through persuasion, through experience, and through generational replacement. Trust in the national government has been low for most of the past 50 years.
      `
    },
    {
      id: 'govpubli5-input-2',
      type: 'input-boxes' as const,
      content: `**Check: key terms**`,
      exercise: {
        questions: [
          {
            prompt: "\"My vote won't matter, because politicians never listen.\" What does this person lack? Political ___.",
            answer: "efficacy",
            acceptableAnswers: ["efficacy", "Efficacy", "political efficacy"],
            hint: "It is the belief that taking part makes a difference."
          },
          {
            prompt: "A campaign asks the same question every night to see whether a scandal has hurt its candidate. What type of poll is this?",
            answer: "tracking poll",
            acceptableAnswers: ["tracking poll", "tracking", "Tracking poll", "Tracking"],
            hint: "It follows a trend through time."
          }
        ]
      }
    },
    {
      id: 'govpubli5-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each change in trust to its likely cause.**`,
      exercise: {
        dropdowns: [
          {
            label: "Trust falls from 77 percent to below 30 percent in about 16 years: ___",
            options: ["Vietnam and Watergate", "The attacks of September 11", "A party winning the White House"]
          },
          {
            label: "Trust jumps suddenly and then fades within a few years: ___",
            options: ["Vietnam and Watergate", "The attacks of September 11", "A party winning the White House"]
          },
          {
            label: "Republicans' trust rises while Democrats' trust falls: ___",
            options: ["Vietnam and Watergate", "The attacks of September 11", "A party winning the White House"]
          }
        ],
        correctAnswers: ["Vietnam and Watergate", "The attacks of September 11", "A party winning the White House"],
        hint1: "Leaders were caught misleading the public.",
        hint2: "People rally in a crisis.",
        hint3: "Think about party identification."
      }
    }
  ]
}
