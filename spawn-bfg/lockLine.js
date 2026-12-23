export const schema='bool'
export const local=true
export const pointerEvents='none'
export const vertexCount=6
export const pipeline={blend:{color:{srcFactor:'one',dstFactor:'one'},alpha:{srcFactor:'zero',dstFactor:'one'}},depthWriteEnabled:false}
export const shader=`
struct VertexOutput {at:vec3f, guide:vec2f}
fn vertex(v:VertexInput,k:Thing)->VertexOutput{
 let p=array<vec2f,6>(vec2f(-.5,-.5),vec2f(.5,-.5),vec2f(.5,.5),vec2f(-.5,-.5),vec2f(.5,.5),vec2f(-.5,.5))[v.vertexIndex];
 return VertexOutput(toWorld(vec3f(p.x,0.,p.y),k),p);
}
fn fragment(c:VertexOutput)->vec4f{
 let side=abs(c.guide.x);let end=(.5-abs(c.guide.y))*size_z(c.thing);
 if(side>.18 && end>.045){discard;}
 return vec4f(1.35,.83,.085,1.);
}`
