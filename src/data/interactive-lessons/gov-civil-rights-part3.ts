export const govCivilRightsPart3Data = {
  topicSlug: 'gov-civil-rights',
  sections: [
    {
      id: 'govcivr3-intro',
      type: 'text' as const,
      content: `
# ✊ Civil Rights

**Part 3 of 7: Patterns and Examples**

---

| In this part |
|---|
| Race and sex: Brown, Reed and Title IX |
| LGBTQ rights |
| Voting and districts: Baker and Shaw |
| Who won the vote, and when |

> 🔑 Key idea: Movements learn from each other. Lawyers for women's rights, LGBTQ rights and disability rights used arguments and tactics from the Black civil rights movement. Watch for the pattern: organize, protest, sue, lobby.
      `
    },
    {
      id: 'govcivr3-content',
      type: 'text' as const,
      content: `
## Race

***Brown v. Board of Education* (1954, required)** is the starting point.

- **Facts:** Black families in Topeka, Kansas, and several other places sued because their children had to attend segregated schools.
- **Issue:** Does segregation in public schools violate equal protection, even if the buildings are equal?
- **Holding:** Yes, 9 to 0.
- **Reasoning:** Separating children by race creates a feeling of inferiority that harms their education.

## Sex

Women's rights advocates asked courts to apply the same clause to sex discrimination.

- *Reed v. Reed* (1971): Idaho preferred men over women to manage the property of someone who had died. The Court struck down the law.
- *United States v. Virginia* (1996): a state military college could not shut out all women.
- **Title IX** (1972) was a victory in Congress, not in court.

Not every effort succeeded. The **Equal Rights Amendment** passed Congress in 1972, but too few states ratified it by the deadline. Supporters and opponents still argue about whether later ratifications count, and it has not been added to the Constitution.

## LGBTQ Rights

- *Lawrence v. Texas* (2003) struck down laws that made same-sex relationships a crime.
- *Obergefell v. Hodges* (2015) required states to license same-sex marriages.
- *Bostock v. Clayton County* (2020) ruled that Title VII protects gay and transgender employees. The Court was reading a *statute* there, not the Constitution.
      `
    },
    {
      id: 'govcivr3-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: using equal protection**`,
      exercise: {
        questions: [
          {
            question: 'Same-sex couples sued states that would not let them marry. Which strategy did they share with the families in Brown v. Board of Education?',
            options: [
              'Arguing in court that a state law denied them equal protection',
              'Asking Congress to propose an amendment about their rights',
              'Persuading the President to issue an order that changed state law',
              'Asking state voters to approve their rights in a ballot measure'
            ],
            correctAnswer: 0,
            explanation: 'Both groups used litigation based on the 14th Amendment, and both won at the Supreme Court. This shows how the Equal Protection Clause can support a social movement. Amendments, executive orders and ballot measures are other tools, but they did not produce these two rulings. An executive order also cannot rewrite state law.'
          }
        ]
      }
    },
    {
      id: 'govcivr3-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match the argument to the case. The arguments are paraphrased.**`,
      exercise: {
        dropdowns: [
          {
            label: '"Even if the two schools were exactly alike, keeping the children apart would still be unequal": ___',
            options: ['Brown v. Board of Education (1954)', 'Baker v. Carr (1962)', 'Shaw v. Reno (1993)', 'Plessy v. Ferguson (1896)']
          }
        ],
        correctAnswers: ['Brown v. Board of Education (1954)'],
        hint1: 'It overturned the "separate but equal" idea for public schools.',
        explanation: 'Brown said that separation itself is the harm. Plessy had taken the opposite view in 1896. Baker and Shaw are about legislative districts.'
      }
    },
    {
      id: 'govcivr3-content-2',
      type: 'text' as const,
      content: `
## Districts and Equal Protection

Two required cases apply equal protection to voting districts.

**_Baker v. Carr_ (1962).** Tennessee had not redrawn its legislative districts since 1901. Cities had grown, so a rural vote counted for much more than a city vote. The state said that this was a political question courts should avoid. The Court disagreed and said that federal courts **may hear** these cases. Later decisions required districts of roughly equal population: **one person, one vote**.

**_Shaw v. Reno_ (1993).** After the 1990 census, North Carolina drew a second majority-Black district. It ran about 160 miles along a highway and in places was hardly wider than the road. White voters sued. The Court said that a district so strange that only race can explain it may be challenged under **equal protection**.

**The tension.** Majority-minority districts can help minority voters elect candidates they support. Drawing lines by race also treats voters as members of a group and not as individuals. *Shaw* and *Louisiana v. Callais* (2026) both limited the use of race in drawing districts. The AP course describes such cases as the Court protecting the rights of the majority.

## Disability

The **Americans with Disabilities Act** (1990) came after years of protest. In 1977 activists occupied federal offices, in one case for nearly a month, to demand that an earlier law be enforced.
      `
    },
    {
      id: 'govcivr3-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match the argument to the case. The arguments are paraphrased.**`,
      exercise: {
        dropdowns: [
          {
            label: '"A vote in a district of 10,000 people should not count ten times as much as a vote in a district of 100,000, and courts can hear this claim": ___',
            options: ['Brown v. Board of Education (1954)', 'Baker v. Carr (1962)', 'Shaw v. Reno (1993)', 'Plessy v. Ferguson (1896)']
          },
          {
            label: '"This district makes no sense except as a way to group voters by race": ___',
            options: ['Brown v. Board of Education (1954)', 'Baker v. Carr (1962)', 'Shaw v. Reno (1993)', 'Plessy v. Ferguson (1896)']
          }
        ],
        correctAnswers: ['Baker v. Carr (1962)', 'Shaw v. Reno (1993)'],
        hint1: 'It is about how many people live in each district.',
        hint2: 'It is about why the lines were drawn.',
        explanation: 'Baker opened federal courts to cases about unequal population. Shaw allowed equal protection challenges to districts explained only by race.'
      }
    },
    {
      id: 'govcivr3-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: Baker and Shaw**`,
      exercise: {
        questions: [
          {
            question: "A state's districts all have equal populations, but one was drawn with race as the only factor. Which statement is correct?",
            options: [
              'The map satisfies one person, one vote, but Shaw lets voters challenge the race-based district',
              'The map satisfies equal protection, because Baker says equal population is the only requirement',
              'The map cannot be challenged, because Baker held that redistricting is a political question',
              'The map cannot be challenged, because Shaw requires states to group voters by their race'
            ],
            correctAnswer: 0,
            explanation: 'The two cases set separate rules. Equal population follows from Baker and later cases, and Shaw limits drawing lines by race alone. Passing one test does not excuse failing the other. Baker rejected the political question argument, and Shaw does not require race-based districts.'
          }
        ]
      }
    },
    {
      id: 'govcivr3-content-3',
      type: 'text' as const,
      content: `
## Citizenship and the Vote

| Year | Change | Who gained |
|---|---|---|
| 1868 | 14th Amendment | Made nearly everyone born in the United States a citizen, including formerly enslaved people |
| 1870 | 15th Amendment | Black men, on paper |
| 1920 | 19th Amendment | Women |
| 1924 | Indian Citizenship Act | Native Americans became citizens, though some states kept them from voting for decades |
| 1964 | 24th Amendment | Voters who could not pay a poll tax in federal elections |
| 1965 | Voting Rights Act | Black voters in the South, in practice |
| 1971 | 26th Amendment | Citizens aged 18 to 20 |

**Women's suffrage** took 72 years. Reformers met at Seneca Falls, New York, in 1848. When the 15th Amendment covered race but not sex, the movement split. Western states let women vote first, and that helped build support for a national amendment.

**Rights on paper and in practice.** Look at 1870 and 1965 again. The 15th Amendment promised the vote to Black men, but most Southern Black citizens could not vote for almost a century. A constitutional right needs enforcement.

> 🔑 Key takeaway: Amendments and laws widen rights, and enforcement makes them real. When you see a new scenario, ask which required case or law it most resembles.
      `
    },
    {
      id: 'govcivr3-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: sex discrimination**`,
      exercise: {
        questions: [
          {
            question: 'A state law says that when two people are equally qualified to manage an estate, the man must be chosen. Which case and clause would a challenger use?',
            options: [
              'Reed v. Reed and the Equal Protection Clause of the 14th Amendment',
              "Reed v. Reed and the 19th Amendment's protection of voting rights",
              'Baker v. Carr and the principle of one person, one vote',
              'Roe v. Wade and the right to privacy under the Due Process Clause'
            ],
            correctAnswer: 0,
            explanation: 'These are the facts of Reed (1971), the first case in which the Court struck down a law for discriminating against women under equal protection. The 19th Amendment covers voting only. Baker is about districts, and Roe was about abortion and has been overruled.'
          }
        ]
      }
    },
    {
      id: 'govcivr3-input',
      type: 'input-boxes' as const,
      content: `**Which amendment, by number?**`,
      exercise: {
        questions: [
          {
            prompt: 'In 1916 a woman in one state could vote for president, and a woman in the next state could not. Which amendment ended that difference?',
            answer: '19',
            acceptableAnswers: ['19', '19th', 'nineteenth', 'nineteen'],
            hint: 'It was ratified in 1920.'
          },
          {
            prompt: 'A sharecropper in 1960 could not afford the fee to vote in a congressional election. Which amendment later banned that fee?',
            answer: '24',
            acceptableAnswers: ['24', '24th', 'twenty-fourth', 'twenty fourth', 'twenty-four'],
            hint: 'It was ratified in 1964.'
          },
          {
            prompt: 'In 2026 the Supreme Court struck down an executive order that would have denied citizenship to some children born in the United States. Which amendment makes nearly everyone born here a citizen?',
            answer: '14',
            acceptableAnswers: ['14', '14th', 'fourteenth', 'fourteen'],
            hint: 'It was ratified in 1868 and also contains the Equal Protection Clause.'
          }
        ]
      }
    },
    {
      id: 'govcivr3-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: movements and responses**`,
      exercise: {
        questions: [
          {
            question: 'Disability rights activists occupied federal buildings in 1977 and lobbied for years before Congress passed the Americans with Disabilities Act in 1990. What is this an example of?',
            options: [
              'A social movement leading to a government response in the form of a law',
              "Judicial activism, in which judges replace a movement's demands with a rule",
              'A constitutional amendment proposed by Congress and ratified by the states',
              'An executive order issued by the President without any action from Congress'
            ],
            correctAnswer: 0,
            explanation: 'Government can respond to a movement with a court ruling or with a policy. Here Congress passed a law and the President signed it. No court created the rule, the Constitution was not amended, and Congress did act.'
          }
        ]
      }
    }
  ]
}
