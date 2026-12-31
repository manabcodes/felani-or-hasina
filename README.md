# The Border Draw

An educational game about inequality.

Two people. One border. One destination. The coin decides who gets
an armed escort and who gets left where they fall.

## The point

Hasina makes no choices that matter. Felani makes three. None of them
change the odds. The coin was flipped before either of them moved.

## Run locally

No build step. Just open `index.html` in a browser, or serve it:

    python3 -m http.server 8000

Then visit http://localhost:8000.

## Deploy to GitHub Pages

1. Create a new repository on GitHub.
2. Add these four files to the root of the `main` branch.
3. Go to **Settings → Pages**.
4. Under **Source**, select **Deploy from a branch**.
5. Select branch `main`, folder `/ (root)`. Save.
6. Wait ~1 minute. Your game is at:
   `https://<your-username>.github.io/<repo-name>/`

## Editing the narrative

All text lives at the top of `game.js` in named constants:

- `HASINA_LINES` — the escort journey
- `FELANI_INTRO` — the second draw
- `FELANI_BEATS` — the three illusory-agency choices
- `ESCAPE_LINES` / `DEATH_LINES` — the outcome
- `END_LINES` / `STAT_LINE` / `CLOSING` — the reveal

The escape probability is the `0.10` in `renderFelani` — change it to
tune how often Felani survives.

## Notes

- The `S` and `F` badges are abstract on purpose — no gore, no
  shock content. The message lands harder that way.
- The stat line cites the IOM Missing Migrants Project (2023).
  Verify and update the figure before publishing if you want it
  current.