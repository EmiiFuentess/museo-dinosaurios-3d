import * as THREE from 'three';
import { PointerLockControls } from 'three/addons/controls/PointerLockControls.js';

export class FirstPersonController {
  constructor(camera, domElement, roomBounds, colliders) {
    this.controls = new PointerLockControls(camera, domElement);
    this.camera = camera;
    this.roomBounds = roomBounds;
    this.colliders = colliders;

    this.moveForward = false;
    this.moveBackward = false;
    this.moveLeft = false;
    this.moveRight = false;

    this.velocity = new THREE.Vector3();
    this.direction = new THREE.Vector3();
    this.moveSpeed = 38.0;

    this.setupUI();
    this.setupKeyboardListeners();
  }

  setupUI() {
    const blocker = document.getElementById('blocker');
    blocker.addEventListener('click', () => {
      this.controls.lock();
    });

    this.controls.addEventListener('lock', () => {
      blocker.style.display = 'none';
    });

    this.controls.addEventListener('unlock', () => {
      blocker.style.display = 'flex';
    });
  }

  setupKeyboardListeners() {
    document.addEventListener('keydown', (event) => {
      switch (event.code) {
        case 'ArrowUp':
        case 'KeyW':
          this.moveForward = true;
          break;
        case 'ArrowLeft':
        case 'KeyA':
          this.moveLeft = true;
          break;
        case 'ArrowDown':
        case 'KeyS':
          this.moveBackward = true;
          break;
        case 'ArrowRight':
        case 'KeyD':
          this.moveRight = true;
          break;
      }
    });

    document.addEventListener('keyup', (event) => {
      switch (event.code) {
        case 'ArrowUp':
        case 'KeyW':
          this.moveForward = false;
          break;
        case 'ArrowLeft':
        case 'KeyA':
          this.moveLeft = false;
          break;
        case 'ArrowDown':
        case 'KeyS':
          this.moveBackward = false;
          break;
        case 'ArrowRight':
        case 'KeyD':
          this.moveRight = false;
          break;
      }
    });
  }

  checkCollision(x, z) {
    if (
      x < this.roomBounds.minX ||
      x > this.roomBounds.maxX ||
      z < this.roomBounds.minZ ||
      z > this.roomBounds.maxZ
    ) {
      return true;
    }

    for (const box of this.colliders) {
      if (x > box.minX && x < box.maxX && z > box.minZ && z < box.maxZ) {
        return true;
      }
    }

    return false;
  }

  update(delta) {
    if (!this.controls.isLocked) return;

    this.velocity.x -= this.velocity.x * 10.0 * delta;
    this.velocity.z -= this.velocity.z * 10.0 * delta;

    this.direction.z = Number(this.moveForward) - Number(this.moveBackward);
    this.direction.x = Number(this.moveRight) - Number(this.moveLeft);
    this.direction.normalize();

    if (this.moveForward || this.moveBackward) {
      this.velocity.z -= this.direction.z * this.moveSpeed * delta;
    }
    if (this.moveLeft || this.moveRight) {
      this.velocity.x -= this.direction.x * this.moveSpeed * delta;
    }

    const prevX = this.camera.position.x;
    const prevZ = this.camera.position.z;

    this.controls.moveRight(-this.velocity.x * delta);
    if (this.checkCollision(this.camera.position.x, this.camera.position.z)) {
      this.camera.position.x = prevX;
    }

    this.controls.moveForward(-this.velocity.z * delta);
    if (this.checkCollision(this.camera.position.x, this.camera.position.z)) {
      this.camera.position.z = prevZ;
    }
  }
}