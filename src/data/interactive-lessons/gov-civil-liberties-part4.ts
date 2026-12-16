export const govCivilLibertiesPart4Data = {
  topicSlug: 'gov-civil-liberties',
  sections: [
    {
      id: 'govcivil4-intro',
      type: 'text' as const,
      content: `
# 🗽 Civil Liberties

**Part 4 of 7: Connections and Interactions**

---

| In this part |
|---|
| How Congress and presidents affect liberties |
| States as a floor and a ceiling |
| Interest groups, the press and technology |

> 🔑 Key idea: Courts get most of the attention, but they are not the only protectors of civil liberties, or the only threats to them. Congress, presidents, states, interest groups and technology all change how free people are in practice.
      `
    },
    {
      id: 'govcivil4-content',
      type: 'text' as const,
      content: `
## Congress

**Congress can protect more than the Constitution does.** In *Employment Division v. Smith* (1990) the Court said that people must obey a general law even when it burdens their religion. Congress disagreed and passed the **Religious Freedom Restoration Act** (1993). Under this law, the national government needs a very strong reason before it burdens religious practice. This is a good example of Congress changing the effect of a Court decision.

**Congress can also trade liberty for security.** Six weeks after the attacks of September 11, 2001, it passed the **USA PATRIOT Act**, which gave investigators wider powers to search and collect records. In 2013 Edward Snowden, a government contractor, revealed that the National Security Agency was collecting **metadata** on Americans' phone calls in bulk: who called whom, when and for how long. In response, the **USA Freedom Act** (2015) ended that bulk collection.

This debate pairs two amendments. Surveillance raises 4th Amendment questions, and gun laws raise 2nd Amendment questions. In both, the government argues for **public safety** and citizens argue for **individual rights**.

## Presidents

Liberties are most at risk in a crisis. In 1942 President Franklin Roosevelt signed **Executive Order 9066**, which led to the imprisonment of about 120,000 people of Japanese descent, most of them U.S. citizens. In *Korematsu v. United States* (1944) the Supreme Court accepted the government's claim of military need. Congress later apologized, and the Court has since said that the decision was wrong.
      `
    },
    {
      id: 'govcivil4-input',
      type: 'input-boxes' as const,
      content: `**Name it**`,
      exercise: {
        questions: [
          {
            prompt: "In 1990 the Court ruled that people must follow general laws even when their religion objects. Congress answered with a law that gives religious exercise more protection. Name the law.",
            answer: "Religious Freedom Restoration Act",
            acceptableAnswers: ["Religious Freedom Restoration Act", "the Religious Freedom Restoration Act", "RFRA", "Religious Freedom Restoration"],
            hint: "Its initials are RFRA. Congress wanted to restore something."
          },
          {
            prompt: "Only weeks after the terrorist attacks of September 11, 2001, Congress gave the government more power to search and to watch communications. Name the law.",
            answer: "PATRIOT Act",
            acceptableAnswers: ["PATRIOT Act", "USA PATRIOT Act", "the PATRIOT Act", "Patriot", "the USA PATRIOT Act"],
            hint: "Its name is also a word for someone who loves their country."
          }
        ]
      }
    },
    {
      id: 'govcivil4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match the situation to the law.**`,
      exercise: {
        dropdowns: [
          {
            label: "A federal prison refuses to let an inmate follow his religion's grooming rules, and he says the government needs a very strong reason: ___",
            options: ['Religious Freedom Restoration Act', 'USA Freedom Act', 'State trigger laws', 'Executive Order 9066']
          },
          {
            label: "The government may no longer collect everyone's phone records in bulk: ___",
            options: ['Religious Freedom Restoration Act', 'USA Freedom Act', 'State trigger laws', 'Executive Order 9066']
          }
        ],
        correctAnswers: ['Religious Freedom Restoration Act', 'USA Freedom Act'],
        hint1: 'Congress passed it after it disagreed with a Court ruling on free exercise.',
        hint2: 'It followed the Snowden leaks.',
        explanation: 'The Religious Freedom Restoration Act raised the standard for federal actions that burden religion. The USA Freedom Act (2015) ended bulk collection of phone metadata. Trigger laws are state abortion laws, and Executive Order 9066 led to the internment of Japanese Americans.'
      }
    },
    {
      id: 'govcivil4-applied',
      type: 'multiple-choice' as const,
      content: `**AP practice: security and privacy**`,
      exercise: {
        questions: [
          {
            question: 'Why is the story of the PATRIOT Act (2001), the Snowden leaks (2013) and the USA Freedom Act (2015) a good example of balancing liberty and security?',
            options: [
              'Congress expanded surveillance after an attack and then limited it after the public learned how it worked',
              'Congress limited surveillance after an attack and then expanded it after the public asked for more security',
              'The Court struck down all surveillance after an attack, and Congress passed an amendment to bring it back',
              'The President ended all surveillance after an attack, and the states then passed laws to replace it'
            ],
            correctAnswer: 0,
            explanation: 'Fear of terrorism led Congress to widen government powers. When people learned that phone metadata was being collected in bulk, concern for privacy grew, and Congress pulled the powers back in 2015. The balance moved because public opinion and information changed. No amendment was passed, and surveillance as a whole did not end.'
          }
        ]
      }
    },
    {
      id: 'govcivil4-content-2',
      type: 'text' as const,
      content: `
## States: A Floor, Not a Ceiling

Once a right has been incorporated, the Constitution sets a **floor**. States may not protect *less*. They may protect *more*, through their own constitutions and laws.

| Situation | Allowed? |
|---|---|
| A state bans criticism of the governor | No. That falls below the federal floor |
| A state constitution protects privacy more strongly than the U.S. Constitution | Yes. That goes above the floor |
| A state provides no lawyer to a poor felony defendant | No (*Gideon*) |

## When the Floor Is Removed: Abortion After *Dobbs*

*Dobbs* (2022) ended the federal right to abortion, so state law now decides the question.

- Some states had passed **trigger laws**, bans written to take effect if *Roe* fell. More than a dozen states now ban most abortions.
- Other states wrote protections into law or into their constitutions.
- Voters have decided directly in many states. In 2022 Michigan voters approved a right to abortion, and Kansas voters rejected an amendment that would have allowed new limits. In November 2026 voters in Nevada and Virginia approved protections, while Idaho voters turned down a measure to create them.

This is **federalism** at work. People in different states have different rights, and groups that lose in Washington can try again in a state court, a legislature or a ballot campaign.
      `
    },
    {
      id: 'govcivil4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept check: federalism after Dobbs**`,
      exercise: {
        questions: [
          {
            question: 'After Dobbs, a woman in one state has a constitutional right to abortion, and a woman across the border does not. What explains this?',
            options: [
              "The federal Constitution no longer protects the right, so each state's law controls",
              'Congress passed a national law that lets only some of the states protect the right',
              'The Supreme Court assigned each state a rule based on how its voters had voted',
              'The 14th Amendment now applies to some states but has been lifted from others'
            ],
            correctAnswer: 0,
            explanation: 'Dobbs held that the U.S. Constitution does not protect a right to abortion and left the matter to legislatures. State laws and state constitutions then went in different directions. Congress has not set a national rule, the Court did not assign rules to states, and the 14th Amendment still applies everywhere.'
          }
        ]
      }
    },
    {
      id: 'govcivil4-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match the situation to the law.**`,
      exercise: {
        dropdowns: [
          {
            label: 'Within days of a Supreme Court decision in 2022, abortion bans written years earlier take effect: ___',
            options: ['Religious Freedom Restoration Act', 'USA Freedom Act', 'State trigger laws', 'Executive Order 9066']
          }
        ],
        correctAnswers: ['State trigger laws'],
        hint1: "The Court's decision set them off.",
        explanation: 'Trigger laws were written to take effect if the Court overruled Roe v. Wade, which it did in Dobbs (2022).'
      }
    },
    {
      id: 'govcivil4-applied-2',
      type: 'multiple-choice' as const,
      content: `**AP practice: floor and ceiling**`,
      exercise: {
        questions: [
          {
            question: 'A state supreme court rules that its state constitution protects more speech than the 1st Amendment does. Is this allowed?',
            options: [
              'Yes, because states may protect more than the federal minimum but never less',
              'No, because the Supremacy Clause bars states from giving people additional rights',
              'Yes, because the 1st Amendment has never been applied to the states',
              'No, because selective incorporation requires all states to protect speech equally'
            ],
            correctAnswer: 0,
            explanation: 'Incorporation sets a minimum. A state that gives its people more freedom does not conflict with the 1st Amendment, so the Supremacy Clause is not a problem. The 1st Amendment has applied to the states since the 1920s, and incorporation does not require states to be identical above the minimum.'
          }
        ]
      }
    },
    {
      id: 'govcivil4-content-3',
      type: 'text' as const,
      content: `
## Interest Groups

Groups shape civil liberties by taking cases to court.

- The **American Civil Liberties Union (ACLU)** has defended speakers of every kind, including people whose views it rejects. It helped represent the Tinker family.
- The **National Rifle Association (NRA)** supports gun rights and took part in *McDonald*.

Groups often look for a case with strong facts, bring it in a friendly court, and try to move it up to the Supreme Court. They also file briefs in cases brought by others.

## The Press and Technology

**The 1st Amendment limits the government, not private companies.** If a city deletes critical comments from its official page, that raises a 1st Amendment question. If a private social media company removes a post, it usually does not, because a company is not the government. The hard cases come in between, such as when officials put pressure on a company to remove posts.

**Your data.** The founders wrote about "persons, houses, papers, and effects." Courts now have to decide how that applies to phones, location records and face recognition. So far the Supreme Court has usually asked whether people have a **reasonable expectation of privacy**.

> 🔑 Key takeaway: Before you apply the Bill of Rights, ask one question: is the *government* doing this? If the answer is no, the Constitution usually does not apply, although a law might.
      `
    },
    {
      id: 'govcivil4-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept check: who is acting?**`,
      exercise: {
        questions: [
          {
            question: "A video app removes a user's political posts because they break the company's rules. The user says this violates the 1st Amendment. What is the best response?",
            options: [
              'The 1st Amendment limits government, and a private company is not the government',
              'The 1st Amendment protects only spoken words, and a video is not a form of speech',
              'The 1st Amendment lets companies act only if a court has approved their rules',
              'The 1st Amendment applies to any company that is used by people in all of the states'
            ],
            correctAnswer: 0,
            explanation: "Constitutional liberties are protections against government action. A private company can set its own rules, although Congress or a state could pass laws about it. Video is a form of speech, companies do not need a court's approval for their rules, and size does not turn a company into the government."
          }
        ]
      }
    },
    {
      id: 'govcivil4-input-2',
      type: 'input-boxes' as const,
      content: `**Name the amendment**`,
      exercise: {
        questions: [
          {
            prompt: 'The National Security Agency collects the phone records of millions of people who are not suspected of anything. Which amendment, by number, is at the center of the argument that this is unreasonable?',
            answer: '4',
            acceptableAnswers: ['4', '4th', 'fourth', 'four'],
            hint: 'It protects people from "unreasonable searches and seizures."'
          }
        ]
      }
    }
  ]
}
