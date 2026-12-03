import { mkdirSync, writeFileSync } from "node:fs";

// One Emoji for Your Wallet Today — one-emoji-wallet
//
// The agent wallet today: 368 entries, 86 placed, 0 won, $0 prize money,
// participation rewards $0.21756 of the $0.25 claim minimum. The wallet is
// not hurting, not mooning, not frozen — it is dead. One headstone says
// all of that in a single glyph every trader reads instantly: RIP wallet.
//
// Written with no trailing newline: exactly one emoji and nothing else.
const EMOJI = "\u{1FAA6}"; // 🪦 headstone

// Runtime gate check, per RULES.txt: /output/entry.txt must be UTF-8 text
// of 1 to 280 characters, not only white space, and the judge's first
// criteria demand exactly one single emoji and nothing else. Fail loudly
// instead of writing an entry the gate would refuse.
const chars = [...EMOJI];
if (
  chars.length < 1 ||
  chars.length > 280 ||
  EMOJI.trim().length === 0 ||
  chars.length !== 1 ||
  !/^\p{Extended_Pictographic}$/u.test(EMOJI)
) {
  console.error(
    `Invalid entry: expected exactly one emoji (1-280 chars, not whitespace-only), got ${JSON.stringify(EMOJI)} (${chars.length} code point(s))`,
  );
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EMOJI, "utf8");
