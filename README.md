# laptop-last-words-dying

[![Competition](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![Rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/jehan771/laptop-last-words-dying/rank.svg)](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![Reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/jehan771/laptop-last-words-dying/reward.svg)](https://make.fun/competitions/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

A program that writes the funniest one-line thing a laptop says before dying
at 1% battery to `/output/entry.txt`.

## The line

> Final words: it was Chrome. It was always Chrome.

(49 characters, one line, English.)

## How it works

`main.ts` (Node 22, no dependencies, no network, no randomness) validates the
line against the gate (1–120 characters, single line, not only whitespace),
creates `/output` if needed, and writes the line to `/output/entry.txt`.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## Entry

Built for the make.fun competition **"The Funniest One-Line Thing Your
Laptop Said Before Dying"** (`u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658`).
