# Non-training work · 15 Dec 05:33 UTC
31 open · 21 remaining work or investigation, 10 current-build changes awaiting playtests. A row can include several checks. No live update since v1348.

## 1 · Verify recent changes before any release

1. e11b91e7 · Muster Fleet: label the button Exit. Click and touch should do what Escape does, without surrender or restart.
2. c02b488c · In battle: Exit → Are you sure? Surrender and return to menu, restart battle, or cancel and keep playing.
3. 37a488a5 · Watch: plain Exit only. No surrender, no loss.
4. 358b98d0 · Main menu at results alongside fight again
5. 885faeb2 · Watch: choose Normal or Hard independently for each side. Test all four combinations.
6. 464ab19b · Direct faction selection for either Fleet Battle side
7. ac815c5b · FPS counter clearance · needs actual phone confirmation
8. 9f91e91a · Armageddon preview
9. b26aa0ef · Camera rotation
10. 42373d8a · Fast-forward enemy turn

## 2 · Battle, device and multiplayer

11. Track down phone stalls and intermittent split replay view · a6f6b399
12. Arc viewer · Custodian reproduced and fixed, 16 comparisons plus 26 earlier checks passed. Original Infidel clip not independently confirmed · 4b5d69f2
13. Test human alternate turns, end damage and faction exceptions, including Ork withdrawals · cb54eb3f
14. Online: editable fleets, full ordnance movement and orders, reconnect after an actual drop · 7f82050b
15. Verify friend duels, party privacy, Quick Match and Elo through results; verify Virus on release. Check Double Tech Heresy against actual mod creators. · 1c15f316
16. Destroy the Docks · clear all seven targets and the reserve quota without changing the rules · 2dcaeb02

## 3 · Scenario eligibility, XR and roster rules

17. 5525d0c2 · faction eligibility audit · see locks226
18. Audit every ship, special rule, upgrade and variant against XR · e1a3588c
19. Audit every faction’s special rules against XR, including exceptions and actual behaviour · 8c4a63e9
20. "P1 · Sort creator fleets by faction and check upgrade limits against sources" · 6c39ee64
21. Reconcile Claude review notes with XR and creator rulings · f8ed31e8
22. Complete faction exceptions, custom hulls, ordnance and outstanding XR scenarios · 80c85eb3

## 4 · Battle miniatures

23. 6d9094b5 · All ships as cute 3D miniatures in the title ship style, with accurate hull and fitted armament. See miniatures221. Total 35 open, 50 finished.

## 5 · Blueprints only

24. P1 · 04 · Identify incomplete PDF coverage and overlooked scenarios · a6b91a47
25. P1 · 03 · Resolve missing blueprint instructions against source pages · 73ae32a9
26. P1 · 05 · Separate unique missions, alternate editions and linked campaigns · c1b528af
27. P1 · 06 · Resolve map scale conflicts without inventing coordinates · 52e4a27d
28. P1 · 03a · Check every map against deployment, entry and objective text · 56c0f717

## 6 · Campaign and review

29. Reconcile Claude 1.1–1.13 against the current build, then campaign tables and restart decision · 1bd8778d
30. Campaign: play through successive sessions and check faction appeals · cfa7c4ca
31. Low priority · Complete playable campaign mode and make all faction campaign trophies obtainable · 8ddc0c9e

Staged: Undo Course, Auto Nearest and friendly-drift order visibility passed focused checks. Include these in the next hands-on regression. Actual live receipt, physical disconnect and intermittent stalls require player evidence. Docks means proving the objective is achievable, not a new training schedule. The model task includes checking the title ship’s blocked dorsal arcs. No unapproved scenario additions.