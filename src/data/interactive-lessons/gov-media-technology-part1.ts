export const govMediaTechnologyPart1Data = {
  topicSlug: 'gov-media-technology',
  sections: [
    {
      id: 'govmedia1-intro',
      type: 'text' as const,
      content: `
# 📱 Media, Technology & Politics

**Part 1 of 7: Core Concepts**

---

| Section |
|---|
| The media as a linkage institution |
| Three jobs: gatekeeper, watchdog, agenda setter |
| Who owns the news |
| Freedom of the press and its limits |

> 🔑 Key idea: Most people never meet the President or read a bill. What they know about government comes through the media. That gives the media real influence over which issues people care about.
      `
    },
    {
      id: 'govmedia1-content',
      type: 'text' as const,
      content: `
## The Media as a Linkage Institution

A **linkage institution** is a channel that connects people to their government. There are four: political parties, interest groups, elections and the media.

The media link in both directions. They tell citizens what officials are doing, and they show officials what citizens think. Today "the media" includes newspapers, television, radio, websites, podcasts and social media.

## Three Jobs

**Gatekeeper.** Thousands of things happen every day, and only a few become news. Editors decide which stories run. If a city budget fight leads the broadcast and a new election law is never mentioned, a gatekeeper made that choice. On social media, computer programs called algorithms now do some of the choosing.

**Watchdog.** Reporters dig up what officials want to hide. This is **investigative journalism**. From 1972 to 1974, *Washington Post* reporters Bob Woodward and Carl Bernstein helped reveal that President Nixon's aides had covered up their connection to a burglary at the Watergate building. Nixon resigned in August 1974.

**Agenda setter.** **Agenda setting** means influencing which issues people think are important. A week of constant stories about a bridge collapse will move bridges up the public's list of concerns. Notice what this does *not* say. The coverage does not tell people which solution to support. It tells them what to think *about*.
      `
    },
    {
      id: 'govmedia1-check-1',
      type: 'multiple-choice' as const,
      content: `**Quick Check: Which Job?**`,
      exercise: {
        questions: [
          {
            question: "The evening news can fit ten stories, and forty are ready. An editor picks the ten. Which role is the editor playing?",
            options: [
              "Watchdog, because she is holding officials responsible",
              "Agenda setter, because she is telling viewers how to vote",
              "Gatekeeper, because she is deciding which stories get through",
              "Lobbyist, because she is pressing officials to change a policy"
            ],
            correctAnswer: 2,
            explanation: "Choosing which stories run is gatekeeping. Her choices may later affect which issues viewers think about, which is agenda setting, but agenda setting does not mean telling people how to vote. A watchdog exposes wrongdoing, and a lobbyist works for an interest group."
          }
        ]
      }
    },
    {
      id: 'govmedia1-input',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A reporter spends six months studying records and finds that a mayor gave city contracts to relatives. This is ___ journalism.",
            answer: "investigative",
            acceptableAnswers: ["investigative", "Investigative", "investigative journalism", "investigative reporting"],
            hint: "The reporter acted like a detective."
          }
        ]
      }
    },
    {
      id: 'govmedia1-content-2',
      type: 'text' as const,
      content: `
## Framing: How the Story Is Told

Two outlets can cover the same event and leave different impressions. **Framing** is the way a story is presented. Calling a crowd "protesters" suggests one thing, and calling it "a mob" suggests another. Framing is a common reason people accuse the media of **bias**, a slant toward one side.

## Who Owns the News?

Most news outlets are private businesses, so owners matter. In recent decades a small number of companies have bought many local television stations. In 2026 federal regulators approved a merger that would give one company more than 250 stations. Several states sued, and a federal judge put the merger on hold while the case went forward.

Supporters say that larger companies can afford better equipment and reporting. Critics fear that fewer owners will mean **fewer viewpoints**, with the same stories and opinions running in city after city.

## Freedom of the Press and Its Limits

The First Amendment protects the press, and the protection is strong but not complete.

**Government can almost never stop a story in advance.** Blocking publication ahead of time is called **prior restraint**. In the required case ***New York Times Co. v. United States*** (1971), the Nixon administration tried to stop newspapers from printing the Pentagon Papers, a secret history of the Vietnam War. The Court said there is a "heavy presumption" against prior restraint, even when the government claims national security. The newspapers could publish.

**The press can be held responsible afterward.** False statements that harm someone's reputation are **defamation**. Written defamation is **libel**, and spoken defamation is **slander**. To protect debate, the Court has made it harder for public officials to win these cases. They must show that the speaker knew the statement was false or did not care whether it was true.
      `
    },
    {
      id: 'govmedia1-quiz',
      type: 'multiple-choice' as const,
      content: `**Concept Check: Media Influence** 🎯`,
      exercise: {
        questions: [
          {
            question: "After nightly coverage of rising rents, the share of voters who call housing the nation's top problem triples. Polls show no change in which housing policies they support. What does this show?",
            options: [
              "Agenda setting, because coverage changed what people think about",
              "Framing, because coverage changed which policies people support",
              "Prior restraint, because coverage was stopped before it was published",
              "Gatekeeping, because voters decided which stories the news would run"
            ],
            correctAnswer: 0,
            explanation: "The issue became more important to people while their opinions on policy stayed the same, which is the definition of agenda setting. Framing is about how a story is told and may affect opinions, but opinions did not change here. No one blocked publication, and editors, not voters, act as gatekeepers."
          }
        ]
      }
    },
    {
      id: 'govmedia1-input-2',
      type: 'input-boxes' as const,
      content: `**Sprint Quiz**`,
      exercise: {
        questions: [
          {
            prompt: "A blogger posts a false claim that a shop owner was convicted of fraud, and the shop loses customers. Because the false statement is written, it may be ___.",
            answer: "libel",
            acceptableAnswers: ["libel", "Libel", "defamation", "libelous"],
            hint: "The spoken version is called slander."
          },
          {
            prompt: "The government asks a judge to stop a newspaper from printing a story tomorrow. The government is asking for prior ___.",
            answer: "restraint",
            acceptableAnswers: ["restraint", "Restraint", "prior restraint"],
            hint: "The word means holding something back."
          }
        ]
      }
    },
    {
      id: 'govmedia1-dropdown',
      type: 'dropdown-select' as const,
      content: `**Match each example to the concept.**`,
      exercise: {
        dropdowns: [
          {
            label: "One channel calls a bill \"tax relief,\" and another calls it \"a giveaway to the rich\": ___.",
            options: ["framing", "gatekeeping", "agenda setting", "watchdog role"]
          },
          {
            label: "A newspaper reveals that an agency hid the results of safety tests: ___.",
            options: ["framing", "gatekeeping", "agenda setting", "watchdog role"]
          },
          {
            label: "Weeks of crime stories lead voters to rank crime as their top concern: ___.",
            options: ["framing", "gatekeeping", "agenda setting", "watchdog role"]
          }
        ],
        correctAnswers: ["framing", "watchdog role", "agenda setting"],
        hint1: "The facts are the same, but the presentation is different.",
        hint2: "The press is exposing wrongdoing.",
        hint3: "The public's list of important issues has changed.",
        explanation: "Framing is how a story is presented. The watchdog role is exposing misconduct. Agenda setting changes which issues seem important. Gatekeeping is choosing which stories appear at all."
      }
    },
    {
      id: 'govmedia1-applied',
      type: 'multiple-choice' as const,
      content: `**Applied AP Practice: A Required Case**`,
      exercise: {
        questions: [
          {
            question: "How does *New York Times Co. v. United States* (1971) support the media's watchdog role?",
            options: [
              "It makes it very hard for government to block a story before it is published",
              "It lets government block any story that officials say is about national security",
              "It protects newspapers from every lawsuit over false statements about people",
              "It requires broadcasters to give equal time to officials whom they criticize"
            ],
            correctAnswer: 0,
            explanation: "The Court put a heavy burden on government when it tries to stop publication, even in a national security case. That lets reporters reveal what officials would prefer to hide. The case was not about defamation lawsuits, which are still possible, and it did not create any duty to give officials equal time."
          }
        ]
      }
    },
    {
      id: 'govmedia1-content-3',
      type: 'text' as const,
      content: `
## New Technology, Old Questions

Newspapers are responsible for what they print. What about a website where millions of users post their own material? A 1996 law, usually called **Section 230**, generally protects online platforms from being sued over what their users post.

Supporters say that the internet could not work without it. Critics say it lets companies avoid responsibility for harmful content. You do not need the details of the law for the exam. You do need the larger point: each new technology raises fresh questions about free expression and who can be trusted.
      `
    }
  ]
}
