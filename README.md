# Classic Fried-Egg Toast — $1.90 Student Breakfast

make.fun entry for **Fridge Raid Breakfast: The $5 Student Recipe Contest**
(`u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6`).

A complete 10-minute, high-protein student breakfast from a basic fridge: catchy name, amounts for every ingredient, numbered steps in order, and protein per serving.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22.18+
```

Writes `entry.txt` (128 characters, inside the sealed gate of 1–1000).
Re-running produces byte-identical output. The program checks the character
count itself and refuses to write anything outside the gate.

## Files

- `main.ts` — the entrypoint; writes the answer to `$MAKEFUN_OUTPUT_DIR/entry.txt`
- `.makefun/owner.json` — wallet claim file
- `LICENSE` — MIT
