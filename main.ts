// The Honest Excuse — one line, 1-280 chars UTF-8, to /output/entry.txt.
// Judge: funny > honest > recognisable working week; twist / unexpected
// confession / flat self-aware admission beats stock traffic or sick-pet
// lines; specific and small enough to be true; lands in one line.
//
// Candidates weighed:
//  A. "Sorry, I opened the file every day this week, stared at it like it
//     might apologise first, and it never did."
//     DECENT: flat, recognisable. But "stared at the file" is a shape many
//     entrants will use, and the confession is only procrastination itself.
//  B. "I spent Tuesday rehearsing how to explain Wednesday, and by Thursday
//     the explanation was the only finished work."
//     DECENT: nice escalation, but weekday scaffolding feels constructed
//     rather than confessed; slightly too pleased with itself.
//  C. "I was waiting to feel competent before starting, and the feeling sent
//     its apologies but never showed up."
//     REJECTED: wistful, not funny; no concrete working-week detail.
//  D. "Honestly, I did the easy 90% on Monday, then avoided the last email
//     for four days because it started with 'just quickly…' and I knew it
//     was lying."
//     WINNER (draft): the too-honest part is admitting the work was nearly
//     done — the blocker was one small email, not the task. "just quickly…"
//     is instantly recognisable office language, and accusing the email of
//     lying is the twist: everyone knows "just quickly" never is. Specific,
//     small, true-feeling, no setup needed.
//
// Revision (draft -> final):
//  - Added "Sorry —" opener: this is spoken to a boss, and the apology
//    colliding with the confession is the too-honest tension.
//  - "did" -> "finished", "last email" -> "final email": sharper admission
//    that only the smallest step was left undone for four days.
//  - "started with" -> "began", "avoided ... for four days" -> "spent four
//    days avoiding": active avoidance reads as confession, not bad luck.
//  - Kept "I knew it was lying" over "we both know that was a lie": the
//    personified, lying email is funnier and less accusatory toward the boss.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Sorry — honestly, I finished the easy 90% on Monday, then spent four days avoiding the final email because it began 'just quickly…' and I knew it was lying.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
console.log(line);
