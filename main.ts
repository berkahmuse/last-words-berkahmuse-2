// Last Words at 1 Percent — entry program (program/v1, node22).
// Writes one line of a dying phone's last words to /output/entry.txt.
// The line: the phone survived 214 drops, but the 1% finally got it.
// Fresh angle: no charger-begging, no "I'll be good next time", no
// battery-percentage confession; a durability joke with a specific
// number, landing on the 1% itself as the killer.
// Drand anchor (quoted before the first write, 2026-12-02 07:12 WIB):
//   round 6691311, randomness 654d609cde665f98bb9827404645ab1ba64169e31a720ebc15923ea4a795f7fb
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My last words: I was dropped 214 times and survived them all. It was the 1% that finally got me.";

// Self-enforce the competition gate: one line, 1–200 characters.
if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry length ${LINE.length} out of range 1-200 or not one line`);
}

// The grader mounts /output; locally ENTRY_OUTPUT can point elsewhere.
const outPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE + "\n", "utf8");
console.log(`Wrote ${LINE.length} chars to ${outPath}`);
