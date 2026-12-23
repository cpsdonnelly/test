// Physical transform for the live helm. The sector and hull ink is shared
// with the board, but this layer moves independently of the static chart.
export const schema={ranges:'vec4f',base:'f32',arrow:'bool'}
export const local=true
export const pointerEvents='none'
export const vertexCount=6
export const pipeline={blend:{color:{srcFactor:'one',dstFactor:'one'},alpha:{srcFactor:'zero',dstFactor:'one'}},depthWriteEnabled:false}
export const shader=`
struct VertexOutput { at:vec3f, plane:vec2f }
fn vertex(v:VertexInput,k:Thing)->VertexOutput {
 let p=array<vec2f,6>(vec2f(-.5,-.5),vec2f(.5,-.5),vec2f(.5,.5),vec2f(-.5,-.5),vec2f(.5,.5),vec2f(-.5,.5))[v.vertexIndex];
 return VertexOutput(toWorld(vec3f(p.x,0.,p.y),k),p*32.);
}
fn fragment(c:VertexOutput)->vec4f{
 let k=c.thing;let v=c.plane;
 var ink=sectorInk(v,0.,arcPose_ranges(k),arcPose_arrow(k)>.5);
 let base=arcPose_base(k);
 if(base>0.){ink+=courseInk(v,vec2f(0.,-1.),base);}
 if(max(ink.x,max(ink.y,ink.z))<.001){discard;}
 return vec4f(ink,1.);
}`
