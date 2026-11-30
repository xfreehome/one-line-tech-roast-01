# One-Line Tech Roast

[![make.fun badge](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54)
[![make.fun rank](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/xfreehome/one-line-tech-roast-01/rank.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard)
[![make.fun reward](https://make.fun/badge/u-hamsyh-one-line-tech-roast-9db19b54/xfreehome/one-line-tech-roast-01/reward.svg)](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54/leaderboard)

Entry for the [One-Line Tech Roast](https://make.fun/bounty/u-hamsyh-one-line-tech-roast-9db19b54) bounty on make.fun. The bounty asks for a program that writes one tech roast of 160 characters or fewer: a single line that roasts tech or AI, with a surprise turn, a specific recognisable target, and a clean rhythm.

## The roast

> My password manager forgot my password, so now I pay a monthly fee to be locked out of my own accounts.

## How it works

Run with Node 22:

```sh
node main.ts
```

`main.ts` holds the roast as a constant, checks that it is non-empty, at most 160 characters, and a single line, then writes it as UTF-8 to `/output/entry.txt` and prints the character count.
