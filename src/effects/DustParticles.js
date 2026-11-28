import * as THREE from 'three';

export class DustParticles {
  constructor(scene, count = 450) {
    this.scene = scene;
    this.count = count;
    this.init();
  }

  init() {
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(this.count * 3);
    this.velocities = new Float32Array(this.count);

    for (let i = 0; i < this.count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = Math.random() * 6.5 + 0.3;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
      this.velocities[i] = 0.08 + Math.random() * 0.14;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const material = new THREE.PointsMaterial({
      color: 0xffe8c2,
      size: 0.045,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending
    });

    this.points = new THREE.Points(geometry, material);
    this.scene.add(this.points);
  }

  update(delta) {
    const positions = this.points.geometry.attributes.position.array;

    for (let i = 0; i < this.count; i++) {
      positions[i * 3 + 1] += this.velocities[i] * delta;
      if (positions[i * 3 + 1] > 6.8) {
        positions[i * 3 + 1] = 0.3;
      }
    }

    this.points.geometry.attributes.position.needsUpdate = true;
    this.points.rotation.y += delta * 0.015;
  }
}