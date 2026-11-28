import './style.css';
import * as THREE from 'three';
import { SceneManager } from './core/SceneManager.js';
import { LightingManager } from './core/LightingManager.js';
import { MuseumRoom } from './world/MuseumRoom.js';
import { ExhibitManager } from './world/ExhibitManager.js';
import { DustParticles } from './effects/DustParticles.js';
import { FirstPersonController } from './controls/FirstPersonController.js';
import { InteractionManager } from './ui/InteractionManager.js';

const sceneManager = new SceneManager();
new LightingManager(sceneManager.scene);

const museumRoom = new MuseumRoom(sceneManager.scene);
const exhibitManager = new ExhibitManager(sceneManager.scene);
const dustParticles = new DustParticles(sceneManager.scene);

const firstPersonController = new FirstPersonController(
  sceneManager.camera,
  document.body,
  museumRoom.getRoomBounds(),
  museumRoom.colliders
);

const interactionManager = new InteractionManager(
  sceneManager.camera,
  exhibitManager.interactables
);

const clock = new THREE.Clock();

function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.1);

  firstPersonController.update(delta);
  exhibitManager.update(delta);
  dustParticles.update(delta);
  interactionManager.update(firstPersonController.controls.isLocked);

  sceneManager.render();
}

animate();