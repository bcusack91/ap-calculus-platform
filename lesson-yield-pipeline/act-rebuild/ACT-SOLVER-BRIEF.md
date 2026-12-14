# Brief: blind-solving ACT questions (no answer key)

You are checking questions written by someone else. You get a JSON file of questions with NO answer key. For each, solve it independently and carefully (work the math fully; for English, Reading and Science decide from the text given). Do not look at any file in the repository other than the one your task names: the keys are in the repo and seeing them voids the check.

Write a JSON array to the output path in your task, one object per question:
`{ "id": "<id>", "answer": <0-based index of the option you choose>, "confidence": "high" | "medium" | "low", "issue": "" }`
Use `issue` (one sentence) when: no option is correct; two options are defensible; the question is ambiguous or missing information; an option list has a duplicate; the wording has an error; or the question depends on a figure that is not described. Still give your best answer.

Solve in batches of at most 40 and re-check the index you write against the option text (index slips are the most common solver error). Final message: counts by confidence and the list of ids with an issue.

Final message: at most 6 lines. Do NOT list your answers in it; they are in the output file.
