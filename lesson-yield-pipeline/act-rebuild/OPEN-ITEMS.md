# Open items found while building (resolve at each section's wrap-up)

## Math
- Rotations and dilations of POINTS (old coordinate-geometry part 6; 4 old pool items) have no home: topic 8 covers transformations of function graphs only. Decide: add to topic 12 or 13, or a short add-on.
- Topic 4 pool item 12 (`4/(x-3) = 6/(x+1)`) overlaps topic 9 (rational equations): check for a near-duplicate once topic 9 is in.
- Topic 5 pool item 36 (least whole number of minutes, inequality reasoning) overlaps topic 4.
- scripts/check-lesson-math.ts only reads `lessonData` exports, so it checks nothing on named-export lesson files (all rebuilt ACT files, and the sat-rw files). The gate covers dollar signs; extend the checker later.

## All sections (do once content is complete)
- Answer-length sweep: copied old-pool items kept their wording, so some have a clearly longest correct answer (e.g. reading 8 pool items 2 and 33). Run the site's answer-length audit over the rebuilt pools and rebalance.
- Em-dash sweep: copied items were kept verbatim and a few carry em dashes (e.g. reading 3). Replace in student-facing text.
- Copied Reading passages are often 50-78 words, under the 80-word floor set for new items. Acceptable, but lengthen if decks look thin.
