// Rendering only: a shared bounded animation clock. No texture reads,
// extra lights, per-cell meshes, post-processing or displaced vertices.
const clock={value:0},quality={value:1};
let previousMs=null;
export function updateLavaAnimation(ms,level='high'){
 const now=Number.isFinite(ms)?ms:0;
 quality.value=level==='low'?0:level==='medium'?.55:1;
 // Pausing quality or a hidden tab must not jump to a different pattern.
 const dt=previousMs===null?0:Math.max(0,Math.min(.1,(now-previousMs)*.001));
 previousMs=now;clock.value=(clock.value+dt*quality.value)%8192;
}
export const lavaVisualBand=c=>c.crust?(c.hotSkin?-2:-1):(c.thermalBand??3);
export const lavaLookSettings=band=>({heat:[.17,.40,.70,1][band]??0,crust:band<0?1:0,underHeat:band===-2?1:0});
export function legacyLavaVisualState(stage=0){
 const band=stage>=3?-1:stage===2?-2:stage===1?1:3;
 const {heat,crust,underHeat}=lavaLookSettings(band);return [heat,crust,underHeat];
}
// World-space pixel-art folds. Long warm folds dominate instead of small
// bright yellow cells; the narrow hotter seams never wash out the surface.
// The shader works in linear RGB, and deliberately retains red/orange hue.
const declarations=`
 uniform float lavaTime;
 uniform float lavaQuality;
 varying float lavaSurfaceUp;
 vec4 lavaPattern(vec3 p,float up,vec3 state,vec3 motion){
  float heat=clamp(state.x,0.0,1.0),crust=clamp(state.y,0.0,1.0),underHeat=clamp(state.z,0.0,1.0);
  float t=lavaTime*mix(.24,1.0,heat)*(1.0-crust);
  float horizontal=smoothstep(.45,.85,up);
  // A falling film advects downward; a rising outlet moves upward.
  // Horizontal motion is a bounded downhill bias with slow convection.
  vec2 q=mix(vec2(p.x+p.z*.73,p.y),p.xz,horizontal);
  q=(floor(q*24.0)+.5)/24.0;
  q-=horizontal*motion.xy*(.30*sin(t*.45));
  vec2 v=q*vec2(mix(2.6,1.15,horizontal),mix(.78,1.15,horizontal));
  v.y+=t*motion.z*(1.0-horizontal)*.40;
  v.x+=t*.08*horizontal;
  // Broad, distorted ribbons span several voxels; their edge is thin.
  vec2 w=v+vec2(sin(v.y*.86+sin(v.x*.55)*.72),cos(v.x*.76+sin(v.y*.58)*.84))*.70;
  float fold=sin(w.x*1.25+sin(w.y*.95)*1.3);
  float twist=sin(w.y*.89+cos(w.x*.67)*1.12);
  float seam=min(abs(fold),abs(twist+.20*sin(w.x*2.15+w.y*.61)));
  float crack=1.0-smoothstep(.035,.115,seam);
  float rim=1.0-smoothstep(.12,.48,seam);
  float ribbon=smoothstep(-.65,.84,.72*fold+.28*twist);
  float grain=.5;
  if(lavaQuality>0.0)grain=fract(sin(dot(floor(q*24.0),vec2(12.9898,78.233)))*43758.5453);
  float plate=.5+.5*sin(w.x*1.9-w.y*.87+sin(w.y*1.5));
  vec3 darkRock=mix(vec3(.010,.009,.011),vec3(.070,.047,.039),clamp(plate*.82+grain*.18,0.0,1.0));
  vec3 deep=mix(vec3(.115,.004,.001),vec3(.43,.025,.002),heat);
  vec3 warm=mix(vec3(.30,.012,.001),vec3(.78,.115,.008),heat);
  vec3 hot=mix(vec3(.53,.032,.002),vec3(.98,.31,.025),heat);
  vec3 liquid=mix(deep,warm,.16+.84*ribbon);
  liquid=mix(liquid,hot,crack*(.10+.56*heat*heat));
  // Cooling darkens the bulk before the narrow cracks extinguish.
  float stone=clamp((1.0-heat)*(1.0-rim)*1.05,0.0,1.0);
  liquid=mix(liquid,darkRock,stone*.78);
  vec3 skin=mix(darkRock*.72,darkRock*1.18,1.0-rim);
  skin=mix(skin,vec3(.43,.016,.001),rim*underHeat*.46);
  skin=mix(skin,vec3(.84,.15,.008),crack*underHeat*.88);
  float glow=mix((.30+.68*heat)*(.58+.42*ribbon)*(1.0-stone*.70),crack*underHeat*.83,crust);
  return vec4(mix(liquid,skin,crust),glow);
 }`;
function insertPattern(shader,position,stateExpression,motionExpression){
 shader.uniforms.lavaTime=clock;shader.uniforms.lavaQuality=quality;
 shader.vertexShader='varying float lavaSurfaceUp;\n'+shader.vertexShader;
 shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n lavaSurfaceUp=abs(normal.y);');
 shader.fragmentShader=declarations+'\n'+shader.fragmentShader;
 shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
  vec3 lavaVisualState=${stateExpression};
  vec4 lavaAppearance=lavaPattern(${position},lavaSurfaceUp,lavaVisualState,${motionExpression});
  diffuseColor.rgb=lavaAppearance.rgb;
  totalEmissiveRadiance=lavaAppearance.rgb*lavaAppearance.a;`);
 // Lambert sunlight and traditional points still illuminate surrounding
 // terrain. On the liquid itself, bound their additive radiance so a
 // close point light can never clip an orange molten surface to yellow/white.
 // This is applied after Lambert has accumulated both lighting terms, and
 // before fog, output color space and tone mapping.
 shader.fragmentShader=shader.fragmentShader.replace('#include <opaque_fragment>',`
  vec3 lavaIncident=reflectedLight.directDiffuse+reflectedLight.indirectDiffuse;
  vec3 lavaMoltenRadiance=lavaAppearance.rgb*(.34+.62*lavaAppearance.a)+min(lavaIncident,lavaAppearance.rgb*.14);
  vec3 lavaSolidRadiance=min(lavaIncident,lavaAppearance.rgb*1.10)+totalEmissiveRadiance;
  outgoingLight=mix(lavaMoltenRadiance,lavaSolidRadiance,clamp(lavaVisualState.y,0.0,1.0));
 #include <opaque_fragment>`);
}
export function applyRegionalLavaLook(material,band,{vertexState=false}={}){
 const settings=lavaLookSettings(band);
 material.onBeforeCompile=shader=>{
  shader.vertexShader='varying vec3 lavaWorldPosition;\n'+(vertexState?'attribute vec3 lavaState; attribute vec3 lavaMotion; varying vec3 lavaVertexState; varying vec3 lavaVertexMotion;\n':'')+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n lavaWorldPosition=(modelMatrix*vec4(transformed,1.0)).xyz;'+(vertexState?'\n lavaVertexState=lavaState;lavaVertexMotion=lavaMotion;':''));
  shader.fragmentShader='varying vec3 lavaWorldPosition;\n'+(vertexState?'varying vec3 lavaVertexState; varying vec3 lavaVertexMotion;\n':'uniform float lavaHeat; uniform float lavaCrust; uniform float lavaUnderHeat;\n')+shader.fragmentShader;
  if(!vertexState){
   shader.uniforms.lavaHeat={value:settings.heat};shader.uniforms.lavaCrust={value:settings.crust};shader.uniforms.lavaUnderHeat={value:settings.underHeat};
  }
  insertPattern(shader,'lavaWorldPosition',vertexState?'lavaVertexState':'vec3(lavaHeat,lavaCrust,lavaUnderHeat)',vertexState?'lavaVertexMotion':'vec3(0.0)');
 };
 material.customProgramCacheKey=()=> 'minecraft-regional-lava-v2187-'+(vertexState?'batch':'uniform');
 return material;
}
// Legacy lava has an explicit per-vertex cooling state on real geometry.
// Keep a fallback for older custom materials that only provide vertex color.
export function applyLegacyLavaLook(shader,{vertexState=false,withFalls=false,withFlow=false}={}){
 if(vertexState){
  shader.vertexShader='attribute vec3 lavaState; varying vec3 legacyLavaState;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n legacyLavaState=lavaState;');
  shader.fragmentShader='varying vec3 legacyLavaState;\n'+shader.fragmentShader;
 }
 if(withFlow){
  shader.vertexShader='attribute vec2 waterFlow; varying vec2 legacyLavaFlow;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n legacyLavaFlow=waterFlow;');
  shader.fragmentShader='varying vec2 legacyLavaFlow;\n'+shader.fragmentShader;
 }
 insertPattern(shader,'waterWorldPosition',vertexState?'legacyLavaState':'vec3(smoothstep(.16,.65,diffuseColor.r),1.0-smoothstep(.16,.22,diffuseColor.r),0.0)',
  'vec3('+(withFlow?'legacyLavaFlow':'vec2(0.0)')+','+(withFalls?'min(1.0,waterfallMix)':'0.0')+')');
}

 // A short ballistic-looking visual spark; never a physical liquid particle.
 export function lavaSparkOffset(index,time){
  const phase=((time*.65+index*.381966)%1+1)%1,angle=index*2.399963;
  const radius=.12+phase*.85;
  return [Math.cos(angle)*radius,Math.max(0,phase*(1-phase)*2.1),Math.sin(angle)*radius];
 }

// Pure bounded visual emitters. No additional physical magma.
export function volcanicPlumeOffset(index,time,strength=1,windX=0,windZ=0){
 const age=((time*.22+index*.61803398875)%1+1)%1,angle=index*2.399963+age*2;
 const radius=.12+age*(.8+2*strength);
 return [Math.cos(angle)*radius+windX*age*3,age*(2+8*strength),Math.sin(angle)*radius+windZ*age*3];
}
export function volcanicPlumeStrength(cycle,outflow=0){return cycle?.stage==='eruption'?Math.min(1,.35+cycle.gas*.4+outflow*3):cycle?.stage==='blocked'?.25*cycle.gas:cycle?.stage==='pressure'?.12*cycle.gas:0;}

// Steam is visual only: bounded emitters, nearest first, with no simulation
// or chunk creation in the render pass. Low quality still shows contact.
export const STEAM_MAX_PARTICLES=192;
export function steamBudget(quality){
 return quality==='low'?48:quality==='medium'?112:STEAM_MAX_PARTICLES;
}
export function nearbySteam(events,position,limit=12){
 const nearest=[];
 for(const e of events??[]){
  if(![e.x,e.y,e.z,e.life,e.strength].every(Number.isFinite)||e.life<=0||e.strength<=0)continue;
  const d=(e.x-position.x)**2+(e.y-position.y)**2+(e.z-position.z)**2;
  if(d<=1600)nearest.push({event:e,d});
 }
 return nearest.sort((a,b)=>a.d-b.d).slice(0,limit).map(r=>r.event);
}
export function steamParticleCount(strength,quality){
 const s=Math.max(0,Math.min(1,strength));
 return Math.ceil((quality==='low'?4:quality==='medium'?8:12)*(1+s*2));
}
export function steamPuffOffset(index,time,strength){
 const s=Math.max(0,Math.min(1,strength)),age=((time*.38+index*.61803398875)%1+1)%1;
 const angle=index*2.399963+age*.9,radius=.08+age*(.28+1.5*s);
 return [Math.cos(angle)*radius,age*(.8+3.2*s),Math.sin(angle)*radius];
}
// A generated 16px sprite preserves the pixel-art aesthetic and avoids a
// texture request or a Canvas dependency during startup.
export function steamSpritePixels(){
 const pixels=new Uint8Array(16*16*4);
 for(let y=0;y<16;y++)for(let x=0;x<16;x++){
  const i=(y*16+x)*4,d=Math.hypot((x-7.5)/7.5,(y-7.5)/7.5);
  pixels[i]=pixels[i+1]=pixels[i+2]=255;
  pixels[i+3]=Math.round(255*Math.max(0,Math.min(1,(1-d)*2.1)));
 }
 return pixels;
}
export function visibleSteamPuff(e,offset,isOpen){
 const [dx,dy,dz]=offset,x=e.x+dx,y=e.y+dy,z=e.z+dz;
 // Test the path through the original column, then the spread. Checking
 // only the endpoint would let puffs reappear above a solid cave roof.
 const originY=Math.round(e.y);
 for(let yy=originY;yy<=Math.round(y);yy++)
  if(!isOpen(Math.round(e.x),yy,Math.round(e.z)))return null;
 const steps=Math.max(1,Math.ceil(Math.hypot(dx,dz)*2));
 for(let j=1;j<=steps;j++)
  if(!isOpen(Math.round(e.x+dx*j/steps),Math.round(y),Math.round(e.z+dz*j/steps)))return null;
 return [x,y,z];
}
export function hotRockLightCandidate(s,position,isOpen,maxDistance=10){
 if(!Number.isFinite(s.temperature)||s.temperature<550)return null;
 const d=(s.x-position.x)**2+(s.y-position.y)**2+(s.z-position.z)**2;
 if(d>maxDistance*maxDistance)return null;
 let best=null,dist=Infinity;
 for(const [dx,dy,dz] of [[0,1,0],[1,0,0],[-1,0,0],[0,0,1],[0,0,-1],[0,-1,0]]){
  const x=s.x+dx,y=s.y+dy,z=s.z+dz;
  if(!isOpen(x,y,z))continue;
  const dd=(x-position.x)**2+(y-position.y)**2+(z-position.z)**2;
  if(dd<dist){dist=dd;best={x,y,z,band:s.temperature>=850?3:2};}
 }
 return best;
}
