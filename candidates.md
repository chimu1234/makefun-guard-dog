# Candidates — World's Worst Guard Dog: The Snack Heist

## Gate (from official kit competition.yaml / RULES.txt)

- Program (main.py or main.ts) in a new repository writes one image to `/output/entry.png`.
- Sealed scorer: whole PNG or JPEG, at most 1 MiB (1,048,576 bytes), 1024x1024 pixels; Valid 1/0. Invalid = never judged, no prize.
- No entry fee: no `entry_fee` / `entryFee` / `handed_over` field anywhere in the kit.
- Reward $2 total, 5 places: $0.73 / $0.50 / $0.35 / $0.25 / $0.17.
- Deadline 2026-12-20T22:05:00Z (2026-12-21 06:05 Beijing).
- Scene required: overly friendly, clueless guard dog enthusiastically helping a tiny sneaky animal (raccoon/squirrel) raid snacks from a kitchen counter; dog radiates dopey pride, thief thoroughly pleased; completely wordless (no captions, bubbles, labels, signage, lettering); original characters.
- Judge (z-ai/glm-5.3-flash, pairwise, no ties), criteria in order: (1) on-scene dog-helping-heist wordless, off-scene loses; (2) gag lands instantly, misplaced pride + sneaky success readable caption-free; (3) faces/poses carry it, beaming tail-wagging dog, scrambling/cheek-stuffing thief, readable across a room; (4) original, fresh, no stock clichés or known characters; (5) clean uncluttered frame with dog, intruder, snacks. Rough sketch landing the joke beats slick render with none.

## Method

Five image concepts, one per lens (Lu Xun / Zhang Xuefeng / Feynman / Trump / meme inside-job), scored against the post-mortem checklist adapted to images: dog must actively exercise power / be an accomplice with irreversible consequence (passive slept-through-it and wagged-tail-alone eliminated); second party must act/pay off; single action reversal readable at a glance; numbers as relationship evidence; cost lands on the owner; no abstract verdict; avoid saturated clusters. Meme check: "inside job" (内鬼) — the guard as the mole inside the house.

## Candidates

1. **He Covered the Camera and Served the Cookie** (Lu Xun — the guard is the mole; evidence destroyed by the man hired to watch). Dog on hind legs, beaming at viewer, one paw stretched up covering the security camera lens, other paw handing/boosting a tiny raccoon on the counter; raccoon cheeks stuffed, thumbs-up, cookie jar tipped. Dog actively commits two accomplice acts (blinds the camera = irreversible evidence loss; serves the loot), thief pays off with smug thumbs-up, cost lands on owner. **9.2/10**
2. **One Crumb for the Whole Cake** (Zhang Xuefeng — the deal, priced). Raccoon offers one tiny crumb; dog solemnly hands over an entire cake and salutes. Relationship numbers (1 crumb vs whole cake) read instantly, but the salute/verdict staging is a touch static and the counter raid is less kinetic. **8.4/10**
3. **The Dog Elevator** (Feynman — demonstrate, don't argue). Dog stands rigid as a living lift, raccoon riding its raised paw/head to the counter, dog eyes shut in concentration. Physical gag is clear, but dog reads as furniture, not proud accomplice; pride payoff weaker. **7.6/10**
4. **Red Carpet for the Raccoon** (Trump — everything is a deal, winner's entrance). Dog rolls a red carpet to the counter and holds the pantry door, raccoon struts in with an empty sack. Big readable reversal, but carpet/door props clutter the frame and snack raid itself happens off-moment. **7.9/10**
5. **Flashlight Duty** (meme inside-job). Dog holds a flashlight in its mouth spotlighting the raccoon mid-raid, wearing a burglar mask pushed up on its forehead. Funny accomplice signal, but night scene darkens faces and mask risks stock-cliché. **8.0/10**

## Winner revisions

- Draft 1: dog boosts raccoon onto counter, both grinning. Problem: helping, but no irreversible consequence; a merely friendly dog.
- Revision 1: add the second paw covering the wall security camera — the dog is not just friendly, it is destroying the evidence; title becomes the single action reversal.
- Revision 2: raccoon cheeks stuffed with cookies + thumbs-up to viewer, tipped blank cookie jar spilling across the counter, dog tail-wag motion arcs, blank unlabeled jars (wordless gate), clean warm kitchen, both faces huge and readable. Final image generated from this brief, verified visually: wordless, on-scene, pride + smugness instant.

Final: 1024x1024 JPEG, 219,826 bytes (under the 1 MiB gate; smaller file also wins exact-rate ties), shipped as binary entry.png beside main.ts, copied to `$MAKEFUN_OUTPUT_DIR/entry.png` (default `/output`).
