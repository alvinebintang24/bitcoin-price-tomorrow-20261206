// Bitcoin Price Tomorrow — make.fun entry.
// A small deterministic program: writes one exact BTC price call for the
// Binance BTC/USDT daily close at 00:00 UTC on 7 Dec 2026, plus one sentence
// of reasoning, to /output/entry.txt. No network, no randomness.
// Final call (185 chars, Hermes pick A, revised to live price 6 Dec 01:10 WIB:
// BTC ~$44,360 after defending $42,000 twice intraday on 5 Dec).
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "$44,000 — buyers defended $42,000 twice intraday and the -15% washout flushed leveraged longs; the bounce already reclaimed $44,300, so the close settles near $44,000 as momentum cools.";

// Validation guard: one exact BTC price in USD plus reasoning, one line,
// 1–280 chars — the gate rejects anything outside that shape.
if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(
    `ENTRY must be 1–280 chars, got ${ENTRY.length} chars.`,
  );
}
if (/\n/.test(ENTRY)) {
  throw new Error("ENTRY must be a single line.");
}
if (!/\$\d{1,3}(,\d{3})+/.test(ENTRY)) {
  throw new Error("ENTRY must contain one exact BTC price in USD.");
}
if (ENTRY !== ENTRY.trim()) {
  throw new Error("ENTRY must not have leading or trailing whitespace.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
