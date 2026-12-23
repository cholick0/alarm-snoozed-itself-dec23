import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You
// Gate: one English line, at most 160 characters, in the alarm clock's
// own voice — a guilty clock that hit snooze on itself.
//
// Draft candidates:
// 1. "I did ring — in my head. Then I hit snooze on myself, because
//    honestly, you looked like a meeting I did not want to attend either."
//    (meeting joke is fine, but the clock sounds smug, not guilty)
// 2. "I did not oversleep, I under-rang: I snoozed myself three times
//    because waking you felt like starting a fight I always lose."
//    ("under-rang" is cute; the fight line blames the owner too much)
// 3. "Sorry, I snoozed myself and dreamed I rang perfectly, then woke
//    up late beside you. We are in this together."
//    (warm, but "in this together" needs a sharper, guiltier sting)
//
// Final revision: pin the dream ring and the real wake-up to exact times —
// 7:00 promised, 9:47 delivered — so the failure is concrete, and swap
// the cosy closer for a loyal-but-useless one: the clock never left,
// it just failed right there on the nightstand.
const entry =
  "Sorry, I snoozed myself, dreamed I rang perfectly at 7:00, and woke at 9:47 beside you — I never left your side, I just failed on it.";

// Self-check against the gate: 1-160 characters, exactly one line.
if (entry.length < 1 || entry.length > 160) {
  throw new Error(`entry is ${entry.length} characters, must be 1-160`);
}
if (entry.includes("\n") || entry !== entry.trim()) {
  throw new Error("entry must be one line with no edge whitespace");
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(`wrote ${entry.length} characters to ${outDir}/entry.txt`);
