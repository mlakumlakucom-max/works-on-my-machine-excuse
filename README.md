# It Works on My Machine: One Line Excuse

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/mlakumlakucom-max/works-on-my-machine-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)
[![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/mlakumlakucom-max/works-on-my-machine-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

One original line, at most 200 characters: the excuse after "it works on my machine" when production disagrees.

## Entry

> It works on my machine, where TZ=Asia/Jakarta and demo@demo is cached forever; production ran UTC, met its first real user at 03:07, and filed for divorce in front of my boss.

## Run

```sh
node main.ts
cat out/entry.txt
```

The program writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, otherwise to `./out/entry.txt`, and validates that it is a single line of 1–200 characters.
