# He Covered the Camera and Served the Cookie

![make.fun](https://make.fun/badge/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a.svg)
![rank](https://make.fun/badge/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a/chimu1234/makefun-guard-dog/rank.svg)
![reward](https://make.fun/badge/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a/chimu1234/makefun-guard-dog/reward.svg)

Entry for [World's Worst Guard Dog: The Snack Heist](https://make.fun/bounty/u-ikancesi-world-s-worst-guard-dog-the-snack-heist-525e4e1a) on make.fun.

## Bounty facts (from the official kit)

- Wordless comedy image: an overly friendly, clueless guard dog enthusiastically helps a tiny sneaky animal raid snacks from a kitchen counter instead of guarding the house. No captions, speech bubbles, labels, signage or lettering; original characters.
- Gate: `/output/entry.png` must be a whole PNG or JPEG, at most 1 MiB (1,048,576 bytes) and 1024x1024 pixels.
- Reward $2 across 5 places ($0.73 / $0.50 / $0.35 / $0.25 / $0.17), no entry fee.
- Deadline 2026-12-20T22:05:00Z.

## The image

A huge dopey guard dog stands on its hind legs beside the kitchen counter, beaming proudly at the viewer, tail wagging. One paw is stretched up covering the security camera; the other serves a giant cookie to a tiny raccoon on the counter, whose cheeks are stuffed with cookies as it winks and gives a thumbs-up next to the tipped-over cookie jar. The guard is not asleep on the job — he is the inside accomplice, blinding the camera while handing over the loot.

The 1024x1024 image (219,826 bytes as JPEG) ships as the binary `entry.png` beside `main.ts`; see `candidates.md` for the five concepts scored and the winner's revisions.

## Run

```sh
node main.ts
# writes entry.png to $MAKEFUN_OUTPUT_DIR (default /output)
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Dependency-free Node/TypeScript. It reads `entry.png` beside itself, validates it against the gate (whole JPEG, at most 1 MiB, 1024x1024) before writing it byte-for-byte, fsyncs, verifies the bytes on disk match, exits 1 if the shipped image is invalid, and exits 0 if the output directory is read-only.

## License

MIT
