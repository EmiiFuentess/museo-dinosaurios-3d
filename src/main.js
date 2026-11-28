import './style.css';
import * as THREE from 'three';
import { SceneManager } from './core/SceneManager.js';
import { LightingManager } from './core/LightingManager.js';
import { MuseumRoom } from './world/MuseumRoom.js';
import { FirstPersonController } from './controls/FirstPersonController.js';

const sceneManager = new SceneManager();
new LightingManager(sceneManager.scene);
const museumRoom = new MuseumRoom(sceneManager.scene);
const firstPersonController = new FirstPersonController(
  sceneManager.camera,
  document.body,
  museumRoom.getRoomBounds(),
  museumRoom.colliders
);

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.1);
  firstPersonController.update(delta);
  sceneManager.render();
}

animate();