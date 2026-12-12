// The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
// The router speaks for itself: microwave, device pile-up, and a
// blinking light that has carried the house since 2019.
import { mkdirSync, writeFileSync } from "node:fs";

// Revised for the twist: the drop was not a failure, it was a choice.
const excuse =
  "Sorry — the neighbour's microwave started screaming on my channel, 31 devices demanded updates, and I, a router from 2019, simply blinked and chose peace.";

if (excuse.length > 200) {
  throw new Error(`line is ${excuse.length} characters, over the 200 limit`);
}
if (excuse.includes("\n")) {
  throw new Error("one excuse, one line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
console.log(`(${excuse.length}/200 characters)`);
