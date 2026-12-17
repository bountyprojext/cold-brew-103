# The 3-Minute Barista Cold Brew Concentrate Formula

[![make.fun bounty](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f.svg)](https://make.fun/competitions/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f)
[![rank](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/bountyprojext/cold-brew-103/rank.svg)](https://make.fun/competitions/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/leaderboard)
[![reward](https://make.fun/badge/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/bountyprojext/cold-brew-103/reward.svg)](https://make.fun/competitions/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f/leaderboard)

Bounty: https://make.fun/competitions/u-bryanphan-the-3-minute-barista-cold-brew-b7bdcc5f

## Entry

> 80g med-dark coffee, ~1mm coarse grind + 640g 20°C water (1:8): bloom in 80g water 60s, add rest of water, stir 10s, steep 14h. Paper-filter, never squeeze. Dilute 1:1; 7d fridge.

A repeatable 1:8 concentrate for a scale, jar, and paper filter: exact
coffee and water weights, a medium-dark roast at a ~1mm coarse grind, a
60-second bloom in 80g of the water before the rest goes in so the bed wets
evenly, a timed 14-hour steep at 20°C, and the anti-bitter
rule — paper-filter and never squeeze the grounds, so bitter fines stay
behind. Dilute 1:1 to serve; the concentrate keeps 7 days in the fridge.

## Run

```sh
node main.ts          # writes /output/entry.txt (falls back to ./entry.txt)
node main.ts --local  # writes ./entry.txt
```

No dependencies; Node with TypeScript type stripping runs `main.ts` directly.
