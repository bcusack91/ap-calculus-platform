export const govMediaTechnologyPart6Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia6-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 6 of 7 — Problem-Solving Workshop**

---

| Section |
|---|
| 5-step framework for media + technology FRQ analysis |
| Worked example 1: Section 230 reform vs 1st Amendment + platform liability |
| Worked example 2: AI deepfakes regulation + 1st Amendment + foreign interference |
| Worked example 3: TikTok PAFACAA + foreign ownership + national security |
| Foundational documents (Federalist 10 + 51 + 78 + Brutus 1) |

> 🔑 Key idea: Media and technology FRQs reward a clear method. (1) IDENTIFY the constitutional or policy issue, such as free speech, national security, privacy or foreign interference. (2) ANALYZE the precedents and foundational documents that apply, such as NYT v. Sullivan, NYT v. United States, Citizens United, Federalist 10, 51 and 78, and Brutus 1. (3) APPLY principles: First Amendment protection is strong, rules aimed at the content or viewpoint of speech are the hardest to defend, and content-neutral rules get more leeway. (4) CONSIDER counterarguments, such as government power versus private platform power. (5) CONCLUDE with implications for democratic values. Three worked examples apply the method: regulating online platforms (Section 230), AI deepfakes in elections, and the TikTok divestment law. When you write, use SCAR: State a claim, Cite evidence, Apply it, and Respond to an opposing view.
      `
    },
    {
      id: 'govmedia6-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: applying First Amendment principles**`,
      exercise: {
        questions: [
          {
            question: "According to the framework's 'apply principles' step, which kind of speech regulation is hardest for the government to defend?",
            options: [
                "A rule aimed at the content or viewpoint of speech",
                "A content-neutral rule on when speech may occur",
                "A rule that treats every speaker and topic alike",
                "A rule limiting the volume of amplified sound"
            ],
            correctAnswer: 0,
            explanation: "Step 3 of the framework says rules aimed at the content or viewpoint of speech are the hardest to defend, while content-neutral rules get more leeway. Limits on when speech may occur, rules that treat all speakers and topics alike, and limits on sound volume are all content-neutral."
          }
        ]
      }
    },
    {
      id: 'govmedia6-content',
      type: 'text' as const,
      content: `
## 5-Step Framework for Media + Technology FRQs

| Step | Action |
|---|---|
| **1. IDENTIFY** | What is the CONSTITUTIONAL/POLICY ISSUE? (1st Am + speech + foreign interference + national security + privacy + algorithms + market) |
| **2. ANALYZE PRECEDENTS** | Apply foundational documents (Fed 10/51/78/Brutus 1) + key cases (Sullivan 1964 + Pentagon Papers 1971 + Branzburg 1972 + Reno 1997 + Citizens United 2010 + Moody 2024) |
| **3. APPLY PRINCIPLES** | 1st Am protection is strong; rules aimed at the content or viewpoint of speech are the hardest to defend; content-neutral rules (such as time, place and manner limits) get more leeway |
| **4. COUNTERARGUMENTS** | Consider opposing views (1st Am absolutism vs reasonable regulation; government vs private power; foreign vs domestic; minor vs adult protection) |
| **5. CONCLUDE** | Implications for institutional design + democratic values + balancing interests + future challenges + comparative perspectives |

## Worked Example 1: Regulating Online Platforms (Section 230)

### Situation
A 1996 federal law, **Section 230** of the Communications Decency Act, generally protects online platforms from being sued over content their users post and lets them moderate content without losing that protection. Some members of Congress propose narrowing that protection.

### Constitutional/Statutory Framework
- **First Amendment** speech and press protections (the Bill of Rights is a required document) limit how far government can control what platforms carry.
- **Congress** writes the rules platforms operate under, and federal agencies enforce them (EK 2.13).

### Application/Analysis
- **Supporters of narrowing** argue platforms should be accountable for spreading false or harmful content, which affects the credibility of the news people see (EK 5.13.A.2–3).
- **Opponents** argue that liability would push platforms to remove lawful speech and would burden small sites more than large ones.

### Resolution/Implications
- The debate shows how emerging technologies raise new questions about media regulation, credibility and free expression. The exam asks you to explain such trade-offs, not to recall bill or case names.
      `
    },
    {
      id: 'govmedia6-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each media scenario to the CED concept it illustrates (EK 5.12, 5.13).**`,
      exercise: {
        dropdowns: [
          {
            label: "Reporters uncover a hidden scandal at a federal agency: ___",
            options: ['Horse-race coverage', 'Agenda setting', 'Investigative journalism', 'Prior restraint', 'Media consolidation']
          }
        ],
        correctAnswers: ['Investigative journalism'],
        hint1: 'EK 5.12.A.1 — the press as watchdog on government.'
      }
    },
    {
      id: 'govmedia6-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks how increased media choices and consumer-driven technologies affect political knowledge and democratic debate. Which response is strongest?",
            options: [
              "More choices let people pick ideologically congenial outlets, so algorithms and partisan programming reinforce existing beliefs and raise doubts about which sources are credible.",
              "More choices give every citizen the same shared set of facts, so political knowledge rises evenly and debates over media bias and partisan news sites have now largely disappeared.",
              "More choices matter only for entertainment, since political news audiences have stayed loyal to the three broadcast networks.",
              "More choices have no effect because the FCC requires every outlet to present balanced coverage of all issues.",
            ],
            correctAnswer: 0,
            explanation: 'EK 5.13.A.2–3: increased media choices, ideologically oriented programming, consumer-driven outlets and technologies that reinforce existing beliefs, and uncertainty over credibility all affect democratic debate and political knowledge, and have intensified debates over media bias and partisan news sites. Choice fragments rather than unifies audiences, political audiences have left the broadcast networks, and the FCC\'s Fairness Doctrine ended in 1987 (and never covered cable or the internet).'
          }
        ]
      }
    },
    {
      id: 'govmedia6-content-2',
      type: 'text' as const,
      content: `
## Worked Example 2: AI Deepfakes Regulation + 1st Amendment + Foreign Interference

### Situation
**AI-GENERATED DEEPFAKES** + **VOICE CLONING** threaten elections — January 2024 NEW HAMPSHIRE ROBOCALLS impersonated President Biden urging voters not to vote in primary; **TAYLOR SWIFT DEEPFAKES** January 2024; SHOULD Congress + FCC + states REGULATE AI deepfakes in political contexts?

### Constitutional/Statutory Framework
- **1st AMENDMENT** — protects political speech as core; satire + parody historically protected
- **NYT v. SULLIVAN 1964** — actual malice standard for public officials; difficult to apply to AI
- **STATE LAWS** — Texas (2019) was the first state to ban deceptive election deepfakes, and a growing number of states followed
- **FCC** — declared AI voice robocalls illegal under Telephone Consumer Protection Act 1991 (Feb 2024)
- **FEC** — divided on regulating AI political ads; in 2024 it declined to write new AI-specific rules
- **EU AI ACT 2024** — comprehensive AI regulation; deepfake disclosure requirements

### Application/Analysis
- **REGULATION PROPONENTS** — election integrity + voter manipulation + foreign interference (Russia/China/Iran 2024); strong government interest in fair elections; deepfakes are FALSE FACTUAL STATEMENTS, not protected opinion
- **REGULATION OPPONENTS** — chilling political speech + satire + parody (SNL deepfakes for comedy); enforcement challenges + viewpoint discrimination concerns; difficult line-drawing
- **NARROW APPROACH** — disclosure requirements + harm-based actions (defamation + impersonation + fraud) rather than content bans
- **FOREIGN INTERFERENCE** — an especially strong government interest; federal law bars foreign nationals from spending money in U.S. elections, and courts have upheld that ban

### Resolution/Implications
- **BALANCING** — narrow content-neutral disclosure requirements + harm-based enforcement + foreign interference focus + voter education
- **CONSTITUTIONAL CONCERNS** — bans aimed at content are the hardest to defend in court; satire + parody must be protected
- **INSTITUTIONAL** — federal preemption questions; FCC + FEC + state coordination; civil + criminal enforcement
- **FOUNDATIONAL DOCUMENTS** — FEDERALIST 78 (Hamilton) judicial review will protect 1st Amendment from regulatory overreach + BRUTUS 1 (Anti-Federalist) skepticism of federal power; democratic accountability requires informed electorate (which AI deepfakes undermine)
      `
    },
    {
      id: 'govmedia6-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Independent agency that enforces federal campaign finance law and could regulate AI-generated campaign ads (EK 2.13.A.1).",
            answer: 'FEC',
            acceptableAnswers: ['FEC', 'fec', 'Federal Election Commission'],
            hint: 'Abbreviation of the Federal Election Commission.'
          },
          {
            prompt: "Number of the amendment whose speech and press protections any law regulating platforms or deepfakes must respect.",
            answer: '1',
            acceptableAnswers: ['1', '1st', 'First', 'first', 'one', 'First Amendment'],
            hint: 'It also protects against prior restraint (NYT v. US 1971).'
          },
          {
            prompt: "Required case (2010) holding that political spending by corporations and unions is protected speech.",
            answer: 'Citizens United v. FEC',
            acceptableAnswers: ['Citizens United v. FEC', 'Citizens United', 'citizens united', 'Citizens United v FEC', 'citizens united v. fec'],
            hint: 'EK 5.11.A.1.ii; it fueled super PAC spending, including on digital ads.'
          }
        ]
      }
    },
    {
      id: 'govmedia6-dropdown-2',
      type: 'dropdown-select' as const,
      content: `**Match each media scenario to the CED concept it illustrates (EK 5.12, 5.13).**`,
      exercise: {
        dropdowns: [
          {
            label: "Networks lead every night with the latest poll showing who is ahead: ___",
            options: ['Horse-race coverage', 'Agenda setting', 'Investigative journalism', 'Prior restraint', 'Media consolidation']
          }
        ],
        correctAnswers: ['Horse-race coverage'],
        hint1: 'EK 5.12.A.2 — polls turn elections into popularity contests.'
      }
    },
    {
      id: 'govmedia6-content-3',
      type: 'text' as const,
      content: `
## Worked Example 3: TikTok PAFACAA + Foreign Ownership + National Security

### Situation
**PROTECTING AMERICANS FROM FOREIGN ADVERSARY CONTROLLED APPLICATIONS ACT (PAFACAA)** — signed by President Biden April 24, 2024; requires ByteDance (Chinese parent) to DIVEST TikTok within ~270 days (Jan 19, 2025) or face US BAN. Is this constitutional + appropriate?

### Constitutional/Statutory Framework
- **1st AMENDMENT** — TikTok's American users (about 170 million, by the company's count) have free speech + association interests
- **NATIONAL SECURITY** — Chinese government data access concerns + algorithm manipulation potential
- **CFIUS** (Committee on Foreign Investment in the United States) — historical foreign investment review
- **MONTANA TIKTOK BAN 2023** — Federal court enjoined as 1st Amendment violation (preliminary injunction Nov 2023)
- **COURT CHALLENGE** — TikTok sued; a federal appeals court upheld the law in December 2024, and the Supreme Court unanimously upheld it in January 2025

### Application/Analysis
- **GOVERNMENT POSITION** — strong national security interest in preventing foreign adversary control of major communication platform + data access + algorithmic manipulation; narrow targeting of foreign ownership not content
- **TIKTOK + USERS POSITION** — content-based effect (170M users' speech); foreign ownership inadequate basis under 1st Amendment; less restrictive alternatives available (data localization + algorithm transparency)
- **FOREIGN VS DOMESTIC** — U.S. law has long treated foreign participation in American politics differently from domestic speech; the law targets ownership, not content
- **NATIONAL SECURITY DEFERENCE** — courts traditionally defer to political branches on national security (Korematsu 1944 historical lesson) but balance with civil liberties
- **TECHNOLOGY ALTERNATIVES** — data localization + algorithm audit + content moderation requirements as less restrictive

### Resolution/Implications
- **BALANCING** — national security weighed against users' speech; because the law targets ownership rather than what users say, the Court treated it differently from a content ban
- **ENFORCEMENT**: after the January 2025 ruling, the executive branch repeatedly delayed enforcement (as of 2025), a reminder that presidents have discretion in how laws are carried out (EK 2.7)
- **PRECEDENT IMPLICATIONS** — opens door to similar foreign adversary regulations; could affect other Chinese apps + Russian + Iranian
- **FOUNDATIONAL DOCUMENTS** — FEDERALIST 51 (Madison) checks + balances apply between branches in national security; FEDERALIST 78 (Hamilton) judicial review must balance individual rights with national security; BRUTUS 1 (Anti-Federalist) warned against unchecked federal power including national security overreach
      `
    },
    {
      id: 'govmedia6-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "Which development best illustrates the CED's concern about uncertainty over the credibility of news sources and information?",
            options: [
              "AI-generated fake audio of a candidate spreading online",
              "A newspaper publishing a correction on its front page",
              "Networks calling an election from exit polls on election night",
              "A senator holding a televised committee hearing",
            ],
            correctAnswer: 0,
            explanation: 'EK 5.13.A.3.iv: UNCERTAINTY OVER THE CREDIBILITY of news sources and information affects democratic debate and political knowledge — deepfake audio or video makes voters unsure what is real (e.g., the fake Biden robocall before the 2024 New Hampshire primary). A published correction, exit-poll projections and a televised hearing are ordinary, attributable sources of information.'
          }
        ]
      }
    },
    {
      id: 'govmedia6-content-4',
      type: 'text' as const,
      content: `
## Foundational Documents Application

| Document | Application to Media/Technology |
|---|---|
| **FEDERALIST 10 (Madison)** | Faction control through extended republic + structural mechanisms; modern application — fragmented media ecosystem + filter bubbles undermine extended republic logic by allowing factions to never encounter opposing views |
| **FEDERALIST 51 (Madison)** | Separation of powers + checks + balances; modern application — congressional + executive + judicial roles in media regulation; balance between branches |
| **FEDERALIST 78 (Hamilton)** | Judicial review as "least dangerous branch"; modern application — SCOTUS protection of 1st Amendment from regulatory overreach (Moody/Paxton 2024) but also upholding laws that serve strong national interests (the 2025 TikTok ruling) |
| **BRUTUS 1 (Anti-Federalist)** | Skepticism of federal power + judicial overreach + standing army; modern application — concerns about federal regulation of media + platforms + national security overreach + state vs federal preemption |

> 🔑 Key takeaway: Technology questions are old constitutional questions in new settings. For platforms, the trade-off is free expression against accountability for harmful content. For AI deepfakes, it is election integrity against protection for satire and parody; narrow disclosure rules and existing harm-based laws (fraud, defamation) are easier to defend than content bans. For the TikTok law, the Supreme Court upheld it in January 2025, stressing that it targeted foreign ownership rather than what users say. The foundational documents frame each debate: Federalist 10 on faction (fragmented media let factions avoid opposing views), Federalist 51 on checks among the branches, Federalist 78 on courts protecting rights, and Brutus 1 on fear of federal power. Structure answers with SCAR: State a claim, Cite evidence, Apply it, Respond to an opposing view.
      `
    },
    {
      id: 'govmedia6-dropdown-3',
      type: 'dropdown-select' as const,
      content: `**Match each media scenario to the CED concept it illustrates (EK 5.12, 5.13).**`,
      exercise: {
        dropdowns: [
          {
            label: "Weeks of coverage make voters rank an issue as the most important problem: ___",
            options: ['Horse-race coverage', 'Agenda setting', 'Investigative journalism', 'Prior restraint', 'Media consolidation']
          }
        ],
        correctAnswers: ['Agenda setting'],
        hint1: 'EK 5.12.A.1 — media influence which issues seem important.'
      }
    }
  ]
}
