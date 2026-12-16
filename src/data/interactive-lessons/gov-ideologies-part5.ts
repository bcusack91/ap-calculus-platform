export const govIdeologiesPart5Data = {
  topicSlug: 'gov-ideologies',
  sections: [
    {
      id: 'govideol5-intro',
      type: 'text' as const,
      content: `
# 🧭 Political Ideologies

**Part 5 of 7: Change Over Time**

---

| Section |
|---|
| The founding argument |
| New Deal liberalism |
| The conservative resurgence |
| The polarized era |

> 🔑 Key idea: The central question of American politics has stayed the same since 1787: how much should the national government do? The answer with the most support has changed several times.
      `
    },
    {
      id: 'govideol5-content',
      type: 'text' as const,
      content: `
## The Founding Argument

**Federalists** wanted a strong national government. In *Federalist No. 10*, James Madison argued that a large republic is the best protection against **faction**, a group that pursues its own interest at the expense of others. In a large country there are so many groups that no single one can easily take over. In *Federalist No. 51* he added that separate branches would check one another.

**Anti-Federalists** were afraid of that strong government. *Brutus No. 1* warned that a large republic would be too distant from its people and that Congress would use its broad powers to absorb the states.

You can still hear both sides. People who want Washington to solve national problems sound like Federalists. People who want power kept close to home sound like Brutus.

Support for the two views has moved with **critical elections**, in which large groups of voters change parties and stay there. The elections of 1860, which brought the new Republican Party to power, and 1932 are two clear examples.
      `
    },
    {
      id: 'govideol5-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: The Founding Argument** 🎯`,
      exercise: {
        questions: [
          {
            question: "A speaker today says, \"A government in a distant capital cannot understand our town. Decisions should be made where people know one another.\" Which document does this echo?",
            options: [
              "Brutus No. 1, because it warned that a large republic would be too distant from its people",
              "Federalist No. 10, because it argued that small communities are the best cure for faction",
              "Federalist No. 51, because it argued that local governments should replace the national one",
              "The Wealth of Nations, because it argued that towns should set the prices of all goods"
            ],
            correctAnswer: 0,
            explanation: "Brutus feared a large republic whose leaders would not know or answer to ordinary people. Federalist No. 10 argued the reverse: a large republic controls faction better than a small one. Federalist No. 51 defends checks between branches and levels of government. Adam Smith argued for competition, not for prices set by towns."
          }
        ]
      }
    },
    {
      id: 'govideol5-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "In 1932, huge numbers of voters changed their party loyalty and kept it for decades. An election like this is called a ___ election.",
            answer: "critical election",
            acceptableAnswers: ["critical election", "Critical election", "critical elections", "realigning election", "critical"],
            hint: "The word also means \"extremely important.\""
          }
        ]
      }
    },
    {
      id: 'govideol5-content-2',
      type: 'text' as const,
      content: `
## New Deal Liberalism (1932 to the 1960s)

The Great Depression changed what Americans expected from government. By 1933 about a quarter of workers were unemployed. President Franklin Roosevelt's **New Deal** created jobs programs, protected labor unions and began Social Security. The idea that the national government is responsible for the economy became widely accepted. Even Republican President Dwight Eisenhower kept the main programs in the 1950s.

President Lyndon Johnson's **Great Society** pushed the idea further in the 1960s. It included Medicare for older Americans, Medicaid for people with low incomes, federal aid to schools, and the Civil Rights Act of 1964 and Voting Rights Act of 1965.

By the end of the decade, the coalition was breaking apart. The Vietnam War divided Democrats, and many white Southerners left the party over civil rights.
      `
    },
    {
      id: 'govideol5-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Medicare, Medicaid and federal aid to schools were part of the Great Society. Which president led it?",
            answer: "Lyndon Johnson",
            acceptableAnswers: ["Lyndon Johnson", "LBJ", "Lyndon B. Johnson", "Lyndon B Johnson", "Johnson"],
            hint: "He became president after John F. Kennedy was assassinated in 1963."
          }
        ]
      }
    },
    {
      id: 'govideol5-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each program to its era.**`,
      exercise: {
        dropdowns: [
          {
            label: "Social Security begins during the Great Depression: ___.",
            options: ["New Deal", "Great Society", "founding era"]
          },
          {
            label: "Medicare covers older Americans beginning in the 1960s: ___.",
            options: ["New Deal", "Great Society", "founding era"]
          }
        ],
        correctAnswers: ["New Deal", "Great Society"],
        hint1: "Who was president in 1935?",
        hint2: "Which president signed the Civil Rights Act of 1964?",
        explanation: "Social Security was created in 1935 under Franklin Roosevelt's New Deal. Medicare was created in 1965 under Lyndon Johnson's Great Society. Both expanded the national government's role in economic security."
      }
    },
    {
      id: 'govideol5-content-3',
      type: 'text' as const,
      content: `
## The Conservative Resurgence (1964 to 2008)

**Barry Goldwater** lost the 1964 election in a landslide. His campaign still mattered. He gave conservatives a clear message, limited government and strong defense, and a network of activists.

**Ronald Reagan** carried that message to victory in 1980. He cut taxes, reduced regulation and increased military spending. His supporters included business owners, religious conservatives and many working-class voters who had been Democrats. In his first inaugural address he said, "In this present crisis, government is not the solution to our problem; government is the problem."

Democrats adjusted. In the 1990s **Bill Clinton** offered a centrist "Third Way." He supported free trade with Canada and Mexico, a balanced budget and the 1996 welfare reform law, which many liberals opposed.

Congress was becoming more partisan at the same time. In 1994 Republicans led by **Newt Gingrich** ran on a national list of promises called the Contract with America and won the House for the first time in 40 years. Budget fights with Clinton led to two government shutdowns.

## Liberty and Order

Ideology also shapes how Americans balance individual liberty against safety and order. After the attacks of September 11, 2001, Congress passed the **USA PATRIOT Act**, which gave the government broader power to collect information. Supporters said it protected the public. Critics, including both liberals and libertarians, said it went too far into private life. This debate returns whenever the country feels threatened.
      `
    },
    {
      id: 'govideol5-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each leader to the description.**`,
      exercise: {
        dropdowns: [
          {
            label: "He lost badly in 1964, but his ideas and activists helped later conservatives win: ___.",
            options: ["Barry Goldwater", "Ronald Reagan", "Bill Clinton"]
          },
          {
            label: "A Democrat who moved toward the center and signed welfare reform: ___.",
            options: ["Barry Goldwater", "Ronald Reagan", "Bill Clinton"]
          },
          {
            label: "He won in 1980 and cut taxes and regulation: ___.",
            options: ["Barry Goldwater", "Ronald Reagan", "Bill Clinton"]
          }
        ],
        correctAnswers: ["Barry Goldwater", "Bill Clinton", "Ronald Reagan"],
        hint1: "He was the Republican nominee against Lyndon Johnson.",
        hint2: "He served as president from 1993 to 2001.",
        hint3: "He called government \"the problem\" in his first inaugural address.",
        explanation: "Goldwater laid the groundwork for modern conservatism, and Reagan brought it to power. Clinton's \"Third Way\" took up some conservative goals, such as welfare reform and balanced budgets, while keeping Democratic support for programs such as Medicare."
      }
    },
    {
      id: 'govideol5-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "Before 1994, House candidates often ran on local issues. In 1994 Republican candidates across the country ran on the same ten promises. What is the best description of this change?",
            options: [
              "Congressional campaigns became more national and more focused on party",
              "Congressional campaigns became more local and less focused on party",
              "Congressional campaigns became nonpartisan because the promises were shared",
              "Congressional campaigns became less important because Congress lost power"
            ],
            correctAnswer: 0,
            explanation: "The Contract with America asked voters in every district to choose between parties and their national programs. That moved attention away from local concerns. It did not make campaigns nonpartisan, since the promises belonged to one party, and Congress did not lose power."
          }
        ]
      }
    },
    {
      id: 'govideol5-content-4',
      type: 'text' as const,
      content: `
## The Polarized Era (2009 to Today)

Since 2009, each change of party in the White House has brought a sharp change in policy.

- **Barack Obama** won passage of the Affordable Care Act in 2010 without a single Republican vote.
- **Donald Trump** cut taxes in 2017 and appointed three Supreme Court justices in his first term.
- **Joe Biden** signed large laws on infrastructure, clean energy and drug prices.
- **Trump** returned in 2025. He extended the tax cuts, raised tariffs, cut the federal workforce and stepped up deportations, often through executive action.

Control of Congress has also changed often. Republicans won the House in 2010, Democrats in 2018, Republicans in 2022 and Democrats in 2026.

Compare this with the 1950s. Then the parties overlapped, and large laws often passed with votes from both. Now the parties are farther apart, so control of each chamber matters more and losing it costs more.
      `
    },
    {
      id: 'govideol5-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "He won in 1980 by promising lower taxes, less regulation and a stronger military. Who was this president?",
            answer: "Ronald Reagan",
            acceptableAnswers: ["Ronald Reagan", "Reagan"],
            hint: "He had been an actor and the governor of California."
          }
        ]
      }
    },
    {
      id: 'govideol5-content-5',
      type: 'text' as const,
      content: `
## Putting the Eras Together

| Era | Leading idea about government | What ended it or weakened it |
|---|---|---|
| New Deal and Great Society | Government should manage the economy and provide security | Vietnam, civil rights backlash, high inflation in the 1970s |
| Conservative resurgence | Lower taxes, less regulation, more for the states | The 2008 financial crisis |
| Polarized era | No agreement; policy swings with elections | Still under way |

Public policy reflects the beliefs of the people who take part in politics at the time. When the coalition changes, the policy changes.
      `
    },
    {
      id: 'govideol5-check-eras',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Policy and Participation**`,
      exercise: {
        questions: [
          {
            question: "Congress created Medicare in 1965 and limited welfare in 1996. Which statement best explains why policy moved in different directions?",
            options: [
              "Different coalitions of voters held power, and each brought its own view of government's role",
              "The Constitution was amended between the two dates to limit what Congress may spend",
              "The Supreme Court ordered Congress to replace older programs with newer ones",
              "Public opinion has no influence on policy, so the changes were essentially random"
            ],
            correctAnswer: 0,
            explanation: "In 1965 a liberal coalition was at its peak, and by 1996 conservative ideas had gained ground in both parties. Policy reflects those who participate and win. No amendment limited spending between those dates, and the Court did not order either law."
          }
        ]
      }
    }
  ]
}
