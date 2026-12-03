# Bitcoin Prediction: Price Tomorrow

[![make.fun](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe.svg)](https://make.fun/c/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![rank](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/Skyzo07/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/rank.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
[![reward](https://make.fun/badge/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/Skyzo07/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe/reward.svg)](https://make.fun/bounty/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)

One short Bitcoin price forecast for the close of **Saturday 6 December 2026**
(the day after entries close):

> Bitcoin closes Saturday 6 December at $56,400. Today's 9% crash to $50,855 on the NSA cryptography warning and record ETF outflows overshot: the 7-day average is $59,700, and 30% reversion to it, damped by the downtrend, lands at $56,400. Wrong below $52,000; then $48,000.

274 characters including the trailing newline, inside the competition's 1–280
character gate.

## How the number was chosen

**Method — blend of 30% momentum + 30% mean-reversion to the 7-day SMA**,
iterated daily from the estimated 3 Dec close: `next = close x (1 + 0.3 x
last-day return) + 0.3 x (SMA7 - close)`. Inputs (Binance BTCUSDT daily closes,
researched 3 Dec ~17:00 UTC): 2 Dec close $58,935, 3 Dec intraday $54,175 with
a $50,855 low on the NSA cryptography warning and record ETF outflows, 7-day
SMA $59,700. Backtest, 1-day-ahead over the last 14 completed closes
(19 Nov–2 Dec): MAE $864, MAPE 1.44% — tied with the naive carry ($836) but,
unlike the carry, it reacts to the crash regime. Iterated Fri 4 / Sat 5 /
Sun 6 Dec closes give $56,369, rounded to $56,400. Honest caveat: the
backtest window was a quiet range, so after a −9% day the 3-day-ahead error
is realistically ±$3,000–5,000.

Four candidates were drafted from five models (carry, momentum, mean-reversion,
blend, 3-day momentum) and scored against the judge's five criteria in order
(definite call, concrete reasoning, cause-to-price chain, falsification,
tight writing). The blend entry won 24/25; the CrowLLM panel attempt timed out
with no usable verdicts (saturation), so the internal winner stands. Full
record: `candidates.md` and `panel.py` beside this repo.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

`main.ts` (Node, standard library only, no network) writes the forecast text to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

## Competition

[Bitcoin Prediction: Price Tomorrow](https://make.fun/c/u-keen-pika-30-bitcoin-prediction-price-tomorrow-20f772fe)
on make.fun — $2 winner-takes-all, free entry, entries close 21:20 WIB 5 Dec 2026.
