# Map and diagram review (Claude, 15 Dec 2026)

Scope: the 211 queued fan scenarios in `audit/missionQueue984.json` and their sheets in
`audit/blueprintMaps991.json` (atlas PDF on the CDN). OCR text extractions were not re-checked.

## Verdict

Savi's sheets mostly say the right thing, but most are not in the booklet's style and many are
not to scale, so a player cannot measure off them. `atlas/draw.mjs` redraws every grid sketch in
the booklet style, to scale, and `atlas/booklet/` holds the result (one SVG and PNG per sketch).
These redraws should replace the grid sketches in the atlas.

| Sheet kind | Count | Finding |
|---|---|---|
| Archive redraw | 96 | Prior Claude's redraws of printed maps (BFG-Scenarios `extracted/redrawn`). 27 printed originals are not to scale; Savi's note "use written distances only" is the right handling. Pass. |
| Grid sketch | 99 | Faithful to the text in most cases, but drawn not to scale (Breakthrough's 20cm strips drawn ~13cm), no dimension arrows, small mixed-case labels, and illustrative positions drawn the same as rules. Replaced by the to-scale redraws. Errors below. |
| Distance study | 5 | Fine as working notes; not player-facing. |
| Reference tree, Sector, Entry study | 10 | Flowcharts and lane diagrams, not maps. Keep out of the player-facing atlas or label them "not a map". |
| Original scan | 1 | Pass. |

## Booklet style, as the redraws apply it

White table, thin black outline, bold capital labels, dashed double-headed dimension arrows
labelled "Ncm". Added on top of the booklet so illustration is never mistaken for rule:
geometry whose size the text states is black and dimensioned; geometry the sketch only
illustrates (a marker's exact spot, an unstated ring) is grey, dashed and carries no number.
The header says "to scale · grey: illustration only".

## Errors in the grid sketches

`atlas/check.mjs` compares every distance a sketch implies against every distance its text
states (plus the table size and complements). 49 sketches imply distances the text never
states. Most are marker positions the text leaves open; those are illustration and are now grey.
The real errors:

1. **152 Awakening in the Labyrinth:** the asteroid ring is drawn at 35-40cm. The text says
   "an asteroid ring at 25cm distance and 5cm wide", and Savi's own review says 25. The ring
   also runs off the table. Fix: ring from 25 to 30cm, planet far enough into its quarter.
2. **Invented 25cm rings** in 86 Rath's Last Stand, 91 Evacuation of Sy'Lklell, 118 Antioc 1,
   127 Laurentix, 150 The Truth of Scheming. No text states 25cm. 86 even says Circe is a
   large planet with a 30cm gravity well. Fix: draw the planet's gravity well at the size the
   text or the rulebook gives, or drop the ring.
3. **86 Rath's Last Stand:** "both rings 10cm from the edge of the planet" is not drawn.
4. **Label collisions** (renderer bug, fixed in the redraws): 86 CIRCE/NAVY, 148 WORLD/DOCK.

Checked and passing: 042 Raiders, 048 The Chart, 066 Death and Glory, 089 Cruiser Crash,
153 Supply and Demand, 165 Ork raiders vs convoy, 181 The Haven (45 = 30 + 15, as written),
189 Exterminatus BBGM.

## Tools

- `node atlas/check.mjs <scenario text root> <out dir>` writes the SVGs and `report.json`
  with every unstated distance. The text root is the BFG repo at the commit the queue cites.
- `atlas/draw.mjs` exports `parse(drawing)` and `svg(sheet, title, stated)`.
