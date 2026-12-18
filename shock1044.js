export const schema='bool'
export const local=true
export const pointerEvents='none'
export const vertexCount=6
export const pipeline={blend:true}
export const shader=`
struct VertexOutput {at:vec3f, coord:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let p=quad(v.vertexIndex).xy;
 return VertexOutput(toWorld(vec3f(p.x,0.,p.y),k),p*2.);
}
fn fragment(c:VertexOutput)->vec4f{
 let p=c.coord;let t=mainCamera.time;let y=p.y*40.;
 let edge=p.x+.018*sin(4.*y+t*4.)+.01*sin(15.*y-t*6.);
 let crest=exp(-abs(edge)*32.);
 let flame=sin(y+4.*t+sin(y*3.-t));
 let glow=exp(-abs(edge)*mix(3.6+flame*1.8,16.,step(0.,edge)));
 return vec4f(vec3f(1.8,.28,.03)*glow+vec3f(2.,1.6,.9)*crest,clamp(glow*1.8,0.,.96));
}`
