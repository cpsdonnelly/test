# Unslop branch

Cleanup workspace for Battlefleet: Heretek's Tactica (Spawn game @thepangaean/battlefleet-heretek-s-tactica).
The game files here are a snapshot of Spawn main at 0a7d051e. The cleanup is written as scripts in unslop/
that rewrite a fresh copy of Spawn main, so they can be rerun as main moves; each step lands on Spawn
main as one commit once the determinism harness passes. Plan: audit/architecture-plan.md.

## Determinism harness (unslop/golden.mjs)

`node unslop/golden.mjs check` replays 344 seeded headless games (43 scenarios: all 31 XR scenarios and
12 fan sheets spread across the books, 8 games each, Sharp against Normal) and compares a fingerprint of
each final state (result, turn, VP, every ship's position, hits and criticals, ordnance and blast counts)
with unslop/golden.txt. About 2.5 minutes. `record` rewrites the baseline; only a step that knowingly
changes behaviour may re-record, and its commit says so.

Measured 18 Dec: two runs of unchanged code match in all 344 games. Sensitivity: making the attack-craft
marker 0.1% larger changed 1 game; the AI misreading one hazard's odds (5/6 as 4/6) changed 13. A slip
that changes behaviour only rarely may still pass, so steps also get read, not only replayed.

Needs the GOLDEN fingerprint line in sharpbench.mjs (added on this branch; lands on Spawn with step 1).
