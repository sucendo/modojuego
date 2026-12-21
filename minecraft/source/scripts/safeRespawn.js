import {playerTouchesLava} from './lavaContact.js';

const HISTORY_LIMIT=24, NEAR_DISTANCE=32;
const valid=p=>Array.isArray(p)&&p.length===3&&p.every(Number.isFinite);
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]);
const pose=(player,p,r=player.radius??.5)=>({position:{x:p[0],y:p[1],z:p[2]},height:player.height,radius:r});
function overlap(x,z,r,b){
 const h=b.hitbox??{halfX:.5,halfY:.5,halfZ:.5};
 const dx=Math.max(0,Math.abs(x-b.x-(h.offsetX||0))-h.halfX);
 const dz=Math.max(0,Math.abs(z-b.z-(h.offsetZ||0))-h.halfZ);
 return dx*dx+dz*dz<r*r-1e-6;
}
export function isSafeRespawn(world,player,physics,p){
 if(!valid(p)||!Number.isFinite(player.height))return false;
 const [x,y,z]=p,r=player.radius??.5,feet=y-player.height,w=world.chunkSize?.width??32;
 if(feet<.5||y>=world.chunkSize.height-.5)return false;
 const margin=r+.35;
 for(let a=Math.floor(x-margin+.5);a<=Math.floor(x+margin+.5);a++)
  for(let b=Math.floor(z-margin+.5);b<=Math.floor(z+margin+.5);b++)
   if(!world.getChunk?.(Math.floor(a/w),Math.floor(b/w))?.loaded)return false;
 // Reuse the collision system's actual shapes; no support from thin hot
 // crusts, no respawning inside a block, including slabs and furniture.
 let support=false;
 for(const b of physics.broadPhase(pose(player,p),world)){
  if(!overlap(x,z,r,b))continue;
  const h=b.hitbox??{halfX:.5,halfY:.5,halfZ:.5},center=b.y+(h.offsetY||0),top=center+h.halfY,bottom=center-h.halfY;
  if(top>feet+.015&&bottom<y-.015)return false;
  if(Math.abs(top-feet)<=.11&&!h.skin&&!h.volume&&b.id!==61)support=true;
 }
 if(!support)return false;
 const danger=pose(player,p,margin);danger.height+=.12;
 return !playerTouchesLava(world,danger);
}
export function rememberSafePosition(world,player,physics,dt){
 player.safePositionElapsed=(player.safePositionElapsed||0)+Math.max(0,dt||0);
 if(!player.onGround||player.safePositionElapsed<.2)return;
 player.safePositionElapsed=0;
 const {x,y,z}=player.position,p=[x,y,z],last=player.lastSafePosition;
 if(valid(last)&&distance(p,last)<.6)return;
 if(!isSafeRespawn(world,player,physics,p))return;
 const history=player.recentSafePositions??=[];
 history.push(p);if(history.length>HISTORY_LIMIT)history.shift();
 player.lastSafePosition=p;
}
export function findSafeRespawn(world,player,physics){
 const {x,y,z}=player.position,death=[x,y,z],history=[...(player.recentSafePositions??[])];
 if(valid(player.lastSafePosition))history.push(player.lastSafePosition);
 const newest=history.reverse();
 for(const p of newest)if(valid(p)&&distance(p,death)<=NEAR_DISTANCE&&isSafeRespawn(world,player,physics,p))return [...p];
 // A save with no history, or a now flooded trail: bounded local search
 // at the current altitude first. Never generate or edit any terrain.
 const cy=Math.round(y-player.height-.5);
 for(let ring=0;ring<=8;ring++){
  for(const dy of [0,-1,1,-2,2,-3,3]){
   for(let dx=-ring;dx<=ring;dx++)for(let dz=-ring;dz<=ring;dz++){
    if(Math.max(Math.abs(dx),Math.abs(dz))!==ring)continue;
    const px=Math.round(x)+dx,pz=Math.round(z)+dz,py=cy+dy;
    const floor=world.getBlockId(px,py,pz);
    if(!floor||floor===9||floor===21||floor===61||world.getBlockId(px,py+1,pz)||world.getBlockId(px,py+2,pz))continue;
    const p=[px,py+.5+player.height+.001,pz];
    if(isSafeRespawn(world,player,physics,p))return p;
   }
  }
 }
 for(const p of newest)if(valid(p)&&isSafeRespawn(world,player,physics,p))return [...p];
 return null;
}

 // Lift only above a verified safe landing, sweeping the entire vertical path.
export function raisedRespawn(world,player,physics,p){
 if(!isSafeRespawn(world,player,physics,p))return p;
 const [x,y,z]=p,r=player.radius??.5;
 let lift=Math.max(0,Math.min(10,world.chunkSize.height-.55-y));
 const swept=pose(player,[x,y+lift,z]);swept.height+=lift;
 for(const b of physics.broadPhase(swept,world)){
  if(!overlap(x,z,r,b))continue;
  const h=b.hitbox??{halfX:.5,halfY:.5,halfZ:.5};
  const bottom=b.y+(h.offsetY||0)-h.halfY,top=bottom+2*h.halfY;
  if(top>y-player.height+.015&&bottom>=y-.015)lift=Math.min(lift,Math.max(0,bottom-y-.05));
 }
 const result=[x,y+lift,z];
 const danger=pose(player,result,r+.35);danger.height+=lift+.12;
 return playerTouchesLava(world,danger)?p:result;
}
