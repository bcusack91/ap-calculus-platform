export const govPartiesInterestGroupsPart2Data = {
  topicSlug: 'gov-parties-interest-groups',
  sections: [
    {
      id: 'govparti2-intro',
      type: 'text' as const,
      content: `
# 🤝 Political Parties & Interest Groups

**Part 2 of 7 — Key Processes**

---

| Section |
|---|
| Party organization structure (national: DNC + RNC; state parties; county parties; precinct organizations; Hill committees DCCC + DSCC + NRCC + NRSC) |
| Nomination process (invisible primary → IA caucuses + NH primary + NV + SC → Super Tuesday → remaining states → conventions → general election) |
| Interest group LOBBYING tactics (direct lobbying via congressional staff + agency officials; grassroots lobbying via member mobilization; coalition lobbying with allied groups; revolving door former officials; expert testimony; PAC contributions) |
| Interest group LITIGATION tactics (test cases + amicus briefs + class actions; ACLU + NAACP LDF + EDF + Becket Fund + ADF; Brown v. Board 1954 NAACP campaign) |
| Interest group ELECTORAL tactics (PACs + Super PACs + 501(c)(4)s + endorsements + ratings (NRA + ACU + ADA) + GOTV operations + issue ads) |

> 🔑 Key idea: This part covers how parties are organized and how interest groups pursue their goals. Parties are layered: national committees (the DNC and RNC) and the congressional campaign committees sit above state, county and precinct organizations, and national conventions formally nominate the presidential ticket and adopt a platform. Presidential nominations run from the invisible primary through the early contests, Super Tuesday and the convention. States set different primary rules: a closed primary admits only a party's registered members, a semi-closed primary also admits unaffiliated voters, and an open primary lets any registered voter choose either party's ballot. Interest groups work through three channels: lobbying (direct, grassroots, coalitions, the revolving door, expert testimony), litigation (test cases, amicus curiae briefs, class actions), and elections (PACs, super PACs, endorsements, ratings, get-out-the-vote drives and issue ads).
      `
    },
    {
      id: 'govparti2-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick check: primary types**`,
      exercise: {
        questions: [
          {
            question: "A state lets every registered voter, including voters registered with the other party, choose either party's primary ballot on election day. According to the overview, what kind of contest is this?",
            options: [
                "A closed primary election",
                "An open primary election",
                "A semi-closed primary election",
                "A caucus meeting"
            ],
            correctAnswer: 1,
            explanation: "The overview defines an OPEN primary as one in which any voter may take part. A closed primary is limited to party members, a semi-closed primary admits a party's members plus independents (not members of the other party), and a caucus is a meeting rather than a primary vote."
          }
        ]
      }
    },
    {
      id: 'govparti2-content',
      type: 'text' as const,
      content: `
## Party Organization Structure

### National Level

**DNC (Democratic National Committee)**:
- Chair elected by DNC members (as of 2025, Ken Martin)
- Roughly 450 members
- Sets convention rules + platform process + national message
- Coordinates national fundraising

**RNC (Republican National Committee)**:
- Chair elected by RNC members (as of 2025, Joe Gruters); a party's president usually picks the chair in practice
- ~168 members (3 from each state + DC + territories)
- Same functions as DNC

**HILL COMMITTEES** (recruit + fund congressional candidates):
- **DCCC** — Democratic Congressional Campaign Committee
- **DSCC** — Democratic Senatorial Campaign Committee
- **NRCC** — National Republican Congressional Committee
- **NRSC** — National Republican Senatorial Committee

### State + Local Levels

| Level | Function |
|---|---|
| **STATE PARTIES** | Run state operations + state conventions + state primary admin + governor + statewide candidates |
| **COUNTY PARTIES** | Local races + GOTV + voter registration + county officers |
| **PRECINCT** | Smallest unit; precinct captains organize neighborhood |

### National Conventions

- **Held every 4 years** in election year
- **Formally NOMINATE** presidential candidate (largely ceremonial in modern era; nominee usually clear from primaries)
- **Adopt PLATFORM** reflecting winning faction's priorities
- **VICE PRESIDENTIAL NOMINEE** confirmed (2024: J.D. Vance at the Republican convention, Tim Walz at the Democratic convention)
- **2024 LOCATIONS**: Republicans in Milwaukee (July 15-18); Democrats in Chicago (Aug 19-22)
      `
    },
    {
      id: 'govparti2-content-2',
      type: 'text' as const,
      content: `
## Nomination Process

### Modern Presidential Nomination

\`\`\`
Year before  →  Year of election
─────────────────────────────────────────────
Invisible    →  IA → NH → NV → SC → Super → Remaining → Convention → General
Primary         (early states)    Tuesday   states                   election
                                  (~12-15)
\`\`\`

### Invisible Primary (1+ year before)

- Candidate FUNDRAISING competition
- Candidate ENDORSEMENT competition (Senators + Governors + interest groups)
- MEDIA COVERAGE shapes perceptions
- POLLING leaders → "horse race" coverage
- THE PARTY DECIDES (Cohen + Karol + Noel + Zaller 2008) — argued elites still control nominations through endorsements + signaling

### Early States

- **IA CAUCUSES** and the **NH PRIMARY** traditionally come first, then **NV** and **SC**
- **EACH PARTY SETS ITS ORDER**: in 2024 Republicans began in Iowa; the Democrats' official calendar began in South Carolina
- **PURPOSE**: momentum + expectations + media coverage

### Super Tuesday

- ~12-15 states vote on first Tuesday in March
- ~1/3 of pledged delegates
- Effectively DECIDES race in most cycles

### Convention

- **Major roles**: nominate candidate + adopt platform + announce VP + showcase party
- **PLATFORMS** reflect winning faction's preferences

### Primary Types

States set their own primary rules, and they change often. The examples below follow NCSL's state-by-state list as of 2026; each state appears only once.

| Type | Who may vote | Examples (as of 2026) |
|---|---|---|
| **CLOSED** | Only voters registered with that party | Delaware, Florida, Kentucky, New York, Pennsylvania |
| **SEMI-CLOSED** | Party members plus unaffiliated voters (not members of the other party) | Arizona, Colorado, Massachusetts, New Hampshire, North Carolina |
| **OPEN** | Any registered voter, who picks one party's ballot on election day | Alabama, Georgia, Michigan, Texas, Wisconsin |
| **TOP-TWO** | All candidates on one ballot; the top two advance regardless of party | California, Washington |
| **CAUCUS** | Party members meet in person to choose delegates | Used by some state parties for presidential delegates, for example the Iowa Republicans |

The older **blanket primary** (voters mix parties office by office) was struck down in *California Democratic Party v. Jones* (2000).
      `
    },
    {
      id: 'govparti2-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check** 🎯`,
      exercise: {
        questions: [
          {
            question: "According to the CED, how has the role of political parties in nominating candidates changed?",
            options: [
              "It has weakened as campaigns now center on individual nominees who can bypass party leaders",
              "It has grown, since party bosses now pick all nominees at closed conventions",
              "It is unchanged, since the Constitution assigns nominations to the parties",
              "It has ended, since federal law now lets the FEC choose each party's nominee for the general election",
            ],
            correctAnswer: 0,
            explanation: 'EK 5.4.A.1: parties have adapted to CANDIDATE-CENTERED campaigns, in which the public focus is on the candidate rather than the party, and the role of parties in nominating candidates has been WEAKENED — primaries let voters choose nominees and candidates raise their own money and build their own media. Party leaders still try to influence nominations through endorsements, but they no longer pick nominees at closed conventions; the Constitution says nothing about nominations; and the FEC enforces campaign finance law rather than choosing nominees.'
          }
        ]
      }
    },
    {
      id: 'govparti2-input',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "FIRST STATE in modern presidential nomination cycle — IOWA holds CAUCUSES; SECOND state holds PRIMARY:",
            answer: 'New Hampshire',
            acceptableAnswers: ['New Hampshire', 'NH', 'new hampshire', 'NEW HAMPSHIRE', 'N.H.', 'N.H'],
            hint: 'NEW HAMPSHIRE — second state in modern presidential nomination cycle; holds first PRIMARY (Iowa first overall but uses caucuses); ~1 week after Iowa caucuses; New Hampshire law requires it to hold first primary in nation; Bill Clinton 1992 "Comeback Kid" speech in NH despite second-place finish; Bernie Sanders 2016 NH win; New Hampshire results often signal momentum for early March Super Tuesday + remaining primary states; IA + NH + NV + SC are early states; Super Tuesday follows in March.'
          }
        ]
      }
    },
    {
      id: 'govparti2-content-3',
      type: 'text' as const,
      content: `
## Interest Group Lobbying Tactics

### Direct Lobbying

- **CAPITOL HILL** lobbying (members + congressional staff + committee staff)
- **AGENCY OFFICIALS** (regulatory agency lobbying)
- **WHITE HOUSE** lobbying (esp. for executive orders + appointments)
- **STATISTICS** — ~13,000 registered federal lobbyists per OpenSecrets; ~\\$4.4B 2024 federal lobbying spending
- **TOP SPENDERS** — US Chamber of Commerce + National Association of Realtors + Pharmaceutical Research + American Hospital Assn + Blue Cross/Blue Shield
- **RELATIONSHIPS** — long-term connections build influence; many former staffers become lobbyists

### Grassroots Lobbying

- **MEMBER MOBILIZATION** — emails + calls + town halls
- **CALL/EMAIL CAMPAIGNS** to congressional offices
- **TOWN HALL ATTENDANCE** to pressure members
- **"ASTROTURFING"** — fake grassroots created by professional consultants

### Coalition Lobbying

- **ALLIED GROUPS** working together
- **KOCH NETWORK** + Heritage Action + AFP coordinate conservative lobbying
- **AFL-CIO** + SEIU + UAW coordinate labor
- **BIPARTISAN COALITIONS** — sometimes natural cross-ideological allies

### Revolving Door

- **FORMER OFFICIALS** become lobbyists
- **STATISTICS** — about half of departing senators and four in ten House members in a 2005 study + various agency officials
- **NORMS** — usually 1-year cooling off period required by law (rarely enforced; many work-arounds)
- **CONTROVERSY** — provides industries with insider access; reduces public trust

### Expert Testimony + Model Legislation

- **TESTIMONY** before congressional committees + agencies
- **DRAFT LEGISLATION** for member offices
- **ALEC** (American Legislative Exchange Council) — provides MODEL BILLS to state legislators
- **THINK TANKS** — Brookings + AEI + Heritage + CAP provide expertise + research

### PAC Contributions

- **CAMPAIGN DONATIONS** to candidates
- **TIES** between donations + committee assignments
- **LIMITS** — ~\\$5K per election from PACs to candidates
      `
    },
    {
      id: 'govparti2-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Approximate NUMBER of REGISTERED FEDERAL LOBBYISTS per OpenSecrets (rounded to nearest thousand).",
            answer: '13000',
            acceptableAnswers: ['13000', '13,000', '13 thousand', 'thirteen thousand'],
            hint: '~13,000 REGISTERED FEDERAL LOBBYISTS per OpenSecrets data (2024); ~\\$4.4B 2024 federal lobbying spending; only registered lobbyists counted; many more "advocates" + "consultants" + "strategists" do similar work without registration; revolving door (about half of departing senators and four in ten House members in a 2005 study + various agency officials become lobbyists); top spenders include US Chamber of Commerce + National Association of Realtors + Pharmaceutical Research and Manufacturers of America + American Hospital Association + Blue Cross/Blue Shield Association.'
          }
        ]
      }
    },
    {
      id: 'govparti2-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each LOBBYING TACTIC to its DESCRIPTION + EXAMPLE.**`,
      exercise: {
        dropdowns: [
          {
            label: "DIRECT LOBBYING — _______:",
            options: ['Capitol Hill + agency + White House lobbying; ~13,000 registered federal lobbyists; ~\\$4.4B 2024 spending; top spenders Chamber + Realtors + PhRMA + AHA', 'Member mobilization + emails/calls/town halls; "astroturfing" fake grassroots created by professional consultants', 'Allied groups working together; Koch network + Heritage Action coordinate conservative; AFL-CIO + SEIU + UAW coordinate labor', 'Former officials become lobbyists; about half of departing senators and four in ten House members in a 2005 study + various agency officials; usually 1-year cooling off (rarely enforced)', 'ALEC (American Legislative Exchange Council) provides MODEL BILLS to state legislators; think tanks Brookings + AEI + Heritage + CAP provide research']
          },
          {
            label: "GRASSROOTS LOBBYING — _______:",
            options: ['Capitol Hill + agency + White House lobbying; ~13,000 registered federal lobbyists; ~\\$4.4B 2024 spending; top spenders Chamber + Realtors + PhRMA + AHA', 'Member mobilization + emails/calls/town halls; "astroturfing" fake grassroots created by professional consultants', 'Allied groups working together; Koch network + Heritage Action coordinate conservative; AFL-CIO + SEIU + UAW coordinate labor', 'Former officials become lobbyists; about half of departing senators and four in ten House members in a 2005 study + various agency officials; usually 1-year cooling off (rarely enforced)', 'ALEC (American Legislative Exchange Council) provides MODEL BILLS to state legislators; think tanks Brookings + AEI + Heritage + CAP provide research']
          },
          {
            label: "REVOLVING DOOR — _______:",
            options: ['Capitol Hill + agency + White House lobbying; ~13,000 registered federal lobbyists; ~\\$4.4B 2024 spending; top spenders Chamber + Realtors + PhRMA + AHA', 'Member mobilization + emails/calls/town halls; "astroturfing" fake grassroots created by professional consultants', 'Allied groups working together; Koch network + Heritage Action coordinate conservative; AFL-CIO + SEIU + UAW coordinate labor', 'Former officials become lobbyists; about half of departing senators and four in ten House members in a 2005 study + various agency officials; usually 1-year cooling off (rarely enforced)', 'ALEC (American Legislative Exchange Council) provides MODEL BILLS to state legislators; think tanks Brookings + AEI + Heritage + CAP provide research']
          }
        ],
        correctAnswers: ['Capitol Hill + agency + White House lobbying; ~13,000 registered federal lobbyists; ~\\$4.4B 2024 spending; top spenders Chamber + Realtors + PhRMA + AHA', 'Member mobilization + emails/calls/town halls; "astroturfing" fake grassroots created by professional consultants', 'Former officials become lobbyists; about half of departing senators and four in ten House members in a 2005 study + various agency officials; usually 1-year cooling off (rarely enforced)'],
        hint1: 'DIRECT LOBBYING — Capitol Hill (members + congressional staff + committee staff); agency officials (regulatory agency lobbying); White House lobbying (esp. for executive orders + appointments); ~13,000 registered federal lobbyists per OpenSecrets; ~\\$4.4B 2024 federal lobbying spending; TOP SPENDERS — US Chamber of Commerce + National Association of Realtors + Pharmaceutical Research and Manufacturers of America + American Hospital Association + Blue Cross/Blue Shield Association; relationships build long-term influence.',
        hint2: 'GRASSROOTS LOBBYING — member mobilization + email/call campaigns to congressional offices + town hall attendance to pressure members; "ASTROTURFING" — fake grassroots created by professional consultants (term coined by Lloyd Bentsen TX 1985); creates appearance of organic citizen support when actually manufactured by paid operations; AARP + NRA + Sierra Club exemplify legitimate grassroots; some controversies over astroturf campaigns funded by industry groups.',
        hint3: 'REVOLVING DOOR — former officials become lobbyists; about half of departing senators and four in ten House members in a 2005 study + various agency officials transition; provides industries with INSIDER ACCESS + connections + understanding of process; usually 1-year cooling off period required by law (rarely enforced; many work-arounds via "consulting" instead of direct lobbying); reduces public trust in democratic institutions; controversy over agency officials moving to industries they regulated.'
      }
    },
    {
      id: 'govparti2-content-4',
      type: 'text' as const,
      content: `
## Interest Group Litigation Tactics

### Test Cases

- **NAACP** strategy in 1940s-50s — chose Brown v. Board case carefully (Linda Brown case in Kansas + others)
- **CHOSE SYMPATHETIC PLAINTIFFS** + favorable jurisdictions
- **DECADES OF LITIGATION** to overturn Plessy v. Ferguson 1896

### Amicus Briefs

- **"FRIEND OF COURT"** briefs from groups other than parties
- **SCOTUS CASES** routinely have 30+ amicus briefs
- **PROVIDES** additional perspectives + expertise + political signal
- **AMICUS COALITIONS** — businesses + states + foreign governments + civil rights groups

### Class Actions

- **REPRESENTATIVE PLAINTIFF** sues on behalf of similarly situated
- **ENABLES** widespread harm to be addressed (small individual claims aggregated)
- **EXAMPLES** — civil rights + securities fraud + product liability + employment discrimination

### Major Litigation Groups

| Issue | Major Litigation Groups |
|---|---|
| **CIVIL RIGHTS** | ACLU + NAACP Legal Defense Fund + ADL + Lawyers' Committee |
| **RELIGIOUS LIBERTY** | Becket Fund + ADF (Alliance Defending Freedom) |
| **LGBTQ RIGHTS** | Lambda Legal + ACLU + GLAD |
| **ENVIRONMENTAL** | EDF (Environmental Defense Fund) + NRDC + Earthjustice |
| **CONSERVATIVE/PROPERTY** | Pacific Legal Foundation + Mountain States Legal Foundation |
| **WOMEN'S RIGHTS** | NWLC (National Women's Law Center) + Center for Reproductive Rights |

### Landmark Litigation Examples

- **BROWN v. BOARD (1954)** — NAACP campaign over decades
- **ROE v. WADE (1973)**: brought by attorneys Sarah Weddington and Linda Coffee, with amicus support from reproductive-rights groups
- **DOBBS v. JACKSON (2022)**: ADF and allied groups backed Mississippi's law; the Court overruled Roe
- **OBERGEFELL v. HODGES (2015)** — Lambda Legal + ACLU + others
- **DC v. HELLER (2008)** — Cato Institute supported case + NRA
- **CITIZENS UNITED v. FEC (2010)** — Citizens United (conservative group) brought case
      `
    },
    {
      id: 'govparti2-input-3',
      type: 'input-boxes' as const,
      content: `**Sprint quiz**`,
      exercise: {
        questions: [
          {
            prompt: "Written brief an interest group files as a 'friend of the court' to give justices additional information (EK 5.6.A.1): ___ brief.",
            answer: 'amicus curiae',
            acceptableAnswers: ['amicus curiae', 'amicus', 'Amicus curiae', 'Amicus', 'amicus curiae brief', 'amicus brief'],
            hint: 'Latin for "friend of the court"; dozens are filed in major Supreme Court cases.'
          }
        ]
      }
    },
    {
      id: 'govparti2-content-5',
      type: 'text' as const,
      content: `
## Interest Group Electoral Tactics

### PACs (Political Action Committees)

- **TRADITIONAL PACs** — limited contributions ~\\$5K per election to candidates
- **LEADERSHIP PACs** — created by members of Congress to support other candidates + build influence
- **CORPORATE/UNION PACs** — formed by associations to make political contributions
- **NUMBER** — thousands of registered PACs

### Super PACs

- **CREATED** by SpeechNow v. FEC (2010 DC Circuit) following Citizens United v. FEC (2010)
- **UNLIMITED** contributions from individuals + corporations + unions
- **INDEPENDENT EXPENDITURES** only (cannot coordinate with candidate campaigns)
- **MAJOR EXAMPLES**: American Bridge 21st Century (D); American Crossroads (R); Senate Majority PAC (D); Senate Leadership Fund (R); Future Forward (D); MAGA Inc. (R); America PAC (R; funded mainly by Elon Musk in 2024)

### 501(c)(4) Dark Money Groups

- **TAX-EXEMPT "social welfare"** organizations
- **SPEND ON POLITICS** without disclosing donors
- **EXAMPLES** — Crossroads GPS (Karl Rove); Center for American Progress (D-aligned); Americans for Prosperity (Koch); One Nation (Mitch McConnell-aligned)

### Endorsements + Ratings

- **NRA** — A-F grading scale; influences GOP primaries
- **ACU** (American Conservative Union) — conservative ratings (CPAC organizers)
- **ADA** (Americans for Democratic Action) — liberal ratings
- **LCV** (League of Conservation Voters) — environmental ratings
- **NEA + AFT** — teacher endorsements
- **CHAMBER** — business ratings

### GOTV Operations

- **MOBILIZE** favorable voters
- **DOOR-KNOCKING** + phone banking + texting + digital
- **COORDINATE** with campaigns + parties

### Issue Ads

- **ADVOCATE POSITION** without explicit candidate endorsement (formal "express advocacy")
- **ELECTIONEERING COMMUNICATIONS** restricted by BCRA 2002; struck by Wisconsin Right to Life 2007 + Citizens United 2010

### Examples from the 2024 Cycle

- **AIPAC's United Democracy Project** (pro-Israel super PAC): spent heavily in Democratic House primaries; two incumbents it opposed lost
- **AFL-CIO**: endorsed and campaigned for mostly Democratic candidates
- **Chamber of Commerce**: business ratings + ads, mostly for Republican candidates
- **NRA**: gun-rights endorsements, mostly for Republican candidates; spending below its past peaks
- **AARP**: voter guides + issue advocacy; does not endorse candidates
- **Sierra Club**: environmental endorsements + GOTV, mostly for Democratic candidates
- **America PAC**: Elon Musk gave roughly \\$240M to back Trump's campaign
      `
    },
    {
      id: 'govparti2-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice**`,
      exercise: {
        questions: [
          {
            question: "An AP FRQ asks students to ANALYZE the IMPACT of CITIZENS UNITED v. FEC (2010) + SPEECHNOW v. FEC (2010) on INTEREST GROUP ELECTORAL ACTIVITY. Which response BEST CAPTURES the COMPREHENSIVE TRANSFORMATION of campaign finance + INTEREST GROUP INFLUENCE?",
            options: [
              "It explains that Citizens United freed corporate and union independent spending and SpeechNow allowed unlimited super PAC donations, shifting influence toward outside groups.",
              "It explains that Citizens United banned corporate independent spending and SpeechNow capped super PAC donations, shrinking the role of outside interest groups in federal races.",
              "It claims both rulings concerned only party conventions, so interest group electoral activity has stayed the same as it was under FECA.",
              "It lists super PACs by name and total spending in recent cycles but never explains the rulings or how they changed interest group influence.",
            ],
            correctAnswer: 0,
            explanation: "Citizens United v. FEC (2010) held that corporations and unions have a First Amendment right to make independent expenditures, striking the BCRA ban on their election ads (direct corporate contributions to candidates are still banned). Weeks later, SpeechNow.org v. FEC applied the same logic to let independent-expenditure-only committees, super PACs, accept unlimited contributions. Together they shifted money and influence toward outside groups that may not coordinate with campaigns, while 501(c)(4) groups can spend without naming donors. The option saying the rulings banned or capped this spending reverses both holdings; neither ruling concerned party conventions; and listing super PACs without explaining the rulings or their effects does not answer the prompt."
          }
        ]
      }
    },
    {
      id: 'govparti2-content-6',
      type: 'text' as const,
      content: `
> 🔑 Key takeaway: Party organization is decentralized: national committees coordinate money and message, but state and local parties do much of the work, and voters, not party leaders, now choose most nominees in primaries and caucuses. The rules matter, because who may vote in a primary (closed, semi-closed or open) shapes which candidates win. Interest groups pick the venue where they have the best chance. Groups with money and access lobby Congress and agencies directly; groups with many members mobilize them at the grassroots; groups that lose in the elected branches go to court, as the NAACP did in the long campaign that led to Brown v. Board of Education (1954). In elections, PACs give limited contributions to candidates, while super PACs, which followed Citizens United v. FEC and SpeechNow.org v. FEC (2010), may raise and spend unlimited sums as long as they do not coordinate with campaigns.
      `
    }
  ]
}
