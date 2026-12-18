# Unslop branch

Cleanup workspace for Battlefleet: Heretek's Tactica (Spawn game @thepangaean/battlefleet-heretek-s-tactica).
The game files here are a snapshot of Spawn main at 0a7d051e. The cleanup is written as scripts in unslop/
that rewrite a fresh copy of Spawn main, so they can be rerun as main moves; each step lands on Spawn
main as one commit once the determinism harness passes. Plan: audit/architecture-plan.md.
