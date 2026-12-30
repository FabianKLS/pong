# Project instructions

## Intent and authority

- Build a small browser Pong game: one human player versus a computer opponent.
- The initial work type is bounded gameplay changes. The repository maintainer owns product decisions and reviews every change.
- Keep the game local and dependency-free. Do not add telemetry, accounts, network calls, or autonomous merge behavior without explicit approval.

## Change and verification

- Preserve keyboard and pointer controls, court boundaries, scoring, and the first-to-five match.
- Keep game rules in `src/game.js` so they can be tested without a browser; keep browser input and rendering in `src/main.js`.
- Add focused tests for gameplay behavior changes in `tests/`.
- Run `npm run check` before proposing a change. The GitHub Actions workflow runs the same check on pushes and pull requests.
