# Alarm Excuse: I Snoozed Myself

[![make.fun](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/cholick0/alarm-snoozed-itself-dec23/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/cholick0/alarm-snoozed-itself-dec23/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)

Entry for the make.fun bounty "The Funniest One-Line Excuse Your Alarm
Clock Gave for Not Waking You": a small program that writes one line of
at most 160 characters to `/output/entry.txt` — the excuse, in the alarm
clock's own guilty voice.

The clock did not malfunction; it snoozed itself, dreamed a flawless
7:00 ring, and woke at 9:47 right beside its owner. Loyal to the end,
just useless at the one job it had.

## Run

```sh
bun run main.ts        # or: node main.ts
```

Writes the entry line to `/output/entry.txt` (override with `OUTPUT_DIR`).
The program self-checks the 1-160 character, single-line gate before writing.
