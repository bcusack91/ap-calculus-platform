export const govVotingElectionsPart2Data = {
  topicSlug: 'gov-voting-elections',
  sections: [
    {
      id: 'govvotin2-intro',
      type: 'text' as const,
      content: `
# 🗳️ Voting & Elections

**Part 2 of 7: Key Processes**

---

In this part you will learn:

- how a candidate becomes president
- why incumbents in Congress usually win
- how district lines shape results
- how campaign money is regulated

> 🔑 Key idea: Rules shape results. Who may vote in a primary, how a district is drawn and who may spend money all affect who wins before anyone casts a vote in November.
      `
    },
    {
      id: 'govvotin2-content',
      type: 'text' as const,
      content: `
## The Road to the White House

**1. Before the voting.** Candidates spend a year or more raising money, hiring consultants and seeking endorsements.

**2. Primaries and caucuses.** Each state holds a contest to award delegates. Iowa and New Hampshire traditionally vote early, so they get attention far beyond their size. On **Super Tuesday**, many states vote on the same day.

Democrats award delegates in proportion to the vote, but only to candidates who get at least 15 percent. Republican rules vary by state, and some give the winner everything. In a **closed primary**, only registered party members may vote, so an independent must join the party first.

**3. The conventions.** Delegates formally nominate the candidate, and the party adopts its **platform**, a statement of its positions. Today the winner is almost always known before the convention begins.
      `
    },
    {
      id: 'govvotin2-content-general',
      type: 'text' as const,
      content: `
**4. The general election.** Candidates hold debates, buy ads and organize volunteers, mostly in swing states. Election Day is the Tuesday after the first Monday in November.

**5. The Electoral College.** Electors vote in their states in December. Congress counts the votes on January 6, and the new president takes office on January 20.

Primaries weakened party leaders. Before the 1970s, leaders could choose a nominee in private. Now an outsider can appeal straight to voters, as Donald Trump did in 2016. Campaigns have become **candidate-centered**: the focus is on the person more than the party.
      `
    },
    {
      id: 'govvotin2-check-2',
      type: 'multiple-choice' as const,
      content: `**Check: the nomination**`,
      exercise: {
        questions: [
          {
            question: "In a Democratic primary, Candidate A wins 45 percent, B wins 40 percent, C wins 10 percent and D wins 5 percent. Who receives delegates?",
            options: [
              "Only A, because the winner of a primary takes every delegate",
              "All four, because delegates are divided by share of the vote",
              "Only A and B, because the others fell below 15 percent",
              "Only A, B and C, because the last-place candidate is dropped"
            ],
            correctAnswer: 2,
            explanation: "Democrats divide delegates in proportion to the vote, but a candidate must reach 15 percent. C and D fall short, so A and B split the delegates."
          }
        ]
      }
    },
    {
      id: 'govvotin2-content-2',
      type: 'text' as const,
      content: `
## Elections for Congress

All 435 House seats are up every two years. Senators serve six years, and about a third of the seats are up in each election.

### Incumbency Advantage

An **incumbent** is the person already in office. More than 90 percent of House incumbents who run usually win. This **incumbency advantage** comes from:

- name recognition and news coverage
- **casework**, or helping constituents with problems such as a lost benefit check
- easier fundraising, because donors like to back likely winners
- the **franking privilege**, which lets members send official mail without paying postage

### Drawing the Lines

After each census, House seats are divided among the states, and the states redraw their districts. Drawing lines to help one party or group is **gerrymandering**. It uses two tricks. **Packing** crowds the other side's voters into a few districts. **Cracking** spreads them so thin that they win nowhere.

The Supreme Court treats two kinds differently:

- **Racial:** in ***Shaw v. Reno* (1993)**, a required case, the Court ruled that voters may challenge a district so oddly shaped that only race can explain it, under the Equal Protection Clause. In 2026 the Court used similar reasoning in *Louisiana v. Callais* to strike down a map with a second majority-Black district.
- **Partisan:** in *Rucho v. Common Cause* (2019), the Court said that federal courts cannot decide these claims. That leaves the issue to the states and Congress.

States usually redraw once a decade, but several, including Texas and California, drew new maps before the 2026 elections.
      `
    },
    {
      id: 'govvotin2-input',
      type: 'input-boxes' as const,
      content: `**Check: districts**`,
      exercise: {
        questions: [
          {
            prompt: "A legislature puts nearly all of the other party's voters into a single district, so that party wins one seat by a landslide and loses all the rest. Which technique is this?",
            answer: "packing",
            acceptableAnswers: ["packing", "Packing", "pack"],
            hint: "The other technique spreads voters out."
          },
          {
            prompt: "A challenger loses because the sitting member is better known, has more money and has helped thousands of constituents. Name this effect: the ___ advantage.",
            answer: "incumbency",
            acceptableAnswers: ["incumbency", "Incumbency", "incumbent", "incumbency advantage"],
            hint: "It belongs to the person who already holds the office."
          }
        ]
      }
    },
    {
      id: 'govvotin2-content-3',
      type: 'text' as const,
      content: `
## Money in Campaigns

The key question is this: is spending money on politics a form of speech? The Supreme Court has mostly said yes.

**Step 1: Limits.** The **Federal Election Campaign Act** (1971, strengthened in 1974 after Watergate) required campaigns to disclose donors, limited contributions, and led to the **Federal Election Commission (FEC)**.

**Step 2: A split decision.** In *Buckley v. Valeo* (1976), the Court upheld limits on what people *give* to candidates, because large gifts can lead to corruption. It struck down limits on what candidates and independent groups *spend*, because spending spreads a message.

**Step 3: Closing a loophole.** The **Bipartisan Campaign Reform Act (BCRA)** of 2002 banned **soft money**, the unlimited donations that parties had been collecting for "party building." It also limited ads paid for by corporations and unions close to an election, and it required candidates to say, "I approve this message."

**Step 4: Outside money.** In ***Citizens United v. FEC* (2010)**, a required case, the Court ruled 5 to 4 that political spending by corporations, associations and labor unions is protected by the First Amendment, as long as it is independent of a candidate. That struck down part of BCRA.
      `
    },
    {
      id: 'govvotin2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each change to the law or case behind it.**`,
      exercise: {
        dropdowns: [
          {
            label: "Campaigns must report who gave them money: ___",
            options: ["Federal Election Campaign Act", "Buckley v. Valeo", "BCRA (2002)", "Citizens United v. FEC"]
          },
          {
            label: "National parties may no longer collect unlimited soft money: ___",
            options: ["Federal Election Campaign Act", "Buckley v. Valeo", "BCRA (2002)", "Citizens United v. FEC"]
          },
          {
            label: "A corporation may run its own independent ads about a candidate: ___",
            options: ["Federal Election Campaign Act", "Buckley v. Valeo", "BCRA (2002)", "Citizens United v. FEC"]
          }
        ],
        correctAnswers: ["Federal Election Campaign Act", "BCRA (2002)", "Citizens United v. FEC"],
        hint1: "It came first and was strengthened after Watergate.",
        hint2: "It is also known as McCain-Feingold.",
        hint3: "It is the required case on campaign finance."
      }
    },
    {
      id: 'govvotin2-check-1',
      type: 'multiple-choice' as const,
      content: `**Check: giving and spending**`,
      exercise: {
        questions: [
          {
            question: "Why did the Court in *Buckley v. Valeo* treat contributions and spending differently?",
            options: [
              "Large gifts are a form of speech, while spending is only a kind of business activity",
              "Contributions come from corporations, while spending comes only from individual voters",
              "Large gifts to a candidate can cause corruption, while spending spreads a political message",
              "Contributions are handled by the states, while spending is handled by the FEC"
            ],
            correctAnswer: 2,
            explanation: "The Court accepted limits on contributions as a way to prevent corruption or its appearance. Limits on spending restricted speech too much. *Citizens United* later built on that idea."
          }
        ]
      }
    },
    {
      id: 'govvotin2-content-4',
      type: 'text' as const,
      content: `
## Who Can Give What?

- A person may give a limited amount directly to a candidate: \\$3,500 per election for 2025 and 2026.
- A **PAC** (political action committee) collects limited donations and gives limited amounts to candidates.
- A **super PAC** may raise and spend *unlimited* amounts, but it may not give money to a candidate or plan its ads with one. Super PACs grew out of *Citizens United* and a lower court case that followed, *SpeechNow.org v. FEC*.
- Some nonprofit groups can spend on politics without naming their donors. Critics call this **dark money**.

The trend toward less regulation continues. In *NRSC v. FEC* (2026), the Court struck down limits on how much a party may spend in coordination with its own candidates.
      `
    },
    {
      id: 'govvotin2-input-2',
      type: 'input-boxes' as const,
      content: `**Check: name the group**`,
      exercise: {
        questions: [
          {
            prompt: "A group raises \\$30 million from five donors and buys ads attacking a senator. It never talks with the senator's opponent. What kind of group is it?",
            answer: "super PAC",
            acceptableAnswers: ["super PAC", "Super PAC", "superPAC", "super pacs"],
            hint: "An ordinary PAC could not accept such large donations."
          }
        ]
      }
    },
    {
      id: 'govvotin2-applied',
      type: 'multiple-choice' as const,
      content: `**Apply it: does money decide elections?**`,
      exercise: {
        questions: [
          {
            question: "In 2024 Kamala Harris's campaign raised more money than Donald Trump's, but Trump won. Which conclusion is best supported?",
            options: [
              "Money never affects elections, so limits on contributions serve no purpose at any level",
              "The candidate who raises the most money wins, except in years when an incumbent is running",
              "Money helps candidates compete, but other factors, such as views of the economy, can matter more",
              "Spending by super PACs is always more effective than spending by a candidate's own campaign"
            ],
            correctAnswer: 2,
            explanation: "One election shows that the better-funded campaign can lose. It does not show that money never matters, and it cannot prove a rule about \"always\" or \"never.\""
          }
        ]
      }
    },
    {
      id: 'govvotin2-content-5',
      type: 'text' as const,
      content: `
## Putting It Together: 2024

The 2024 race shows the whole process. President Biden won the Democratic primaries but left the race in July after a poor debate. Democratic delegates then nominated Vice President Kamala Harris. Donald Trump won the Republican nomination through the primaries.

The campaigns concentrated on seven swing states, and Trump won all seven. The final count was 312 electoral votes to 226. He won about 49.8 percent of the popular vote to Harris's 48.3 percent. Many voters told pollsters that high prices were a top concern, which is a sign of retrospective voting.
      `
    },
    {
      id: 'govvotin2-quiz',
      type: 'multiple-choice' as const,
      content: `**Check: read the results**`,
      exercise: {
        questions: [
          {
            question: "Trump won 58 percent of the electoral votes with just under 50 percent of the popular vote. What explains the difference?",
            options: [
              "Electors are divided among the candidates by their share of each state's vote",
              "Winner-take-all rules turn narrow statewide wins into all of a state's electors",
              "Most states give extra electors to the candidate who wins the popular vote",
              "The House of Representatives awarded the electors from the closest states"
            ],
            correctAnswer: 1,
            explanation: "In 48 states, winning by one vote earns every elector. Several narrow wins can produce a large electoral margin. Electors are not divided by vote share, no state gives a bonus, and the House acts only when nobody reaches 270."
          }
        ]
      }
    },
    {
      id: 'govvotin2-content-6',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Primaries choose nominees, the Electoral College chooses the president, and district lines and incumbency shape Congress. Contributions to candidates can be limited, but independent spending is protected speech.
      `
    }
  ]
}
