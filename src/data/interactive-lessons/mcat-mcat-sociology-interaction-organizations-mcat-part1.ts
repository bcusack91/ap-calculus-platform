export const mcatSocioInteractionOrgsPart1Data = {
  topicSlug: 'mcat-sociology-interaction-organizations-mcat',
  sections: [
    {
      id: 'grp3-intro',
      type: 'text' as const,
      content: `# Social Interaction, Organizations & Discrimination

**Part 1 of 2 — The Interaction Order: Dramaturgy, Networks & Bureaucracy**

**Where this fits.** The *Groups, Roles & Social Influence* lesson covered statuses and roles, the kinds of groups, and how groups bend individuals through conformity, obedience and groupthink. This lesson turns to interaction itself and to the organizations people work inside, then to stereotypes, prejudice and discrimination and how the MCAT tests them with experiments.

### Goffman's Dramaturgy — Life as Staged Performance

Goffman analyzed everyday interaction with theater's vocabulary. People perform roles for audiences, and the performance is the social reality:

- **Impression management**: the continuous work of controlling how others define you — dress, setting, tone, props (the framed diploma, the white coat).
- **Front stage**: where the performance runs and the audience watches; behavior conforms to the role's script (the server's cheerful table manner).
- **Back stage**: audience excluded; the performer drops the script, rehearses, and repairs (the kitchen, where the server vents). Defined RELATIVE to an audience: the kitchen is front stage for the head chef.
- Teams perform together and keep each other's secrets; a **performance disruption** (the doctor visibly panicking) threatens the shared definition, so audiences TACTFULLY help repair it.
- **Face-work**: maintaining one's own and others' claimed social value; embarrassment marks a failed performance.`
    },
    {
      id: 'grp3-intro-2',
      type: 'text' as const,
      content: `### Emotion as Managed Labor

**Feeling rules** specify what one SHOULD feel (grief at funerals, joy at weddings); **emotional labor** is managing feelings as part of paid work — flight attendants manufacturing warmth, medical staff manufacturing calm. Chronic mismatch between felt and required emotion predicts burnout — a favorite bridge to health passages.

<!-- yield:low -->
- Hochschild, who coined "emotional labor," split it into **surface acting** (faking the outward display) and **deep acting** (inducing the required feeling itself); years of deep acting can estrange workers from their own emotional signals.
<!-- /yield -->

### Social Networks — The Architecture Between Groups

A **network** is the web of ties linking actors; its structure carries consequences no individual intends:

- **Strong ties** (close friends/family): dense, redundant — everyone knows everyone and the same information circulates.
- **Weak ties** (acquaintances): sparse BRIDGES between clusters. Granovetter's "strength of weak ties": novel information — job leads especially — flows disproportionately through weak ties, because strong-tie clusters already share what they know.
- Network position is capital: brokers who bridge otherwise separate clusters control information flow (this is social capital's plumbing, connecting to the stratification lesson).`
    },
    {
      id: 'grp3-quiz1',
      type: 'multiple-choice' as const,
      content: `**Dramaturgy, Networks & Bureaucracy** 🎯`,
      exercise: {
        questions: [
          {
            question: `A funeral director maintains solemn composure with grieving families, then jokes casually with colleagues in the preparation room, where families never enter. Goffman would describe the preparation room as:`,
            options: [`A total institution`, `The back stage`, `An out-group`, `A reference group`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Regions are defined by audience access: with families (the audience) present, the director performs the solemn front-stage role; the preparation room excludes that audience, permitting out-of-character behavior and performance maintenance. Note the relativity — if the boss visited the preparation room, it would become front stage for THAT audience. The other terms belong to different frameworks entirely.`
          },
          {
            question: `A flight attendant reports that she no longer merely fakes warmth toward difficult passengers but actively conjures sympathetic thoughts until she genuinely feels warm — yet after years of this she feels estranged from her own emotions. Hochschild would classify her technique and her risk as:`,
            options: [`Surface acting; self-estrangement and burnout`, `Impression management; role exit`, `Informational influence; deindividuation`, `Deep acting; self-estrangement and burnout`],
            correctAnswer: 3,
            yield: 'LOW',
            explanation: `Inducing the required feeling itself — rather than just arranging the outward display — is deep acting, the more thorough form of emotional labor. Hochschild's central warning is exactly the reported outcome: chronically manufacturing feelings for an employer can estrange workers from their own emotional signals and feed burnout. Surface acting is the display-only strategy she moved beyond.`
          },
          {
            question: `In job-search studies, new positions are disproportionately found through acquaintances rather than close friends. The structural explanation is that:`,
            options: [`Weak ties bridge clusters, carrying non-redundant job information`, `Acquaintances feel more obligation to help than friends do`, `Close friends actively withhold job information as competition`, `Strong ties transmit information more slowly per interaction`],
            correctAnswer: 0,
            yield: 'MEDIUM',
            explanation: `Granovetter's argument is structural, not motivational: strong-tie clusters are dense and redundant, so their information pool is shared and stale; weak ties are the bridges into other clusters where different information circulates. Friends are typically MORE willing to help — they simply know the same openings you do. Speed per interaction is not the operative variable; novelty of the reachable information is.`
          }
        ]
      }
    },
    {
      id: 'grp3-intro-3',
      type: 'text' as const,
      content: `<!-- yield:low -->
- The gaps such brokers span are called **structural holes** (Burt).
<!-- /yield -->

- Networks also transmit health behaviors, norms, and even emotions across multiple degrees of separation — the empirical base of social contagion studies.

### Formal Organizations & Weber's Bureaucracy

Modern goals are pursued through **formal organizations** — deliberately designed secondary groups (large, impersonal, goal-oriented groups, unlike intimate primary groups such as family). Weber's **ideal type** of bureaucracy (an analytic model, not praise) has five tested features:

1. **Division of labor** — specialized offices
2. **Hierarchy of authority** — each office supervised by a higher one
3. **Written rules and records** — impersonal procedures outlive persons
4. **Impersonality** — cases treated by category, not by relationship
5. **Employment by technical qualification** — credentials, careers, promotion by merit/seniority

The design goal is predictability and efficiency; authority is rational-legal (obeying the OFFICE). But the same features generate the tested pathologies:

- **Trained incapacity / goal displacement**: rules become ends in themselves ("red tape"); officials enforce procedure even when it defeats the mission.
- **The iron cage** (Weber): rationalization traps modern life in efficiency logic, draining meaning.
- **McDonaldization** (Ritzer's update): efficiency, calculability, predictability, and control through automation spreading from fast food to education and medicine, with dehumanization as the irrational result.
- **Iron law of oligarchy** (Michels): even democratic organizations drift toward rule by a small leadership elite, because day-to-day control requires delegation and expertise concentrates.

### Interaction Meets Organization

The two halves of this part are one story: bureaucracies script front-stage performances (service smiles, standardized phrases — McDonaldization of emotion), while back stages and informal networks are where the ACTUAL work-arounds, norms, and loyalties live. Studies of hospitals repeatedly find patient care coordinated as much through informal ties as through the formal hierarchy — the exam expects you to see both layers in any organizational vignette.`
    },
    {
      id: 'grp3-worked',
      type: 'text' as const,
      content: `### Worked Example — Reading a Hospital Through Both Lenses

**Problem 1.** An ethnographer in a teaching hospital notes: "At bedside, residents speak in measured, confident tones and never disagree with attendings in front of patients. In the workroom, the same residents debate diagnoses heatedly, mock the electronic chart's phrasing requirements, and rehearse how to present bad news."

- **(a)** Which region is the bedside, and which is the workroom?
- **(b)** Who performs at the bedside, and what definition of the situation do they sustain?
- **(c)** Which detail shows the workroom is more than a place to relax?

**(a) The two regions.** Bedside is the front stage, with patients as the audience. The workroom is back stage: that audience is excluded, so the script drops and repairs run openly.

**(b) A team performance.** Residents protect the attending's authority before the audience, sustaining the definition "this team is unified and certain."

**(c) The rehearsal.** Rehearsing "how to present bad news" is diagnostic: back stage is where performances are PREPARED, not merely where people relax.

**Problem 2.** The field notes continue: "The billing office rejected an urgent-scan request because the form used last year's code — staff acknowledged the scan was medically necessary but said 'the system can't process it without the right code.'"

- **(a)** Which bureaucratic pathology is this?
- **(b)** Which bureaucratic features produce it, and are they malfunctioning?
- **(c)** Is the dysfunction structural or attitudinal, and how do you know?

**(a) Goal displacement.** The rule (correct code) has displaced the goal (necessary care).

**(b) Working as designed.** Impersonal proceduralism, a written-records requirement, and hierarchy all function AS DESIGNED, yet produce an outcome everyone recognizes as irrational.

**(c) Structural.** Staff AGREED the scan was needed and still could not act; the block lay in the rule system. This is the Weberian pathology answer, not "employee laziness" — the individuals follow the system faithfully.`
    },
    {
      id: 'grp3-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: Reading a Hospital Through Both Lenses** 🎯`,
      exercise: {
        questions: [
          {
            question: `A benefits clerk denies an application because one signature sits in the wrong box, although the applicant is present, indisputably eligible, and could sign correctly on the spot. The clerk agrees it is absurd but says rules forbid on-site corrections. This scenario BEST illustrates:`,
            options: [`Charismatic authority overriding written procedure`, `The iron law of oligarchy concentrating agency power`, `Goal displacement, with rules treated as ends`, `Social loafing, withholding effort behind the rules`],
            correctAnswer: 2,
            yield: 'MEDIUM',
            explanation: `The rule (correct signatures ensure valid applications) exists to serve a goal (benefits to the eligible); enforcing it here defeats that goal while the clerk complies faithfully — the definition of goal displacement, a structural pathology of rule-governed impersonality. No elite capture (oligarchy), personal magnetism, or effort-withholding is involved; the clerk is working exactly as the system directs.`
          },
          {
            question: `A grassroots organization founded on radical internal democracy grows to 200,000 members; a decade later, a small permanent staff sets the agenda, controls information, and runs uncontested elections. Michels would say this outcome:`,
            options: [`Proves the founders secretly wanted power`, `Resulted from groupthink among ordinary members`, `Could have been avoided by stronger shared values`, `Illustrates the iron law of oligarchy`],
            correctAnswer: 3,
            yield: 'HIGH',
            explanation: `Michels's claim is structural inevitability, not hidden motive: coordinating a mass organization requires full-time delegation, which concentrates expertise, information, and agenda control in the delegates — who then entrench. Because the mechanism is organizational scale itself, ideals and values do not immunize; that is what makes the "law" iron. Member psychology such as groupthink (a cohesive group suppressing dissent to keep unanimity) is not the engine.`
          }
        ]
      }
    },
    {
      id: 'grp3-worked-2',
      type: 'text' as const,
      content: `**Problem 3.** Another note: "Nurses say the official transfer protocol takes hours, so experienced nurses call friends on other floors to arrange transfers informally; new nurses without such contacts wait for the paperwork."

- **(a)** What is doing the organization's real work here?
- **(b)** What is the stratifying consequence?
- **(c)** Does this note show a rule defeating its own goal?

**(a) Informal networks.** The formal structure (the protocol) is slow; informal ties bypass it.

**(b) Network capital.** Nurses WITHOUT network capital wait — network position converts directly into effectiveness, an inequality invisible on the organization chart.

**(c) A work-around.** No. This is informal adaptation, evidence the formal structure is inadequate, but not a rule defeating its own goal. A question asking for structural dysfunction wants the rejected scan in Problem 2 instead; the bedside scene in Problem 1 is dramaturgy, not dysfunction.

**Problem 4.** A final note: "Patients in the hospital's rare-disease clinic say they learn of new clinical trials less from family and close friends than from acquaintances made in support groups at other hospitals."

- **(a)** Which network finding does this reproduce?
- **(b)** Why does the close circle rarely supply the news?
- **(c)** What structural role do the acquaintances play?

**(a) Strength of weak ties.** Granovetter's finding, first shown for job leads, reproduced in a new setting.

**(b) Redundancy.** Family and close friends form one dense, redundant cluster: they hear what the patient hears, so they rarely hold news the patient lacks.

**(c) Bridges.** Support-group acquaintances bridge to OTHER clusters (other patients, other clinics), where unseen trial news circulates. The explanation is structural, not a matter of who cares more.`
    },
    {
      id: 'grp3-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 1

- **Front and back stage.** People perform before an audience; back stage, defined relative to it, is for rehearsal and repair.
- **Emotional labor.** Feeling rules script what to feel; chronic mismatch between felt and paid-for emotion predicts burnout.
- **Strength of weak ties.** Strong ties are dense and redundant; weak ties bridge clusters and carry novel information like job leads.
- **Bureaucracy's two layers.** Weber's features buy predictability but breed goal displacement; informal ties do much of the real work.

**Common traps**

- **Back stage as a fixed place.** A region is back stage only relative to an audience; the kitchen is front stage for the head chef.
- **Blaming the clerk.** Goal displacement is structural: staff follow the rules faithfully and the system still defeats its goal.
- **Friends help more.** Weak ties win on novel information, not willingness; close friends simply know the same openings.
- **Good values prevent oligarchy.** Michels's law is structural: scale requires delegation, so even democratic groups drift to elite rule.

<!-- yield:low -->
**Low-yield extras**

- Hochschild's split of emotional labor into surface acting (faking the display) and deep acting (inducing the feeling), with deep acting's risk of self-estrangement; Burt's term "structural holes" for the gaps network brokers span
<!-- /yield -->`
    }
  ]
};
