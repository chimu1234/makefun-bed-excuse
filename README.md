# You Begged for Eight Hours. The Pillow Denied Early Checkout.

[![Bounty](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698)
[![Rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698/chimu1234/makefun-bed-excuse/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698)
[![Reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698/chimu1234/makefun-bed-excuse/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698)

> You begged me for eight hours at midnight, drooled on the contract, and at hour six the pillow denied your early checkout.

## The idea

The bed does not plead, tempt or apologise — it produces paperwork.
At midnight the owner begged for eight hours and signed the contract
the only way anyone signs in bed: in drool. At hour six he tries to
leave early, and the ruling comes from a second party, the pillow,
which denies the early checkout. The two numbers are the whole case:
eight hours begged for, an exit attempted at six. He won the sleep he
asked for and lost the morning he is now demanding, and the bed is
simply enforcing the lease he wrote himself. No warm-and-comfy, no
snooze button, no cat, no gravity, no five more minutes.

## Facts

| Item | Value |
|---|---|
| Bounty | [The Funniest One-Line Excuse Your Bed Gave for Not Letting You Get Up](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-bed-e8c23698) |
| Entry | 122 characters, one line, one sentence, in the bed's voice |
| Gate | `entry.txt`, UTF-8, 1-280 characters, not only white space |
| Entry fee | None — free to enter |
| Prizes | $2 across 10 places (1st $0.50, 10th $0.11) |
| Deadline | 2026-12-17 08:05 Beijing time |

## How it runs

`main.ts` is a dependency-free Node program. It assembles the line
from its three beats — the begging, the drool signature, the pillow's
denial — checks it against the gate and its own guards (single line,
single sentence, plain English, the eight-versus-six contradiction
present in the text, the pillow's ruling closing the line, and none
of the saturated warm-bed/snooze/cat/gravity/five-more-minutes
phrases), then writes it to `$MAKEFUN_OUTPUT_DIR/entry.txt` (or
`/output/entry.txt`) and reads it back to confirm the bytes match. A
read-only output directory exits cleanly with code 0. The output is
deterministic: every run writes the same 122 characters.

## Files

- `main.ts` — the entry program and its guards
- `candidates.md` — twelve candidate excuses, scored and revised
- `LICENSE` — MIT
