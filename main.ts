// Bitcoin Price Tomorrow — make.fun entry.
// A small deterministic program: writes one exact BTC price call for the
// Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026, plus one sentence
// of reasoning, to /output/entry.txt. No network, no randomness.
// Final call (155 chars, Hermes pick A, revised twice: first to live price
// 6 Dec 01:10 WIB, then to the competition's ONE-PRICE rule — the entry
// names a single dollar figure, $44,000, after the read-only verifier
// caught the draft naming $42,000 and $44,300 alongside it. Live BTC
// ~$44,360 after defending the intraday lows twice on 5 Dec).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$44,000 — buyers defended the intraday lows twice and the washout flushed leveraged longs, so the relief bounce holds into the close as momentum cools.";

// Validation guard: ONE exact BTC price in USD plus reasoning, one line,
// 1–280 chars — the judge brief says a range or several prices loses to
// any complete one-price call, so the guard counts dollar figures.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(
    `ENTRY must be 1–280 chars, got ${ENTRY.length} chars.`,
  );
}
if (/\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line.");
}
const PRICES = ENTRY.match(/\$\d[\d,]*/g) ?? [];
if (PRICES.length !== 1) {
  throw new Error(
    `ENTRY must name exactly one price, got ${PRICES.length}: ${PRICES.join(", ")}.`,
  );
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
