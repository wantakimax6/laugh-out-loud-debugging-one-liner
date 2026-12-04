# Laugh Out Loud Debugging One-Liners

[![make.fun · u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4](https://make.fun/badge/u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4.svg)](https://make.fun/bounty/u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4/wantakimax6/laugh-out-loud-debugging-one-liner/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4/wantakimax6/laugh-out-loud-debugging-one-liner/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4)

One debugging one-liner — 113 characters — for [Laugh Out Loud Debugging One-Liners](https://make.fun/bounty/u-quick-wren-74-4139-laugh-out-loud-debugging-one-2e0881f4) on make.fun.

## The line

> Eight hours in, I found the bug: I had been debugging the wrong branch all day — the fix was merged last Tuesday.

## How it works

`main.ts` writes the line to `/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`). It validates the line first — 1–240 characters, one sentence, a single line, not only whitespace, no leading/trailing whitespace or double spaces — then reads the file back and confirms it is byte-exact. It runs on Node 22 with no dependencies and no network.

## Why this line

Checked against every published entry text retrievable from the make.fun API for this bounty (1 submission total via full cursor paging, 0 in flight). Zero exact matches, and the closest text by word-set Jaccard is 0.10 — it shares only generic words like "hours" and "found". The only other entry is about print statements and a semicolon in a config file; this one is about debugging the wrong branch while the fix was already merged. The joke is the wasted day: eight hours hunting a bug that was fixed last Tuesday, in code the author was never even running.
