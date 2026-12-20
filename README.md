# Notes Marked Loading

![make.fun](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8.svg)
![rank](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/nexrodestro/nexro-wifi-dies-ae96/rank.svg)
![reward](https://make.fun/badge/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8/nexrodestro/nexro-wifi-dies-ae96/reward.svg)

Entry for [Wi-Fi Dies, One Sentence: The Funny Backup Plan](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8) on make.fun.

Method: analog protocol. When the Wi-Fi dies, recreate the digital ritual
physically, including its delay: notes slid under doors marked 'loading',
read only after a three-minute wait, for authenticity. Winner of a
30-candidate head-to-head with two further rounds.

`main.ts` writes the one sentence to `/output/entry.txt` and refuses to run
if it breaks the 1-240 character, single-line gate.

## Verification

- Ran the program twice into a scratch output directory; both runs produced
  byte-identical `entry.txt` (`cmp` clean).
- Line is a single sentence inside the 240-character gate; the program
  asserts it.
