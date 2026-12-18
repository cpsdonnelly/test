export const local=true
export const schema='bool'
export const pointerEvents='none'
export function mesh(m){for(const [x,z] of [[-1,-1],[-1,1],[1,1],[-1,-1],[1,1],[1,-1]])m.vertex(x*.5,0,z*.5,x,z)}
export const attributes={field910:'float32x2'}
export const shader=`
struct VertexOutput {at:vec3f, uv:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{return VertexOutput(toWorld(v.at,k),v.field910);}
fn fragment(c:VertexOutput)->vec4f{
 let p=c.uv;let t=camera.time;let r=length(p);let d=max(abs(p.x),abs(p.y));
 let plasma=sin(12.*p.x+3.*sin(5.*p.y+t)+t)*sin(8.*p.y-2.*t+cos(p.x*5.));
 let core=pow(max(0.,1.-r+.18*plasma),3.);
 let ember=pow(max(0.,sin(p.x*47.+p.y*18.+t)*cos(p.y*30.-t*3.)),8.);
 let edge=smoothstep(.87,.96,d);let wave=pow(max(0.,cos(15.*r-3.*t+plasma)),5.);
 return vec4f(vec3f(.095,.009,.018)+vec3f(1.,.23,.035)*(.45*wave+.85*edge+ember+core*1.8)+vec3f(1.,.8,.32)*core,1.);
}`
