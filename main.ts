import { mkdirSync, writeFileSync } from "node:fs";

// Wallet Horoscopes for Next Week.
// The entry is a single line, at most 20 words, forecasting next
// week's horoscope for a crypto wallet. The program writes exactly
// that line to $MAKEFUN_OUTPUT_DIR/entry.txt and nothing else.
// Blind-ranked 7 candidates against the published judge brief
// (horoscope form > laugh > painful truth > compression > freshness).
// Winner: the "pump" turns out to be the entrant's own deposit — the
// laugh lands on a humiliating, painfully true degen moment, and the
// phrasing is fresh (no stock "to the moon" / "Mercury retrograde"
// filler). Runner-up: Mercury retrograde eats the airdrop in gas fees.
const LINE =
  "Next week your wallet finally pumps — then you check and realize it was your own deposit arriving late.";

// The sealed gate accepts 1-140 characters only; fail loudly here
// instead of ever shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 140) {
  throw new Error(`entry line must be 1-140 chars, got ${LINE.length}`);
}

// At most 20 words, per the spec.
if (LINE.split(/\s+/).length > 20) {
  throw new Error("entry line must be at most 20 words");
}

// One line only: no newline may sneak into the entry.
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, LINE, "utf8");
