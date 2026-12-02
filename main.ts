// The 3AM Changelog: One Sentence, Maximum Dread — entry program.
//
// Writes exactly one line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// Node standard library only; offline; deterministic.
// The line is the whole entry: a flat, realistic changelog sentence whose
// implication — failed messages silently discarded at peak — does the work.
//
// Candidate lines considered (all one sentence, deadpan, real-system voice):
// 1. order-queue 2.0.4: messages that fail processing three times are now
//    acknowledged and discarded, so the queue can drain during peak traffic.
//    (CHOSEN — silent, irreversible order loss, justified as housekeeping.)
// 2. ingress-gateway 5.2.0: TLS certificate expiry warnings are now logged
//    at INFO and page only inside the final 24 hours, to reduce alert fatigue.
// 3. checkout-api 6.3.0: the legacy_pricing flag now defaults to off in all
//    regions whenever the flag service is unreachable.
// 4. billing-cron 1.14.0: the nightly invoice job now runs in the server's
//    local timezone instead of UTC, to simplify scheduling.
// 5. cdn-edge 4.8.2: the default cache TTL for signed download URLs was
//    raised from 5 minutes to 24 hours, to reduce origin load.
// 6. payments-api 3.7.1: failed webhook deliveries are now retried every
//    60 seconds for up to 30 days, including deliveries that failed with
//    a 4xx response.
// 7. storefront-db 9.6.2: the async replica is now promoted automatically
//    without a fencing check when the primary is unreachable for more
//    than 10 seconds.
// 8. metrics-agent 0.9.7: disk usage is now sampled every 6 hours instead
//    of every minute, to reduce monitoring overhead.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry text itself. Do not edit without re-checking the gate:
// 1..240 characters, a single line, not only whitespace, one sentence.
const TEXT =
  "order-queue 2.0.4: messages that fail processing three times are now acknowledged and discarded, so the queue can drain during peak traffic.";

const LIMIT = 240;

function validate(text: string): number {
  const points = [...text].length;
  if (points < 1 || points > LIMIT) {
    throw new Error(`entry.txt must be 1..${LIMIT} characters, got ${points}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry.txt must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry.txt must be a single line");
  }
  return points;
}

function main(): void {
  const points = validate(TEXT);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  writeFileSync(target, TEXT, "utf8");
  if (readFileSync(target, "utf8") !== TEXT) {
    throw new Error("entry.txt did not round-trip: written content differs");
  }
  console.log(`wrote entry.txt (${points} characters)`);
}

main();
