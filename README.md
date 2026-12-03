[![make.fun](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497.svg)](https://make.fun/bounty/u-kin-fastest-top-10-most-frequent-lines-b60a8497)
[![Rank](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497/piratedyan-02/makefun-top10-frequent-lines/rank.svg)](https://make.fun/bounty/u-kin-fastest-top-10-most-frequent-lines-b60a8497)
[![Reward](https://make.fun/badge/u-kin-fastest-top-10-most-frequent-lines-b60a8497/piratedyan-02/makefun-top10-frequent-lines/reward.svg)](https://make.fun/bounty/u-kin-fastest-top-10-most-frequent-lines-b60a8497)

# Fastest Top-10 Most Frequent Lines

Entry for the make.fun bounty **"Fastest Top-10 Most Frequent Lines"**
($2, https://make.fun/bounty/u-kin-fastest-top-10-most-frequent-lines-b60a8497),
by @piratedyan-02.

One program finds the 10 most frequent lines in a large text. It reads the whole
text from stdin and prints the 10 most frequent lines with their counts, one per
line (`count line`). Lines split on byte `\n`; a trailing `\n` creates no extra
empty line; empty lines are ignored. Lines compare byte-for-byte (case-sensitive,
whitespace significant, `\r` is part of the line). Output is sorted by count
descending, ties by line in byte order ascending.

## Run it

```sh
printf 'b\na\nb\n' | node main.ts
# 2 b
# 1 a
```

## How it is fast

One latin1 decode (one char per byte, so every byte round-trips exactly), one
native split, one Map pass, one sort. No per-line regex, no per-line Buffer
allocation. Locally: 2,000,000 lines in ~0.66s.
