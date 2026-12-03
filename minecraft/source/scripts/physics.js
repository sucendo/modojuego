import * as THREE from 'three';
import { blocks } from './blocks.js';
const blockTypes = new Map(Object.values(blocks).map(block=>[block.id,block]));
import { Player } from './player.js';
import { WorldChunk } from './worldChunk.js';

const collisionMaterial = new THREE.MeshBasicMaterial({
  color: 0xff0000,
  transparent: true,
  opacity: 0.2
});
const collisionGeometry = new THREE.BoxGeometry(1.001, 1.001, 1.001);

const contactMaterial = new THREE.MeshBasicMaterial({ wireframe: true, color: 0x00ff00 });
const contactGeometry = new THREE.SphereGeometry(0.05, 6, 6);

export class Physics {
  // Acceleration due to gravity
  gravity = 32;

  // Physic simulation rate
  simulationRate = 120;
  get stepSize() { return 1 / this.simulationRate; }
  // Accumulator to keep track of leftover dt
  accumulator = 0;

  constructor(scene) {
    this.helpers = new THREE.Group();
    this.helpers.visible = false;
    scene.add(this.helpers);
  }

  /**
   * Moves the physics simulation forward in time by 'dt'
   * @param {number} dt 
   * @param {Player} player
   * @param {WorldChunk} world
   */
  update(dt, player, world) {
    // Cap catch-up after a slow frame or background-tab pause.
    this.accumulator = Math.min(this.accumulator + Math.min(dt,0.1),0.1);
    let steps=0;
    while (this.accumulator >= this.stepSize && steps++ < 12) {
      player.velocity.y -= this.gravity * this.stepSize;
      player.applyInputs(this.stepSize);
      this.detectCollisions(player, world);
      this.accumulator -= this.stepSize;
    }
  }

  /**
   * Main function for collision detection
   */
  detectCollisions(player, world) {
    const wasGrounded=player.onGround;
    player.onGround = false;
    if(this.helpers.visible)this.helpers.clear();

    const candidates = this.broadPhase(player, world);
    if(wasGrounded&&player.velocity.y<=.01)this.tryStep(candidates,player);
    const collisions = this.narrowPhase(candidates, player);

    if (collisions.length > 0) {
      this.resolveCollisions(collisions, player);
    }
  }

  tryStep(candidates,player){
    if(!player.input||Math.hypot(player.input.x,player.input.z)<.001)return;
    const feet=player.position.y-player.height;
    const overlaps=b=>{const h=b.hitbox||{halfX:.5,halfY:.5,halfZ:.5},x=b.x+(h.offsetX||0),z=b.z+(h.offsetZ||0);
      return Math.max(0,Math.abs(player.position.x-x)-h.halfX)**2+Math.max(0,Math.abs(player.position.z-z)-h.halfZ)**2<player.radius**2-.00001;};
    const tops=candidates.filter(b=>overlaps(b)).map(b=>b.y+(b.hitbox?.offsetY||0)+(b.hitbox?.halfY??.5)).filter(y=>y>feet+.01&&y-feet<=.505).sort((a,b)=>b-a);
    for(const top of tops){
      const blocked=candidates.some(b=>{const h=b.hitbox||{halfX:.5,halfY:.5,halfZ:.5},bottom=b.y+(h.offsetY||0)-h.halfY,upper=bottom+2*h.halfY;return upper>top+.001&&bottom<top+player.height-.001&&overlaps(b);});
      if(!blocked){player.position.y=top+player.height+.001;player.velocity.y=0;player.onGround=true;break;}
    }
  }

  /**
   * Performs a rough search against the world to return all
   * possible blocks the player may be colliding with
   * @returns {{ id: number, instanceId: number }[]}
   */
  broadPhase(player, world) {
    const candidates = [];

    // Get the block extents of the player
    const minX = Math.floor(player.position.x - player.radius);
    const maxX = Math.ceil(player.position.x + player.radius);
    const minY = Math.floor(player.position.y - player.height);
    const maxY = Math.ceil(player.position.y);
    const minZ = Math.floor(player.position.z - player.radius);
    const maxZ = Math.ceil(player.position.z + player.radius);

    // Loop through all blocks next to the block the center of the player is in
    // If they aren't empty, then they are a possible collision candidate
    for (let x = minX; x <= maxX; x++) {
      for (let y = minY; y <= maxY; y++) {
        for (let z = minZ; z <= maxZ; z++) {
          const blockId = world.getBlockId(x, y, z);
          if(!blockId){
            const crust=world.hydrology?.regionalLava?.crustAt?.(x,y,z);
            if(crust){const block={x,y,z,id:crust.id,hitbox:crust,partial:true};candidates.push(block);if(this.helpers.visible)this.addCollisionHelper(block);}
          }
          if (blockId && blockId !== blocks.empty.id && blockTypes.get(blockId)?.solid !== false) {
            const type=blockTypes.get(blockId),boxes=type?.hitboxes||[world.getBlockHitbox?.(x,y,z,blockId)||type?.hitbox];
            for(const hitbox of boxes){
              const block={x,y,z,id:blockId,hitbox,partial:!!type?.partial};candidates.push(block);
              if(this.helpers.visible)this.addCollisionHelper(block);
            }
          }
        }
      }
    }

    //console.log(`Broadphase Candidates: ${candidates.length}`);

    return candidates;
  }

  /**
   * Narrows down the blocks found in the broad-phase to the set
   * of blocks the player is actually colliding with
   * @param {{ id: number, instanceId: number }[]} candidates 
   * @returns 
   */
  narrowPhase(candidates, player) {
    const collisions = [];

    for (const block of candidates) {
      // Get the point on the block that is closest to the center of the player's bounding cylinder
      const box=block.hitbox || {halfX:.5,halfY:.5,halfZ:.5,offsetY:0};
      const cy=block.y+(box.offsetY||0);
      const closestPoint = {
        x: Math.max(block.x+(box.offsetX||0)-box.halfX,Math.min(player.position.x,block.x+(box.offsetX||0)+box.halfX)),
        y: Math.max(cy-box.halfY,Math.min(player.position.y-(player.height/2),cy+box.halfY)),
        z: Math.max(block.z+(box.offsetZ||0)-box.halfZ,Math.min(player.position.z,block.z+(box.offsetZ||0)+box.halfZ))
      };

      // Get distance along each axis between closest point and the center
      // of the player's bounding cylinder
      const dx = closestPoint.x - player.position.x;
      const dy = closestPoint.y - (player.position.y - (player.height / 2));
      const dz = closestPoint.z - player.position.z;

      if (this.pointInPlayerBoundingCylinder(closestPoint, player)) {
        // Compute the overlap between the point and the player's bounding
        // cylinder along the y-axis and in the xz-plane
        const overlapY = (player.height / 2) - Math.abs(dy);
        const overlapXZ = player.radius - Math.sqrt(dx * dx + dz * dz);

        // Compute the normal of the collision (pointing away from the contact point)
        // and the overlap between the point and the player's bounding cylinder
        let normal, overlap;
        if (overlapY < overlapXZ) {
          normal = new THREE.Vector3(0, -Math.sign(dy), 0);
          overlap = overlapY;
          if(normal.y>0)player.onGround = true;
        } else {
          normal = new THREE.Vector3(-dx, 0, -dz).normalize();
          overlap = overlapXZ;
        }

        collisions.push({
          block,
          contactPoint: closestPoint,
          normal,
          overlap
        });

        if(this.helpers.visible)this.addContactPointerHelper(closestPoint);
      }
    }

    //console.log(`Narrowphase Collisions: ${collisions.length}`);

    return collisions;
  }

  /**
   * Resolves each of the collisions found in the narrow-phase
   * @param {*} collisions 
   * @param {Player} player
   */
  resolveCollisions(collisions, player) {
    // Resolve the collisions in order of the smallest overlap to the largest
    collisions.sort((a,b) => a.overlap - b.overlap);

    for (const collision of collisions) {
      // We need to re-check if the contact point is inside the player bounding
      // cylinder for each collision since the player position is updated after
      // each collision is resolved
      if (!this.pointInPlayerBoundingCylinder(collision.contactPoint, player)) continue;

      // Adjust position of player so the block and player are no longer overlapping
      let deltaPosition = collision.normal.clone();
      deltaPosition.multiplyScalar(collision.overlap);
      player.position.add(deltaPosition);

      // Get the magnitude of the player's velocity along the collision normal
      let magnitude = player.worldVelocity.dot(collision.normal);
      // Remove that part of the velocity from the player's velocity
      let velocityAdjustment = collision.normal.clone().multiplyScalar(magnitude);

      // Apply the velocity to the player
      player.applyWorldDeltaVelocity(velocityAdjustment.negate());
    }
  }

  /**
   * Returns true if the point 'p' is inside the player's bounding cylinder
   * @param {{ x: number, y: number, z: number }} p 
   * @param {Player} player 
   * @returns {boolean}
   */
  pointInPlayerBoundingCylinder(p, player) {
    const dx = p.x - player.position.x;
    const dy = p.y - (player.position.y - (player.height / 2));
    const dz = p.z - player.position.z;
    const r_sq = dx * dx + dz * dz;

    // Check if contact point is inside the player's bounding cylinder
    return (Math.abs(dy) < player.height / 2) && (r_sq < player.radius * player.radius);
  }

  /**
   * Visualizes the block the player is colliding with
   * @param {THREE.Object3D} block 
   */
  addCollisionHelper(block) {
    const blockMesh = new THREE.Mesh(collisionGeometry, collisionMaterial);
    blockMesh.position.copy(block);
    this.helpers.add(blockMesh);
  }

  /**
   * Visualizes the contact at the point 'p'
   * @param {{ x, y, z }} p 
   */
  addContactPointerHelper(p) {
    const contactMesh = new THREE.Mesh(contactGeometry, contactMaterial);
    contactMesh.position.copy(p);
    this.helpers.add(contactMesh);
  }
}
