# Campaign map audit • 21 December 2026

**Scope:** strategic control maps under Campaigns, not the one-battle deployment pictures or fan story arcs. Read-only. No roster, map, rules, training, publication or device save was changed. One register per fleet list does not imply one sub-sector per list.

## Sources

- [Official Remastered, creator repository](https://github.com/cpsdonnelly/BFG/blob/d623e59d67491d11c4f258762e6896c100f82fd3/remastered/BFG_Remastered_Official_Rulebook.pdf) pp.146–147 (choose sub-sector and starting systems), 150–151 (location, supply, control), 155 (repairs), 160 (routes, special systems), **161 Gothic**, **177 Armageddon**, **190 13th Black Crusade**. Also [Remastered v1.11](https://www.specialist-arms.com/bfg/BFG-Remastered-Official-Rulebook-v1-11.pdf), same page numbers.
- [XR Companion ch.15 at the same revision](https://github.com/cpsdonnelly/BFG/blob/d623e59d67491d11c4f258762e6896c100f82fd3/bfgxr/rules/15_campaigns.md): lines 19,25–29,75–114,128,328–337,388–458. Uses different encounter tables from Remastered p.150: do **not** infer a raid classifier bug merely from that difference. The Companion explicitly omits XR plates 138–141. The repository's split XR rulebook stops at p.102. The figures here are Remastered, not a claim of matching the absent XR images.
- `atlas161.json`, `atlas177.json`, `atlas190.json` are **non-playable** readings. Each node = [label, literal symbol, x, y] on the 1.8× full page, x right, y down. Each pair of zero-based local indices is one undirected channel. Coordinates locate marks, not distances. No joining charts or interpreting the duplicated sub-sector code as a unique key. Notes record uncertain small print; blank labels mean no legible printed name, not permission to use a fabricated one. No name or channel is sourced from the old war.

## Rule boundaries and unresolved items

- The seven Gothic charts show six system-specific Blackstones (optional planetary defence paid normally per XR) and one Port Maw naval base. Only **the Port Maw system** doubles planetary defences, never the entire sub-sector. A ship profile or a fleet name is not a map-specific rule.
- Five Armageddon charts. Golgotha's I lacks a Remastered key entry. XR identifies it as infested: civilised for Orks, uninhabited otherwise; double negative Ork renown modifiers after a loss in an owned infested system. Do not hardwire a single generic grade.
- Twelve Black Crusade charts. XR Medusa/Cadia correspond in the list comparison to Remastered Medusan/Cadian, not changes to the printed names. Eidolon has two ? symbols. XR calls these unknown; no repair, defence or supply type assigned here. No guessed routes between maps. Optional combined maps would need separate evidence or a creator decision.
- These are strategic plates, not instructions to substitute battles. XR's Third Armageddon War and Black Crusade scenario sequences, main/raider lists and appeal options are separate from connectivity. The creator's primary-elimination ending supersedes the book deadline. A valid test cannot require a deadline win.

## What the game actually uses

`campaignBook` iterates LISTS; `openCampaign` takes a fleet id. `recallCampaign`, `drawWarMap`, the enlistment chart and `front` refer to the same seven systems and routes. Both layouts are fixed diamonds. `chart` starts a new war with indices 0 and 6, not a roll and two system choices. `yards23` supplies seven fixed types before overrides. `briefing375`, `settle91`, `plotStart`, station exchanges, hidden bases and damage income all depend on this index space. `recordCampaign` stores fleet data, not a book chart identifier. No sub-sector selection via the register. No way to validate a real campaign run on an absent map. Do not rename these seven nodes to pass a presence test.

**Save safety:** never reinterpret earlier holdings, damages, bases or outstanding choices against another chart. A future change needs stable plate and node IDs, separate legacy restore, front/target/briefing/settlement agreement, and both entry paths. No replacement is authorized by this check.

## Results · no printed chart is selectable (0/24)

One combined run of `python3 audit/campaignMaps.py /tmp/officialCamp.pdf /tmp/officialCamp111.pdf` (includes the Node sandbox probes). All 24 embedded map panel image digests and positions matched in the two Remastered files. This does not compare overprinted text. Inspected the route redraws side by side with the full rendered panels. The 24 graphs have 209 system marks, 235 distinct local links, and a path for every one of the 1,972 ordered pairs of distinct systems on the same chart. **This is connectivity, not 1,972 battles or playable campaigns.** Six blank names and two unknown grades remain unresolved. No XR map image comparison: the old standalone 2017 XR PDF located separately has only 66 pages. `Pairs` counts possible from/to pairs; `Max` is the longest shortest path in jumps. Reading notes are provisional, not corrections to the book. On Justicar, e.g., Del may read Dal; do not promote tentative spellings to canonical labels.

|Page|Sub-sector|Systems|Links|Pairs|Max|Reading notes|
|---|---|---:|---:|---:|---:|---|
|161|Bhein Morr|11|12|110|5|Header 1-565/6/GS/NW also printed for Lysades. Oechalia, Fularis, Mastado and Stranivar readings uncertain.|
|161|Gethsemane|11|12|110|5|Lashattau and Fier readings uncertain.|
|161|Lysades|11|11|110|4|Header repeats Bhein Morr code. Tarantis, Vindalex and Corlini readings uncertain.|
|161|Cyclops Cluster|14|16|182|7|Denerair, Thanet, Halemnet, N'man and Verstap readings uncertain.|
|161|Port Maw|12|13|132|4|TR/0524/GS/PW-L, Kueghan, Marinas, Walpurgis and Kjilman IV readings uncertain.|
|161|Orar|12|15|132|6|Helwurld, 201/23/GS/N.354, AG108/GS/N, Corain and Gile's World readings uncertain.|
|161|Quinrox Sound|10|12|90|4|Phroti, Corilia, Brigia, Eziam and Savaven readings uncertain.|
|177|Justicar|9|14|72|4|Small raster type: Keynes and Del uncertain.|
|177|Voss|10|12|90|5|Eyueow, Desos, Pseuvoss and Yarrs uncertain at source resolution.|
|177|Desedna & Paleoth|10|13|90|5|Horkins, Konaeger and Leyap uncertain. Heading lacks Sub-Sector suffix.|
|177|Armageddon|15|15|210|8|Arphista Penitens is one two-line label. Readings Arphista, Semtexia, Basquit, Ruis, Noctan and final E of Memphis E uncertain.|
|177|Golgotha|10|13|90|5|Five I marks despite no I entry in the page key. Demios, Golgarus, Demiral and IW/237/AS/93 uncertain. Bright speck overlaps final letter of Ulap; uncertain.|
|190|Scelus|3|2|6|2|Vermaard spelling uncertain.|
|190|Medusan|4|4|12|2|Medusa printed U.|
|190|Caliban|3|2|6|2|Terraq spelling uncertain.|
|190|Eidolon|2|1|2|1|Unknown is printed. Both question marks are printed but absent from the page key.|
|190|Belial IV|4|4|12|2|Elorde and Arias Maior readings uncertain.|
|190|Scarus Sector|12|15|132|6|Gudrun clipped at lower border. Ulant, Skyren, Nysa Stromlo and Quinx spellings uncertain.|
|190|Nemesis Tessera|4|3|12|3|Eastern A unnamed. Chima Lomas and Ovaris Gulag readings uncertain.|
|190|Sentinel Worlds|9|10|72|4|Four U marks unnamed. Short solid vertical stroke joins 3 to 4; diagonal to 6 runs from 3. Setvan and Ortenes uncertain.|
|190|Chinchare|6|7|30|3|Central label appears Chincare, unlike CHINCHARE heading; reading uncertain.|
|190|Corona Sector|3|2|6|2|Phonosar uncertain.|
|190|Agripinaa Sector|12|13|132|6|Yayor, Lelithar, Finreht, Albitern and Sarlax readings uncertain.|
|190|Cadian Sector|12|14|132|6|Northeastern M unnamed; Barisa printed beside A. Fremas, Demios Binary, Xersia and Exeltra Minor readings uncertain.|

## Current game · simulated, not live

All 24 list entries opened the same Anchor, Geth, Morrow, Bastion, Cinder, Vesper, Crown chart. No opening fleet validation errors. Eight reciprocal links. 127 nonempty holding sets, 348 legal player briefings with the remainder assigned to the rival. The front and briefing agreed with this sandbox graph. The seven ordinary repair grades at six renown thresholds with a fixed six for Penal, and a staged uninhabited −100 defender cap, passed. These do not test the printed systems.

**Control failed.** 14 staged settlement calls. The opening raid cases made no permanent transfer. Four discrepancies vs Remastered p.151 and XR ch.15 §Spoils of War:

- Attack Morrow and lose → Cinder transferred to the defender. It was not the battle site.
- Defend against an attack on Cinder and win → Geth awarded to the defender.
- Inject a stale Crown target with only Anchor controlled → a victory substituted Geth. Defensive test, not evidence the chart allows a Crown click.
- Inject an enemy victory at Vesper when Cinder and Vesper both border Crown → Cinder lost instead. Not a reproduction of ordinary enemy target selection, which tends to choose the first holding.

`settle91` uses winner rather than successful attacker and can fall back to another legal system. Separate real gameplay from injected states. Review explicit exceptions such as Ork double invasion separately. Next correction: bind capture to the actual attacking side and fought location; never silently substitute another system. Keep raids temporary and creator victory rule intact. Then wire sourced charts, preserving all old saves. No new human campaign, end-to-end restart, full event or award test. No release or approval.

21 Dec follow-up · Historical failures above retained. All four cases now give the correct result in the 14 staged settlement calls. Player claim/decline checked separately in campaignJourney; no real device restart. Printed maps remain audit-only.
