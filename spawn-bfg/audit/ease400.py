# Human order by work to obtain first discriminating evidence. Digits after the case are H1/2/3.
from pathlib import Path
import re,collections
D=Path('audit'); cases={};txt=(D/'Tuned400-investigation.txt').read_text();flags=(D/'Tuned400-search-and-training.txt').read_text()
for c in re.split('^CASE ',txt,flags=re.M)[1:]:
 n=c[:2]; title=c.splitlines()[0][6:];lines=re.split('^H[123] / ',c,flags=re.M)[1:];assert len(lines)==3
 fc=flags.split('CASE '+n+'  |')[1].split('CASE ')[0]; fs=re.findall(r'^ H[123] \[([^\]]+)\]',fc,re.M);assert len(fs)==3
 for i,l in enumerate(lines,1):
  cases[n+str(i)]=(title,l.splitlines()[0],l.split('Game test: ')[1].split('\n')[0],l.split('Audit: ')[1].split('\n')[0],fs[i-1])
# Cost of first useful screen, not of proving causation. Within tiers prioritize the most direct observations.
groups=[('Existing records · check prerequisites and arithmetic first','551 181 282 302 521 501 073 292 203 091 231 273 331 502 111 383 533 601 583 471 522 503 571 611 191 461 511 193 561', '''Use the selected paired replay read, roster, status flags, verdict or source binding. Reject only for that replay if an essential event is missing. Confirm unrecorded events in a trace; absence of a field is not an observed zero.'''),
('Re-score or stage a small state','432 413 582 623 251 473 552 042 012 013 263 172 303 361 382 603 462 513 612 113 173 343 481 401', '''Freeze the board or final ledger. Vary one threshold, eligibility flag, price or event. Check the sign and the size of the possible effect before spending a whole match. Re-scoring cannot tell us how the pilots would adapt.'''),
('One local hook or decision log','283 093 102 451 071 163 053 233 421 622 271 152 261 311 291 333 422 402 441 443 523 151 041 131 453 431 412 142 232 122 243 202 252 301 371 372 532 593 591 621 083 023 092 153 391 392 143 133 183 452 543 043 022 352 351 393 112 062 101 423 433', '''Add a narrow counter or change one threshold, target tie-break, action or roll at its first eligible occurrence. Record whether it ever fires. For a null result distinguish no opportunity from an ineffective intervention.'''),
('Matched setup or constrained replay','033 051 063 123 171 213 221 241 242 272 293 323 332 342 373 403 463 472 483 542 353 541 061 031 032 052 212 223 262 321 322 363 381 411 482 531 211 313 182 222 132 011 121 442 082 253 162 581', '''Prepare a matched opening or fork at a legal decision. Hold setup, roles and previous actions fixed. Compare the immediate mechanism and final result. Verify both branches were legal or explicitly mark a sensitivity-only intervention.'''),
('New route, coordination, or source-dependent follow-up','553 572 573 613 563 602 512 492 491 493 072 081 103 141 201 281 312 341 362 021 161 592 192 562', '''Additional geometry, unit coordination, a source-valid fixture or a prerequisite mechanic is needed. First prove the legal action and scoring event exist. No claim about printed gameplay from substitute units or proxy victory points.''')]
first={
 '551':'Inventory the attacking fleet and reserves for a Chaos Space Hulk. No hulk means no way to fly one into low orbit.',
 '181':'Count failed Warp Storm return tests. With zero tests in the selected loss, a bad return roll cannot explain it.',
 '282':'Check whether the Planet Killer already spent its gun before the first charge window. Compare spent, broken and charge flags.',
 '302':'Count enemy carrier kills first. With no carrier destroyed there is no kill credit to misassign.',
 '521':'Look for an actual damageable station ID, not merely a map label. Also check the structures stored outside the ship list.',
 '501':'Count mission-designated evacuation ships before asking why none escaped.',
 '073':'Was a landing roll reached? A ship destroyed on approach never rolled poorly at the planet.',
 '292':'Separate withdrawals from deaths. If the Orks all died, last-ship retreat did not produce a draw.',
 '203':'Subtract the recorded escort premium from the end score and check for a lead reversal. That is sensitivity, not proof of bad steering.',
 '091':'Check whether opposition was eliminated below the landing threshold, then inspect stop timing. The final roster alone does not say which happened first.'}
intro='''BATTLEFLEET   /   EASIEST TEST FIRST
400k Tuned vs Normal • all 186 hypotheses, 62 weak sides • 22 Dec 2026

Rank = effort to get a useful answer, not likelihood or potential win gain. Start with the cheapest check that could rule a cause out for a particular loss. A full causal test can cost more. Within each group near-ties are my suggested work order. All interventions below are diagnostic, not new scenario rules. Most sides have only ten original battles. One paired trace per side is not a frequency estimate.

The two-digit case ID and H1/H2/H3 refer to the original worst-first investigation. D = directly reachable by Hard movement search, C = conditional/indirect; N:A = possible capability gap, N:P = existing decision, N:R = rules or setup, N:E = circumstances or dice. These are provisional. Search candidates are not counted as architecture failures. Rank and code are independent.

SEARCH COMPARISON (separate from a causal test)
Hold the 400k checkpoint, seats, scenarios, rosters as drawn, seeds and actual Normal opponent constant. Repeat all accepted fixtures for these sides, not just the defeats. Compare outright wins and record changes in both directions. Show which sides clear 50% with search, which improve but stay below, and which had no opportunity for search to affect a choice. Keep the excluded Docks gate separate. A majority in the original sample is an encouraging flag, not proof: selection on weak results, tiny samples, different use of dice after a switch and many comparisons matter. Confirm on independent openings before declaring a fix. No gain could mean no choice, no switch, a bad ranking, a missing objective, an imbalanced setup or simply noise. A win can bypass a bug rather than repair it.
'''
summary=[];details=[];rank=0;seen=set()
for i,(title,ids,guide) in enumerate(groups,1):
 seq=ids.split();group=f'{i}   {title}   /   ranks {rank+1}–{rank+len(seq)}';summary+=['',group,guide,''];details+=['',group,'']
 for k in seq:
  assert k not in seen;seen.add(k);rank+=1;side,name,test,audit,flag=cases[k];tag=f'{rank:03}   {k[:2]}.H{k[-1]}   {side}';summary.append(tag+' — '+name+f'  [{flag}]');details.extend([tag,name+f'  [{flag}]']);
  if k in first:summary.append('      First: '+first[k]);details.append('First: '+first[k])
  details+=['Game test: '+test,'Code audit: '+audit,'']
assert len(seen)==186 and seen==set(cases)
text='\n'.join([intro,'RANKED INDEX',*summary,'','TEST CARDS  /  SAME ORDER',*details]);assert max(map(len,text.splitlines()))<2000
(D/'Tuned400-easiest.txt').write_text(text);print(text[1650:3040]);print([l for l in summary if 'ranks ' in l])
