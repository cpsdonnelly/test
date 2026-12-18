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
 let p=c.coord;let r=length(p);let a=atan2(p.y,p.x);let t=mainCamera.time;
 let fire=.65+.35*sin(43.*r+3.*a+t*2.8+.6*sin(7.*a+t));
 let ring=exp(-abs(r-.44)*14.)*fire;
 let rim=exp(-abs(r-.375)*120.);
 let rays=pow(max(0.,cos(18.*a+1.6*r-t*.7)),12.)*.25;
 let rgb=vec3f(1.9,.23,.035)*(ring+rays)+vec3f(3.,1.5,.65)*rim;
 return vec4f(select(vec3f(.001,.001,.004),rgb,r>.36),1.-smoothstep(.49,.97,r));
}`
