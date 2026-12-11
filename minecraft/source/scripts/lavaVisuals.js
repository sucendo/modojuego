// Rendering-only lava palette. One shared clock; no extra simulation,
 // texture fetches, per-cell meshes, post-processing or vertex displacement.
 const clock={value:0},quality={value:1};
 export function updateLavaAnimation(ms,level='high'){
  clock.value=(Number(ms)||0)*.001%8192;quality.value=level==='low'?0:level==='medium'?.55:1;
 }
 export const lavaVisualBand=c=>c.crust?(c.hotSkin?-2:-1):(c.thermalBand??3);
 export const lavaLookSettings=band=>({heat:[.17,.40,.70,1][band]??0,crust:band<0?1:0,underHeat:band===-2?1:0});
 // World-space, non-repeating warped seams. Slow downward streaks on vertical
 // faces; stable cracks on solid skins. Colors are linear-space shader values.
 const declarations=`
 uniform float lavaTime;
 uniform float lavaQuality;
 varying float lavaSurfaceUp;
 vec4 lavaPattern(vec3 p,float up,float heat,float crust,float underHeat){
  // Pixel art stays locked to world space, not to the moving camera.
  // Time only advects the molten pattern. The skin never slides.
  float t=lavaTime*lavaQuality*mix(.065,.58,heat)*(1.0-crust);
  vec2 q=mix(vec2(p.x+p.z*.73,p.y),p.xz,up);
  q=(floor(q*32.0)+.5)/32.0;
  vec2 v=q*vec2(2.4,mix(1.05,2.4,up));
  v+=vec2(t*.28,t*mix(1.35,-.18,up));
  // Uneven, branching, elongated veins instead of a regular lattice.
  vec2 w=v+vec2(sin(v.y*1.13+sin(v.x*.63)*.9),cos(v.x*.83+sin(v.y*.71)*1.1))*.83;
  float a=sin(w.x+sin(w.y*1.15)*1.05);
  float b=sin(w.y*.81+sin(w.x*.89)*1.32);
  float seam=min(abs(a),abs(b+.27*sin(w.x*2.7+w.y*.83)));
  float crack=1.0-smoothstep(.045,.15,seam);
  float wide=1.0-smoothstep(.12,.58,seam);
  float ripple=.5+.5*sin(w.x*.81+w.y*1.4+sin(w.y*.94));
  float grain=fract(sin(dot(floor(q*32.0),vec2(12.9898,78.233)))*43758.5453);
  float plate=.5+.5*sin(w.x*2.15-w.y*.9+sin(w.y*1.7));
  float rockTone=clamp(plate*.68+grain*.32,0.,1.);
  vec3 darkRock=mix(vec3(.012,.012,.016),vec3(.09,.077,.081),rockTone);
  vec3 hot=mix(vec3(.21,.006,.001),vec3(1.,.23,.008),heat);
  vec3 bright=mix(vec3(.70,.035,.001),vec3(1.,.62,.13),heat);
  float molten=mix(wide,.28+.72*ripple,heat*heat);
  vec3 liquid=mix(hot*.74,bright,molten);
  liquid=mix(liquid,hot*.50,(1.0-up)*.15*(1.0-ripple));
  float stone=clamp((1.0-heat)*1.25*(1.0-wide),0.,1.);
  liquid=mix(liquid,darkRock,stone);
  float flicker=1.0; if(lavaQuality>0.0)flicker=.92+.08*sin(lavaTime*.85+q.x*.47+q.y*.63)*lavaQuality;
  // Dark fractured plates with a narrow red/orange interior and bright core.
  vec3 skin=mix(darkRock*.50,darkRock*1.30,1.0-wide);
  skin=mix(skin,vec3(.55,.025,.001),wide*underHeat*.65);
  skin=mix(skin,vec3(1.,.31,.012),crack*underHeat*.95);
  float glow=mix((.08+heat*.86)*(.18+.82*molten)*(1.0-stone*.9),crack*underHeat*.72,crust);
  return vec4(mix(liquid,skin,crust),glow*flicker);
 }`;
 function insertPattern(shader,position,expression){
  shader.uniforms.lavaTime=clock;shader.uniforms.lavaQuality=quality;
  shader.vertexShader='varying float lavaSurfaceUp;\n'+shader.vertexShader;
  shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n lavaSurfaceUp=abs(normal.y);');
  shader.fragmentShader=declarations+'\n'+shader.fragmentShader;
  shader.fragmentShader=shader.fragmentShader.replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
   vec4 lavaAppearance=${expression};
   diffuseColor.rgb=lavaAppearance.rgb;
   totalEmissiveRadiance=lavaAppearance.rgb*lavaAppearance.a;`);
  shader.fragmentShader=shader.fragmentShader.replace('#include <lights_fragment_end>',
   '#include <lights_fragment_end>\n reflectedLight.directDiffuse *= mix(1.0, 0.18, clamp(lavaAppearance.a,0.0,1.0));');
 }
 export function applyRegionalLavaLook(material,band){
  const settings=lavaLookSettings(band);
  material.onBeforeCompile=shader=>{
   shader.vertexShader='varying vec3 lavaWorldPosition;\n'+shader.vertexShader;
   shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n lavaWorldPosition=(modelMatrix*vec4(transformed,1.0)).xyz;');
   shader.fragmentShader='varying vec3 lavaWorldPosition; uniform float lavaHeat; uniform float lavaCrust; uniform float lavaUnderHeat;\n'+shader.fragmentShader;
   shader.uniforms.lavaHeat={value:settings.heat};shader.uniforms.lavaCrust={value:settings.crust};shader.uniforms.lavaUnderHeat={value:settings.underHeat};
   insertPattern(shader,'lavaWorldPosition','lavaPattern(lavaWorldPosition,lavaSurfaceUp,lavaHeat,lavaCrust,lavaUnderHeat)');
  };
  material.customProgramCacheKey=()=> 'minecraft-regional-lava-v15617';
  return material;
 }
 // Legacy all-lava world keeps its own cooling solver and depth tint. Use
 // its existing vertex-color red channel as an approximate visual heat cue.
 export function applyLegacyLavaLook(shader){
  insertPattern(shader,'waterWorldPosition','lavaPattern(waterWorldPosition,lavaSurfaceUp,smoothstep(.16,.65,diffuseColor.r),1.0-smoothstep(.16,.22,diffuseColor.r),0.0)');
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
