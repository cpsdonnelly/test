# B1 · Printed upgrade evidence, 16 December · follow-up to [565](pages565.md)

**139 current shorthand rows: 62 single pages, 3 exact sets, 74 still containing a range.** One of the 75 resolved. Another gained two precise references but remains mixed. No scan certification, price ruling, eligibility decision or change to play.

## Evidence that changes the index

- **cutters421** (“Gun-cutters · half bays rounded up”) — [04:90–102](https://github.com/cpsdonnelly/BFG/blob/8fe350fb2496b675f8ec43d532c532bf5a071b8f/bfgxr/rules/04_inquisition-grey-knights.md#L90-L102). The Inquisitorial Fleet Detachment heading explicitly credits **Imperium 108**. Line 102 grants the free replacement to Navy and Mechanicus vessels embarking an Inquisitor and says “reduces its launch bay strength by half (rounding up)”. This covers the upgrade itself. The old 04:11 under 04:5 (99–101) additionally discusses craft behaviour; its exact page is still unknown. The internal p.64 pointer in line 102 is not an Imperium citation. Corroboration: `bfgxr/CHANGES.md` 235–248.
- **mineSwap** — [03:152–175](https://github.com/cpsdonnelly/BFG/blob/8fe350fb2496b675f8ec43d532c532bf5a071b8f/bfgxr/rules/03_space-marines.md#L152-L175). Previously only Dominion was indexed. The Crusade heading at 152 explicitly gives **Imperium 148**, grant at 163; Dominion 165 gives **149**, grant at 175. Both replace all bays on up to two cruisers at +5 per bay. Added the explicit Bakka exclusion (01:166 → 178, **93**) and Stormbird exclusion (07:248 → 263, **55–56**, not narrowed). No inference that the Navy paragraph covers Bakka. The general Navy ordnance block has a p.89 credit in `CHANGES.md` 259–264, but that note discusses torpedoes and the ram, not specifically the mines clause; retained the range.

## Open work by source span

Each row counted once; multi-book rows in the last group. Use the [concordance](SHIP_AUDIT.md#shorthand-concordance-generated-from-xr) for IDs. Numbers below are one-based **chapter lines**, not printed numbers.

| Primary source | Rule spans still requiring matching printed leaves |
|---|---|
| 01 Navy | 15,22,32,34,42,45,51,66; profile credit at 1 only |
| 02 Mechanicus | 88,90–91,97–99; 1 is a faction range |
| 03 Marines / 04 Inquisition | 03:77 and 04:46; internal cross-references do not locate those profiles |
| 05 Traders | 95,99 (Brig choices, not the worked example); 232–235 (Cutter and Notables); 291 → 297,305 (Pirates). 317 credits High-Risk Convoys only. `CHANGES.md` 439–454 distinguishes illustrations from source profiles. |
| 07 Chaos | 5 → 37 (daemonship costs); 63,93; 222–236,248,265,278 (shared Champion option at 230 cannot be assigned to one heading) |
| 09 MMS / 10 Necrons | 09:185,194,205 require MMS v2.0, not XR equivalents. 10:77,85 give a rule range; 192 supplies a separate price, not a rule locator. |
| 12 Tau | 43–45,55–56; 110 → 120 (personal flagship); 138 → 154 for Empire mines, separate from 156 → 167 for Demiurg |
| 13 Tyranids | 216 → 220,222,226,230,232,234,236,238. Single credit Xenos 112–113. Neither a split between templates and options nor the page of the optional node follows from this. 210 on 111 does not resolve a second hull. |
| Mixed | Grand Cruiser variants 01:22–24 + 07:73–75; mines 01:140,178; 02:115 → 123; 03 and 07 as above plus 07:232; 04:64 → 76; 05:241 → 259 and 263 → 285; 09:322; 12 as above. |

## Source inventory and regeneration

Checked [repository archive](https://github.com/cpsdonnelly/BFG/tree/8fe350fb2496b675f8ec43d532c532bf5a071b8f/bfgxr) `8fe350fb2496b675f8ec43d532c532bf5a071b8f`, `rules/_index.txt`, printed credits and relevant passages, Companion DOCX text for the two-page Pirate and bio-cruiser headings, and relevant `CHANGES.md` notes. The only PDFs in this archive are copies of the alternate activation draft. The ship JSON is not original pagination. The separate scenario inventory is not a source for these fleet books. No matching original leaves verified; the Specialist Arms MMS v2.0 announcement (`topic=208.195`) returned 404. Standalone faction books and different editions were not substituted. A printed locator here means an explicit original-book credit in the supplied compilation.

From the game root with the extracted `bfgxr/rules` directory as `$RULES`:

```
python3 audit/alias526.py "$RULES"
python3 audit/alias526.py "$RULES" --check
```

The second invocation recomputes the unmatched names from the game's upgrade table and verifies both generated outputs without writing. The pinned chapter digest and clause checks run before output. The historical preamble of SHIP_AUDIT is preserved, not generated.

Handoff check, 16 Dec: both generated indexes reproduced byte for byte from the supplied transcriptions. Checked cutters421 and mineSwap in the generated table. This establishes internal agreement only, not original print verification. No game rules changed.
