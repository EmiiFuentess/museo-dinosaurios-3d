import * as THREE from 'three';

export class InteractionManager {
  constructor(camera, interactables) {
    this.camera = camera;
    this.interactables = interactables;
    this.raycaster = new THREE.Raycaster();
    this.raycaster.far = 6.5;
    this.centerScreen = new THREE.Vector2(0, 0);

    this.currentExhibit = null;
    this.isPanelOpen = false;

    this.promptEl = document.getElementById('interact-prompt');
    this.panelEl = document.getElementById('info-panel');
    this.titleEl = document.getElementById('info-title');
    this.periodEl = document.getElementById('info-period');
    this.dietEl = document.getElementById('info-diet');
    this.dimensionsEl = document.getElementById('info-dimensions');
    this.descEl = document.getElementById('info-description');

    this.setupKeyListener();
  }

  setupKeyListener() {
    document.addEventListener('keydown', (event) => {
      if (event.code === 'KeyE') {
        if (this.isPanelOpen) {
          this.closePanel();
        } else if (this.currentExhibit) {
          this.openPanel(this.currentExhibit);
        }
      }
    });
  }

  openPanel(exhibit) {
    this.titleEl.textContent = exhibit.title;
    this.periodEl.textContent = exhibit.period;
    this.dietEl.textContent = exhibit.diet;
    this.dimensionsEl.textContent = exhibit.dimensions;
    this.descEl.textContent = exhibit.description;

    this.panelEl.classList.remove('hidden');
    this.promptEl.classList.add('hidden');
    this.isPanelOpen = true;
  }

  closePanel() {
    this.panelEl.classList.add('hidden');
    this.isPanelOpen = false;
  }

  update(isLocked) {
    if (!isLocked) {
      this.promptEl.classList.add('hidden');
      this.closePanel();
      return;
    }

    this.raycaster.setFromCamera(this.centerScreen, this.camera);
    const hits = this.raycaster.intersectObjects(this.interactables, false);

    if (hits.length > 0 && hits[0].object.userData.exhibit) {
      this.currentExhibit = hits[0].object.userData.exhibit;
      if (!this.isPanelOpen) {
        this.promptEl.textContent = `Presiona [E] para inspeccionar: ${this.currentExhibit.title}`;
        this.promptEl.classList.remove('hidden');
      }
    } else {
      this.currentExhibit = null;
      this.promptEl.classList.add('hidden');
      if (this.isPanelOpen) {
        this.closePanel();
      }
    }
  }
}