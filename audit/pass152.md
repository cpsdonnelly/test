# Follow-up · 14 Dec 2026

[80k, comparative tests and remaining work](/cdn/value.b83f2cef313c5c9351d4e58d21141775378959937e54dc78614078d6d10b203b.md). No release, AI change, preset replacement or play changes. Both archives retained separately.

Archive145: inspected completed gzip records up to each file's own read boundary; these include partially completed training steps. No empty callbacks, invalid turn progressions, sides or malformed score pairs detected. Not a test of scoring correctness. Prior 961: 4,207 games / 59,183 positions, final scores only. Split-role 1001: 20,121 games / 283,122 positions, current and final scores and presence of fleet. 30 scenarios in each. Same key and seat recur 2,000 / 10,012 times respectively; by design both perturbations replay the same seed, so do not remove those pairs. Separate weights-aware audit in progress. Do not pool across runs.

Career151: 720 inputs (renown 1–60 across 12 factions), thresholds, Fortune, relative Ld, synapse and Inquisition reroll parsing. Perks152: 24 simulated musters, 6 ranks per list with three capital ships, take first option. Checked award counts and presence on a mustered ship. Tau crew bonuses assigned to flagship, Dracons kept off it. Also Chaos marks and Ork kustom upgrades. Not a legal-list sweep, choice-by-choice restriction check or playthrough. Physical phone, human duel/reconnect, live awards, remaining blueprint and faction checks still open.

Weights-aware follow-up completed: no repeated opening + seat + weights tag inside either archive. Current stream at reread: 20,194 games, 284,163 positions; prior archive 4,207 games, 59,183 positions. Both contained all 30 scenarios and passed the same structural checks. Different read boundaries; not additional independent samples.
