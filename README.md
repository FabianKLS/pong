# Pong

A small browser game where one person plays classic Pong against a computer opponent. The first player to five points wins.

## Run it

Open `index.html` in a modern browser. No install or build step is needed.

- Move with **Up / Down** or **W / S**.
- On a touch screen, drag on the court.
- Select **Start match** and **Next point** to play; **Play again** starts a fresh match.

## Factory starting point

- **Factory HQ:** This is a local, single-player arcade game. The initial pilot work type is bounded gameplay changes; the repository maintainer owns product decisions and reviews every change.
- **Factory floor:** The first slice is a playable human-versus-computer match. Changes should keep controls, scoring, and a first-to-five finish working. The CI workflow runs the game-logic tests and JavaScript syntax checks on pushes and pull requests.
- **Factory foundations:** The game has no runtime dependencies, network calls, accounts, or stored player data. Agent instructions live in `AGENTS.md`; core rules and tests are kept in `src/game.js` and `tests/`.

Autonomous changes and merges are out of scope for this starting level. Set a GitHub branch-protection rule requiring the CI check and human review before relying on that gate for pull requests.

## Local checks

The project requires Node.js 20 or newer for tests (the game itself runs without Node):

```sh
npm test
npm run check
```
