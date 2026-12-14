export const govPresidencyPart6Data = {
  topicSlug: 'gov-presidency',
  sections: [
    {
      id: 'govpres6-intro',
      type: 'text' as const,
      content: `
# 🏛️ The Presidency

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| Five-step framework for analyzing presidential power claims |
| Worked example — the 2011 Libya intervention |
| Required documents linkage (Federalist 70, Article II) |
| AP argument essay structure |

> 🔑 Key idea: Mastery of presidential power requires SYSTEMATIC analysis combining (1) constitutional authority, (2) Congress's position, (3) the formal and informal powers used, (4) the checks available, (5) the debate over how expansive presidential power should be.
      `
    },
    {
      id: 'govpres6-content',
      type: 'text' as const,
      content: `
## Five-Step Framework for Analyzing Presidential Power

### Step 1 — Identify Constitutional Authority

| Question | Tool |
|---|---|
| Is there express Article II text? | Vesting Clause, Take Care Clause, Commander-in-Chief, Treaty, Appointment, Pardon, Veto |
| Is there implied Article II authority? | Vesting Clause + Take Care Clause as sources for executive orders (EK 2.4.A.2.iv) |
| What does Article I give Congress on the same subject? | Declare war, raise and fund armies, power of the purse, Senate advice and consent |

### Step 2 — Identify Congress's Position

| Question | Tool |
|---|---|
| Did Congress authorize the action? | Statutes and authorizations for the use of military force — the President's footing is strongest |
| Did Congress forbid or refuse to fund it? | Statutory prohibitions and funding limits — the President's footing is weakest |
| Is Congress silent? | Presidents rely on their own Article II authority and past practice; conflict is likely (EK 2.5.A.3) |

### Step 3 — Classify the Powers Used (EK 2.4.A.2)

| Formal powers | Informal powers |
|---|---|
| Veto and pocket veto; commander in chief; treaties (with Senate approval); appointments | Executive orders; executive agreements; signing statements; bargaining and persuasion; the bully pulpit |

### Step 4 — Identify the Checks Available

| Check | Tool |
|---|---|
| Congress | Power of the purse; override (2/3); Senate confirmation and treaty ratification; oversight hearings; impeachment and removal |
| Courts | Judicial review of executive actions (e.g., the 1952 steel-seizure ruling; *United States v. Nixon* 1974) |
| Public | Approval ratings, elections, media coverage |

### Step 5 — Place It in the Debate Over Presidential Power (EK 2.6.A)

| Question | Tool |
|---|---|
| Does it fit Hamilton's "energetic executive"? | Federalist No. 70 — unity, energy, protection against foreign attacks |
| Is it a limited or an expansive view of the office? | Taft's limited view vs Theodore Roosevelt's stewardship view (CED illustrative examples) |
| Does it raise the concern behind term limits? | 22nd Amendment — worry about expanding presidential power (EK 2.6.A.2) |
      `
    },
    {
      id: 'govpres6-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: Congress's position**`,
      exercise: {
        questions: [
          {
            question: "According to Step 2 of the framework, when is a president's footing WEAKEST?",
            options: [
                "When Congress has passed a statute authorizing the action",
                "When Congress is silent and the president relies on past practice",
                "When the action rests on express Article II text, such as the veto",
                "When Congress has forbidden the action or refused to fund it"
            ],
            correctAnswer: 3,
            explanation: "Step 2 says the President's footing is strongest when Congress has authorized the action and weakest when Congress has forbidden it or refused to fund it. When Congress is silent, presidents rely on their own Article II authority and past practice, and express Article II powers such as the veto are a strong source of authority, not a weak one."
          }
        ]
      }
    },
    {
      id: 'govpres6-content-2',
      type: 'text' as const,
      content: `
## Worked Example — The 2011 Libya Intervention

The CED lists U.S. military conflicts including Libya as illustrative examples of tension between the President and Congress (Topic 2.5).

### The Facts
In March 2011, President Obama ordered U.S. airstrikes in Libya as part of a NATO operation authorized by a UN Security Council resolution. He did not ask Congress for authorization. When the campaign passed 60 days, the administration argued that the War Powers Resolution's time limit did not apply because U.S. forces were not engaged in full "hostilities."

### Step 1 — Constitutional Authority
| Element | Analysis |
|---|---|
| Article II | Commander in chief of the armed forces |
| Article I | Congress declares war and funds the military |
| Tension | The Constitution splits war powers, inviting conflict (EK 2.5.A) |

### Step 2 — Congress's Position
| Element | Analysis |
|---|---|
| Authorization | None — Congress never voted to approve the mission |
| Prohibition | None — on June 24, 2011 the House rejected a resolution to authorize the operation and also rejected a bill to limit its funding to support roles |
| Result | Congressional silence and division let the President continue |

### Step 3 — Powers Used
| Element | Analysis |
|---|---|
| Formal | Commander-in-chief power to order the strikes |
| Informal | Coordination with NATO allies and the UN; persuasion of Congress and the public |

### Step 4 — Checks
| Element | Analysis |
|---|---|
| Congress | The House passed a resolution rebuking the President for not seeking authorization; it could have used the power of the purse but did not |
| Courts | Lawsuits by members of Congress were dismissed; courts usually avoid war-powers disputes |
| Public | Limited public attention; no U.S. ground troops |

### Step 5 — The Debate
| Element | Analysis |
|---|---|
| Expansive view | Federalist No. 70's "energy" — quick action to protect civilians and allies |
| Limited view | Article I gives the decision to go to war to Congress; unilateral action concentrates that power in one person |
| Significance | Shows why presidents' war actions keep generating "tension and frequent confrontations with Congress" (LO 2.5.A) |
      `
    },
    {
      id: 'govpres6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Five-Step Framework Application** 🎯`,
      exercise: {
        questions: [
          {
            question: "During the 2011 U.S. air campaign in Libya, launched without congressional authorization, which action was an example of Congress checking the President?",
            options: [
              "The House voted to rebuke the President for not asking Congress to approve the mission beforehand",
              "The President ordered airstrikes as commander in chief under a UN Security Council resolution",
              "NATO allies agreed to take command of the air campaign without any vote by Congress",
              "The Supreme Court ruled the campaign unconstitutional and ordered the planes home"
            ],
            correctAnswer: 0,
            explanation: 'LO 2.5.A: the President\'s agenda can create tension and confrontations with Congress. The House rebuke was a legislative check (EK 1.6.A.1); the airstrikes were the presidential action being checked; NATO command is an alliance decision, not a check by Congress; and no court ruled on the campaign (lawsuits by members of Congress were dismissed).'
          }
        ]
      }
    },
    {
      id: 'govpres6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each presidential action to the type of power it uses.**`,
      exercise: {
        dropdowns: [
          {
            label: "Ordering airstrikes in Libya as head of the armed forces (2011): ___",
            options: ['Formal — commander in chief', 'Formal — treaty power', 'Informal — executive agreement', 'Informal — bargaining and persuasion']
          },
          {
            label: "Phoning wavering members of Congress to win their votes for a bill: ___",
            options: ['Formal — commander in chief', 'Formal — treaty power', 'Informal — executive agreement', 'Informal — bargaining and persuasion']
          }
        ],
        correctAnswers: ['Formal — commander in chief', 'Informal — bargaining and persuasion'],
        hint1: 'Article II § 2 — the formal foreign-policy power over the military (EK 2.4.A.2.ii).',
        hint2: 'EK 2.4.A.2.iii — informal powers that secure congressional action.'
      }
    },
    {
      id: 'govpres6-content-3',
      type: 'text' as const,
      content: `
## Required Documents Linkage

### *Federalist 70* (Hamilton — REQUIRED foundational document)

| Hamilton's argument | Modern application |
|---|---|
| "Energy in the Executive is a leading character in the definition of good government" | Modern presidents need authority to act decisively in war + crisis |
| Unity, duration, support, competent powers | Modern unitary executive theory derives from this |
| Anti-Federalist concern about monarchy | Critics of unilateral war-making and executive orders raise the same concern |

### Article II of the Constitution

| Article II provision | Modern application |
|---|---|
| § 1 — Vesting Clause | Source of unitary executive authority and of executive orders |
| § 2 cl. 1 — Commander-in-Chief | Source of war powers + military decisions |
| § 2 cl. 1 — Pardon | Used by Ford-Nixon, Trump-J6, Biden-Hunter |
| § 2 cl. 2 — Treaty + Appointment | Senate confirmation politics |
| § 3 — Take Care Clause | Source of bureaucratic supervision authority |

### *Brutus 1* (Anti-Federalist — REQUIRED foundational document)

| Brutus's argument | Modern application |
|---|---|
| Strong central government will tend toward tyranny | Critics of expansive presidential power echo this fear |
| Necessary and Proper Clause will expand federal power | Growth of national power, including the executive branch |

## AP Argument Essay Structure

### Sample prompt
*"Develop an argument that explains whether presidents' use of military force without a declaration of war is consistent with Federalist No. 70 or a dangerous expansion of presidential power."*

### Argument 1 — Consistent with Federalist 70

| Element | Argument |
|---|---|
| Hamilton's "energetic executive" | Hamilton argued that energy in the executive is "essential to the protection of the community against foreign attacks" — crises require speed Congress cannot provide |
| Unitary structure | One commander in chief can act with secrecy and dispatch; accountability comes through elections, oversight, and impeachment |
| Evidence | Libya 2011 — the President acted within days to protect civilians, with NATO and UN support |

### Argument 2 — Dangerous Expansion

| Element | Argument |
|---|---|
| Article I | The Constitution gives Congress, not the President, the power to declare war |
| Brutus 1's concern | Concentrated power tends toward tyranny; unilateral war-making places a grave decision in one person's hands |
| Evidence | No formal declaration of war since World War II, despite conflicts in Vietnam, Iraq, Kosovo, Libya, and Syria (CED illustrative examples) |

> 🔑 Key takeaway: Use the 5-step framework (constitutional authority + Congress's position + formal/informal powers + checks + the debate over presidential power) for ALL presidential power questions. Connect to required documents (Federalist 70, Article II, Brutus 1). Modern questions about war power and unilateral action turn on the same constitutional principles the framers debated.
      `
    },
    {
      id: 'govpres6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Five-Step Framework Application** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which argument from Federalist No. 70 best supports a president's decision to act quickly in a foreign crisis?",
            options: [
              "A single executive acts with the energy needed to protect the nation from external threats",
              "Ambition must counteract ambition, so Congress should approve every deployment before any troops move",
              "A large republic controls factions, so foreign crises should be left to the state governments to resolve",
              "The judiciary is the least dangerous branch, so courts should direct the military during emergencies"
            ],
            correctAnswer: 0,
            explanation: 'EK 2.6.A.1: Federalist No. 70 justifies a single executive, arguing a strong executive is "essential to the protection of the community against foreign attacks." Ambition counteracting ambition is Federalist No. 51, controlling factions is Federalist No. 10, and the "least dangerous" branch is Federalist No. 78 — none of them argues that courts or states should run foreign crises.'
          }
        ]
      }
    },
    {
      id: 'govpres6-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — Framework + cases**`,
      exercise: {
        questions: [
          {
            prompt: "The President's constitutional role as head of the armed forces: commander in ___.",
            answer: 'chief',
            acceptableAnswers: ['chief', 'Chief', 'commander in chief', 'commander-in-chief'],
            hint: 'Article II § 2 cl. 1 — a formal foreign-policy power (EK 2.4.A.2.ii).'
          },
          {
            prompt: "An international agreement a President makes without Senate ratification: an executive ___.",
            answer: 'agreement',
            acceptableAnswers: ['agreement', 'agreements', 'executive agreement'],
            hint: 'An informal foreign-policy power (EK 2.4.A.2.ii).'
          },
          {
            prompt: "The Federalist paper in which Hamilton defends a single, energetic executive: Federalist No. ___.",
            answer: '70',
            acceptableAnswers: ['70', 'No. 70', 'Federalist 70', 'Federalist No. 70'],
            hint: 'EK 2.6.A.1.'
          }
        ]
      }
    },
    {
      id: 'govpres6-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each presidential action to the type of power it uses.**`,
      exercise: {
        dropdowns: [
          {
            label: "Joining the 2015 Paris climate accord without a Senate vote: ___",
            options: ['Formal — commander in chief', 'Formal — treaty power', 'Informal — executive agreement', 'Informal — bargaining and persuasion']
          }
        ],
        correctAnswers: ['Informal — executive agreement'],
        hint1: 'No Senate ratification means it is not a treaty (EK 2.4.A.2.ii).'
      }
    },
    {
      id: 'govpres6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Argument Essay**`,
      exercise: {
        questions: [
          {
            question: "AP argument essay prompt: 'Develop an argument that explains whether presidents' use of military force without a declaration of war is consistent with Federalist No. 70 or a dangerous expansion of presidential power.' What is the strongest argument for CONSISTENCY with Federalist 70?",
            options: [
              "Hamilton held that energy in one executive is essential against foreign attacks, and sudden crises demand speed Congress lacks",
              "Hamilton opposed any presidential role in war, so modern practice matches his call for congressional control",
              "Federalist 70 calls for a plural executive council, which modern national security councils now provide",
              "Hamilton wanted presidents chosen by Congress and kept dependent on it, so deploying troops without any congressional vote honors that design"
            ],
            correctAnswer: 0,
            explanation: 'Pro-consistency: Federalist No. 70 (EK 2.6.A.1) argues energy in a single executive is "essential to the protection of the community against foreign attacks"; unity allows "decision, activity, secrecy, and dispatch." Hamilton did not oppose a presidential war role, rejected a plural executive, and did not want Congress to choose presidents.'
          },
          {
            question: "What is the strongest argument that presidents' use of force without a declaration of war is a DANGEROUS EXPANSION of presidential power?",
            options: [
              "Article I assigns Congress the choice to begin hostilities, and unilateral deployments shift that grave decision to one person",
              "It lets Congress command troops directly, weakening the energetic executive",
              "It requires the Senate to ratify every deployment as a treaty, giving senators too much power",
              "It strips presidents of the commander-in-chief role, making the office weaker than the framers intended"
            ],
            correctAnswer: 0,
            explanation: 'The Constitution splits war powers: Congress declares war and funds the military (EK 2.1.A.4.ii), while the President commands the forces. Repeated unilateral deployments (Vietnam, Kosovo, Libya, Syria — CED illustrative conflicts) move the decision to go to war toward the President, the concern Brutus No. 1 raised about concentrated power. The other options describe things these deployments do not do.'
          }
        ]
      }
    }
  ]
}
