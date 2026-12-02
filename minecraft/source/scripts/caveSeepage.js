// Shared gravity seepage law. Conductance is a one-block-deep reference
// rate; thickness and the available water head modulate it. No new water.
import {materialSeepage} from './terrainMaterials.js';
export function porousConductance(id){return materialSeepage(id);}
export function roofConductance(lowerRoof,upperBottom,blockAt){
 let conductance=Infinity,thickness=0;
 for(let y=Math.ceil(lowerRoof);y<upperBottom;y++){
  conductance=Math.min(conductance,porousConductance(blockAt(y)));thickness++;
  if(!conductance)return 0;
 }
 return thickness&&Number.isFinite(conductance)?Math.min(.03,conductance)/thickness:0;
}
export function seepageRate(conductance,depth){
 if(!(conductance>0)||!(depth>0))return 0;
 // Thin films supply little; deep stored water increases pressure. Bound
 // the gain so an arbitrarily high reservoir never destabilizes a gallery.
 return Math.min(.09,conductance*Math.min(3,Math.sqrt(depth)));
}
export const CAVE_EVAPORATION_SCALE=.15;
