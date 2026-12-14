# Blind solve: flashcard check questions (SAT Reading & Writing)

You are an independent checker. Your input files are in the folder `cc/in` next to this brief; each is a JSON array of `{id, question, options}`. Read ONLY the files you are assigned. Do NOT open any other file anywhere (not the repository, not other scratchpad files: an answer key is nearby and reading it defeats the purpose).

These are short multiple-choice checks a student answers after reviewing a flashcard. Some are mini SAT items; some ask about a method or trap taught in the SAT lesson (answer those from standard SAT reasoning and the wording of the question itself).

For every question: answer it from the question alone (0-based index), then judge it. Flag a PROBLEM only for something real: two options defensible; no option correct; a grammar or punctuation item where edited American English accepts more than one option; a number that does not match a table; the question cannot be answered without having seen a specific lesson's private terminology; wording too unclear to answer. Rate confidence "high" or "low" (low = a strong student could reasonably pick another option).

Write results for each input file `<name>.json` to `cc/out/<name>.json` as `{ "<id>": { "choice": <index>, "confidence": "high"|"low", "problem": "<text>" (omit if none) } }` with an entry for EVERY id. Reply with only: per file, number of questions, low-confidence count, problem count.
