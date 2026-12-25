// The table: a black-velvet starfield mat 180 x 120 cm (18 x 12 m in the world, 1 cm = 0.1 m), a faint 10 cm grid,
// nebula drifts, and what the game marks on it: ship bases, the move fan of a selected ship, its fire arcs.
export const schema = "bool";
export const local = true;
// marks: rows of vec4f the game (game.js) writes, then hands to gpu.writeBuffer.
// 0: selected x, z, yaw, mode (0 none, 1 move, 2 shoot)   1: min move m, max move m, pivot m, turn limit rad
// 2: arc ranges m: front, left, right, rear (0: none)   3: hover x, z, valid (1/0), shown (1/0)
// 4: board half width, half depth, base radius, time   5..7: terrain: x, z, radius, kind (1 planet, 2 asteroids)
// 8..47: ship bases: x, z, team + base radius (-1 empty), state (0 idle, 1 selected, 2 a target, 3 done)
// 48: deployment zone: z from, z to, team, shown (1/0)   50..55: where a unit being placed would stand: x, z, radius, valid (1/0, -1 none)
// 63: the sunward edge: direction x, z, its light counts (1/0), shown
export const marks = new Float32Array((66 + 128 + 12 + 129) * 4) // 64..65 table & cohesion; 66+ moved squadron members;
// 194..199 direct-fire inserts, Nova min/max. 200..205 same for moving pose.
// tmarks: celestial phenomena, two rows each: [x, z, a (radius / half length / outer radius), kind] [b (half width), turn, gravity well, inner radius]
//   kind 1 planet, 2 asteroid field, 5 gas/dust cloud, 6 warp rift, 7 gas ring, 8 asteroid ring, 9 moon; +20 a piece being placed, +40 where it can't go
// Rows 48–63 reserved for overlays; overflow terrain starts at 64.
export const tmarks = new Float32Array(108 * 4);
export const buffers = { marks, tmarks };
export function mesh(m) {
  m.vertex(-.5, 0, -.5); m.vertex(.5, 0, -.5); m.vertex(.5, 0, .5);
  m.vertex(-.5, 0, -.5); m.vertex(.5, 0, .5); m.vertex(-.5, 0, .5);
}
export const globes = having("planet", "at", "size", "color");
export const shader = `
fn pn(x: f32) -> f32 { return fract(sin(x * 91.7) * 4375.5); }
fn orbitalDisc(q: vec2f, tn:vec3f) -> vec3f {
  let n = vec3f(q.x, sqrt(max(0.,1.-dot(q,q))), q.y);
  let lat = n.y + .06 * sin(n.x * 9. + n.z * 4.) + .03 * sin(n.z * 23.);
  let band = .5 + .5 * sin(lat * 19.) * .7 + .3 * sin(lat * 47. + 1.);
  let grey = max(tn.r, max(tn.g, tn.b)) - min(tn.r, min(tn.g, tn.b)) < .08;
  var col = mix(vec3f(.16, .02, .12), vec3f(.75, .26, .05), band);
  if (dot(tn, vec3f(1.)) > .05) { col = mix(tn * .18, tn * 1.1, band); }
  if (grey) { let cr = pn(floor(n.x * 9.) + floor(n.y * 9.) * 7. + floor(n.z * 9.) * 13.); col = vec3f(.32, .3, .29) * (.75 + .3 * cr) * (1. - .35 * smoothstep(.3, .1, length(fract(n.xz * 4.5) - .5))); }
  col = mix(col, vec3f(.9, .7, .2), smoothstep(.85, 1., band) * .4);
  let spot = length(vec2f(n.x - .35, (n.y + .25) * 1.6)); col = mix(col, vec3f(.55, .08, .05), smoothstep(.16, .1, spot));
  let sun = sunDirection(); let l = max(dot(n, normalize(sun)), 0.);
  let rim = pow(1. - n.y, 3.);
  return tonemap(col * (.055 + .65 * l) + vec3f(1., .75, .2) * rim * (.09 + .4 * l)).rgb;
}

var<storage, read> marks: array<vec4f>;
var<storage, read> tmarks: array<vec4f>;
struct VertexOutput { at: vec3f }
fn bh2(p: vec2f) -> f32 { return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453); }
fn bnoise(p: vec2f) -> f32 {
  let i = floor(p); let f = fract(p); let u = f * f * (3. - 2. * f);
  return mix(mix(bh2(i), bh2(i + vec2f(1., 0.)), u.x), mix(bh2(i + vec2f(0., 1.)), bh2(i + vec2f(1., 1.)), u.x), u.y);
}
fn bfbm(p: vec2f) -> f32 { var s = 0.; var a = .5; var q = p; for (var i = 0; i < 5; i++) { s += a * bnoise(q); q = q * 2.03 + vec2f(1.7, 9.2); a *= .5; } return s; }
fn stars(p: vec2f, scale: f32) -> f32 {
  let q = p * scale; let cell = floor(q); let h = bh2(cell);
  if (h < .93) { return 0.; }
  let c = vec2f(bh2(cell + 3.1), bh2(cell + 7.7)) * .8 + .1;
  let d = length(fract(q) - c);
  return smoothstep(.09, 0., d) * (h - .93) * 14.;
}
fn arcOf(rel: f32) -> i32 {
  let a = abs(rel);
  if (a <= .7854982) { return 0; } if (a >= 2.3560945) { return 3; }
  if (rel < 0.) { return 1; } return 2;
}
fn ring(d: f32, r: f32, w: f32) -> f32 { return smoothstep(w, 0., abs(d - r)); }
// Rims are one tactical overlay in both the moving and stationary frames.
fn rangeInk(r:f32,angle:f32,outer:f32,start:i32,ice:vec3f)->vec3f{
 let face=arcOf(angle);
 let w=clamp(length(camera.at)*.0028,.024,.076);
 var col=vec3f(0.);
 let side=abs(cos(angle*2.))*r;
 if(outer>0. && r<outer+w){
  col+=ice*(.068+.98*ring(r,outer,w)+.57*smoothstep(1.6*w,0.,side));
  for(var j=0;j<4;j++){
   let inner=marks[start+j][face];if(inner<=0.){break;}
   col+=mix(ice,vec3f(1.),.34)*(.98*ring(r,inner,w)+.065*smoothstep(inner+w,inner-w,r));
  }
 }
 let high=marks[start+5][face];
 if(high>0.){
  let low=marks[start+4][face];
  if(r>low-w && r<high+w){
   let stripe=.28+.72*smoothstep(.02,.24,cos(angle*66.));
   let rim=ring(r,low,w)+ring(r,high,w);
   col+=vec3f(.86,.21,1.)*(.084+stripe*1.45*rim+.79*smoothstep(1.85*w,0.,side));
  }
 }
 return col;
}
fn sectorInk(d:vec2f,bearing:f32,ranges:vec4f,arrow:bool)->vec3f{
    let r=length(d);let angle=atan2(dot(d,vec2f(cos(bearing),-sin(bearing))),dot(d,vec2f(-sin(bearing),-cos(bearing))));
    let ice=vec3f(.07,.82,1.);var col=vec3f(0.);
    let reach=ranges[arcOf(angle)];
    col+=rangeInk(r,angle,reach,200,ice);
    // This compass is attached to the planned prow, even for equal range on all bearings.
    if(arrow){
      let along=dot(d,vec2f(-sin(bearing),-cos(bearing)));
      let side=abs(dot(d,vec2f(cos(bearing),-sin(bearing))));
      let stem=length(vec2f(side,along-clamp(along,0.,.7)));
      let arrow=abs(along+.98*side-.73);
      col+=vec3f(.31,.96,1.)*(.78*ring(r,.29,.035)+1.4*smoothstep(.041,.012,stem)+1.5*smoothstep(.054,.015,arrow)*smoothstep(.21,.16,side));
    }
    return col;
}
fn courseInk(v:vec2f,f:vec2f,R:f32)->vec3f{
    let ice=vec3f(.07,.82,1.);var col=vec3f(0.);
    let h=dot(v,f);let x=abs(dot(v,vec2f(-f.y,f.x)));
    let len=clamp(R*2.25,.29,.56);let u=h/len;
    let beam=len*max(.05,min(.35,min(.26+(u+.6)*.3,(1.-u)*.91)));
    let sd=max(x-beam,abs(h)-len);
    col+=ice*(.26*(1.-smoothstep(.0,.014,sd))+.95*(1.-smoothstep(.004,.027,abs(sd)))+.5*ring(length(v),R,.019));
    return col;
}
fn fragment(c: VertexOutput) -> vec4f {
  let p = c.at.xz; let info = marks[4]; let hw = info.x; let hd = info.y; let R = info.z; let t = info.w;
  let neb = bfbm(p * .11 + vec2f(3., 1.)); let neb2 = bfbm(p * .23 - vec2f(5., 2.));
  var col = vec3f(.003, .002, .007);
  col += vec3f(.045, .006, .05) * smoothstep(.45, .85, neb) + vec3f(.05, .018, .004) * smoothstep(.55, .9, neb2) * .7;
  col += vec3f(.9, .85, 1.) * (stars(p, 3.) + .6 * stars(p + 11., 7.) + .35 * stars(p - 5., 13.));
  // Paint light and curvature into the mat before any tactical overlays.
  for(var gi=0u; gi<globes_count(); gi++){
    let globe=globes_k(gi);
    let q=(p-vec2f(at_x(globe),at_z(globe)))/max(.0001,.5*size_x(globe));
    // A destroyed or replay-hidden planet is dropped far below the table.
    if(dot(q,q)<1. && at_y(globe)>-20.){col=orbitalDisc(q,tint(globe));}
  }
  let inside = abs(p.x) < hw && abs(p.y) < hd;
  if (inside) {
    let g = abs(fract(p / 1. + .5) - .5); let g2 = abs(fract(p / .1 + .5) - .5);
    col += vec3f(.05, .04, .06) * smoothstep(.012, 0., min(g.x, g.y)) + vec3f(.012, .01, .015) * smoothstep(.04, 0., min(g2.x, g2.y));
  } else { col *= .3; }
  // Keep tactical marks on top; the star mat itself would hide the table below it.
  if (camera.at.x-camera.forward.x*camera.at.y/camera.forward.y>12. && p.x>=16. && p.x<21.3 && abs(p.y)<=6.) { col=orbitMat(c.at).rgb; }
  let edge = max(abs(p.x) - hw, abs(p.y) - hd);
  col += vec3f(.55, .22, .04) * smoothstep(.03, 0., abs(edge)) + vec3f(.08, .03, .005) * smoothstep(.4, 0., abs(edge));
  // the nova cannon's template / the warp rift's exit reach (row 7)
  let nv = marks[7];
  if (nv.w > 2.5) { let d = length(p - nv.xy); let ok = nv.w < 3.5; let tone = select(vec3f(1., .2, .15), vec3f(.55, .82, 1.), ok); col += tone * (1.3 * ring(d, nv.z, .014) + ring(d, .06, .01) + .1 * smoothstep(nv.z, 0., d) * (.7 + .3 * sin(t * 6.))); }
  // the sunward edge: a warm wash of starlight along it
  let sun = marks[63];
  if (sun.w > .5) {
    let ed = select(hd, hw, abs(sun.x) > .5); let toward = dot(p, sun.xy);
    let k = smoothstep(ed - 3.5, ed + .3, toward) * (1.-smoothstep(ed,ed+1.,toward)) * select(.35, 1., sun.z > .5);
    col += vec3f(.22, .13, .03) * k * k + vec3f(.9, .55, .12) * smoothstep(.06, 0., abs(toward - ed)) * select(.3, .9, sun.z > .5);
  }
  // A solar compass engraved on the rolled edge, also in outer zones.
  if(sun.w>.5){
    let ed45=select(hd,hw,abs(sun.x)>.5);
    let rel=p-sun.xy*ed45;let radius=length(rel);
    if(radius<.59){
      let theta=atan2(rel.y,rel.x);let rays=pow(max(0.,cos(theta*12.)),6.);
      let halo=(1.-smoothstep(.0,.58,radius));
      col+=vec3f(1.,.57,.085)*(halo*halo+.7*ring(radius,.215,.016)+1.8*(1.-smoothstep(.135,.15,radius))+rays*smoothstep(.22,.26,radius)*(1.-smoothstep(.36,.43,radius)));
    }
  }
  // celestial phenomena (core s.39)
  for (var rowT = 0; rowT < 72; rowT += 2) {
    let i = select(rowT,rowT+16,rowT>=48);
    let A = tmarks[i]; let B = tmarks[i + 1]; if (A.w < .5) { break; }
    var k = A.w; var ghost = 0.;
    if (k > 39.5) { k -= 40.; ghost = 2.; } else if (k > 19.5) { k -= 20.; ghost = 1.; }
    let dv = p - A.xy; let d = length(dv); let cr = cos(B.y); let sr = sin(B.y);
    let u = dv.x * cr + dv.y * sr; let v = -dv.x * sr + dv.y * cr;
    let e = length(vec2f(u / max(A.z, .001), v / max(B.x, .001)));
    let ang = atan2(dv.y, dv.x);
    var tedge = 0.;
    if (k < 1.5 || k > 8.5) {
      // a planet or moon: its gravity well, a dashed ring of high orbit
      let rw = A.z + B.z; tedge = smoothstep(.02, 0., abs(d - A.z));
      col += vec3f(.12, .05, .02) * smoothstep(rw, A.z, d) * .6 + vec3f(.3, .13, .04) * ring(d, rw, .013) * step(.5, fract(ang * 8. + t * .05));
    } else if (k < 2.5) {
      // an asteroid field: dust between the stones and a broken edge
      let n = bfbm(p * 3. + A.xy * 7.);
      col += vec3f(.07, .055, .04) * smoothstep(1.05, .5, e) * (.5 + n) + vec3f(.3, .24, .16) * smoothstep(.05, 0., abs(e - 1.)) * step(.45, fract(ang * 9.));
      tedge = smoothstep(.06, 0., abs(e - 1.));
    } else if (k < 5.5) {
      // a gas/dust cloud: a slow drift of violet-grey haze, thick as a blast marker to anything in it
      let n = bfbm(p * 2.2 + vec2f(t * .03, -t * .02) + A.xy * 3.); let n2 = bfbm(p * 5. - vec2f(t * .05, 0.));
      let body = smoothstep(1.1, .35, e + (n - .5) * .55);
      col += mix(vec3f(.08, .06, .11), vec3f(.2, .12, .17), n2) * body * 1.4 + vec3f(.35, .25, .4) * smoothstep(.04, 0., abs(e - 1.)) * .25;
      tedge = smoothstep(.06, 0., abs(e - 1.));
    } else if (k < 6.5) {
      // a warp rift: a torn wound of purple fire with a sulfur heart
      let n = bfbm(vec2f(u * 4. / max(A.z, .1), v * 9. / max(B.x, .1)) + vec2f(t * .4, -t * .25));
      let body = smoothstep(1.05, .2, e + (n - .5) * .5);
      let core = smoothstep(.5, 0., e + (n - .5) * .4);
      col = mix(col, vec3f(.02, 0., .04), body * .8) + vec3f(.85, .15, 1.) * body * (.5 + .5 * n) * 1.2 + vec3f(1., .85, .3) * core * (1.2 + .4 * sin(t * 5.));
      col += vec3f(.6, .1, .8) * smoothstep(.08, 0., abs(e - 1. - .03 * sin(ang * 7. + t * 3.))) * 1.5;
      tedge = smoothstep(.06, 0., abs(e - 1.));
    } else {
      // a ring around a large planet: gas or stones, between its inner and outer radius
      let inb = smoothstep(B.w - .02, B.w + .02, d) * smoothstep(A.z + .02, A.z - .02, d);
      let n = bfbm(vec2f(ang * 6., d * 6.) + vec2f(t * .02, 0.));
      if (k < 7.5) { col += vec3f(.1, .07, .12) * inb * (.6 + n); } else { col += vec3f(.08, .065, .05) * inb * (.4 + n) + vec3f(.25, .2, .14) * inb * step(.8, n); }
      tedge = smoothstep(.02, 0., abs(d - A.z)) + smoothstep(.02, 0., abs(d - B.w));
    }
    if (ghost > .5) { col += select(vec3f(.4, 1., .5), vec3f(1., .15, .1), ghost > 1.5) * (tedge * 1.5 + .06) * (.75 + .25 * sin(t * 6.)); }
  }
  // Brass astrolabes. Split orange/violet sectors when both fleets contest.
  if(tmarks[63].w<0.){
    let gate=tmarks[63];let delta=vec2f(gate.z-p.x,gate.z+p.y);
    let reach=2.*(vec2f(gate.z)-vec2f(gate.x,-gate.y));
    if(all(delta>=vec2f(0.))&&all(delta<=reach)){
      let rim=min(delta.x,delta.y);
      col+=vec3f(.045,.94,.52)*(.06+.88*(1.-smoothstep(.06,.09,rim))+.28*exp(-rim*6.));
    }
  }
  if(tmarks[63].w>8.){col+=vec3f(1.,.62,.13)*ring(length(p-tmarks[63].xy),tmarks[63].z,.036);}
  if(tmarks[60].w>.5){
    for(var ix=60;ix<64;ix++){
      let o=tmarks[ix];if(o.w<.5){break;}
      let v=p-o.xy;let d=length(v);if(d>1.54){continue;}
      let a=atan2(v.y,v.x);let ally=vec3f(1.,.43,.06);let rival=vec3f(.68,.13,1.);
      var ink=vec3f(.15,.76,.98);
      if(o.z==1.){ink=ally;}else if(o.z==2.){ink=rival;}else if(o.z>2.5){ink=select(ally,rival,sin(a*6.)<0.);}
      let facet=abs(v.x)+abs(v.y);
      let tick=step(.78,cos(24.*a));
      col+=ink*(.06*smoothstep(1.5,.5,d)+ring(d,1.5,.021)*(.42+tick*.6)+ring(d,1.43,.035)*tick*.7+ring(facet,.21,.045)*1.3+ring(d,.31,.029)*.85+smoothstep(.12,0.,d)*(1.4+.6*cos(3.*t)));
    }
  }
  let sel = marks[0]; let mode = sel.w;
  if (mode > .5) {
    let s = sel.xy; let yaw = sel.z; let f = vec2f(-sin(yaw), -cos(yaw)); let r = vec2f(cos(yaw), -sin(yaw));
    let d = p - s; let along = dot(d, f); let side = dot(d, r); let dist = length(d);
    if (mode < 1.5) {
      let mv = marks[1]; let lo = mv.x; let hi = mv.y; let piv = mv.z; let lim = mv.w;
      let q = s + f * piv; let e = p - q; let L = length(e); let ang = acos(clamp(dot(e / max(L, .0001), f), -1., 1.));
      var fan = 0.; var edgeK = 0.;
      let mt = marks[2]; let turns = mt.x; let tm = mt.y; let B = abs(side);
      let straight=B<.028 && along>=0. && along>=lo && along<=hi;
      let fixed=abs(hi-lo)<.00001;
      if(mt.z>4.5){
        fan=select(0.,1.,abs(L-(hi-piv))<.016);
      } else if(mt.z>3.5 || turns>2.5){
        fan=select(0.,1.,dist<=hi);
        if(fixed){fan=select(0.,1.,abs(dist-hi)<.016);}
        edgeK=fan*(1.-smoothstep(0.,.025,abs(hi-dist)));
      } else if(mt.z>.5){
        let k=dot(d/max(dist,.0001),sun.xy); let sp=marks[62];
        let reach=select(hi,select(select(sp.z,sp.y,k< -.707108),sp.x,k>.707108),mt.z<1.5 && turns>.5);
        if(select(dist>=lo && dist<=reach,abs(dist-reach)<.016,fixed) && select(B<.028 && along>=0.,ang<=tm+.0001,turns>.5)){
          fan=1.;edgeK=1.-smoothstep(0.,.04,abs(reach-dist));
        }
      } else if(turns>1.5 && hi>=piv && tm>0.){
        // The initial tap sets first turn only. Reserve the next pivot if possible.
        let start=max(lo,select(piv,2.*piv,hi+.000001>=2.*piv));
        let run=piv+L;
        if((ang<=tm+.000001 || L<.00001) && run>=start && run<=hi){
          fan=1.;edgeK=1.-smoothstep(0.,.036,min(run-start,hi-run));
        }
      } else if(turns<.5 || tm==0. || hi<=piv){
        // Stroke width represents the snapped centreline, not turn tolerance.
        if(straight || (fixed && B<.028 && abs(along-hi)<.02)){
          fan=1.;edgeK=.6+.4*(1.-smoothstep(0.,.045,min(abs(along-lo),abs(hi-along))));
        }
      } else {
        if(B>=.004){
          let tl=max(atan2(B,along-piv),2.*atan((lo-along)/B));
          let th=min(tm,2.*atan((hi-along)/B));
          if(tl<=th+.000001){fan=1.;edgeK=1.-smoothstep(0.,.05,th-tl);}
        } else if(straight){fan=1.;}

      }
      let slow23=marks[206];
      if(fan>0. && (slow23.w>0. || slow23.z>0.)){
        var bend=s; var end23=p; var cap23=hi-slow23.x;
        if(mt.z<.5 && turns>1.5){bend=q;}
        else if(mt.z<.5 && B>=.004 && turns>.5 && hi>piv){
          let angle23=max(atan2(B,along-piv),2.*atan((lo-along)/B));
          bend=s+f*clamp(along-B*cos(angle23)/max(.000001,sin(angle23)),0.,hi);
        }else if(mt.z<.5){end23=s+f*clamp(along,lo,hi);}
        if(mt.z>.5 && mt.z<1.5 && turns>.5){let sun23=dot(d/max(dist,.0001),sun.xy);let speed23=marks[62];cap23=select(select(speed23.z,speed23.y,sun23< -.707108),speed23.x,sun23>.707108)-slow23.x;}
        let run23=distance(s,bend)+distance(bend,end23);
        if(run23>=cap23-.035){
          var hit23=slow23.w>0.;
          for(var j23=0;j23<i32(slow23.z);j23++){
            let bm23=marks[207+j23].xy;let a23=bend-s;let b23=end23-bend;
            let near23=s+a23*clamp(dot(bm23-s,a23)/max(.0000001,dot(a23,a23)),0.,1.);
            let next23=bend+b23*clamp(dot(bm23-bend,b23)/max(.0000001,dot(b23,b23)),0.,1.);
            if(min(distance(bm23,near23),distance(bm23,next23))<slow23.y){hit23=true;break;}
          }
          if(hit23){if(run23>cap23+.0001){fan=0.;edgeK=0.;}else{edgeK=max(edgeK,1.-smoothstep(0.,.035,cap23-run23));}}
        }
      }
      let boundsMove=marks[64]; let chainMove=marks[65];
      if(fan>0. && boundsMove.y>boundsMove.x){
        var goal=p;
        if(turns<.5 && mt.z<3.5){goal=s+f*clamp(along,lo,hi);}
        var connected=chainMove.y==0.;
        for(var m=0;m<i32(chainMove.y);m++){
          if(distance(goal,marks[66+m].xy)<=chainMove.x){connected=true;break;}
        }
        if(!connected || goal.x<=boundsMove.x+boundsMove.w || goal.x>=boundsMove.y-boundsMove.w || abs(goal.y)>=boundsMove.z-boundsMove.w){fan=0.;edgeK=0.;}
      }
      let yellow = vec3f(1., .78, .12);
      col += yellow * fan * (.07 + .05 * sin(t * 3. - (piv + L) * 6.));
      col += yellow * .5 * edgeK;
      if (turns > 1.5) {
        col += yellow * .7 * fan * smoothstep(.025, 0., abs(piv + L - hi));
        col += yellow * .35 * fan * smoothstep(.02, 0., abs(piv + L - lo));
      }
      // No dashed lead-in: it looked like legal stops before minimum movement.
    } else {
      let rg = marks[2]; let a = arcOf(atan2(side, along)); var reach = rg.x;
      if (a == 1) { reach = rg.y; } if (a == 2) { reach = rg.z; } if (a == 3) { reach = rg.w; }
      let tone = select(vec3f(1., .45, .08), vec3f(1., .78, .12), a == 0);
      col+=rangeInk(dist,atan2(side,along),reach,194,tone);
    }
  }
  let hv = marks[3];
  if (hv.w > .5) {
    let d = length(p - hv.xy); let ok = hv.z > .5;
    col += select(vec3f(1., .12, .1), vec3f(1., .85, .25), ok) * ring(d, R, .02);
  }
  // deployment zones (tmarks rows 48..59 and 88..107): a rect and its team; a division already filled is dimmer
  for (var j23 = 0; j23 < 16; j23++) {
    let i=select(48,76,j23>=6)+2*j23;
    let zr = tmarks[i]; let zi = tmarks[i + 1]; if (zi.y < .5) { break; }
    if (p.x > zr.x && p.x < zr.z && p.y > zr.y && p.y < zr.w) {
      let tz = select(vec3f(1., .55, .1), vec3f(.7, .15, .85), zi.x > .5);
      let arc1354 = zi.w > 5.;
      var diagonal764 = select(zi.w,0.,arc1354) * (p.x * 5. / 9. - p.y) - 3.5;
      if (!arc1354 && zi.w > 1.5) {
        let corner = i32(zi.w + .5) - 2;
        diagonal764 = select(-1., 1., corner % 2 == 1) * p.x * 2. / 3. + select(-1., 1., corner > 1) * p.y - 6.;
      }
      // Apotheosis: a 46cm corner triangle on the far long edge, left (-2) or right (-3)
      if (zi.w < -1.5) { diagonal764 = (4.641 - (9. - select(-1., 1., zi.w < -2.5) * p.x) - (p.y + 6.)) * .809; }
      if (!arc1354 && abs(zi.w) > .5 && diagonal764 < 0.) { continue; }
      var e2 = min(min(abs(p.y - zr.y), abs(p.y - zr.w)), min(abs(p.x - zr.x), abs(p.x - zr.z)));
      if(zi.w>10.){
        let radial=length(p-(zr.xy+zr.zw)*.5);
        e2=min(radial-(zi.w-10.),(zr.z-zr.x)*.5-radial);
        if(e2<0.){continue;}
      }else if (arc1354) {let edge1354=select(6.-length(p),length(p)-9.,zi.w>8.);if(edge1354<0.){continue;}e2=min(e2,edge1354);}
      else if (abs(zi.w) > .5) { e2 = min(e2, diagonal764 * .87416); }
      col += tz * select(1., .45, zi.z > .5) * (.155 + .025 * sin(t * 2. + p.x * 2.) + .78 * (1. - smoothstep(.025, .07, e2)));
    }
  }
  for (var i = 50; i < 56; i++) {
    if(i==50 && marks[51].w == -227.){continue;} let gh = marks[i]; if (gh.w < -.5) { continue; }
    let d = length(p - gh.xy);
    if(gh.w>=3.){
      let tone=select(select(vec3f(.12,.8,.49),vec3f(.18,.32,.45),gh.w>4.5),vec3f(1.,.68,.12),gh.w<3.5);
      col+=tone*(ring(d,gh.z,.04)+select(0.,ring(d,gh.z+.09+.04*sin(t*5.),.022)+.22*smoothstep(.34,.0,d),gh.w<3.5));continue;
    }
    col += select(vec3f(1., .12, .1), vec3f(1., .85, .25), gh.w > .5) * (ring(d, gh.z, .02) + .15 * smoothstep(gh.z, 0., d));
  }
  for (var i = 8; i < 48; i++) {
    let b = marks[i]; if (b.z < -.5) { continue; }
    let d = length(p - b.xy); let R = fract(b.z);
    var tone = select(vec3f(1., .42, .06), vec3f(.62, .1, .75), b.z > 1.);
    var k = .6;
    if (b.w > .5 && b.w < 1.5) { tone = vec3f(1., .85, .2); k = 1.2 + .3 * sin(t * 5.); }
    if (b.w > 1.5 && b.w < 2.5) { tone = vec3f(1., .25, .15); k = 1. + .5 * sin(t * 7.); }
    if (b.w > 2.5) { k = .25; }
    col += tone * k * (ring(d, R, .018) + .12 * smoothstep(R, 0., d));
  }
  let ice=vec3f(.07,.82,1.);let ac=marks[5];
  if(ac.w>0.){
    let d=p-ac.xy;
    col+=sectorInk(d,ac.z,marks[6],ac.w>1.5);
  }
  // Cyan hull plan, by its own fore/aft axis. The pointer still hits only live pieces.
  let course585=marks[55];
  if(course585.w == -585.){
    let f=vec2f(-sin(course585.z),-cos(course585.z));let v=p-course585.xy;
    col+=courseInk(v,f,R);
  }
  let pk227=marks[50];let dv227=pk227.zw-pk227.xy;
  if(marks[51].w == -227. && dot(dv227,dv227)>.00001 && (ac.w>0. || mode==2.)){
    let v=p-pk227.xy;let q=dot(v,dv227)/dot(dv227,dv227);let r=length(v-dv227*clamp(q,0.,1.));
    col+=vec3f(1.5,.24,.04)*(1.-smoothstep(.02,.054,r)+ring(length(p-pk227.zw),.15,.03));
  }
  let ln=marks[48];let delta=ln.zw-ln.xy;let l2=dot(delta,delta);
  if(l2>.00001){let v=p-ln.xy;let k=clamp(dot(v,delta)/l2,0.,1.);col+=ice*(ring(distance(p,ln.zw),.18,.04)+smoothstep(.032,0.,length(v-delta*k)));}
  let wv=marks[49];if(wv.w>0.){col+=ice*(ring(distance(p,wv.xy),wv.z,.03)+ring(distance(p,wv.xy),.21,.045));}
  for(var j=56;j<62;j++){let g=marks[j];if(g.w<0.){
    let activeLeg=g.w< -9.;let len=-g.w-select(1.,11.,activeLeg);
    let vec=p-g.xy;let dir=vec2f(-sin(g.z),-cos(g.z));
    let stroke=length(vec-dir*clamp(dot(vec,dir),0.,len));
    col+=select(ice,vec3f(1.,.62,.09),activeLeg)*(.93*smoothstep(.036,.009,stroke)+ring(length(vec-dir*len),.117,.029));
  }else if(g.w>0.){let v=p-g.xy;let f=vec2f(-sin(g.z),-cos(g.z));let h=dot(v,f);let across=length(v-f*h);
    col+=ice*(ring(length(v),g.w,.035)+.72*smoothstep(.09,0.,across+abs(h-.05)*.28));
    if(ac.w>1.5&&mode==0.){col+=ice*1.3*smoothstep(.046,.013,abs(h+across-.44))*smoothstep(.15,.10,across);}}}
  return vec4f(col, 1.);
}
`;
