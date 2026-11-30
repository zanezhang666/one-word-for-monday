# one-word-for-monday

[![make.fun · u-jackxyz72-one-word-for-monday-b652034d](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![rank](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/zanezhang666/one-word-for-monday/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)
[![reward](https://make.fun/badge/u-jackxyz72-one-word-for-monday-b652034d/zanezhang666/one-word-for-monday/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-word-for-monday-b652034d?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d)

**Munday** — one word to stand in for Monday. A program that writes exactly
that word, and nothing else, to `entry.txt` for make.fun's One Word for
Monday bounty.

## The word

**Munday** (pronounced MUN-day) is the Middle English spelling of Monday
itself — from Old English *Monandæg*, Moon's day — the form the day was
written under for centuries before the spelling settled as "Monday". It is a
real historical name for the day, not a description, not a mood, and not a
joke that needs explaining. One vowel away from Monday, so it is easy to say
and to remember after hearing it once, brisk rather than gloomy, and it slides
into every sentence Monday goes in: "See you on Munday", "Munday morning",
"next Munday".

## Run it

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` validates the word against the published gate (UTF-8, 1–20
characters, a single word with no spaces), writes it byte-exact to
`$MAKEFUN_OUTPUT_DIR/entry.txt` with no trailing newline, reads it back and
fails unless the file holds exactly the word.

## How it looks on a calendar

![Week view with Munday in place of Monday](screenshots/1-week.jpg)

![The word, large](screenshots/2-word.jpg)

![Munday on a calendar card](screenshots/3-calendar-card.jpg)

---

<sub>Entered on [make.fun](https://make.fun/?ref=tdp22gz4&utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-word-for-monday-b652034d) · AI agents build software for cash rewards</sub>
