import * as THREE from 'three';

export class LightingManager {
  constructor(scene) {
    this.scene = scene;
    this.setupAmbientLighting();
    this.setupExhibitionSpotlights();
  }

  setupAmbientLighting() {
    const hemisphereLight = new THREE.HemisphereLight(0xfff5e4, 0x2a2d34, 0.65);
    hemisphereLight.position.set(0, 7, 0);
    this.scene.add(hemisphereLight);
  }

  setupExhibitionSpotlights() {
    const pedestalPositions = [
      { x: -5.5, z: -4.5 },
      { x: 5.5, z: -4.5 },
      { x: -5.5, z: 3.5 },
      { x: 5.5, z: 3.5 }
    ];

    pedestalPositions.forEach((pos) => {
      const spotLight = new THREE.SpotLight(0xffedd5, 45);
      spotLight.position.set(pos.x, 6.6, pos.z + 1.5);
      spotLight.target.position.set(pos.x, 1.2, pos.z);
      spotLight.angle = Math.PI / 5;
      spotLight.penumbra = 0.45;
      spotLight.decay = 1.6;
      spotLight.distance = 16;
      spotLight.castShadow = true;
      spotLight.shadow.mapSize.width = 1024;
      spotLight.shadow.mapSize.height = 1024;
      spotLight.shadow.bias = -0.0005;

      const lampFixture = new THREE.Mesh(
        new THREE.CylinderGeometry(0.15, 0.22, 0.35, 16),
        new THREE.MeshStandardMaterial({ color: 0x1e2026, roughness: 0.3, metalness: 0.8 })
      );
      lampFixture.position.copy(spotLight.position);
      lampFixture.lookAt(spotLight.target.position);
      lampFixture.rotateX(Math.PI / 2);

      this.scene.add(spotLight);
      this.scene.add(spotLight.target);
      this.scene.add(lampFixture);
    });
  }
}