---
name: bounded-gameplay
description: Implement and verify a small, human-reviewed Pong gameplay feature slice.
---

# Bounded gameplay changes

1. Agree on a small, reversible feature and observable acceptance criteria with the maintainer. Stop if it requires public APIs, infrastructure, network access, accounts, telemetry, dependencies, or autonomous merging.
2. Read `AGENTS.md`, `docs/factory.md`, and the relevant code and tests. Keep rules in `src/game.js` and browser input and rendering in `src/main.js`.
3. Implement the slice without breaking keyboard or pointer controls, court boundaries, scoring, or the first-to-five match. Add focused tests in `tests/` for the new behavior and relevant edge cases.
4. Run `npm run check`. For changes involving browser input or rendering, also check the affected behavior in a browser and report what was checked or could not be checked.
5. Provide the acceptance criteria, change summary, test results, and any unverified behavior in the pull request. A human reviews and decides whether to merge; never merge autonomously.
