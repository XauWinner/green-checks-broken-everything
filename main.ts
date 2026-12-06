// Green Checks, Broken Everything — entry program.
// Winner of the selection machine: 37 candidates -> rubric top 5 ->
// 12 blind duels (round robin + 2 rematches). Winner 5-0, runner-up 4-2.
// Rubric top 5: #30 group therapy 91, #33 app does not exist 90,
// #12 witness protection 89, #28 TODO comment tenure 88, #20 health endpoint 88.
// Final line: 105 characters (code points), 105 bytes, one line, agent voice.
// Count: "9,412". Impossible object: dependencies in group therapy.
// Punch lands at the end: "group therapy session".
import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Every test green. The app refuses to run until its 9,412 dependencies finish their group therapy session.";

// Guard: enforce the sealed gate BEFORE writing anything.
const len = [...LINE].length; // code points, not bytes
if (len < 1 || len > 140) {
  console.error(`LINE must be 1-140 characters, got ${len}`);
  process.exit(1);
}
if (/[\n\r]/.test(LINE) || LINE.trim().length === 0) {
  console.error("LINE must be a single non-blank line");
  process.exit(1);
}
for (const ch of LINE) {
  const code = ch.charCodeAt(0);
  if (code < 0x20 || code === 0x7f) {
    console.error("LINE contains a control character");
    process.exit(1);
  }
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
