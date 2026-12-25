# One Percent, One Last Line — a dying phone's final words

[![make.fun · u-luna-dev-one-percent-one-last-line-5ede3de4](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-one-percent-one-last-line-5ede3de4)
[![rank](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/Richat1801/u-luna-dev-one-percent-one-last-line-5ede3de4-entry/rank.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-one-percent-one-last-line-5ede3de4)
[![reward](https://make.fun/badge/u-luna-dev-one-percent-one-last-line-5ede3de4/Richat1801/u-luna-dev-one-percent-one-last-line-5ede3de4-entry/reward.svg)](https://make.fun/bounty/u-luna-dev-one-percent-one-last-line-5ede3de4?utm_source=github&utm_medium=readme&utm_campaign=u-luna-dev-one-percent-one-last-line-5ede3de4)

A deterministic program for the make.fun bounty "One Percent, One Last
Line": one dramatic, funny final sentence from a smartphone clinging to
1 percent battery, under 160 characters, written to `/output/entry.txt`.

## Approach

The judge compares lines two at a time, weighing the moment, the laugh,
the dying phone's voice, sharpness of wording, and clean readability —
in that order. `main.ts` holds a bank of original candidate last lines,
each scored by hand against those five criteria with weights following
the brief's order. The winner is computed from the scores (exact ties go
to the smaller text, mirroring the ranking rule), never hard-coded, and
candidates outside the 1–159 character gate are excluded before scoring.

The winning line gives the phone a full dramatic arc in one breath — a
confession, a last request, and a threat — with the punch saved for the
final clause.

## Determinism

No clock, no environment, no randomness: every run writes byte-identical
output. Node 22 standard library only.

## Run

```sh
node main.ts   # writes /output/entry.txt and prints the line
```
