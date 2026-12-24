/* Guided Academy lessons: real battles with the real buttons. A coach names the next
   step and ticks it once the game shows it happened. Data and pure checks only. */
const W=Math.PI/2,E=-Math.PI/2
const cruisers=n=>Array.from({length:n},()=>['lunar'])
const foes=n=>Array.from({length:n},()=>['murder'])
const mine=g=>g.ships.filter(s=>s.team===0)
const step=(note,mark)=>({note,mark})
export const guided={
 14:{
  fleet:[cruisers(1),foes(1)],deploy:true,
  steps:[
   step('Both sides roll for deployment. When it is your turn, tap inside your zone, set the facing and press DEPLOY.','placed'),
   step('Roll for the first turn. When your Movement phase starts, tap your Lunar.','selected'),
   step('Tap ahead of the ship to plot a course, then confirm it. A Lunar moves 10–20 cm and may turn once after 10 cm.','moved'),
   step('Every ship has moved. Press END MOVEMENT.','shooting'),
   step('Shooting phase. Tap an enemy in range to fire, or launch torpedoes. Then press END TURN. If a ship has not acted, press again to confirm.','ended'),
   step('Ordnance moves next. In the End phase you roll a D6 and remove that many blast markers, but none touching a ship. Then the enemy takes its turn.','next')],
  report:'A full turn: Movement, Shooting, Ordnance, End. The enemy then does the same.'},
 15:{
  fleet:[cruisers(3),foes(1)],place:[[[4.6,-2.6,W],[4.6,-.4,W],[4.6,1.8,W]],[[-5.2,1.2,E]]],crew:10,
  steps:[
   step('Choose the order before the ship moves. Tap a Lunar and press ALL AHEAD FULL. If it passes, it flies its full speed plus 4D6 cm straight ahead at once.','aaf'),
   step('Tap another Lunar. COME TO NEW HEADING allows a second turn after another 10 cm.','ctnh'),
   step('Tap the last Lunar. BURN RETROS lets it stop or turn at once, but it moves no more than half speed.','retros')],
  help:'If a check fails, you get no more orders this turn. End the turn and try again.',
  report:'All three orders halve batteries and lances. They last until the start of your next turn.'},
 16:{
  fleet:[cruisers(1),foes(1)],place:[[[-2.4,2.6,W]],[[5.2,-3.2,W]]],crew:8,terrain:[['cloud',-4.9,1.5]],
  hurt:{hp:3,crit:{port:1,prow:1}},
  steps:[
   step('Your Lunar has 3 of 8 hits left, so it is crippled: guns, shields and turrets are halved and it is 5 cm slower. Its port and prow weapons are out. Tap the ship.','selected'),
   step('Move it towards the gas cloud, then end your turn. In each End phase it rolls one die per hit left. Each 6 repairs one critical. Lost hits do not come back.','repairs'),
   step('Time to leave. Tap the ship and press DISENGAGE, move it, then press END MOVEMENT. The cloud adds 3 to the Leadership you need to roll under.','away')],
  help:'A failed test means no shooting or orders this turn. Try again next turn.',
  report:'The Lunar got away. A crippled ship that leaves gives the enemy 25% of its points instead of all of them. An undamaged one gives 10%.'},
 17:{
  fleet:[cruisers(3),foes(3)],place:[[[4,-2.6,W],[4,-.6,W],[4,1.3,W]],[[1.35,-2.6,0],[2.1,-.6,0],[2.2,2,0]]],crew:10,
  wounds:[{},{hp:3},{shieldsGone:true}],
  steps:[
   step('RAM. Tap the top Lunar, press ALL AHEAD FULL and accept the ram. If its Leadership test passes, it rolls a die for each starting hit. Shields do not help.','ram'),
   step('BOARD. The middle Murder is down to 3 hits. Move the middle Lunar until its base touches the Murder’s base.','contact'),
   step('Move the bottom Lunar closer too, then press END MOVEMENT. Tap the middle Lunar and press BOARD. A boarding ship cannot fire. The fight happens in the End phase.','board'),
   step('TELEPORT. The bottom Murder has lost its shields. End your turn with the bottom Lunar within 10 cm and accept the teleport attack.','raid')],
  help:'Missed one? It is still open next turn.',
  report:'Ramming needs All Ahead Full and a Leadership test. Boarding favours the ship with more hits left. Teleport attacks need the target’s shields down.'},
 18:{
  fleet:[cruisers(3),foes(1)],place:[[[4.8,-3,W],[4.8,-1,W],[4.6,2.1,W]],[[-5.2,1.2,E]]],crew:10,
  terrain:[['cloud',3.2,-3],['rocks',3.2,-1],['planet',2.8,1.6]],
  steps:[
   step('Move the top Lunar into the gas cloud. A cloud acts like one blast marker: it slows the ship and takes down a shield.','cloud'),
   step('Move the middle Lunar into the asteroids. It must pass a Leadership test or take D6 hits. Asteroids also block shooting.','rocks'),
   step('The bottom Lunar starts in the planet’s gravity well. Tap it and press ORBIT TURN for a free turn towards the planet, before or after its move.','orbit')],
  help:'If you are asked to enter low orbit, press STAY.',
  report:'Clouds slow you, asteroids test your crew and block fire, and gravity gives a free turn of up to 45° towards the planet.'},
 19:{
  fleet:[[['lunar'],['lunar'],['sword','sword','sword']],[['murder'],['murder'],['idolator','idolator','idolator']]],
  place:[[[2,2.9,W],[.2,3.1,W],[5.6,-.7,W]],[[1,1.2,W],[.6,.35,W],[2.3,-1.2,E]]],crew:8,hold:[0,1],
  steps:[
   step('Your Lunars have already moved. The three Swords are one squadron. Move each one towards the Idolators. End with every Sword within 15 cm of another.','formation'),
   step('Press END MOVEMENT.','shooting'),
   step('Tap a Lunar, then the closer Murder. Each gun must fire at the closest enemy in its arc unless you pass a Leadership test.','closest'),
   step('Tap the other Lunar, then the Murder behind. That needs 2D6 no higher than its Leadership. If it fails, it can still fire at the closest enemy.','priority'),
   step('Tap a Sword, then an Idolator. The squadron adds its guns together. Hits go to the nearest Idolator until it dies, then to the next.','massed')],
  help:'Missed one? It is still open next turn.',
  report:'Shooting past the closest enemy needs a Leadership test, taken once a turn for each ship or squadron. A squadron moves ship by ship, fires together and stays within 15 cm links.'},
 20:{
  fleet:[[['dictator'],['dictator']],[['murder'],['devastation']]],place:[[[3.1,.2,W],[3.3,2.5,W]],[[1.5,.2,0],[-.5,2.4,E]]],crew:10,hold:[0,1],refit:[['ab85']],
  steps:[
   step('Your carriers have already moved. Press END MOVEMENT.','shooting'),
   step('STRIKE. Tap the top Dictator, press ALSO: ATTACK CRAFT, then press the mix button until it reads 2 Fighters + 2 Bombers. Tap the Murder.','strike'),
   step('PATROL. Tap the bottom Dictator, pick ATTACK CRAFT again and set 4 Fighters. Tap that same Dictator. They stay with it and meet enemy ordnance first.','patrol'),
   step('Press END TURN, then KEEP to hold the wave on course. Turrets shoot first. Each fighter left gives one bomber 3 attacks. Others roll D6 minus the turrets. Don’t brace, or you can’t reload next turn.','after:strike'),
   step('Your bays are empty. Tap the top Dictator and choose RELOAD ORDNANCE before you move it. If it braced or the test fails, try next turn.','reload'),
   step('BOATS. Move both ships and press END MOVEMENT. Tap the top Dictator, pick ATTACK CRAFT, set 4 Assault Boats and tap an enemy. Each one that lands makes a hit-and-run raid.','boats'),
   step('Press END TURN, then KEEP to send them in.','after:boats')],
  help:'You may have one marker in play for each launch bay in your fleet.',
  report:'Fighters protect, bombers damage and assault boats break systems. Attack craft ignore shields. Launching empties the bays until you Reload Ordnance.'},
 21:{
  fleet:[[['mars'],['dictator']],[['murder'],['murder']]],place:[[[3.6,1.1,W],[3.2,2.7,W]],[[-.4,1.1,0],[1.3,2.9,E]]],crew:8,hold:[0,1],
  refit:[[],['mineSwap']],mines:[[2.9,1.7],[2.2,2.3]],
  steps:[
   step('Your ships have already moved. Press END MOVEMENT.','shooting'),
   step('NOVA. Tap the top ship, a Mars. Press FIRE NOVA CANNON, then tap the far Murder. It must land 30 to 150 cm away. Two faces in six stay on target. Any other scatters.','nova'),
   step('MINES CLOSING. Send fighters. With the Mars selected, press the mix button until it reads 4 Fighters, then LAUNCH ATTACK CRAFT. Tap the farther orange mine.','scramble'),
   step('LAY YOUR OWN. The bottom Dictator gave up all its launch bays for mine launchers, so it has no attack craft. Press END TURN, then LAUNCH.','minelay'),
   step('Press KEEP to send the fighters in. Each mine they touch is removed along with one squadron, and the rest fly on.','sweep'),
   step('Every mine flies 10 cm towards its nearest enemy in each ordnance phase. On contact it rolls 8D6 against armour and ignores shields.','after:minelay')],
  help:'Fire everything you want to before you end the turn.',
  report:'A nova hit does 1 hit to each ship it touches, or D6 to one under its centre. Shields work. The gun needs no reload, but can’t fire on most orders or when crippled. Fighters are the answer to mines. Bays and mine launchers must Reload Ordnance.'}}
/* What the table shows right now. The caller keeps every mark once seen, because orders and
   phases reset each turn. */
export function coachMarks(g,shotTurn,touches,meet,when={}){
 const own=mine(g),live=g.actor===0&&/^(move|shoot)$/.test(g.phase),moved=live?own.filter(s=>s.moved):[]
 const placed=own.length>0&&g.units.filter(u=>!u.team).every(u=>u.placed)
 const later=!!shotTurn&&live&&g.turn>shotTurn
 const escorts=own.filter(s=>s.escort)
 const since=Object.keys(when).filter(k=>live&&g.turn>when[k]).map(k=>'after:'+k)
 const facts=[
  ['placed',placed],
  ['selected',live&&g.phase==='move'&&g.ships[g.sel]?.team===0],
  ['moved',moved.length>0],
  ['contact',!g.busy&&moved.some(s=>s.order!=='aaf'&&g.ships.some(t=>t.team&&!t.dead&&meet(s,t)))],
  ['board',own.some(s=>s.board)],
  ['formation',live&&escorts.length>0&&escorts.every(s=>s.moved)],
  ['reload',own.some(s=>s.order==='reload')],
  ['away',own.some(s=>s.disengaged)],
  ['orbit',own.some(s=>s.orbitA)],
  ['shooting',live&&g.phase==='shoot'],
  ['ended',!!shotTurn&&g.phase!=='shoot'],
  ['next',later],
  ['repairs',later]]
 const orders=moved.map(s=>s.order).filter(Boolean)
 const crossed=g.terrain.filter(t=>own.some(s=>s.moved&&touches(t,s))).map(t=>t.kind)
 return [...facts.filter(f=>f[1]).map(f=>f[0]),...orders,...crossed,...since]
}
export function coachStep(n,seen){
 const i=guided[n].steps.findIndex(q=>!seen.has(q.mark))
 return i<0?guided[n].steps.length:i
}
/* view: 'desk', 'tall' (upright phone, where the table is turned a quarter) or 'wide' (sideways phone). */
export function coachLine(a,view='desk'){
 const {steps,help}=guided[a.n],i=a.step||0
 if(i>=steps.length)return 'ALL STEPS DONE\nThe lesson ends when the enemy’s turn is over.'
 const {note}=steps[i],text=view==='tall'?note.replace(/\btop\b/g,'right').replace(/\bbottom\b/g,'left'):note
 const orders=view!=='desk'&&/ALL AHEAD|NEW HEADING|RETROS|RELOAD ORD/.test(note)
 const extra=orders?' (Tap ORDERS first.)':view==='desk'&&help?'\n'+help:''
 return 'STEP '+(i+1)+' / '+steps.length+(view==='wide'?' · ':'\n')+text+extra
}
/* A lesson cut short by the battle ending is offered again. */
export function coachResult(a){
 const done=(a.step||0)>=guided[a.n].steps.length
 return {repeat:!done,report:done?guided[a.n].report:'The battle ended before every step was done. Try again.'}
}
