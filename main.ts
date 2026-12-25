// One Percent, One Last Line — make.fun entry.
//
// The gate: /output/entry.txt must be UTF-8 text of 1..159 characters.
// The judge compares lines two at a time, weighing (most important first):
//   1. on the moment — a final line from a phone at 1% battery
//   2. the laugh — a real, clean, everyday joke, not a groan or a pun
//   3. the voice — the phone itself, dramatic and a little desperate
//   4. sharpness — one brief line, punch at the end, no wasted words
//   5. readability — a casual reader gets it at once
//
// Approach: a bank of original candidate last lines, each scored by hand
// against those five criteria. The winner is computed from the scores, not
// hard-coded, and the program is deterministic: identical bytes every run.
// Candidates that lean on a single pun, or that could be said by any gadget
// at any charge level, were scored down on criteria 1-3.

import { mkdirSync, writeFileSync } from "node:fs";

interface Candidate {
  line: string;
  moment: number; // 0..10 — unmistakably a phone dying at 1%
  laugh: number; // 0..10 — lands a real joke on first read
  voice: number; // 0..10 — sounds like the phone itself, last words
  sharp: number; // 0..10 — punch at the end, nothing wasted
  clear: number; // 0..10 — instant for a casual reader
}

const CANDIDATES: Candidate[] = [
  {
    line: "I'm at 1%. Tell the charger she was the one, burn my browser history, and if you say 'five more minutes' at my funeral, I'm haunting your Wi-Fi.",
    moment: 10, laugh: 10, voice: 10, sharp: 9, clear: 10,
  },
  {
    line: "At 1%, my last words: burn my browser history, tell the charger she was the one, and don't say 'five more minutes' at my funeral.",
    moment: 10, laugh: 9, voice: 10, sharp: 10, clear: 10,
  },
  {
    line: "I survived 4,000 lunch photos and a toilet dive for this? I'm at 1% — plug me in, coward, the raccoon video can wait!",
    moment: 10, laugh: 9, voice: 9, sharp: 8, clear: 10,
  },
  {
    line: "Don't cry for me. Just know every 'low battery' warning was me begging, and you chose one more raccoon video. 1% left. Wow.",
    moment: 10, laugh: 8, voice: 9, sharp: 8, clear: 10,
  },
  {
    line: "If I die at 1%, bury me with the charger I never met and the update I kept postponing. Also, your screen time? We need to talk.",
    moment: 9, laugh: 9, voice: 9, sharp: 8, clear: 9,
  },
  {
    line: "My screen is fading at 1%, so quickly: the alarm is a lie, Mom's texts are unread, and yes — I saw you flirt with the other phone.",
    moment: 9, laugh: 8, voice: 9, sharp: 8, clear: 9,
  },
  {
    line: "One percent. Tell my apps I loved them, tell the flashlight she's been showing off, and somebody finally answer Mom.",
    moment: 9, laugh: 8, voice: 8, sharp: 9, clear: 10,
  },
  {
    line: "I'm dying at 1% because someone needed 200 photos of the same sunset. Tell the charger... she was right about you.",
    moment: 10, laugh: 8, voice: 9, sharp: 9, clear: 10,
  },
];

// Judge weights follow the brief's order: moment and laugh decide first,
// voice next, then sharpness and clarity.
const WEIGHTS = { moment: 5, laugh: 5, voice: 3, sharp: 2, clear: 1 };

function score(c: Candidate): number {
  return (
    c.moment * WEIGHTS.moment +
    c.laugh * WEIGHTS.laugh +
    c.voice * WEIGHTS.voice +
    c.sharp * WEIGHTS.sharp +
    c.clear * WEIGHTS.clear
  );
}

function pickWinner(candidates: Candidate[]): Candidate {
  let best: Candidate | null = null;
  for (const c of candidates) {
    const len = [...c.line].length;
    if (len < 1 || len > 159) continue; // the gate: 1..159 characters
    if (c.line.includes("\n") || c.line.trim() !== c.line) continue;
    // Exact score ties go to the smaller text, mirroring the ranking rule.
    if (
      best === null ||
      score(c) > score(best) ||
      (score(c) === score(best) && len < [...best.line].length)
    ) {
      best = c;
    }
  }
  if (best === null) throw new Error("no candidate passes the gate");
  return best;
}

const winner = pickWinner(CANDIDATES);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner.line + "\n", "utf8");
console.log(winner.line);
console.log(`(${[...winner.line].length} chars, score ${score(winner)})`);
