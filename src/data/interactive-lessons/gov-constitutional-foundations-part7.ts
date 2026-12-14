export const govConstitutionalFoundationsPart7Data = {
  topicSlug: 'gov-constitutional-foundations',
  sections: [
    {
      id: 'govconst7-intro',
      type: 'text' as const,
      content: `
# 🏛️ Constitutional Foundations

**Part 7 of 7 — AP Review**

---

| Section |
|---|
| High-yield dates 1776–1992 |
| Required Supreme Court cases (14) |
| Sprint terms |
| AP free-response strategy |

> 🔑 Key idea: The Constitution (drafted in 1787, in effect since 1789) and its 27 amendments set the rules for every later political conflict. This review gathers the principles behind it (natural rights, popular sovereignty, limited government), the compromises that produced it, and the required documents and cases you will cite on the exam.
      `
    },
    {
      id: 'govconst7-content',
      type: 'text' as const,
      content: `
## High-Yield Dates 1776–1992

| Year | Event | AP Significance |
|---|---|---|
| 1776 | Declaration of Independence (Jul 4, Jefferson) | Natural rights + consent + revolution |
| 1781 | Articles of Confederation ratified | First U.S. national constitution |
| 1786–87 | Shays\' Rebellion | Demonstrated Articles\' weakness |
| 1787 | Philadelphia Convention (May–Sept); Constitution drafted | Federal republic design |
| 1787–88 | Federalist Papers (Hamilton, Madison, Jay) | Canonical interpretive source |
| 1788 | Constitution ratified (NH 9th state, June 21) | Federal republic effective |
| 1789 | Constitution effective (March 4); 1st Congress; Judiciary Act | Federal government begins |
| 1791 | Bill of Rights ratified (Dec 15) | Anti-Federalist concession |
| 1803 | *Marbury v. Madison* | Judicial review established |
| 1819 | *McCulloch v. Maryland* | Implied federal powers + supremacy |
| 1833 | *Barron v. Baltimore* | Bill of Rights restricts only federal action |
| 1865 | 13th Amendment (abolition) | Reconstruction begins |
| 1868 | 14th Amendment (citizenship + due process + equal protection) | Constitutional revolution |
| 1870 | 15th Amendment (Black male suffrage) | Reconstruction Amendments complete |
| 1896 | *Plessy v. Ferguson* | "Separate but equal" |
| 1913 | 16th + 17th Amendments | Income tax + direct election senators |
| 1919–20 | 18th + 19th Amendments | Prohibition + women\'s suffrage |
| 1925 | *Gitlow v. New York* | 1st Amendment incorporation begins |
| 1933 | 20th + 21st Amendments | Lame duck reform + Prohibition repeal |
| 1937 | "Switch in time that saved nine" (*West Coast Hotel v. Parrish*) | New Deal commerce-clause acceptance |
| 1951 | 22nd Amendment | Presidential 2-term limit |
| 1954 | *Brown v. Board of Education* | Equal Protection ends school segregation |
| 1961 | *Mapp v. Ohio* | 4th Amendment exclusionary rule incorporated |
| 1963 | *Gideon v. Wainwright* | 6th Amendment right to counsel incorporated |
| 1964 | 24th Amendment + Civil Rights Act | Poll-tax abolition + comprehensive civil rights |
| 1965 | Voting Rights Act | 15th Amendment enforced |
| 1966 | *Miranda v. Arizona* | 5th Amendment self-incrimination warnings |
| 1967 | 25th Amendment | Presidential succession + disability |
| 1971 | 26th Amendment | 18-year-old vote |
| 1973 | *Roe v. Wade* | Substantive due process privacy (overruled 2022) |
| 1974 | *United States v. Nixon* | No absolute executive privilege |
| 1992 | 27th Amendment | Congressional pay raises (proposed 1789) |
| 1995 | *United States v. Lopez* | First commerce-clause limit since 1937 |
| 2010 | *McDonald v. City of Chicago* | 2nd Amendment incorporated |
| 2010 | *Citizens United v. FEC* | Corporate political spending = protected speech |
| 2015 | *Obergefell v. Hodges* | Same-sex marriage as fundamental right |
| 2022 | *Dobbs v. Jackson Women\'s Health* | *Roe* overruled |
      `
    },
    {
      id: 'govconst7-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: 'Year the U.S. Constitution became effective and the first federal government began under it.',
            answer: '1789',
            acceptableAnswers: ['1789'],
            hint: 'March 4 — also Washington\'s first inauguration (April 30 in NYC).'
          },
          {
            prompt: 'Year the 14th Amendment was ratified (citizenship, due process, equal protection).',
            answer: '1868',
            acceptableAnswers: ['1868'],
            hint: 'Reconstruction Amendments: 13th (1865), 14th (1868), 15th (1870).'
          }
        ]
      }
    },
    {
      id: 'govconst7-content-2',
      type: 'text' as const,
      content: `
## Required Supreme Court Cases (AP Gov 14)

| Case | Year | Holding | Constitutional Hook |
|---|---|---|---|
| ***Marbury v. Madison*** | 1803 | Judicial review established | Article III + § 13 of Judiciary Act of 1789 |
| ***McCulloch v. Maryland*** | 1819 | Implied federal powers + supremacy over states | Necessary and Proper Clause + Supremacy Clause |
| ***Schenck v. United States*** | 1919 | "Clear and present danger" speech limit | 1st Amendment |
| ***Brown v. Board of Education*** | 1954 | School segregation unconstitutional | 14th Amendment Equal Protection |
| ***Engel v. Vitale*** | 1962 | School-sponsored prayer unconstitutional | 1st Amendment Establishment Clause |
| ***Gideon v. Wainwright*** | 1963 | Right to counsel for indigent felony defendants | 6th Amendment (incorporated via 14th) |
| ***Tinker v. Des Moines*** | 1969 | Student speech protection | 1st Amendment |
| ***New York Times v. United States*** | 1971 | Prior restraint disfavored (Pentagon Papers) | 1st Amendment |
| ***Wisconsin v. Yoder*** | 1972 | Free Exercise Clause exemption from compulsory schooling | 1st Amendment |
| ***Shaw v. Reno*** | 1993 | Districts drawn mainly by race can be challenged under the Equal Protection Clause | 14th Amendment Equal Protection |
| ***United States v. Lopez*** | 1995 | First commerce-clause limit since 1937 | Article I, § 8 commerce clause |
| ***McDonald v. City of Chicago*** | 2010 | 2nd Amendment incorporated against states | 14th Amendment Due Process |
| ***Citizens United v. FEC*** | 2010 | Corporate independent political expenditures protected | 1st Amendment |
| ***Baker v. Carr*** | 1962 | "One person, one vote" — apportionment justiciable | 14th Amendment Equal Protection |

*Roe v. Wade* (1973) is NOT on the 2026 required list. The CED names its holding in EK 3.9.A.2, together with *Griswold v. Connecticut* (1965) and *Dobbs v. Jackson Women's Health Organization* (2022), which overruled it — know those holdings, but they are not required cases.
      `
    },
    {
      id: 'govconst7-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Required Cases & Documents** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which best describes the relationship between the 14th Amendment (1868) and the required AP cases that depend on it?',
            options: [
              "Its Equal Protection Clause underlies Brown v. Board and Shaw v. Reno, and its Due Process Clause carries Gideon v. Wainwright and McDonald v. Chicago",
              "Its Equal Protection Clause underlies Gideon v. Wainwright and McDonald v. Chicago, and its Due Process Clause carries Brown v. Board and Shaw v. Reno",
              "Its Equal Protection Clause underlies Marbury v. Madison and McCulloch v. Maryland, and its Due Process Clause carries Schenck",
              "Its Citizenship Clause underlies Engel v. Vitale and Wisconsin v. Yoder, which apply the 14th Amendment directly to religious practice in public life and in schools"
            ],
            correctAnswer: 0,
            explanation: '14th Amendment hook for required AP cases: Equal Protection → Brown 1954 + Shaw v. Reno 1993 + Baker v. Carr 1962. Due Process (selective incorporation) → Gideon 1963 (6th counsel) + McDonald 2010 (2nd). Largest single source of required cases. (Roe v. Wade, a due process case overruled by Dobbs in 2022, is named in the EK but is not a required case.)'
          }
        ]
      }
    },
    {
      id: 'govconst7-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz — name the year**`,
      exercise: {
        questions: [
          {
            prompt: 'Year of *Marbury v. Madison* (the case that established judicial review).',
            answer: '1803',
            acceptableAnswers: ['1803'],
            hint: 'Chief Justice John Marshall\'s most consequential opinion.'
          }
        ]
      }
    },
    {
      id: 'govconst7-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each required AP case to its constitutional doctrine.**`,
      exercise: {
        dropdowns: [
          {
            label: 'The 1803 case establishing judicial review of acts of Congress: ___',
            options: ['Marbury v. Madison', 'McCulloch v. Maryland', 'Brown v. Board of Education', 'United States v. Lopez']
          },
          {
            label: 'The 1819 case establishing implied federal powers and supremacy over conflicting state action: ___',
            options: ['Marbury v. Madison', 'McCulloch v. Maryland', 'Brown v. Board of Education', 'United States v. Lopez']
          },
          {
            label: 'The 1995 case marking the first commerce-clause limit on Congress since 1937: ___',
            options: ['Marbury v. Madison', 'McCulloch v. Maryland', 'Brown v. Board of Education', 'United States v. Lopez']
          }
        ],
        correctAnswers: ['Marbury v. Madison', 'McCulloch v. Maryland', 'United States v. Lopez'],
        hint1: 'Judicial review = Marshall, 1803.',
        hint2: 'Implied powers + supremacy = Marshall, 1819.',
        hint3: 'First commerce-clause limit since New Deal = Rehnquist, 1995 — gun-free school zones.',
        explanation: 'Marshall Court foundational cases: Marbury (1803, judicial review), McCulloch (1819, implied powers + supremacy). Modern federalism revival: Lopez (1995, first commerce-clause limit since 1937).'
      }
    },
    {
      id: 'govconst7-content-3',
      type: 'text' as const,
      content: `
## Sprint Terms

| Term | Definition |
|---|---|
| **Natural rights** | Locke: life, liberty, property — pre-political rights |
| **Social contract** | Consent of governed grounds legitimate political authority |
| **Popular sovereignty** | "We the People" — political authority comes from the people |
| **Separation of powers** | Legislative + executive + judicial branches (Montesquieu) |
| **Checks and balances** | Each branch can constrain the others |
| **Federalism** | Layered sovereignty between national and state governments |
| **Faction** | Madison: a group adverse to others\' rights or the common good |
| **Republic** | Indirect representation rather than direct democracy |
| **Necessary and Proper Clause** | Art. I § 8 cl. 18 — implied powers (Elastic Clause) |
| **Supremacy Clause** | Art. VI cl. 2 — federal law overrides conflicting state law |
| **Commerce Clause** | Art. I § 8 cl. 3 — Congress regulates interstate commerce |
| **Bill of Rights** | First 10 amendments (1791) |
| **Selective incorporation** | Bill of Rights → states via 14th Amendment Due Process |
| **Judicial review** | Court power to declare statutes unconstitutional (Marbury) |
| **Implied powers** | Federal authority not enumerated but plainly adapted to enumerated ends (McCulloch) |
| **10th Amendment** | Powers not delegated reserved to states or people |
| **Article V** | Amendment process: 2/3 propose + 3/4 ratify |
| **Bicameralism** | Two-house legislature (House + Senate) |
| **Connecticut Compromise** | Bicameralism resolution (proportional House + equal Senate) |
| **Three-Fifths Compromise** | Enslaved persons = 3/5 for representation/taxation |
| **Electoral College** | Indirect presidential election by state-allocated electors |
| **Federalists** | Pro-Constitution; Hamilton + Madison + Jay |
| **Anti-Federalists** | Constitution skeptics; demanded Bill of Rights |
| **Federalist No. 10** | Madison: extended-republic cures faction |
| **Federalist No. 51** | Madison: ambition counteracts ambition |
| **Brutus No. 1** | Anti-Federalist: large republic + consolidation threaten liberty |
      `
    },
    {
      id: 'govconst7-quiz-2',
      type: 'multiple-choice' as const,
      content: `**Concept Check — Required Cases & Documents** 🎯`,
      exercise: {
        questions: [
          {
            question: 'Which best contrasts *Marbury v. Madison* (1803) and *McCulloch v. Maryland* (1819)?',
            options: [
              "Marbury established judicial review by voiding part of a federal law, while McCulloch upheld broad implied federal power and barred state taxation of the bank",
              "Marbury upheld broad implied federal power to charter a bank, while McCulloch established judicial review by voiding part of the Judiciary Act",
              "Marbury struck down a state law under the Supremacy Clause, while McCulloch struck down a federal law for exceeding the commerce power and the enumerated powers of Congress",
              "Both cases limited federal power, with Marbury restricting the President and McCulloch restricting Congress"
            ],
            correctAnswer: 0,
            explanation: 'Marbury vs. McCulloch contrast: BOTH = Marshall Court foundational. Marbury (1803) established judicial review against Congress (§ 13 Judiciary Act 1789 unconstitutional). McCulloch (1819) USED judicial review to UPHOLD federal power vs. states (Necessary and Proper → Bank; Supremacy → no state tax — "power to tax is power to destroy").'
          }
        ]
      }
    },
    {
      id: 'govconst7-content-4',
      type: 'text' as const,
      content: `
## AP Free-Response Strategy

> ⚡ Sample argumentative-essay prompt:
> *"Develop an argument that explains whether constitutional design or partisan polarization is the more significant cause of contemporary congressional gridlock."*

**Approach:**

1. **Defensible thesis:** Take a clear position. E.g., "Constitutional design is the more significant cause of congressional gridlock because the structural features of bicameralism, the filibuster (a non-constitutional Senate rule but constitutionally tolerated), the Senate\'s equal-state representation, and the separation-of-powers veto-override threshold create supermajority requirements that have produced gridlock under unified party government as well as divided government — though contemporary polarization has dramatically intensified the structural problem."

2. **Evidence — required document:** Use Federalist No. 51 (Madison\'s ambition-counteracts-ambition argument; the bicameralism defense; the dual-security architecture) — and explain how Madison\'s design predicted exactly this kind of structural friction.

3. **Evidence — additional:** Cite specific examples (failed Affordable Care Act repeal 2017 even with Republican unified government; failed immigration reform 2007/2013/2018; debt-ceiling crises 2011/2023) AND a second document (Federalist No. 10\'s factional dilution).

4. **Reasoning:** Connect Madison\'s design to specific procedural friction points (60-vote cloture; conference committee bottlenecks; appropriations-rider standoffs).

5. **Alternative perspective:** Acknowledge that polarization has intensified the structural problem (DW-NOMINATE polarization measures show the highest congressional polarization since Reconstruction) — but argue that the structure produced gridlock even under less polarized historical periods (e.g., Truman\'s "Do-Nothing 80th Congress" 1947–48), so the structural cause is more fundamental.

> 🔑 Key takeaway: The founding debate set the terms that the rest of the course uses. Federalists wanted a stronger national government with internal checks (Federalist No. 10 and No. 51); Anti-Federalists feared distant power and won the Bill of Rights (Brutus No. 1). Eight of the 13 required documents belong to Unit 1, including Federalist No. 39 and the Gettysburg Address, which were added for the May 2027 exam. Every later unit applies these principles.
      `
    },
    {
      id: 'govconst7-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice — Free-Response Excellence**`,
      exercise: {
        questions: [
          {
            question: 'AP argumentative essay prompt: "Develop an argument that explains whether the constitutional amendment process (Article V) is too difficult, too easy, or appropriately balanced for a 21st-century democracy." Which thesis is most defensible?',
            options: [
              "Article V is too difficult, because its supermajority thresholds have produced only 27 amendments and pushed major constitutional change onto unelected judges",
              "Article V is too easy, because 27 amendments in about 235 years shows that small factions can change the Constitution whenever they wish",
              "Article V is appropriately balanced, because the Constitution has never been amended since the Bill of Rights was ratified in 1791",
              "Article V is too difficult, because the President can veto any proposed amendment that passes both houses of Congress"
            ],
            correctAnswer: 0,
            explanation: 'Defensible thesis: Article V too difficult — 2/3 propose + 3/4 ratify → only 27 amendments in 230+ years; only 1 since 1971 → harmful consequences: (1) shift to judicial reinterpretation (Warren incorporation; the 1973 abortion ruling; Citizens United 2010; Dobbs 2022) → 9 unelected justices vs. people; (2) failed widely-supported reforms (ERA 1972-82; Balanced Budget; Electoral College reform; campaign finance) — structurally resistant to democratic updating; founders coordinating 13 states vs. 50 today.'
          },
          {
            question: 'Which response best demonstrates the AP "alternative perspective" point for the same prompt?',
            options: [
              "Supermajorities guard against rash changes and ensure that amendments reflect a broad, lasting national consensus",
              "Some people may disagree with this view, which shows that the question of amending the Constitution remains controversial today",
              "Judges should stop interpreting the Constitution, which would force Congress to propose more amendments under the Article V process",
              "The Article V process was copied from the Articles of Confederation, which required only a majority of states to approve amendments"
            ],
            correctAnswer: 0,
            explanation: 'AP alternative perspective: contrary case for Article V difficulty: (a) protects against transient majorities (18th Prohibition regretted, required 21st repeal); (b) preserves federalism (small-state veto consistent with Connecticut Compromise); (c) channels conflict into normal politics → constitutional stability; (d) ensures genuine national consensus; (e) protects Bill of Rights + Reconstruction Amendments from hostile majorities. Levinson critiques; Amar defends. Strongest: too difficult ON BALANCE but some difficulty constitutionally necessary.'
          }
        ]
      }
    }
  ]
}
