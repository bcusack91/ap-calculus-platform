export const mcatSocioGroupsPart1Data = {
  topicSlug: 'mcat-sociology-groups-interaction-mcat',
  sections: [
    {
      id: 'grp1-intro',
      type: 'text' as const,
      content: `# Groups, Roles & Social Influence

**Part 1 of 2 — Statuses, Roles & the Anatomy of Groups**

### Status — Your Address in Social Space

A **status** is a recognized social position; a person holds many at once (a **status set**: daughter, physician, coach, tenant).

- **Ascribed status**: assigned without choice — birth-order, inherited class origin, age, typically race and sex as socially classified.
- **Achieved status**: earned or chosen — physician, spouse, felon (achieved does not mean admirable; it means attained through action).
- **Master status**: the status that dominates how others see you and how you see yourself, overriding the rest — "the doctor" at every dinner party, or a stigmatized label like "ex-convict." A master status can be ascribed or achieved, and (per the deviance material in Part 3 of the culture lesson) labels fight to become one.

### Roles — The Behavior a Status Rents

A **role** is the bundle of expected behaviors attached to a status; one status carries several audiences' expectations at once (a **role set**: the professor's role toward students, colleagues, deans). Failure modes are the tested content:

| Term | Definition | Example |
|------|-----------|---------|
| **Role conflict** | Incompatible expectations from TWO OR MORE different statuses | Physician-parent paged to the ER during her child's recital |
| **Role strain** | Incompatible expectations WITHIN ONE status | A professor expected to grade rigorously and be nurturing to the same students |
| **Role exit** | Disengaging from a central role and rebuilding identity | Retiring athlete, ex-nun; typically involves doubt → seeking alternatives → departure → building an "ex" identity |

Mnemonic discipline: count the statuses. Two statuses colliding = conflict; one status pulling against itself = strain.`
    },
    {
      id: 'grp1-intro-2',
      type: 'text' as const,
      content: `### Groups — More Than People in Proximity

A **group** is people who interact and share identity. A crowd at a bus stop is an **aggregate**; people sharing a trait without interacting (all left-handers) are a **category**. Only groups have norms, roles, and boundaries.

- **Primary group** (Cooley): small, intimate, enduring, valued for its own sake — family, close friends. The self is built here.
- **Secondary group**: larger, impersonal, goal-oriented, often temporary — a project team, a lecture section. Modern life is the migration of functions from primary to secondary groups.
- **In-group/out-group**: the group one identifies with vs. the contrast group; in-group loyalty plus out-group derogation appears with astonishingly minimal provocation (mere symbolic distinctions suffice — the minimal group findings).
- **Reference group**: the group one uses as a standard for self-evaluation — which need not be a group one BELONGS to (premeds judging themselves against physicians). Reference groups drive relative deprivation: satisfaction depends on the comparison standard, not absolute conditions.

### Size Changes Everything — Simmel's Arithmetic

- **Dyad** (2): most intimate and most fragile — one departure destroys it; every member holds veto power.
- **Triad** (3): first group that survives a defection; enables coalitions (two against one), mediation, and majority pressure. Adding the THIRD member changes the group's nature more than any later addition.
- As size grows: stability and capacity rise; intimacy, individual contribution, and accountability fall — the doorway to social loafing (Part 2) and to formal organizations (the *Social Interaction, Organizations & Discrimination* lesson).`
    },
    {
      id: 'grp1-quiz1',
      type: 'multiple-choice' as const,
      content: `**Statuses, Roles & Groups** 🎯`,
      exercise: {
        questions: [
          {
            question: `A medical student is expected by the same attending to ask questions freely AND to never slow down rounds. The tension she feels is best labeled:`,
            options: [`Role conflict, since the expectations come from two statuses`, `Role exit, since she is disengaging from the student role`, `Role strain, since both expectations come from one status`, `Status inconsistency, since her rank and duties do not match`],
            correctAnswer: 2,
            yield: 'ULTRA_HIGH',
            explanation: `Both expectations attach to ONE status: medical student on rounds. Strain is intra-status tension; conflict requires expectations from two DIFFERENT statuses (e.g., student vs. parent). The presence of "two expectations" alone never settles the question — count the statuses issuing them, which is the discrimination the exam is testing. Nothing indicates she is leaving the role (role exit), and status inconsistency concerns mismatched ranks across statuses, not clashing expectations within one.`
          },
          {
            question: `"Convicted felon" often overrides a person's other statuses in hiring, housing, and everyday interaction, despite being attained through the person's own actions. This status is best described as:`,
            options: [`An achieved status functioning as a master status`, `An ascribed status functioning as a reference group`, `A role set`, `A primary group shared with other felons`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `Achieved means attained through action — including disvalued attainments like felon — while master status describes its FUNCTION: dominating others' perceptions and organizing the person's social existence. The pairing shows the two classifications are independent axes. A reference group is a comparison standard, a role set is one status's bundle of role relationships, and a primary group is a small intimate circle, not a classification of a status.`
          },
          {
            question: `Commuters waiting at the same bus stop every morning without interacting or sharing identity constitute a(n) ______, whereas all licensed pilots in a country — sharing a trait but never assembling — constitute a(n) ______.`,
            options: [`primary group; secondary group`, `category; aggregate`, `in-group; out-group`, `aggregate; category`],
            correctAnswer: 3,
            yield: 'MEDIUM',
            explanation: `An aggregate is people physically together without interaction or shared identity (the bus stop); a category is people sharing an attribute without gathering at all (all pilots). Neither is a group — groups require interaction plus shared identity. The reversed pairing (category; aggregate) is the standard trap.`
          }
        ]
      }
    },
    {
      id: 'grp1-worked',
      type: 'text' as const,
      content: `### Worked Example — Diagnosing Role Trouble in a Clinical Vignette

**Problem 1.** A qualitative study interviews ICU nurses. Nurse 1: "The unit protocol says I advocate for the family's wishes, but it also says I follow the attending's orders. Last week those pointed in opposite directions for the same patient."

- **(a)** How many statuses issue the clashing expectations?
- **(b)** Is this role strain or role conflict?
- **(c)** Does the family-advocacy duty give her a second status?

**(a) Count the statuses.** ONE: ICU nurse for this patient. The incompatible expectations — advocate vs. order-follower — both belong to that single status's role set.

**(b) Role strain.** With one status from (a), incompatible expectations within it are role strain. One status pulling against itself = strain.

**(c) No second status.** The family-advocacy duty is part of the NURSING role, not a family status of her own. The exam's favorite distractor here is "role conflict," which requires a second status.

**Problem 2.** Nurse 2 in the same study: "My shift ran three hours over during a code, and I missed my son's championship game. My family says 'you're always a nurse first.' They're not wrong, and it's tearing at me."

- **(a)** Which statuses are making demands on her?
- **(b)** Is this role strain or role conflict?
- **(c)** What does "you're always a nurse first" suggest her job is becoming?

**(a) Two statuses.** Nurse and parent: the code and the championship game issue simultaneous, incompatible demands.

**(b) Role conflict.** With two statuses from (a) colliding, this is role conflict, not strain.

**(c) A master status.** The diagnostic sentence "you're always a nurse first" shows her occupational status beginning to operate as a **master status** within her own family, coloring how others frame every other position she holds.`
    },
    {
      id: 'grp1-quiz1-2',
      type: 'multiple-choice' as const,
      content: `**Quick check: Worked Example: Diagnosing Role Trouble in a Clinical Vignette** 🎯`,
      exercise: {
        questions: [
          {
            question: `A hospital's second-year residents evaluate their own competence not against classmates or attendings, but against the idealized standards of a famous surgical program none of them attends. That program is functioning as their:`,
            options: [`Secondary group`, `Reference group`, `Out-group`, `Formal organization`],
            correctAnswer: 1,
            yield: 'HIGH',
            explanation: `Reference groups are the standards against which people measure themselves, and membership is not required — aspiration is enough. This is also why reference-group choice drives relative deprivation: the residents may feel inadequate despite objectively strong performance because the comparison bar is elite. An out-group would be defined by contrast and distancing, not emulation, and a secondary group or formal organization requires actual membership, which the residents lack.`
          },
          {
            question: `Simmel argued that adding a third member to a dyad transforms the group more fundamentally than any subsequent addition because the triad is the first group in which:`,
            options: [`Coalitions and mediation become possible`, `Intimacy and mutual dependence reach their peak`, `Formal bureaucratic rules become necessary`, `Social loafing disappears as roles specialize`],
            correctAnswer: 0,
            yield: 'HIGH',
            explanation: `The dyad's defining fragility is that either member's exit ends it, and no alliance structure can exist between two people. The third member introduces two-against-one coalitions, a potential mediator role, and group survival beyond any individual — qualitative changes in kind. Intimacy is highest in the dyad and declines with size; bureaucracy and loafing belong to much larger scales.`
          }
        ]
      }
    },
    {
      id: 'grp1-worked-2',
      type: 'text' as const,
      content: `**Problem 3.** Nurse 3: "After twenty years I'm leaving the ICU for good. I keep noticing I don't know who I am when someone asks what I do. I've started introducing myself as 'a former ICU nurse' — like the old job is still doing the talking."

- **(a)** Which role process is she going through?
- **(b)** Which of its documented stages does her account show?
- **(c)** What separates this from a mere job change?

**(a) Role exit.** She is disengaging from a central role and rebuilding her identity.

**(b) The stages.** Departure ("leaving for good") and building the "ex" identity ("a former ICU nurse" as self-introduction). "I don't know who I am" is the identity vacuum after exit; the doubt and seeking-alternatives stages are not shown in this excerpt.

**(c) A central role.** Role exit is identity reconstruction after leaving a CENTRAL role; twenty years and "I don't know who I am" show this one was. Expect a question that makes you distinguish it from mere job change.

**Problem 4.** The study also notes that ICU nurses call their unit "family," socialize exclusively together, and speak of "floor nurses" with mild disdain. New nurses model themselves on senior ICU staff before earning the role.

- **(a)** What kind of group is the unit functioning as, and why is that unusual?
- **(b)** What are the "floor nurses" to the ICU nurses?
- **(c)** What are the senior staff to the new nurses, and what is the modeling called?

**(a) A primary group.** Intimate and valued in itself — unusual for a workplace, which is normally a secondary group.

**(b) An out-group.** The "floor nurses" are the contrast group the ICU nurses distance themselves from.

**(c) Reference group.** Senior staff are the new nurses' **reference group**, and modeling a role before earning it is anticipatory socialization. Four vocabulary systems meeting in one setting is precisely how the MCAT writes its hardest discrete questions.`
    },
    {
      id: 'grp1-summary',
      type: 'text' as const,
      content: `### Key Takeaways — Part 1

- **Statuses and master status.** Statuses are ascribed or achieved; a master status overrides the rest and can be either kind.
- **Strain, conflict, exit.** Strain is tension within one status, conflict a clash between two; exit rebuilds the self after a central role.
- **Primary, secondary, reference.** Primary groups build the self, secondary groups run modern life; reference groups set the bar.
- **Simmel's size rule.** Dyads are intimate but fragile; a third member brings coalitions and mediation, trading intimacy for stability.

**Common traps**

- **Counting expectations.** Two clashing expectations do not make conflict; count the statuses issuing them — one status is strain.
- **Achieved means admirable.** Achieved only means attained through action; felon and ex-convict are achieved statuses too.
- **Reference means membership.** A reference group is a comparison standard; people measure themselves against groups they never join.
- **Any cluster is a group.** A bus-stop crowd is an aggregate and all pilots a category; neither has interaction plus shared identity.`
    }
  ]
};
