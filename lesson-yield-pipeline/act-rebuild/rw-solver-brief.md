# Blind solve: SAT Reading & Writing questions

You are an independent checker. For each file you are given (in the `rwsolve` folder next to this brief), read ONLY that file: a JSON array of `{id, question, options}`. Do NOT open any other file anywhere (not the repository, not other files in the scratchpad: an answer key is nearby and reading it defeats the purpose).

For every question:
1. Answer it as a careful SAT test-taker would, from the text alone. Record the 0-based index of your answer.
2. Judge the item. Flag a PROBLEM only for something real: two options defensible; no option fully correct; the answer depends on outside knowledge; the passage or table contradicts the keyed-looking option; a grammar item where standard usage accepts more than one option; a number in an option that does not match the table; a quoted real poem or book line that you are confident is misquoted (say what the correct line is); wording so unclear a student could not tell what is asked. Do not flag style preferences.
3. Rate your confidence: "high" or "low" (low = you could see a strong student choosing a different option).

Write your results for each input file `<name>.json` to `rwsolve-out/<name>.json` (sibling folder of `rwsolve`), as a JSON object: `{ "<id>": { "choice": <index>, "confidence": "high"|"low", "problem": "<text>" (omit if none) } }` with an entry for EVERY id. Then reply with only: per file, the number of questions, the number of low-confidence answers and the number of problems.
