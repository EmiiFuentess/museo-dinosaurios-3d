import * as THREE from 'three';

export class MuseumRoom {
  constructor(scene) {
    this.scene = scene;
    this.roomWidth = 22;
    this.roomDepth = 22;
    this.roomHeight = 7;
    this.colliders = [];

    this.buildFloor();
    this.buildCeiling();
    this.buildWalls();
    this.buildPedestals();
  }

  createTileTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#262930';
    ctx.fillRect(0, 0, 512, 512);

    ctx.fillStyle = '#2f333c';
    ctx.fillRect(4, 4, 248, 248);
    ctx.fillRect(260, 260, 248, 248);

    ctx.fillStyle = '#2a2e36';
    ctx.fillRect(260, 4, 248, 248);
    ctx.fillRect(4, 260, 248, 248);

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(8, 8);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  createWallTexture() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#dfd8cc';
    ctx.fillRect(0, 0, 512, 512);

    for (let i = 0; i < 6000; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 512;
      ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.04)';
      ctx.fillRect(x, y, 2, 2);
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(4, 2);
    texture.colorSpace = THREE.SRGBColorSpace;
    return texture;
  }

  buildFloor() {
    const floorGeometry = new THREE.PlaneGeometry(this.roomWidth, this.roomDepth);
    const floorMaterial = new THREE.MeshStandardMaterial({
      map: this.createTileTexture(),
      roughness: 0.35,
      metalness: 0.1
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);
  }

  buildCeiling() {
    const ceilingGeometry = new THREE.PlaneGeometry(this.roomWidth, this.roomDepth);
    const ceilingMaterial = new THREE.MeshStandardMaterial({
      color: 0x1b1d23,
      roughness: 0.85
    });
    const ceiling = new THREE.Mesh(ceilingGeometry, ceilingMaterial);
    ceiling.rotation.x = Math.PI / 2;
    ceiling.position.y = this.roomHeight;
    this.scene.add(ceiling);
  }

  buildWalls() {
    const wallMaterial = new THREE.MeshStandardMaterial({
      map: this.createWallTexture(),
      roughness: 0.8
    });

    const halfW = this.roomWidth / 2;
    const halfD = this.roomDepth / 2;
    const halfH = this.roomHeight / 2;

    const wallSpecs = [
      { w: this.roomWidth, h: this.roomHeight, x: 0, y: halfH, z: -halfD, ry: 0 },
      { w: this.roomWidth, h: this.roomHeight, x: 0, y: halfH, z: halfD, ry: Math.PI },
      { w: this.roomDepth, h: this.roomHeight, x: -halfW, y: halfH, z: 0, ry: Math.PI / 2 },
      { w: this.roomDepth, h: this.roomHeight, x: halfW, y: halfH, z: 0, ry: -Math.PI / 2 }
    ];

    wallSpecs.forEach((spec) => {
      const wall = new THREE.Mesh(new THREE.PlaneGeometry(spec.w, spec.h), wallMaterial);
      wall.position.set(spec.x, spec.y, spec.z);
      wall.rotation.y = spec.ry;
      wall.receiveShadow = true;
      this.scene.add(wall);
    });

    const baseboardMaterial = new THREE.MeshStandardMaterial({ color: 0x262320, roughness: 0.5 });
    const baseboardSpecs = [
      { w: this.roomWidth, d: 0.15, x: 0, z: -halfD + 0.075 },
      { w: this.roomWidth, d: 0.15, x: 0, z: halfD - 0.075 },
      { w: 0.15, d: this.roomDepth, x: -halfW + 0.075, z: 0 },
      { w: 0.15, d: this.roomDepth, x: halfW - 0.075, z: 0 }
    ];

    baseboardSpecs.forEach((b) => {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(b.w, 0.25, b.d), baseboardMaterial);
      mesh.position.set(b.x, 0.125, b.z);
      this.scene.add(mesh);
    });
  }

  buildPedestals() {
    const baseMaterial = new THREE.MeshStandardMaterial({ color: 0x2b2825, roughness: 0.45 });
    const trimMaterial = new THREE.MeshStandardMaterial({ color: 0xc89d54, roughness: 0.3, metalness: 0.7 });

    this.pedestalLocations = [
      { x: -5.5, z: -4.5, width: 3.2, depth: 3.2 },
      { x: 5.5, z: -4.5, width: 3.2, depth: 3.2 },
      { x: -5.5, z: 3.5, width: 3.2, depth: 3.2 },
      { x: 5.5, z: 3.5, width: 3.2, depth: 3.2 }
    ];

    this.pedestalLocations.forEach((loc) => {
      const group = new THREE.Group();
      group.position.set(loc.x, 0, loc.z);

      const body = new THREE.Mesh(new THREE.BoxGeometry(loc.width, 0.9, loc.depth), baseMaterial);
      body.position.y = 0.45;
      body.castShadow = true;
      body.receiveShadow = true;
      group.add(body);

      const topTrim = new THREE.Mesh(
        new THREE.BoxGeometry(loc.width + 0.12, 0.08, loc.depth + 0.12),
        trimMaterial
      );
      topTrim.position.y = 0.92;
      topTrim.receiveShadow = true;
      group.add(topTrim);

      this.scene.add(group);

      const padding = 0.45;
      this.colliders.push({
        minX: loc.x - loc.width / 2 - padding,
        maxX: loc.x + loc.width / 2 + padding,
        minZ: loc.z - loc.depth / 2 - padding,
        maxZ: loc.z + loc.depth / 2 + padding
      });
    });
  }

  getRoomBounds() {
    const margin = 0.8;
    return {
      minX: -this.roomWidth / 2 + margin,
      maxX: this.roomWidth / 2 - margin,
      minZ: -this.roomDepth / 2 + margin,
      maxZ: this.roomDepth / 2 - margin
    };
  }
}