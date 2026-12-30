# Low autonomy pilot

This pilot follows the published [Low autonomy playbook](https://aiappsgbb.github.io/bff/playbooks/low/). People direct the work and approve every change; there is no autonomous merge.

## Scope and ownership

- **Work type:** bounded gameplay feature slices in the local, dependency-free Pong game. Each slice needs agreed acceptance criteria, focused evidence, and a straightforward revert.
- **Out of scope:** public APIs, infrastructure, telemetry, accounts, network calls, new dependencies, credentials, and autonomous merges. Preserve keyboard and pointer controls, court boundaries, scoring, and first-to-five matches.
- **Maintainer and fallback code owner:** repository owner @FabianKLS. The maintainer owns product decisions, context, gates, and review; the PR author remains accountable for every line. A second eligible human reviewer and a security champion have not been identified.

## Baseline and review

The confirmed pre-pilot assessment is **1/18**: gates 0/2, written context 0/2, agent workspace 1/2, triggers 0/2, agent identity 0/2, evidence 0/2, visibility 0/2, measurement 0/2, and dim-back-up 0/2. This is the starting assessment, not a claim about the state after this PR.

Historical lead time, review rounds, and change fail rate for this work type are not yet established. The maintainer should collect a comparable pre-pilot baseline where history permits, then record those measures for each pilot PR, including the sample size and any missing data. Compare the work type, not individuals. Proposed first review: **2027-01-27**, with a proposed minimum of five feature slices; the maintainer should confirm both and review weekly until then. Record recurring corrections and turn them into instructions or evals.

## Working agreement and gates

- The human author can explain every line, agrees the scope, reviews the evidence, and decides whether to merge or release.
- Gates and applicable scans must be established before relying on agent-assisted changes. Keep PRs small enough for a single review.
- Approve tools centrally where possible; review actions reaching outside the work environment. Do not blanket-approve actions.
- Include concrete test, CI, and applicable scan evidence in each PR; state missing evidence rather than claiming success.
- If an agent needs the same correction twice, capture it in instructions or a skill and add an eval where appropriate.
- The `main` branch currently requires the `check` status check, but does **not** require an approval or resolved conversations. `CODEOWNERS` routes review only; it does not enforce approval.
- Before relying on the pilot gates, the maintainer must arrange an eligible reviewer other than the author, then require at least one human approval and resolved conversations on `main`, preserve the `check` requirement, and keep Copilot approvals from satisfying the human gate. Review the effective rules and bypasses. Until then, human review is a working agreement, not an enforced gate.
- Stay at Low. If gates fail or a change cannot be reviewed safely, stop and return control to the maintainer; do not bypass the gate or increase autonomy.
