export const govFederalismPart4Data = {
  topicSlug: 'gov-federalism',
  sections: [
    {
      id: 'govfed4-intro',
      type: 'text' as const,
      content: `
# 🏛️ Federalism

**Part 4 of 7 — Connections & Interactions**

---

| Section |
|---|
| Federalism × Civil Rights & Civil Liberties |
| Federalism × Branches (Congress, President, Court) |
| Federalism × Political Ideology |
| Federalism × policymaking (access points) |

> 🔑 Key idea: Federalism interacts with every other constitutional structure. Claims of state authority under the 10th Amendment have been made by different sides at different times: by Southern officials resisting federal civil rights enforcement in the 1950s and 1960s, and more recently by states and cities that limit cooperation with federal immigration enforcement. Which side invokes states' rights usually depends on which level of government holds the policy it opposes.
      `
    },
    {
      id: 'govfed4-content',
      type: 'text' as const,
      content: `
## Federalism × Civil Rights and Civil Liberties

| Era | Federalism direction | Civil rights/liberties effect |
|---|---|---|
| **1791-1868** | States dominant; Bill of Rights restricts only federal action (*Barron v. Baltimore* 1833) | States free to violate individual rights against state action; slavery; Black Codes |
| **1868-1925** | 14th Amendment ratified but largely unenforced; *Slaughter-House Cases* 1873 gutted Privileges or Immunities Clause; *Plessy v. Ferguson* 1896 ratified "separate but equal" | Reconstruction failure; Jim Crow consolidation; segregation |
| **1925-1968** | Selective incorporation begins (*Gitlow v. New York* 1925); *Brown v. Board* 1954; Civil Rights Act 1964 (commerce clause); Voting Rights Act 1965 (15th Amendment § 2) | Federal power deployed to overcome state resistance to civil rights — federal authority = pro-civil-rights |
| **1968-present** | Most Bill of Rights protections incorporated against states; civil rights statutes enforced; modern federalism revival (*Lopez* 1995) | Selective incorporation now near-complete; modern federalism revival has had MIXED effects on civil rights and liberties |

> 🔑 The 14th Amendment (1868) was a constitutional revolution that fundamentally reshaped federalism: states are now constrained by the Bill of Rights (selective incorporation), the Equal Protection Clause, and the Due Process Clause: federalism since 1868 has been federalism BOUNDED by individual-rights protections enforced by federal courts.
      `
    },
    {
      id: 'govfed4-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Federalism Connections** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best describes the relationship between federalism and civil rights in U.S. history?",
            options: [
              "Before 1868 the Bill of Rights did not bind the states, but the 14th Amendment, incorporation, and civil rights laws of the 1960s let federal power override state discrimination",
              "States led the fight for civil rights from the start, while Congress, the President, and the Court resisted change until the 1990s",
              "The Bill of Rights bound the states from 1791 on, so the 14th Amendment only confirmed rules that states already followed",
              "Federal power over civil rights shrank after Brown v. Board, since the Court left desegregation and voting rules to the states"
            ],
            correctAnswer: 0,
            explanation: 'Federalism × civil rights shifts: 1791-1868: Bill of Rights only federal (Barron 1833) → states free to violate (slavery, Black Codes). 1868: 14th Amendment constitutional revolution — but largely unenforced (Slaughter-House 1873 → Plessy 1896 → Brown 1954). 1925-1965: selective incorporation begins (Gitlow) + CRA + VRA → federal power overcomes state resistance. Modern revival = MIXED effects.'
          }
        ]
      }
    },
    {
      id: 'govfed4-content-2',
      type: 'text' as const,
      content: `
## Federalism × Branches

| Branch | Federalism role |
|---|---|
| **Congress** | (1) Defines federal authority through statutes (Civil Rights Act 1964 commerce clause; ACA 2010 spending clause); (2) provides federal funding to states (grants-in-aid totaling hundreds of billions annually); (3) preempts state law via federal statutes (Cigarette Labeling Act 1965; Airline Deregulation Act 1978); (4) imposes federal mandates on states (No Child Left Behind 2001; Real ID Act 2005); (5) enforces 14th Amendment via § 5 enforcement power (CRA 1964; VRA 1965; ADA 1990) |
| **President** | (1) Appoints federal judges who decide federalism cases; (2) executes federal grants programs; (3) issues executive orders directing federal agencies to act in cooperation with or in opposition to state policies (immigration enforcement, marijuana enforcement, sanctuary cities); (4) negotiates federal-state cooperation in disasters (FEMA, COVID response) |
| **Court** | (1) Interprets the constitutional limits of federal authority (Commerce Clause, Spending Clause, Necessary and Proper Clause, 10th Amendment, Supremacy Clause); (2) interprets selective incorporation (which Bill of Rights provisions apply to states); (3) interprets Equal Protection and Due Process limits on state action |
| **Federal bureaucracy** | (1) Administers federal grants and regulations affecting states (HHS administers Medicaid; DOT administers federal highway funds; EPA administers environmental regulations); (2) federal agencies vs. state agencies in dual sovereignty (FBI vs. state police; SEC vs. state securities regulators; FDA vs. state pharmacy boards) |
      `
    },
    {
      id: 'govfed4-content-3',
      type: 'text' as const,
      content: `
## Federalism × Political Ideology

| Position | Historical pattern |
|---|---|
| **Conservatives generally favor states\' rights** — but with major exceptions | (1) 1830s: Calhoun nullification (pro-slavery, pro-states\'-rights); (2) 1860s-1960s: Southern resistance to Reconstruction and civil rights = pro-states\'-rights; (3) 1980s-present: Reagan revolution and modern federalism revival = pro-states\'-rights; (4) BUT: conservatives favor federal authority on immigration enforcement, federal preemption of state liability law, federal preemption of state environmental regulation that conflicts with industry interests |
| **Liberals generally favor federal authority** — but with major exceptions | (1) 1860s: Republican Reconstruction = pro-federal; (2) 1930s: New Deal = pro-federal; (3) 1960s: Great Society + civil rights = pro-federal; (4) BUT: liberals favor states\' rights when states pursue progressive policies (CA emissions standards stricter than federal; sanctuary cities; state minimum wages above federal floor; recreational marijuana; abortion access post-Dobbs) |

> 🔑 Shifting sides: in the 1950s and 1960s, states' rights arguments were associated with Southern resistance to civil rights; in the 21st century, state authority has been invoked on many sides, from "sanctuary" policies to state laws that differ from federal policy on guns, marijuana or health care. Arguments about federalism often depend on which level of government holds power and which direction policy is moving.
      `
    },
    {
      id: 'govfed4-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each constitutional provision to its federalism function.**`,
      exercise: {
        dropdowns: [
          {
            label: "Restricts federal action only (until selective incorporation begins 1925) and was added as a concession to Anti-Federalist demands: the ___.",
            options: ['Bill of Rights (1791)', '14th Amendment (1868)', '10th Amendment (1791)', 'Necessary and Proper Clause']
          },
          {
            label: "Subjects states to federal individual-rights guarantees through Due Process selective incorporation, Equal Protection, and § 5 congressional enforcement power: the ___.",
            options: ['Bill of Rights (1791)', '14th Amendment (1868)', '10th Amendment (1791)', 'Necessary and Proper Clause']
          },
          {
            label: "Reserves to states all powers not delegated to federal government and not prohibited to states; invoked in the modern federalism revival (Printz v. US 1997): the ___.",
            options: ['Bill of Rights (1791)', '14th Amendment (1868)', '10th Amendment (1791)', 'Necessary and Proper Clause']
          }
        ],
        correctAnswers: ['Bill of Rights (1791)', '14th Amendment (1868)', '10th Amendment (1791)'],
        hint1: 'First 10 amendments — Anti-Federalist concession; pre-incorporation only restricted federal action.',
        hint2: 'Reconstruction Amendment that revolutionized federalism by subjecting states to federal individual-rights guarantees.',
        hint3: 'Reserved powers — EK 1.7.A.3.',
        explanation: 'Federalism × constitutional provisions: Bill of Rights 1791 = restricts only federal action until 1925 incorporation begins. 14th Amendment 1868 = subjects states to federal individual-rights guarantees (Due Process selective incorporation + Equal Protection + § 5 enforcement). 10th Amendment 1791 = reserved powers + centerpiece of modern revival (Lopez).'
      }
    },
    {
      id: 'govfed4-content-4',
      type: 'text' as const,
      content: `
## Federalism × Policymaking — Access Points and Constraints

EK 1.9.A.1-2: dividing power between national and state governments creates MULTIPLE ACCESS POINTS for stakeholders, and it CONSTRAINS national policymaking because concurrent powers are shared. The CED's illustrative examples show both effects:

| Example | What happened | Federalism lesson |
|---|---|---|
| **Hurricanes Katrina (2005) and Sandy (2012)** | Federal (FEMA), state, and local agencies shared responsibility for evacuation and relief; confusion over who was in charge slowed the Katrina response | Shared powers can complicate and slow national action (EK 1.9.A.2) |
| **No Child Left Behind Act (2001)** | National testing and accountability requirements attached to federal education money; states pushed back on cost and control, and Congress loosened the rules in 2015 | Conditions of aid and mandates shift power toward Washington; states use their role in education to resist (EK 1.7.A.5) |
| **Defense of Marriage Act (1996) and state marriage laws** | Congress defined marriage for federal purposes while states set their own marriage rules; the Court later struck down DOMA and, in 2015, required states to license same-sex marriages | Supreme Court interpretations shift the balance between levels (EK 1.8.A) |
| **State marijuana legalization (Colorado, Washington 2012)** | States legalized recreational use while federal law still bans it | Groups that cannot change federal law win at the state level — multiple access points (EK 1.9.A.1) |
| **Abortion after *Dobbs* (2022)** | Regulation returned to state legislatures; laws now range from near-total bans to broad protections | Returning an issue to the states produces policy variation (EK 3.9.A.2) |

> 🔑 Federalism gives activists more than one arena: an interest group that loses in Congress can lobby a state legislature, sue in state or federal court, or push a state ballot measure: and the result is often different policy in different states.
      `
    },
    {
      id: 'govfed4-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Federalism Connections** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which best explains how federalism creates multiple access points for interest groups?",
            options: [
              "Groups that lose at one level of government can pursue the same goal at another level",
              "Interest groups may lobby only Congress, since state governments cannot make policy on any national issue",
              "Federalism requires every policy to be approved by both the national and state governments before it takes effect",
              "The Supremacy Clause bars interest groups from lobbying state legislatures on any issue Congress has addressed"
            ],
            correctAnswer: 0,
            explanation: 'EK 1.9.A.1: the allocation of powers between national and state governments creates MULTIPLE ACCESS POINTS — a group that loses in Congress can lobby a state legislature, sue in state court, or push a ballot measure (e.g., state marijuana legalization in Colorado and Washington, 2012). States make policy on many national issues, most policies do not need approval at both levels, and the Supremacy Clause does not restrict lobbying.'
          }
        ]
      }
    },
    {
      id: 'govfed4-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — federalism interactions**`,
      exercise: {
        questions: [
          {
            prompt: "Because power is divided between national and state governments, stakeholders have many places to influence policy — multiple ___ points.",
            answer: 'access',
            acceptableAnswers: ['access', 'Access', 'access points'],
            hint: 'EK 1.9.A.1.'
          },
          {
            prompt: "Powers held by both the national and state governments, such as collecting taxes and building roads: ___ powers.",
            answer: 'concurrent',
            acceptableAnswers: ['concurrent', 'Concurrent', 'concurrent powers'],
            hint: 'EK 1.7.A.4 — shared, not exclusive.'
          },
          {
            prompt: "The 1996 federal law, a CED illustrative example, that defined marriage for federal purposes: the Defense of ___ Act.",
            answer: 'Marriage',
            acceptableAnswers: ['Marriage', 'marriage'],
            hint: 'DOMA — later struck down by the Supreme Court.'
          }
        ]
      }
    },
    {
      id: 'govfed4-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Federalism Interactions**`,
      exercise: {
        questions: [
          {
            question: "AP scenario: After Hurricane Katrina struck in 2005, federal, state, and local officials disagreed over who was responsible for evacuation and relief, and the response was badly delayed. Which concept does this best illustrate?",
            options: [
              "Shared national and state powers can complicate and slow national policymaking",
              "The Supremacy Clause lets federal agencies take over state governments completely whenever a disaster strikes",
              "Disaster relief is a reserved power, so the national government has no role in responding to hurricanes",
              "Block grants require states to return any unused disaster relief money to the federal Treasury"
            ],
            correctAnswer: 0,
            explanation: 'EK 1.9.A.2: national policymaking is constrained by the sharing of powers with state governments. The federal response to Hurricanes Katrina and Sandy is a CED illustrative example — FEMA, governors, and mayors all had roles, and unclear lines of responsibility slowed the response. The national government does have a large disaster-relief role, but it does not take over state governments, and nothing about block grants explains the delay.'
          },
          {
            question: "AP scenario: After the Supreme Court held in *Dobbs v. Jackson Women\'s Health Organization* (2022) that the Constitution does not confer a right to abortion, some states adopted near-total abortion bans while others passed laws protecting access. Which concept does this variation best illustrate?",
            options: [
              "Returning an issue to state legislatures lets policy differ from state to state under federalism",
              "The Supremacy Clause requires every state to adopt the same policy once the Supreme Court has ruled",
              "Selective incorporation applied one national abortion standard to every state through the Fourteenth Amendment",
              "Categorical grants force the states to adopt identical health policies in exchange for federal money"
            ],
            correctAnswer: 0,
            explanation: 'Dobbs held that the Constitution does not confer a right to abortion and left its regulation to legislatures (EK 3.9.A.2). Under federalism, returning an issue to the states produces DIFFERENT POLICIES in different states — and gives advocates on both sides state-level access points (EK 1.9.A.1). The Supremacy Clause makes valid FEDERAL law supreme; it does not force states to adopt identical laws, and no national standard was incorporated.'
          }
        ]
      }
    }
  ]
}
