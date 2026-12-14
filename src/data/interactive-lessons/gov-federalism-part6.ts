export const govFederalismPart6Data = {
  topicSlug: 'gov-federalism',
  sections: [
    {
      id: 'govfed6-intro',
      type: 'text' as const,
      content: `
# 🏛️ Federalism

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| Federalism case-application framework |
| Worked example: federal-state policy conflict |
| Required documents in federalism arguments |
| AP argumentative-essay structure for federalism |

> 🔑 Key idea: AP Gov free-response questions on federalism follow a predictable pattern: identify the constitutional source of authority (federal or state), apply the relevant doctrine (enumerated/implied/reserved/concurrent), identify any conflict-resolution mechanism (Supremacy Clause, preemption, conditions of aid), and reason to a conclusion.
      `
    },
    {
      id: 'govfed6-content',
      type: 'text' as const,
      content: `
## Federalism Case-Application Framework (5 Steps)

| Step | Question | Constitutional doctrine |
|---|---|---|
| **1. Identify the federal source of authority (if any)** | Does the federal government have constitutional authority for the relevant action? | Enumerated powers (Article I, § 8); implied powers (Necessary and Proper Clause); 14th Amendment § 5 enforcement; spending power (conditional grants) |
| **2. Identify the state source of authority (if any)** | Does the state have constitutional authority for the relevant action? | Reserved powers (10th Amendment): police power for general regulation of health, safety, welfare, morals; intrastate commerce; family law; education; criminal law; election administration |
| **3. Identify any conflict** | Do federal and state authorities conflict? | Direct conflict (impossible simultaneous compliance); state law frustrates federal regulatory purpose |
| **4. Apply conflict-resolution doctrine** | Which government prevails? | Supremacy Clause (Art VI cl 2) → federal supremacy when federal action is constitutional; preemption (express/field/conflict); conditions of aid (federal money with strings attached) |
| **5. Reach conclusion + identify limits** | What is the constitutional answer? | Federal authority valid + state preempted; OR federal action exceeds authority + state authority valid; OR concurrent authority + both can act; OR Congress uses money (grant conditions) rather than commands to change state policy |
      `
    },
    {
      id: 'govfed6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Case-Application Framework** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the AP federalism case-application framework?",
            options: [
              "Identify the federal and state sources of authority and whether they conflict, then apply the Supremacy Clause to any conflict",
              "Identify which state passed the law first, since the earlier enactment controls under the Full Faith and Credit Clause",
              "Assume federal law always prevails, then ask only whether the President supports the statute in question",
              "Determine which political party controls Congress, then predict the Court's ruling from that party's platform"
            ],
            correctAnswer: 0,
            explanation: 'AP federalism framework 5 steps: (1) federal authority — enumerated/implied/14th § 5/spending; (2) state authority — 10th Amendment reserved (police power + intrastate + family + education + criminal + elections); (3) conflict — direct/frustration/substantial burden; (4) conflict-resolution — Supremacy + preemption + conditions of aid; (5) conclusion — federal-supreme/federal-exceeds/concurrent/money-not-commands.'
          }
        ]
      }
    },
    {
      id: 'govfed6-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — federalism doctrine vocabulary**`,
      exercise: {
        questions: [
          {
            prompt: "The general doctrine by which a federal statute displaces a conflicting state statute (express, field, or conflict): ___.",
            answer: 'preemption',
            acceptableAnswers: ['preemption', 'Preemption', 'pre-emption'],
            hint: 'Anchored in Article VI, clause 2 (Supremacy Clause).'
          }
        ]
      }
    },
    {
      id: 'govfed6-content-2',
      type: 'text' as const,
      content: `
## Worked Example: Federal-State Policy Conflict

**Hypothetical:** Congress enacts the "National Cannabis Regulatory Act" (NCRA) that (1) prohibits recreational marijuana sales nationwide, (2) imposes a 30% federal tax on medical marijuana sales, and (3) withholds 5% of federal highway funds from any state that licenses recreational sellers. A state that has legalized recreational marijuana (as Colorado and Washington did in 2012 — a CED illustrative example) sues to invalidate the NCRA.

| Step | Analysis |
|---|---|
| **1. Federal authority?** | Commerce Clause (Article I, § 8 cl. 3): marijuana sales affect interstate commerce in aggregate (the Court upheld federal reach over home-grown marijuana in 2005); federal taxing power (Art I § 8 cl 1); spending power — Congress may attach conditions to federal grants, as the National Minimum Drinking Age Act did with highway funds. Federal authority for NCRA exists. |
| **2. State authority?** | Reserved power (10th Amendment) over intrastate commerce + state police power over criminal regulation + state taxing authority (a concurrent power). State legalization is within state authority. |
| **3. Conflict?** | Yes — direct conflict between the federal prohibition and state legalization. |
| **4. Conflict-resolution doctrine?** | (a) SUPREMACY CLAUSE (EK 1.8.A.4): a valid federal law takes precedence, so the state cannot shield sellers from federal prosecution; (b) CONDITIONS OF AID: the highway-fund penalty works like the drinking-age condition — states may refuse the money, but most comply because the funds matter (EK 1.7.A.5). |
| **5. Conclusion** | NCRA's prohibition, tax, and funding condition are constitutional and supreme over conflicting state law. In practice, though, the national government depends on its own officers to enforce the ban, which is why state-legal markets have operated despite federal law — national policymaking is constrained by shared powers (EK 1.9.A.2). |
      `
    },
    {
      id: 'govfed6-grants',
      type: 'text' as const,
      content: `
## Two Kinds of Federal Grants

The highway-fund condition above is a string attached to a grant. The CED contrasts two kinds of grants. **Categorical grants** pay for a specific, narrow purpose and come with detailed federal conditions on how the money is used. **Block grants** pay for a broad policy area, such as community development or public health, with only minimal restrictions, so states decide how to spend the money. States prefer block grants because they keep more control; Congress turns to categorical grants when it wants to steer state policy.
      `
    },
    {
      id: 'govfed6-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — federalism doctrine vocabulary**`,
      exercise: {
        questions: [
          {
            prompt: "Federal funds that carry only minimal restrictions and that the states prefer: ___ grants.",
            answer: 'block',
            acceptableAnswers: ['block', 'Block', 'block grants', 'block grant'],
            hint: 'EK 1.7.A.5.ii — the opposite of categorical grants.'
          }
        ]
      }
    },
    {
      id: 'govfed6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each step of the federalism case-application framework.**`,
      exercise: {
        dropdowns: [
          {
            label: "Step 1: Identify the FEDERAL source of authority. The most relevant constitutional provision for a federal statute regulating interstate consumer products is the ___.",
            options: ['Commerce Clause', '10th Amendment', 'Supremacy Clause', 'Establishment Clause']
          },
          {
            label: "Step 2: Identify the STATE source of authority. The most relevant constitutional provision for a state statute regulating intrastate criminal conduct is the ___.",
            options: ['Commerce Clause', '10th Amendment', 'Supremacy Clause', 'Establishment Clause']
          },
          {
            label: "Step 4: Apply the conflict-resolution doctrine for direct conflict between federal and state law. The constitutional provision under which federal law prevails is the ___.",
            options: ['Commerce Clause', '10th Amendment', 'Supremacy Clause', 'Establishment Clause']
          }
        ],
        correctAnswers: ['Commerce Clause', '10th Amendment', 'Supremacy Clause'],
        hint1: 'Federal authority for interstate-commerce regulation = Article I, § 8, cl. 3.',
        hint2: 'State reserved power = the constitutional residue principle.',
        hint3: 'Federal law as supreme = Article VI, clause 2.',
        explanation: 'Framework steps: (1) Federal authority for interstate commerce = Commerce Clause (Art I § 8 cl 3). (2) State reserved power for intrastate criminal conduct = 10th Amendment. (4) Direct conflict resolution = Supremacy Clause (Art VI cl 2). The Establishment Clause concerns religion, not federalism.'
      }
    },
    {
      id: 'govfed6-content-3',
      type: 'text' as const,
      content: `
## Required Documents in Federalism Arguments

When constructing AP federalism arguments, draw on AP-required foundational documents:

| Document | Federalism use |
|---|---|
| **Federalist No. 10 (Madison, 1787)** | Argues that the proposed FEDERAL republic\'s extended size and diversity will dilute the dangers of faction better than smaller state republics could — pro-federal-authority argument |
| **Federalist No. 39 (Madison, 1788)** | The Constitution is "neither a national nor a federal Constitution, but a composition of both" — dividing authority between nation and states limits concentrated power and creates multiple access points (EK 1.7.A.1); the required document most directly about federalism |
| **Federalist No. 51 (Madison, 1788)** | "Different governments will control each other, at the same time that each will be controlled by itself" — federalism\'s dual-security architecture; pro-federalism argument |
| **Brutus No. 1 (Anti-Federalist, 1787)** | Argues that the proposed federal government will absorb state authority through Necessary and Proper + Supremacy; pro-state-authority argument |
| **Articles of Confederation (1781-89)** | Constitutional precursor — illustrates the dangers of confederation without federal authority |
| **U.S. Constitution + Bill of Rights** | Article I § 8 (federal authority); Article I § 10 (state prohibitions); Article IV (interstate); Article VI cl 2 (Supremacy); 10th Amendment (reserved); 14th Amendment (Federal limits on state action) |
| **Letter from a Birmingham Jail (Dr. King, 1963)** | Implicit federalism argument — federal authority needed to overcome state resistance to civil rights; King appeals to the conscience of the whole nation, not only to Alabama, and argues that time must be used actively because it is always the right time to do what is right |
      `
    },
    {
      id: 'govfed6-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Case-Application Framework** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes how AP-required foundational documents support federalism arguments?",
            options: [
              "Federalist No. 39 and No. 51 defend dividing power between nation and states, while Brutus No. 1 backs state authority against consolidation",
              "Federalist No. 10 and No. 51 call for abolishing the states, while Brutus No. 1 argues that a national government should control local affairs directly",
              "Federalist No. 70 and No. 78 defend state sovereignty over courts and executives, while Brutus No. 1 argues for a stronger Congress than the Articles allowed",
              "The Declaration of Independence and the Articles of Confederation establish federalism, while Federalist No. 51 argues against any division of power"
            ],
            correctAnswer: 0,
            explanation: 'AP documents for federalism arguments: Fed 39 (Madison 1788) = Constitution is partly national, partly federal — divided authority limits concentrated power (EK 1.7.A.1). Fed 10 (Madison 1787) = pro-federal (extended republic dilutes faction better than states). Fed 51 (Madison 1788) = dual-security architecture ("different governments will control each other") — both sides. Brutus No. 1 (1787) = pro-state (federal will absorb state via Necessary and Proper + Supremacy). Articles of Confederation 1781-89 = dangers of weak federal. Constitution: Art I § 8 (federal) + Art I § 10 (state prohibitions) + Art IV (interstate) + Art VI cl 2 (Supremacy) + 10th/14th Amendments.'
          }
        ]
      }
    },
    {
      id: 'govfed6-content-4',
      type: 'text' as const,
      content: `
## AP Argumentative-Essay Structure for Federalism

> ⚡ Sample prompt: *"Develop an argument that explains whether modern federalism does or does not adequately balance federal and state authority."*

**Approach:**

1. **Defensible thesis:** State a clear position. E.g., "Modern federalism inadequately balances federal and state authority because the modern federalism revival (1995-present) has produced selective state-authority increases (Lopez/Morrison Commerce Clause limits, NFIB Spending Clause coercion limit) without addressing the underlying federal regulatory and fiscal dominance that emerged from the 1937 'switch in time' — federal grants-in-aid still constitute ~30% of state and local revenue, federal preemption pervades regulatory law, and the modern administrative state operates largely independent of state authority."

2. **Evidence — required document:** Federalist No. 51 (Madison\'s dual-security architecture: "different governments will control each other, at the same time that each will be controlled by itself") — modern federalism deviates from Madison\'s vision because federal control of state finances substantially constrains state autonomy.

3. **Evidence — additional:** The required cases McCulloch (1819) and Lopez (1995), with non-required context such as Wickard (1942) and NFIB v. Sebelius (2012) — illustrating the continuous tug-of-war and the partial-revival pattern.

4. **Reasoning:** Connect Madison\'s dual-security framework to specific contemporary examples (federal grants-in-aid totaling hundreds of billions; ACA Medicaid expansion; Real ID Act; National Minimum Drinking Age Act; immigration enforcement disputes).

5. **Alternative perspective:** Acknowledge that federalism is necessarily dynamic — the post-2022 Dobbs return of abortion to states demonstrates that federal-state balance can shift dramatically, and the modern revival cases together represent significant judicial federalism enforcement; the strongest position is that federalism is IMPERFECTLY balanced but the imbalance reflects necessary modernization rather than constitutional failure.

> 🔑 Key takeaway: Federalism essays require: (1) clear thesis on federal-state balance; (2) Madison/Anti-Federalist documentary support; (3) the required cases McCulloch + Lopez (plus context cases the prompt may supply); (4) contemporary policy examples; (5) acknowledgment of competing perspective.
      `
    },
    {
      id: 'govfed6-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — federalism doctrine vocabulary**`,
      exercise: {
        questions: [
          {
            prompt: "The required Federalist paper in which Madison describes the Constitution as partly national and partly federal: Federalist No. ___.",
            answer: '39',
            acceptableAnswers: ['39', 'No. 39', 'Federalist No. 39', 'Federalist 39'],
            hint: 'Added to the required list for 2026-27 (EK 1.7.A.1).'
          }
        ]
      }
    },
    {
      id: 'govfed6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Federalism Argumentation**`,
      exercise: {
        questions: [
          {
            question: "AP argumentative-essay prompt: \"Develop an argument that explains whether federalism BETTER PROTECTS or UNDERMINES individual liberty.\" Which thesis is most defensible?",
            options: [
              "Federalism both protects and undermines liberty, since divided power checks tyranny but has also let states deny rights until federal action intervened",
              "Federalism always protects liberty, since states have never denied individual rights that the national government recognized",
              "Federalism always undermines liberty, since the Bill of Rights has never applied to state governments in any form",
              "Federalism neither protects nor undermines liberty, since the Tenth Amendment removed individual rights questions from both state and national politics entirely"
            ],
            correctAnswer: 0,
            explanation: 'Defensible thesis: federalism BOTH protects and undermines liberty contingent on government + liberty at issue. PROTECTS: (1) institutional veto points (Madison Fed 51 "double security"); (2) state policy experimentation (same-sex marriage 2004-15 pre-Obergefell; recreational marijuana; post-Dobbs abortion protections); (3) multiple access points for groups shut out at one level (EK 1.9.A.1). UNDERMINES: state authority enabling rights violations (slavery 1789-1865; Jim Crow 1877-1965; state criminal-justice abuses → federal selective incorporation 1925-2010). 14th Amendment 1868 → state experimentation BOUNDED by federal individual-rights floors.'
          },
          {
            question: "AP scenario: Construct an alternative-perspective response to the same prompt — what is the strongest counter to the thesis that federalism BOTH protects and undermines individual liberty?",
            options: [
              "The protective effect now dominates, since incorporation binds states to federal rights while divided power still checks national overreach",
              "The undermining effect now dominates, since incorporation has been reversed and states are again free to ignore the Bill of Rights",
              "Federalism has no effect on liberty, since only elections and not institutional design can protect individual rights",
              "States now protect liberty best, since the Tenth Amendment lets them overrule any Supreme Court decision they believe threatens their residents' freedom"
            ],
            correctAnswer: 0,
            explanation: 'Strongest alternative perspective: protective story dominant in modern federalism: (1) 14th Amendment selective incorporation by 2010 (McDonald) substantially complete → modern states under federal individual-rights constraints; (2) modern federalism revival limits national overreach (Lopez 1995 limited federal criminal authority); (3) state experimentation increasingly EXPANDS liberty (same-sex marriage; cannabis; post-Dobbs abortion protections); (4) Jim Crow DEFEATED by federal authority (CRA 1964 + VRA 1965 + 14th enforcement). On balance, modern federalism protects more than undermines.'
          }
        ]
      }
    }
  ]
}
