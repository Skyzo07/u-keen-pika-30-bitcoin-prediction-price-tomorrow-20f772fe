import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Bitcoin Prediction: Price Tomorrow — one short forecast for the close of
// Saturday 6 December 2026 (the day after entries close, UTC daily close).
//
// Forecast: $56,400. Method: blend of 30% momentum + 30% mean-reversion to
// the 7-day SMA, iterated daily from the estimated 3 Dec close ($54,175,
// intraday at research time; 3 Dec low $50,855, 2 Dec close $58,935,
// 7-day SMA $59,700). Backtest, 1-day-ahead over the last 14 completed
// closes (19 Nov-2 Dec): MAE $864, MAPE 1.44% — tied with the naive carry
// ($836) but, unlike the carry, it reacts to the crash regime: a partial
// bounce toward the average, damped by the downtrend. Iterated Fri 4 /
// Sat 5 / Sun 6 Dec closes give $56,369, rounded to $56,400.
// Caveat: the backtest window was a quiet range; after a -9% day the
// 3-day-ahead error is realistically +/-$3,000-5,000.
//
// Verified locally: entry.txt is 274 characters including the trailing
// newline, inside the 1-280 character gate.
const forecast = `Bitcoin closes Saturday 6 December at $56,400. Today's 9% crash to $50,855 on the NSA cryptography warning and record ETF outflows overshot: the 7-day average is $59,700, and 30% reversion to it, damped by the downtrend, lands at $56,400. Wrong below $52,000; then $48,000.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), forecast + "\n", "utf8");
