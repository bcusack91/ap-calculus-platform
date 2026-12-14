# Cards + card checks: act-english-agreement-act

## Cards (16, all concept), lesson order
1. The choices are one verb in different forms, such as 'is / are / was / have been'. What is being tested, and what do you do first? (concept)
2. 'The box of old maps in the closets ___ heavy.' Which words do you cross out to find the subject? (concept)
3. 'The mayor, along with two aides, ___ at the opening.' Does 'along with' make the subject plural? (concept)
4. 'There ___ several reasons' and 'Beside the dock ___ two warehouses': where is the subject in each? (concept)
5. 'The size of the crowd and the noise it made ___ a surprise.' Singular or plural verb? (concept)
6. 'Either the two assistants or the professor ___ the room each morning.' Which subject does the verb match? (concept)
7. 'The jury ___ reached ___ verdict.' Which verb and which pronoun does a collective noun take? (concept)
8. Which indefinite pronouns are always singular on the ACT, and which are always plural? (concept)
9. 'Neither of the bridges ___ open' and 'Neither the bridge nor the roads ___ open': which verb goes in each? (concept)
10. 'The museum, which holds nine thousand paintings, will close ___ east wing.' How do you pick the pronoun? (concept)
11. The bracket holds a pronoun and its verb, and the choices are 'it use / they uses / it uses / they use'. How do you choose? (concept)
12. 'When Priya called her aunt, she was at work.' What is wrong with 'she', and what is the fix? (concept)
13. 'When hikers reach the summit, you can see three states.' Which pronoun belongs, and how do you tell? (concept)
14. 'The coach asked Dario and I to carry the nets.' What test picks the right pronoun? (concept)
15. 'between you and I' and 'Send it to Jo or myself': what is wrong with each? (concept)
16. The choices include 'who' and 'whom'. Which words in the sentence decide between them? (concept)

Sections covered: eag1-between (1-3), eag1-order (4-6), eag2-special (7-9), eag2-pronoun (7, 10-11), eag3-clear (12-13), eag3-case (14-16).

## Check questions
48 in total: 16 first checks plus 32 variants (2 per concept card). Bracket + NO CHANGE format used at most once per card; NO CHANGE is the key twice (cards 6 and 8 variants).

## Validators (final lines)
- `validate.ts act-english-agreement-act`: `16 checks for 16 cards | key positions 4/4/4/4` / `OK` (no warns)
- `validate-variants.ts act-english-agreement-act.p1`: `32 further questions for 16 of 16 cards (calc 0, concept 16) | key positions 8/8/8/8` / `OK` (no warns)
- Context included the lesson practice and entrance questions (58 existing questions).

## Unsure
- Card 12, first check: "Ines mailed her grandmother a scarf, and a week later [she] wrote back" keys "her grandmother". Context (the one who writes back is the recipient) arguably makes "she" clear; the item follows the lesson's rule that two named people make the pronoun ambiguous, as the exit pool's Rosa/Inez item does.
- Card 7, variant 2: "The Okafor family is selling its farm" depends on the ACT's collective-noun-is-singular rule (British usage would allow "are ... their").
- Some explanations use "he/she/him" for pronoun-case substitution (as the lesson does); "they/them" would muddy the singular/plural point.
- First-check question texts must be unique across the file: three "Which version of the sentence is correct?" items failed as duplicates, so each now names its subject ("...about an orchestra...").
