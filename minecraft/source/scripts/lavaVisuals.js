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
  float t=lavaTime*lavaQuality*mix(.09,.68,heat)*(1.0-crust);
  vec2 q=mix(vec2(p.x+p.z*.73,p.y),p.xz,up);
  // A fixed two-wave warp avoids tiled block boundaries.
  vec2 w=q*2.7+vec2(sin(q.y*1.9+t*.6),cos(q.x*1.5-t*.45))*.48;
  w+=vec2(t*.23,t*mix(1.3,-.13,up));
  float a=sin(w.x+sin(w.y*.93)*.78);
  float b=sin(w.y*1.12+sin(w.x*.61)*.81);
  float seam=min(abs(a),abs(b));
  float crack=1.0-smoothstep(.035,.18,seam);
  float wide=1.0-smoothstep(.15,.55,seam);
  float ripple=.5+.5*sin(w.x*.71+w.y*1.34);
  float plate=.5+.5*sin(w.x*2.1-w.y*.9);
  vec3 darkRock=mix(vec3(.021,.017,.021),vec3(.075,.064,.067),plate);
  vec3 hot=mix(vec3(.32,.019,.002),vec3(1.,.34,.018),heat);
  vec3 bright=mix(vec3(.65,.042,.003),vec3(1.,.85,.30),heat);
  float molten=mix(wide,.58+.42*ripple,heat*heat);
  vec3 liquid=mix(hot*.62,bright,molten);
  float stone=clamp((1.0-heat)*.95*(1.0-wide),0.,1.);
  liquid=mix(liquid,darkRock,stone);
  float flicker=1.0; if(lavaQuality>0.0)flicker=.90+.10*sin(lavaTime*.85+q.x*.47+q.y*.63)*lavaQuality;
  vec3 skin=mix(darkRock*.72,darkRock*1.35,1.0-crack);
  skin=mix(skin,vec3(.85,.11,.004),crack*underHeat*.85);
  float glow=mix((.10+heat*.85)*(.22+.78*molten),crack*underHeat*.58,crust);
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
  material.customProgramCacheKey=()=> 'minecraft-regional-lava-v15611';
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
