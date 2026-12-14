/**
 * AP Computer Science A FRQ Practice Questions
 * Based on the College Board AP Computer Science A FRQ format (4 FRQs, 90 minutes):
 *   Q1 Methods and Control Structures (7 pts; Part B uses String methods)
 *   Q2 Class Design (7 pts)
 *   Q3 Data Analysis with ArrayList (5 pts)
 *   Q4 2D Array (6 pts)
 * Every rubric line is worth one point, as on the official scoring guidelines.
 * Units follow the 2025 four-unit CED: 1 Using Objects and Methods, 2 Selection and
 * Iteration, 3 Class Creation, 4 Data Collections.
 * The `type` field ('long' | 'short') is a legacy grouping kept for the content store
 * (long = Q1 and Q2, short = Q3 and Q4).
 *
 * Coverage (10 questions): at least two of every question type and two per unit.
 *   Q1 Methods and Control Structures: csa-long-1 (Unit 2), csa-long-3 (Unit 1),
 *     csa-long-5 (Unit 1), csa-long-6 (Unit 2)
 *   Q2 Class Design: csa-long-2 (Unit 3), csa-long-4 (Unit 3)
 *   Q3 Data Analysis with ArrayList: csa-short-1 (Unit 4), csa-short-3 (Unit 4)
 *   Q4 2D Array: csa-short-2 (Unit 4), csa-short-4 (Unit 4)
 * The Unit 1 questions use only expressions, Math and String methods, and objects of a
 * given class (no if statements or loops), so they can be assigned right after Unit 1.
 * They are lighter than a real Q1, so they carry no `slot`: they show the generic badge and
 * are never drawn into a full timed exam.
 * Multi-line code in prompts and sample answers is written as fenced java blocks and
 * worked examples as Markdown tables (the FRQ page renders these strings as Markdown).
 */

export interface FRQRubricItem {
  points: number
  description: string
  keywords: string[]
}

export interface FRQPart {
  label: string
  prompt: string
  maxPoints: number
  rubric: FRQRubricItem[]
  sampleAnswer: string
}

export interface CSAFRQ {
  id: string
  /** Which of the four exam questions this is (1 to 4). Older content-store rows lack it; use csaSlotOf(). */
  slot?: 1 | 2 | 3 | 4
  type: 'long' | 'short'
  unit: number
  title: string
  prompt: string
  parts: FRQPart[]
  totalPoints: number
  timeRecommendation: string
  calculatorAllowed: boolean
}

/** The four real FRQ question types in exam order, with their official point values. */
export const CSA_FRQ_TYPES: { id: string; label: string; points: number; minutes: number }[] = [
  { id: 'csa-long-1', label: 'Q1 Methods and Control Structures', points: 7, minutes: 22 },
  { id: 'csa-long-2', label: 'Q2 Class Design', points: 7, minutes: 23 },
  { id: 'csa-short-1', label: 'Q3 Data Analysis with ArrayList', points: 5, minutes: 22 },
  { id: 'csa-short-2', label: 'Q4 2D Array', points: 6, minutes: 23 },
]

/** Exam question number (1 to 4) of a question; falls back to the id for rows saved before `slot` existed. */
export function csaSlotOf(q: Pick<CSAFRQ, 'id' | 'slot'>): number | undefined {
  if (q.slot) return q.slot
  const i = CSA_FRQ_TYPES.findIndex((t) => t.id === q.id)
  return i >= 0 ? i + 1 : undefined
}

/** The exam question type (label, points, minutes) of a question, if known. */
export function csaTypeOf(q: Pick<CSAFRQ, 'id' | 'slot'>) {
  const slot = csaSlotOf(q)
  return slot ? CSA_FRQ_TYPES[slot - 1] : undefined
}

const longFRQs: CSAFRQ[] = [
  {
    id: 'csa-long-1',
    slot: 1,
    type: 'long' as const,
    unit: 2,
    title: 'Methods & Control Structures: Ticket Pricing',
    prompt: `A theater sells tickets with tiered pricing. A full-price ticket costs \\$12. Patrons age 65 and older, or age 12 and younger, pay a discounted price of \\$8. On Tuesdays, every ticket (full price or discounted) is an additional \\$2 off. Each show is identified by a label such as "Tue 7:30 PM" or "Sat 2:00 PM", in which the first three characters are the abbreviated day of the week. You will write two methods of the TicketMachine class.`,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the method basePrice, which returns the price for a patron of the given age before any Tuesday discount: public static int basePrice(int age)',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'Correct method header and return type, with a return on every path', keywords: ['public static int basepric', 'return'] },
          { points: 1, description: 'Checks the senior boundary with an inclusive comparison (age >= 65)', keywords: ['age >= 65', 'age>=65', '64 < age', '64 <'] },
          { points: 1, description: 'Checks the child boundary with an inclusive comparison (age <= 12), combined with the senior check using ||', keywords: ['age <= 12', 'age<=12', 'age < 13', 'age<13'] },
          { points: 1, description: 'Returns 8 for discounted ages and 12 for all other ages (algorithm)', keywords: ['return 12', 'return 8'] }
        ],
        sampleAnswer: 'public static int basePrice(int age)\n{\n    if (age >= 65 || age <= 12)\n    {\n        return 8;\n    }\n    return 12;\n}',
      },
      {
        label: '(b)',
        prompt: 'Write the method finalPrice, which returns the price of a ticket for a patron of the given age at the show with the given label. If the first three characters of showLabel are "Tue", the \\$2 Tuesday discount is subtracted from the base price; otherwise the base price is returned: public static int finalPrice(int age, String showLabel). Use only String methods from the Java Quick Reference. Assume basePrice works as intended regardless of your answer to part (a).',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Calls basePrice(age) rather than re-implementing the age logic', keywords: ['baseprice(age)'] },
          { points: 1, description: 'Extracts the day with a valid String method call (showLabel.substring(0, 3)) and compares it to "Tue" with equals', keywords: ['substring(0, 3)', 'substring(0,3)', '.equals("tue")', 'indexof("tue")'] },
          { points: 1, description: 'Returns the base price minus 2 for a Tuesday show and the base price otherwise (algorithm)', keywords: ['- 2', '-2', '-= 2'] }
        ],
        sampleAnswer: 'public static int finalPrice(int age, String showLabel)\n{\n    int price = basePrice(age);\n    if (showLabel.substring(0, 3).equals("Tue"))\n    {\n        price -= 2;\n    }\n    return price;\n}',
      },
    ],
    totalPoints: 7,
    timeRecommendation: '~22 minutes',
    calculatorAllowed: false,
  },
  {
    id: 'csa-long-2',
    slot: 2,
    type: 'long' as const,
    unit: 3,
    title: 'Class Design: GiftCard',
    prompt: `You will design the GiftCard class. A gift card is created with an initial balance in dollars (a non-negative integer). Money can be spent from the card, but a purchase larger than the current balance must be refused. The class must hide its data from client code.`,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the complete GiftCard class declaration with: a private int instance variable for the balance; a constructor that sets the balance to the given amount, or to 0 if the given amount is negative; and an accessor method getBalance.',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'Declares a private int instance variable for the balance', keywords: ['private int'] },
          { points: 1, description: 'Constructor header with one int parameter sets the balance to 0 when the given amount is negative', keywords: ['< 0', '<0'] },
          { points: 1, description: 'Constructor otherwise stores the given amount in the instance variable', keywords: ['balance = startbalance', 'balance = amount', 'balance = initial', 'else'] },
          { points: 1, description: 'getBalance has the correct signature (public int, no parameters) and returns the balance', keywords: ['public int getbalance()', 'public int getbalance ()'] }
        ],
        sampleAnswer: 'public class GiftCard\n{\n    private int balance;\n\n    public GiftCard(int startBalance)\n    {\n        if (startBalance < 0)\n        {\n            balance = 0;\n        }\n        else\n        {\n            balance = startBalance;\n        }\n    }\n\n    public int getBalance()\n    {\n        return balance;\n    }\n}',
      },
      {
        label: '(b)',
        prompt: 'Write the method spend, which attempts to spend amount dollars from the card. If amount is greater than the balance (or negative), the purchase is refused: the balance is unchanged and the method returns false. Otherwise the balance is reduced by amount and the method returns true: public boolean spend(int amount)',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Checks both invalid cases: amount greater than the balance and amount less than 0', keywords: ['amount > balance', 'amount>balance', 'balance < amount'] },
          { points: 1, description: 'Returns false for an invalid purchase without changing the balance', keywords: ['return false'] },
          { points: 1, description: 'For a valid purchase, subtracts amount from the balance and returns true (algorithm)', keywords: ['balance -= amount', 'balance = balance - amount'] }
        ],
        sampleAnswer: 'public boolean spend(int amount)\n{\n    if (amount < 0 || amount > balance)\n    {\n        return false;\n    }\n    balance -= amount;\n    return true;\n}',
      },
    ],
    totalPoints: 7,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: false,
  },
  {
    id: 'csa-long-3',
    type: 'long' as const,
    unit: 1,
    title: 'Unit 1 Practice (Methods and Objects): Robot Trips',
    prompt: `A delivery robot moves between points on a city grid. Each point is given by integer coordinates (x, y), measured in blocks. The robot always travels in a straight line from its starting point (x1, y1) to its ending point (x2, y2), so the length of a trip in blocks is the square root of (x2 - x1) squared plus (y2 - y1) squared. The robot needs exactly 3 minutes to travel 1 block.

You will write two static methods of the RobotPlanner class.

\`\`\`java
public class RobotPlanner
{
    /** Returns the time for a trip, rounded to the nearest minute, as described in part (a) */
    public static int tripMinutes(int x1, int y1, int x2, int y2)
    { /* to be implemented in part (a) */ }

    /** Returns a trip code, as described in part (b) */
    public static String tripCode(String name, int x1, int y1, int x2, int y2)
    { /* to be implemented in part (b) */ }
}
\`\`\``,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the method tripMinutes, which returns the number of minutes the robot needs to travel in a straight line from (x1, y1) to (x2, y2), rounded to the nearest whole minute. The exact time is 3 times the length of the trip in blocks. A time whose decimal part is 0.5 or greater rounds up; any other time rounds down. Use Math methods from the Java Quick Reference to compute the length of the trip.\n\n| Method call | Length of trip (blocks) | Exact time (minutes) | Value returned |\n|---|---|---|---|\n| `tripMinutes(0, 0, 3, 4)` | 5.0 | 15.0 | 15 |\n| `tripMinutes(1, 2, 4, 2)` | 3.0 | 9.0 | 9 |\n| `tripMinutes(0, 0, 1, 1)` | about 1.414 | about 4.243 | 4 |\n| `tripMinutes(2, 5, 0, 4)` | about 2.236 | about 6.708 | 7 |\n| `tripMinutes(0, 0, 2, 3)` | about 3.606 | about 10.817 | 11 |\n| `tripMinutes(3, 3, 3, 3)` | 0.0 | 0.0 | 0 |\n\nComplete the method: `public static int tripMinutes(int x1, int y1, int x2, int y2)`',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'Computes the change in x and the change in y and squares each one (Math.pow or multiplication)', keywords: ['math.pow', 'x2 - x1', 'x2-x1', 'x1 - x2', 'y2 - y1', 'y2-y1'] },
          { points: 1, description: 'Calls Math.sqrt on the sum of the two squares to find the length of the trip', keywords: ['math.sqrt('] },
          { points: 1, description: 'Multiplies the length by 3 and rounds to the nearest whole number by adding 0.5 before truncating (or an equivalent method)', keywords: ['+ 0.5', '+0.5', '+ .5', 'math.round'] },
          { points: 1, description: 'Casts the rounded value to int and returns it (algorithm)', keywords: ['(int)', 'return'] }
        ],
        sampleAnswer: '```java\npublic static int tripMinutes(int x1, int y1, int x2, int y2)\n{\n    double dx = x2 - x1;\n    double dy = y2 - y1;\n    double blocks = Math.sqrt(Math.pow(dx, 2) + Math.pow(dy, 2));\n    return (int) (3 * blocks + 0.5);\n}\n```',
      },
      {
        label: '(b)',
        prompt: 'Write the method tripCode, which returns a code for a trip made by the robot with the given name. The code consists of the first two characters of name, followed by a hyphen ("-"), followed by the last character of name, followed by the number of minutes for the trip from (x1, y1) to (x2, y2) as returned by tripMinutes.\n\nPrecondition: name contains at least two characters.\n\n| Method call | Value returned |\n|---|---|\n| `tripCode("Bolt", 0, 0, 3, 4)` | `"Bo-t15"` |\n| `tripCode("Zed", 0, 0, 1, 1)` | `"Ze-d4"` |\n| `tripCode("Io", 2, 5, 0, 4)` | `"Io-o7"` |\n| `tripCode("Rover", 3, 3, 3, 3)` | `"Ro-r0"` |\n\nUse only String methods from the Java Quick Reference. Assume tripMinutes works as intended regardless of your answer to part (a). You must call tripMinutes appropriately to receive full credit.\n\nComplete the method: `public static String tripCode(String name, int x1, int y1, int x2, int y2)`',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Extracts the first two characters of name with name.substring(0, 2)', keywords: ['substring(0, 2)', 'substring(0,2)'] },
          { points: 1, description: 'Extracts the last character of name using name.length() (for example, name.substring(name.length() - 1))', keywords: ['name.length() - 1', 'name.length()-1', 'length() - 1'] },
          { points: 1, description: 'Calls tripMinutes with the four coordinates and returns the pieces joined in the correct order with the hyphen (algorithm)', keywords: ['tripminutes(x1, y1, x2, y2)', 'tripminutes(x1,y1,x2,y2)', '"-"'] }
        ],
        sampleAnswer: '```java\npublic static String tripCode(String name, int x1, int y1, int x2, int y2)\n{\n    String start = name.substring(0, 2);\n    String last = name.substring(name.length() - 1);\n    return start + "-" + last + tripMinutes(x1, y1, x2, y2);\n}\n```',
      },
    ],
    totalPoints: 7,
    timeRecommendation: '~22 minutes',
    calculatorAllowed: false,
  },
  {
    id: 'csa-long-4',
    slot: 2,
    type: 'long' as const,
    unit: 3,
    title: 'Class Design: ParkingMeter',
    prompt: `You will design the ParkingMeter class. A parking meter keeps track of the number of minutes of parking time that remain. Each coin put into the meter buys a fixed number of minutes, and the meter can never hold more than a maximum number of minutes. A new meter has 0 minutes remaining.

The class has one constructor and four methods:

- \`public ParkingMeter(int minutesPerCoin, int maxMinutes)\` constructs a meter on which each coin buys minutesPerCoin minutes and the time remaining can never be greater than maxMinutes. The meter starts with 0 minutes remaining. Precondition: minutesPerCoin > 0 and maxMinutes > 0.
- \`public int getRemaining()\` returns the number of minutes remaining on the meter.
- \`public boolean isExpired()\` returns true if the meter has 0 minutes remaining and false otherwise.
- \`public int insertCoins(int coins)\` adds minutesPerCoin minutes for each coin, except that the time remaining stops increasing once it reaches maxMinutes. Returns the number of minutes that were actually added to the meter. Precondition: coins >= 0.
- \`public void passTime(int minutes)\` reduces the time remaining by the given number of minutes, except that the time remaining never goes below 0. Precondition: minutes >= 0.

The table shows a sequence of statements that are executed in order in a class other than ParkingMeter.

| Statement | Value returned | Minutes remaining after the statement |
|---|---|---|
| \`ParkingMeter m = new ParkingMeter(15, 60);\` | | 0 |
| \`m.isExpired();\` | true | 0 |
| \`m.insertCoins(2);\` | 30 | 30 |
| \`m.passTime(10);\` | | 20 |
| \`m.insertCoins(3);\` | 40 | 60 |
| \`m.insertCoins(1);\` | 0 | 60 |
| \`m.getRemaining();\` | 60 | 60 |
| \`m.passTime(45);\` | | 15 |
| \`m.isExpired();\` | false | 15 |
| \`m.passTime(100);\` | | 0 |
| \`m.isExpired();\` | true | 0 |

In the fifth statement, 3 coins would buy 45 minutes, but only 40 minutes can be added before the meter reaches its maximum of 60 minutes. The class must hide its data from client code.`,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the ParkingMeter class declaration with its instance variables, the constructor, and the methods getRemaining and isExpired. You will write insertCoins and passTime in part (b), so you may leave them out of your answer to this part.',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'Declares private instance variables that can store the minutes per coin, the maximum minutes, and the minutes remaining', keywords: ['private int'] },
          { points: 1, description: 'Constructor has the header public ParkingMeter(int ..., int ...) and stores both parameters in instance variables, with the minutes remaining starting at 0', keywords: ['public parkingmeter(int', 'remaining = 0', 'private int remaining'] },
          { points: 1, description: 'getRemaining has the header public int getRemaining() and returns the minutes remaining', keywords: ['public int getremaining()', 'return remaining'] },
          { points: 1, description: 'isExpired has the header public boolean isExpired() and returns true exactly when the minutes remaining is 0 (algorithm)', keywords: ['public boolean isexpired()', '== 0', '<= 0'] }
        ],
        sampleAnswer: '```java\npublic class ParkingMeter\n{\n    private int perCoin;\n    private int max;\n    private int remaining;\n\n    public ParkingMeter(int minutesPerCoin, int maxMinutes)\n    {\n        perCoin = minutesPerCoin;\n        max = maxMinutes;\n        remaining = 0;\n    }\n\n    public int getRemaining()\n    {\n        return remaining;\n    }\n\n    public boolean isExpired()\n    {\n        return remaining == 0;\n    }\n\n    // insertCoins and passTime are written in part (b)\n}\n```',
      },
      {
        label: '(b)',
        prompt: 'Write the ParkingMeter methods insertCoins and passTime, as described at the start of the question. Your methods must use the instance variables you declared in part (a).\n\nComplete the methods: `public int insertCoins(int coins)` and `public void passTime(int minutes)`',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'insertCoins computes coins times the minutes per coin and limits the minutes added so that the time remaining does not go above the maximum', keywords: ['coins *', '* coins', 'max - remaining', '> max'] },
          { points: 1, description: 'insertCoins updates the minutes remaining and returns the number of minutes actually added (not the new total)', keywords: ['remaining +=', 'remaining = remaining +', 'remaining = max', 'return added'] },
          { points: 1, description: 'passTime subtracts minutes from the minutes remaining and sets the minutes remaining to 0 if the result would be negative (algorithm)', keywords: ['remaining -=', 'remaining = remaining -', '< 0', 'remaining = 0'] }
        ],
        sampleAnswer: '```java\npublic int insertCoins(int coins)\n{\n    int added = coins * perCoin;\n    if (remaining + added > max)\n    {\n        added = max - remaining;\n    }\n    remaining += added;\n    return added;\n}\n\npublic void passTime(int minutes)\n{\n    remaining -= minutes;\n    if (remaining < 0)\n    {\n        remaining = 0;\n    }\n}\n```',
      },
    ],
    totalPoints: 7,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: false,
  },
  {
    id: 'csa-long-5',
    type: 'long' as const,
    unit: 1,
    title: 'Unit 1 Practice (Methods and Objects): Parcel Desk',
    prompt: `A shipping company represents each package with an object of the Parcel class, shown below. You will not write or change the Parcel class.

\`\`\`java
public class Parcel
{
    /** Constructs a parcel with the given code and the given weight in kilograms */
    public Parcel(String code, double weight)
    { /* implementation not shown */ }

    /** Returns the code of this parcel */
    public String getCode()
    { /* implementation not shown */ }

    /** Returns the weight of this parcel in kilograms */
    public double getWeight()
    { /* implementation not shown */ }
}
\`\`\`

You will write two static methods of the ParcelDesk class, which is a different class from Parcel. The examples in both parts use these two parcels:

\`\`\`java
Parcel a = new Parcel("Denver:4417", 2.5);
Parcel b = new Parcel("Austin:9020", 1.0);
\`\`\``,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the method bundle, which packs two parcels into one box and returns a new Parcel that represents the box. The code of the new parcel is the code of p1, followed by a slash ("/"), followed by the code of p2. The weight of the new parcel is the sum of the weights of p1 and p2 plus 0.25 kilograms for the box. The parcels p1 and p2 are not changed.\n\n| Method call | Code of the returned parcel | Weight of the returned parcel |\n|---|---|---|\n| `bundle(a, b)` | `"Denver:4417/Austin:9020"` | 3.75 |\n| `bundle(b, a)` | `"Austin:9020/Denver:4417"` | 3.75 |\n| `bundle(a, a)` | `"Denver:4417/Denver:4417"` | 5.25 |\n\nComplete the method: `public static Parcel bundle(Parcel p1, Parcel p2)`',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'Calls getCode on both parcels and joins the two codes in the correct order with "/" between them', keywords: ['p1.getcode()', 'p2.getcode()', '"/"'] },
          { points: 1, description: 'Calls getWeight on both parcels and adds the two weights', keywords: ['p1.getweight()', 'p2.getweight()'] },
          { points: 1, description: 'Adds 0.25 to the total weight and stores or uses the result as a double', keywords: ['0.25', '.25'] },
          { points: 1, description: 'Constructs a new Parcel with the code first and the weight second, and returns it (algorithm)', keywords: ['new parcel(', 'return'] }
        ],
        sampleAnswer: '```java\npublic static Parcel bundle(Parcel p1, Parcel p2)\n{\n    String code = p1.getCode() + "/" + p2.getCode();\n    double weight = p1.getWeight() + p2.getWeight() + 0.25;\n    return new Parcel(code, weight);\n}\n```',
      },
      {
        label: '(b)',
        prompt: 'The code of a parcel that has not been bundled is made of a city name, then a colon (":"), then an ID. Write the method routeTag, which returns a tag for parcel p made of the ID, followed by an at sign ("@"), followed by the city name.\n\nPrecondition: the code of p contains exactly one colon, with at least one character before the colon and at least one character after it.\n\n| Method call | Value returned |\n|---|---|\n| `routeTag(a)` | `"4417@Denver"` |\n| `routeTag(b)` | `"9020@Austin"` |\n| `routeTag(new Parcel("Rome:7", 0.5))` | `"7@Rome"` |\n\nUse only String methods from the Java Quick Reference.\n\nComplete the method: `public static String routeTag(Parcel p)`',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Calls p.getCode() and finds the position of the colon with indexOf(":")', keywords: ['p.getcode()', 'indexof(":")'] },
          { points: 1, description: 'Extracts the city name (the characters before the colon) and the ID (the characters after the colon) with correct substring bounds', keywords: ['substring(0,', '+ 1)', '+1)'] },
          { points: 1, description: 'Returns the ID, then "@", then the city name (algorithm)', keywords: ['"@"', 'return'] }
        ],
        sampleAnswer: '```java\npublic static String routeTag(Parcel p)\n{\n    String code = p.getCode();\n    int colon = code.indexOf(":");\n    String city = code.substring(0, colon);\n    String id = code.substring(colon + 1);\n    return id + "@" + city;\n}\n```',
      },
    ],
    totalPoints: 7,
    timeRecommendation: '~12 minutes',
    calculatorAllowed: false,
  },
  {
    id: 'csa-long-6',
    slot: 1,
    type: 'long' as const,
    unit: 2,
    title: 'Methods & Control Structures: Plant Growth',
    prompt: `A greenhouse uses a program to study how its plants grow. Weeks are numbered 1, 2, 3, and so on. In every week whose number is a multiple of 3, a plant is fertilized and grows 5 centimeters during that week. In every other week, the plant grows 2 centimeters during that week.

The greenhouse also keeps a care log for each of its other plants, which do not follow the schedule above. A log is a String with one character for each week, in order: "F" for a week in which the plant was fertilized, "W" for a week in which it was only watered, and "D" for a dry week in which it got no water.

You will write two static methods of the PlantStudy class.

\`\`\`java
public class PlantStudy
{
    /** Returns the number of weeks needed to reach the target height, as described in part (a) */
    public static int weeksToReach(int height, int target)
    { /* to be implemented in part (a) */ }

    /** Returns the length of the longest dry spell in the log, as described in part (b) */
    public static int longestDrySpell(String log)
    { /* to be implemented in part (b) */ }
}
\`\`\``,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the method weeksToReach. The parameter height is the height of a plant in centimeters just before week 1 begins. The method returns the number of weeks that must pass for the height of the plant to be greater than or equal to target. If height is already greater than or equal to target, the method returns 0.\n\nPrecondition: height >= 0 and target >= 0.\n\n| Method call | Height at the end of each week | Value returned |\n|---|---|---|\n| `weeksToReach(10, 20)` | 12, 14, 19, 21 | 4 |\n| `weeksToReach(0, 9)` | 2, 4, 9 | 3 |\n| `weeksToReach(7, 8)` | 9 | 1 |\n| `weeksToReach(5, 30)` | 7, 9, 14, 16, 18, 23, 25, 27, 32 | 9 |\n| `weeksToReach(10, 10)` | (no weeks are needed) | 0 |\n\nComplete the method: `public static int weeksToReach(int height, int target)`',
        maxPoints: 4,
        rubric: [
          { points: 1, description: 'Loops while the height is less than the target (so the loop body never runs when height >= target)', keywords: ['while (height < target)', 'while(height < target)', 'height < target', 'target > height'] },
          { points: 1, description: 'Uses the week number and % to decide whether the current week is a multiple of 3', keywords: ['% 3 == 0', '%3 == 0', '%3==0', '% 3'] },
          { points: 1, description: 'Adds 5 to the height in a fertilized week and 2 in every other week', keywords: ['+= 5', '+= 2', '+ 5', '+ 2'] },
          { points: 1, description: 'Counts the weeks starting from week 1 and returns the correct count (algorithm)', keywords: ['weeks++', 'week++', '+= 1', 'return week'] }
        ],
        sampleAnswer: '```java\npublic static int weeksToReach(int height, int target)\n{\n    int weeks = 0;\n    while (height < target)\n    {\n        weeks++;\n        if (weeks % 3 == 0)\n        {\n            height += 5;\n        }\n        else\n        {\n            height += 2;\n        }\n    }\n    return weeks;\n}\n```',
      },
      {
        label: '(b)',
        prompt: 'Write the method longestDrySpell, which returns the greatest number of dry weeks ("D") that appear one right after another in log. If log contains no dry weeks, the method returns 0.\n\nPrecondition: every character of log is "F", "W", or "D". The log may be the empty string.\n\n| Method call | Value returned |\n|---|---|\n| `longestDrySpell("WDDFDDDW")` | 3 |\n| `longestDrySpell("DWD")` | 1 |\n| `longestDrySpell("DDDD")` | 4 |\n| `longestDrySpell("WDDWFDD")` | 2 |\n| `longestDrySpell("FWFW")` | 0 |\n| `longestDrySpell("")` | 0 |\n\nUse only String methods from the Java Quick Reference.\n\nComplete the method: `public static int longestDrySpell(String log)`',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Loops over every character of log without a bounds error (for example, with log.length() and log.substring(i, i + 1))', keywords: ['log.length()', 'substring(i, i + 1)', 'substring(i, i+1)', 'substring(i,i+1)'] },
          { points: 1, description: 'Compares each character to "D" with equals, increasing the current run for a dry week and resetting it to 0 for any other week', keywords: ['.equals("d")', '"d".equals(', '= 0'] },
          { points: 1, description: 'Keeps track of the longest run found so far and returns it, including a run that ends at the last character (algorithm)', keywords: ['> longest', '> max', '> best', 'return longest', 'return max', 'return best'] }
        ],
        sampleAnswer: '```java\npublic static int longestDrySpell(String log)\n{\n    int longest = 0;\n    int current = 0;\n    for (int i = 0; i < log.length(); i++)\n    {\n        if (log.substring(i, i + 1).equals("D"))\n        {\n            current++;\n            if (current > longest)\n            {\n                longest = current;\n            }\n        }\n        else\n        {\n            current = 0;\n        }\n    }\n    return longest;\n}\n```',
      },
    ],
    totalPoints: 7,
    timeRecommendation: '~22 minutes',
    calculatorAllowed: false,
  }
]

const shortFRQs: CSAFRQ[] = [
  {
    id: 'csa-short-1',
    slot: 3,
    type: 'short' as const,
    unit: 4,
    title: 'ArrayList: Temperature Log',
    prompt: `A weather station stores its readings in an ArrayList<Integer> named temps, holding whole-degree temperatures in the order they were recorded. You may assume temps is not null and contains at least one element.`,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the method countAboveFreezing, which returns the number of readings in temps that are strictly greater than 32: public static int countAboveFreezing(ArrayList<Integer> temps)',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Traverses every element of the ArrayList (enhanced for, or an index loop with .get and .size())', keywords: [': temps)', 'temps.get(', 'temps.size()'] },
          { points: 1, description: 'Counts only readings strictly greater than 32, initializing the counter and returning it (algorithm)', keywords: ['> 32', '>32'] }
        ],
        sampleAnswer: 'public static int countAboveFreezing(ArrayList<Integer> temps)\n{\n    int count = 0;\n    for (int t : temps)\n    {\n        if (t > 32)\n        {\n            count++;\n        }\n    }\n    return count;\n}',
      },
      {
        label: '(b)',
        prompt: 'Write the method removeBelow, which removes every reading strictly less than the given limit from temps. The remaining readings must keep their original relative order: public static void removeBelow(ArrayList<Integer> temps, int limit)',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Uses an index loop over temps (removal during an enhanced for loop is not valid)', keywords: ['for (int i', 'for(int i', 'while ('] },
          { points: 1, description: 'Removes each reading less than limit with temps.remove(i)', keywords: ['temps.remove(i)', '.remove(i)'] },
          { points: 1, description: 'Handles the index shift after a removal so no element is skipped (traverses backward, or does not increment i after removing) (algorithm)', keywords: ['i--', 'i >= 0', 'i>=0', 'i = i - 1', 'size() - 1'] }
        ],
        sampleAnswer: 'public static void removeBelow(ArrayList<Integer> temps, int limit)\n{\n    for (int i = temps.size() - 1; i >= 0; i--)\n    {\n        if (temps.get(i) < limit)\n        {\n            temps.remove(i);\n        }\n    }\n}\n\n// Traversing backward avoids skipping the element that shifts into a removed slot.',
      },
    ],
    totalPoints: 5,
    timeRecommendation: '~22 minutes',
    calculatorAllowed: false,
  },
  {
    id: 'csa-short-2',
    slot: 4,
    type: 'short' as const,
    unit: 4,
    title: '2D Array: Seating Chart',
    prompt: `A classroom seating chart is stored in a 2D array of int named seats, where seats[r][c] is 1 if the seat in row r, column c is occupied and 0 if it is empty. The array is rectangular and has at least one row and one column.`,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the method totalOccupied, which returns the number of occupied seats in the entire chart: public static int totalOccupied(int[][] seats)',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Nested loops access every element without a bounds error (seats.length rows, seats[r].length columns)', keywords: ['seats.length', 'seats[r].length', 'seats[0].length', 'seats[row].length'] },
          { points: 1, description: 'Accumulates the number of occupied seats (sum of entries or count of 1s) in the context of the loops', keywords: ['+= seats[', '== 1', 'count++'] },
          { points: 1, description: 'Initializes the total to 0 and returns it after the loops (algorithm)', keywords: ['= 0;', 'return count', 'return total'] }
        ],
        sampleAnswer: 'public static int totalOccupied(int[][] seats)\n{\n    int count = 0;\n    for (int r = 0; r < seats.length; r++)\n    {\n        for (int c = 0; c < seats[r].length; c++)\n        {\n            count += seats[r][c];\n        }\n    }\n    return count;\n}',
      },
      {
        label: '(b)',
        prompt: 'Write the method firstEmptyRow, which returns the index of the first row that contains no occupied seats, or -1 if every row has at least one occupied seat: public static int firstEmptyRow(int[][] seats). Assume totalOccupied works as intended regardless of your answer to part (a).',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Examines rows in order and inspects every seat in each row', keywords: ['seats[r][c]', 'seats[row][col]', 'seats[r]'] },
          { points: 1, description: 'Determines whether a row has no occupied seats (for example, with a boolean flag or a row count of 0)', keywords: ['boolean', '== 0', 'empty = false'] },
          { points: 1, description: 'Returns the index of the first empty row, or -1 after the loop when no row is empty (algorithm)', keywords: ['return -1'] }
        ],
        sampleAnswer: 'public static int firstEmptyRow(int[][] seats)\n{\n    for (int r = 0; r < seats.length; r++)\n    {\n        boolean empty = true;\n        for (int c = 0; c < seats[r].length; c++)\n        {\n            if (seats[r][c] == 1)\n            {\n                empty = false;\n            }\n        }\n        if (empty)\n        {\n            return r;\n        }\n    }\n    return -1;\n}',
      },
    ],
    totalPoints: 6,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: false,
  },
  {
    id: 'csa-short-3',
    slot: 3,
    type: 'short' as const,
    unit: 4,
    title: 'ArrayList: Order Queue',
    prompt: `A print shop represents each customer order with an object of the Order class, shown below. You will not write or change the Order class.

\`\`\`java
public class Order
{
    /** Returns the name of the item that was ordered */
    public String getItem()
    { /* implementation not shown */ }

    /** Returns the number of copies of the item that were ordered */
    public int getQuantity()
    { /* implementation not shown */ }

    /** Returns true if this is a rush order and false otherwise */
    public boolean isRush()
    { /* implementation not shown */ }

    // There may be instance variables, constructors, and methods that are not shown.
}
\`\`\`

The OrderQueue class stores the orders that are waiting to be filled. You will write two methods of the OrderQueue class.

\`\`\`java
public class OrderQueue
{
    /** The waiting orders, in the order in which they were received.
     *  The list is not null and contains no null elements. It may be empty. */
    private ArrayList<Order> orders;

    /** Returns the total quantity ordered of the given item, as described in part (a) */
    public int totalQuantity(String item)
    { /* to be implemented in part (a) */ }

    /** Removes and returns the rush orders, as described in part (b) */
    public ArrayList<Order> pullRush()
    { /* to be implemented in part (b) */ }

    // There may be instance variables, constructors, and methods that are not shown.
}
\`\`\`

The examples in both parts use an OrderQueue object named queue whose list orders contains the five orders shown in the table.

| Index in orders | getItem() | getQuantity() | isRush() |
|---|---|---|---|
| 0 | "pen" | 3 | false |
| 1 | "mug" | 2 | true |
| 2 | "pen" | 5 | true |
| 3 | "cap" | 1 | false |
| 4 | "mug" | 4 | true |`,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the OrderQueue method totalQuantity, which returns the sum of the quantities of all orders in orders whose item is equal to the parameter item. If no order has that item, the method returns 0. The list orders is not changed.\n\nFor the example queue, `queue.totalQuantity("pen")` returns 8, `queue.totalQuantity("mug")` returns 6, `queue.totalQuantity("cap")` returns 1, and `queue.totalQuantity("hat")` returns 0.\n\nComplete the method: `public int totalQuantity(String item)`',
        maxPoints: 2,
        rubric: [
          { points: 1, description: 'Traverses every element of orders (enhanced for loop, or an index loop with orders.get and orders.size()) and compares each order\'s item to the parameter with equals', keywords: [': orders)', 'orders.get(', 'orders.size()', '.getitem().equals(item)', 'item.equals('] },
          { points: 1, description: 'Adds getQuantity() for each matching order to a total that starts at 0, and returns the total (algorithm)', keywords: ['.getquantity()', '+=', 'return total', 'return sum'] }
        ],
        sampleAnswer: '```java\npublic int totalQuantity(String item)\n{\n    int total = 0;\n    for (Order o : orders)\n    {\n        if (o.getItem().equals(item))\n        {\n            total += o.getQuantity();\n        }\n    }\n    return total;\n}\n```',
      },
      {
        label: '(b)',
        prompt: 'Write the OrderQueue method pullRush, which removes every rush order from orders and returns a new ArrayList that contains the removed orders. The orders in the returned list must be in the same relative order as they were in orders. The orders that remain in orders must also keep their original relative order. If there are no rush orders, orders is unchanged and the method returns an empty list.\n\nFor the example queue, the call `queue.pullRush()` returns a list that contains the orders originally at indexes 1, 2, and 4, in that order: ("mug", 2), ("pen", 5), ("mug", 4). After the call, orders contains the orders originally at indexes 0 and 3, in that order: ("pen", 3), ("cap", 1).\n\nComplete the method: `public ArrayList<Order> pullRush()`',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Creates a new ArrayList<Order> and returns it', keywords: ['new arraylist<order>()', 'new arraylist<>()', 'return rush', 'return result'] },
          { points: 1, description: 'Identifies rush orders with isRush() and adds them to the new list so that they end up in their original relative order', keywords: ['.isrush()', '.add('] },
          { points: 1, description: 'Removes every rush order from orders without skipping an element or going out of bounds (does not advance the index after a removal, or traverses backward) (algorithm)', keywords: ['orders.remove(i)', '.remove(i)', 'i--', 'else'] }
        ],
        sampleAnswer: '```java\npublic ArrayList<Order> pullRush()\n{\n    ArrayList<Order> rush = new ArrayList<Order>();\n    int i = 0;\n    while (i < orders.size())\n    {\n        if (orders.get(i).isRush())\n        {\n            rush.add(orders.remove(i));\n        }\n        else\n        {\n            i++;\n        }\n    }\n    return rush;\n}\n\n// The index moves forward only when nothing was removed, so the order that\n// shifts into position i after a removal is still checked.\n```',
      },
    ],
    totalPoints: 5,
    timeRecommendation: '~22 minutes',
    calculatorAllowed: false,
  },
  {
    id: 'csa-short-4',
    slot: 4,
    type: 'short' as const,
    unit: 4,
    title: '2D Array: Warehouse Stock',
    prompt: `A warehouse stores boxes on shelves. Each shelf is divided into the same number of bins. The number of boxes in each bin is stored in a 2D array of int named stock, where stock[r][c] is the number of boxes in bin c of shelf r. Each row of the array is one shelf, and each column is one bin position. The array is rectangular, has at least one row and at least one column, and contains no negative values.

The examples in both parts use the array stock shown below, which has 3 shelves and 4 bin positions.

| | Bin 0 | Bin 1 | Bin 2 | Bin 3 |
|---|---|---|---|---|
| Shelf 0 | 4 | 0 | 7 | 2 |
| Shelf 1 | 1 | 9 | 3 | 2 |
| Shelf 2 | 5 | 5 | 0 | 6 |

You will write two static methods of the Warehouse class.

\`\`\`java
public class Warehouse
{
    /** Returns the index of the fullest bin position, as described in part (a) */
    public static int fullestBin(int[][] stock)
    { /* to be implemented in part (a) */ }

    /** Returns the restock counts for the shelves, as described in part (b) */
    public static int[] restockCounts(int[][] stock, int minimum)
    { /* to be implemented in part (b) */ }
}
\`\`\``,
    parts: [
      {
        label: '(a)',
        prompt: 'Write the method fullestBin, which returns the index of the column of stock that has the greatest total number of boxes. If two or more columns are tied for the greatest total, the method returns the smallest of their indexes.\n\nFor the example array, the column totals are 10, 14, 10, and 10, so `fullestBin(stock)` returns 1.\n\nFor the array with rows {3, 8, 8} and {2, 1, 1}, the column totals are 5, 9, and 9, so the method returns 1.\n\nFor the array with the single row {0, 0, 0}, every column total is 0, so the method returns 0.\n\nComplete the method: `public static int fullestBin(int[][] stock)`',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Traverses the array one column at a time (outer loop over columns using stock[0].length, inner loop over rows using stock.length) without a bounds error', keywords: ['stock[0].length', 'stock.length'] },
          { points: 1, description: 'Computes the total of each column, starting each column total at 0', keywords: ['+= stock[r][c]', '+= stock[row][col]', 'total = 0', 'sum = 0'] },
          { points: 1, description: 'Compares each column total with the greatest total so far so that ties keep the smaller index (for example, a strict comparison in a left-to-right traversal), and returns the index of the fullest column (algorithm)', keywords: ['> best', '> max', 'return best', 'return max'] }
        ],
        sampleAnswer: '```java\npublic static int fullestBin(int[][] stock)\n{\n    int bestCol = 0;\n    int bestTotal = -1;\n    for (int c = 0; c < stock[0].length; c++)\n    {\n        int total = 0;\n        for (int r = 0; r < stock.length; r++)\n        {\n            total += stock[r][c];\n        }\n        if (total > bestTotal)\n        {\n            bestTotal = total;\n            bestCol = c;\n        }\n    }\n    return bestCol;\n}\n```',
      },
      {
        label: '(b)',
        prompt: 'A bin needs to be restocked when it holds fewer than minimum boxes. Write the method restockCounts, which returns a new array of int that has one element for each row of stock. The element at index r is the number of bins in row r that hold fewer than minimum boxes. The array stock is not changed.\n\nFor the example array, `restockCounts(stock, 3)` returns the array {2, 2, 1}: shelf 0 has two bins with fewer than 3 boxes (bins 1 and 3, which hold 0 and 2 boxes), shelf 1 has two (bins 0 and 3, which hold 1 and 2 boxes), and shelf 2 has one (bin 2, which holds 0 boxes).\n\nFor the example array, `restockCounts(stock, 1)` returns {1, 0, 1}, `restockCounts(stock, 6)` returns {3, 3, 3}, and `restockCounts(stock, 0)` returns {0, 0, 0}.\n\nComplete the method: `public static int[] restockCounts(int[][] stock, int minimum)`',
        maxPoints: 3,
        rubric: [
          { points: 1, description: 'Creates a new int array whose length is the number of rows of stock (new int[stock.length])', keywords: ['new int[stock.length]'] },
          { points: 1, description: 'Uses nested loops to visit every element of stock and checks whether each one is strictly less than minimum', keywords: ['< minimum', '<minimum', 'minimum >'] },
          { points: 1, description: 'Stores the count for each row at the matching index of the new array and returns the array (algorithm)', keywords: ['[r]++', '[r] +=', '[row]++', '[r] = ', 'return counts', 'return result'] }
        ],
        sampleAnswer: '```java\npublic static int[] restockCounts(int[][] stock, int minimum)\n{\n    int[] counts = new int[stock.length];\n    for (int r = 0; r < stock.length; r++)\n    {\n        for (int c = 0; c < stock[r].length; c++)\n        {\n            if (stock[r][c] < minimum)\n            {\n                counts[r]++;\n            }\n        }\n    }\n    return counts;\n}\n```',
      },
    ],
    totalPoints: 6,
    timeRecommendation: '~23 minutes',
    calculatorAllowed: false,
  }
]

export const apCSAFRQs: CSAFRQ[] = [...longFRQs, ...shortFRQs]

export function getApCSAFRQs(): CSAFRQ[] {
  return apCSAFRQs
}

export function getLongFRQs(): CSAFRQ[] {
  return longFRQs
}

export function getShortFRQs(): CSAFRQ[] {
  return shortFRQs
}

/**
 * One FRQ of each real type in exam order (Q1 Methods and Control Structures, Q2 Class
 * Design, Q3 ArrayList, Q4 2D Array): 25 points in 90 minutes. Falls back to the static
 * question for any type the pool does not contain.
 */
export function generateFullExamFRQs(pool: CSAFRQ[] = apCSAFRQs): {
  questions: CSAFRQ[]
  totalPoints: number
  totalMinutes: number
} {
  // One question of each exam type, drawn at random from the pool (static bank as fallback).
  const questions = CSA_FRQ_TYPES.map(({ id }, i) => {
    const ofType = pool.filter((q) => csaSlotOf(q) === i + 1)
    if (ofType.length === 0) return apCSAFRQs.find((q) => q.id === id)!
    return ofType[Math.floor(Math.random() * ofType.length)]
  })
  return {
    questions,
    totalPoints: questions.reduce((s, f) => s + f.totalPoints, 0),
    totalMinutes: 90,
  }
}
