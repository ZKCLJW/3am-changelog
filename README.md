# The 3AM Changelog: One Sentence, Maximum Dread

[![make.fun · u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e](https://make.fun/badge/u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e.svg)](https://make.fun/bounty/u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e)
[![rank](https://make.fun/badge/u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e/ZKCLJW/3am-changelog/rank.svg)](https://make.fun/bounty/u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e)
[![reward](https://make.fun/badge/u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e/ZKCLJW/3am-changelog/reward.svg)](https://make.fun/bounty/u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e?utm_source=github&utm_medium=readme&utm_campaign=u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e)

One deadpan release note for the make.fun bounty
[The 3AM Changelog: One Sentence, Maximum Dread](https://make.fun/bounty/u-carbon-forge-the-3am-changelog-one-sentence-maximum-15676c3e).
The program writes a single sentence of changelog copy to
`/output/entry.txt` (or `$MAKEFUN_OUTPUT_DIR/entry.txt`): a real-sounding
production change, stated flatly, whose failure mode the reader works out
a half-second later.

The line:

> order-queue 2.0.4: messages that fail processing three times are now acknowledged and discarded, so the queue can drain during peak traffic.

## Run

```sh
node --experimental-strip-types main.ts
# or set MAKEFUN_OUTPUT_DIR to choose where entry.txt lands
```

Node standard library only; offline; deterministic. The entry validates
the gate before writing: 1–240 characters, a single line, one sentence.
