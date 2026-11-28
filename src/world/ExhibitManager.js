import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

export class ExhibitManager {
  constructor(scene) {
    this.scene = scene;
    this.loader = new GLTFLoader();
    this.mixers = [];
    this.animatedObjects = [];
    this.interactables = [];

    this.exhibitsData = [
      {
        id: 'trex',
        modelPath: '/models/trex.glb',
        position: { x: -5.5, z: -4.5 },
        rotationY: Math.PI / 4,
        targetSize: 2.8,
        title: 'Tyrannosaurus rex',
        period: 'Cretácico Superior (68 - 66 Ma)',
        diet: 'Carnívoro',
        dimensions: '12.3 m de longitud | 4 m de altura',
        description: 'Uno de los mayores depredadores terrestres conocidos. Poseía un cráneo masivo equilibrado por una cola larga y pesada, además de la mordida más potente entre los animales terrestres.'
      },
      {
        id: 'triceratops',
        modelPath: '/models/triceratops.glb',
        position: { x: 5.5, z: -4.5 },
        rotationY: -Math.PI / 4,
        targetSize: 2.6,
        title: 'Triceratops horridus',
        period: 'Cretácico Superior (68 - 66 Ma)',
        diet: 'Herbívoro',
        dimensions: '9 m de longitud | 3 m de altura',
        description: 'Dinosaurio ceratópsido caracterizado por su gran gola ósea y tres cuernos faciales utilizados tanto para defensa contra depredadores como en exhibiciones intraespecíficas.'
      },
      {
        id: 'velociraptor',
        modelPath: '/models/velociraptor.glb',
        position: { x: -5.5, z: 3.5 },
        rotationY: (3 * Math.PI) / 4,
        targetSize: 2.2,
        title: 'Velociraptor mongoliensis',
        period: 'Cretácico Superior (75 - 71 Ma)',
        diet: 'Carnívoro',
        dimensions: '2 m de longitud | 0.5 m de altura',
        description: 'Terópodo dromeosáurido ágil y emplumado. Destacaba por una garra retráctil en forma de hoz en el segundo dedo de cada pata trasera y un cerebro relativamente grande.'
      },
      {
        id: 'stegosaurus',
        modelPath: '/models/stegosaurus.glb',
        position: { x: 5.5, z: 3.5 },
        rotationY: -(3 * Math.PI) / 4,
        targetSize: 2.7,
        title: 'Stegosaurus stenops',
        period: 'Jurásico Superior (155 - 150 Ma)',
        diet: 'Herbívoro',
        dimensions: '9 m de longitud | 4 m de altura',
        description: 'Reconocible por su doble hilera de placas óseas dorsales y las cuatro púas defensivas en el extremo de su cola conocidas como thagomizer.'
      }
    ];

    this.loadAllExhibits();
  }

  loadAllExhibits() {
    const pedestalTopY = 0.96;

    this.exhibitsData.forEach((data) => {
      this.loader.load(
        data.modelPath,
        (gltf) => {
          const model = gltf.scene;
          model.rotation.y = data.rotationY;

          const initialBox = new THREE.Box3().setFromObject(model);
          const size = initialBox.getSize(new THREE.Vector3());
          const maxDim = Math.max(size.x, size.y, size.z) || 1;
          const scale = data.targetSize / maxDim;
          model.scale.setScalar(scale);

          const scaledBox = new THREE.Box3().setFromObject(model);
          const center = scaledBox.getCenter(new THREE.Vector3());

          model.position.x = data.position.x - center.x;
          model.position.z = data.position.z - center.z;
          model.position.y = pedestalTopY - scaledBox.min.y;

          model.traverse((child) => {
            if (child.isMesh) {
              child.castShadow = true;
              child.receiveShadow = true;
              child.userData.exhibit = data;
              this.interactables.push(child);
            }
          });

          this.scene.add(model);

          if (gltf.animations && gltf.animations.length > 0) {
            const mixer = new THREE.AnimationMixer(model);
            const action = mixer.clipAction(gltf.animations[0]);
            action.play();
            this.mixers.push(mixer);
          } else {
            this.animatedObjects.push(model);
          }
        },
        undefined,
        () => {
          const fallbackMesh = this.createPlaceholderExhibit(data, pedestalTopY);
          this.scene.add(fallbackMesh);
        }
      );
    });
  }

  createPlaceholderExhibit(data, pedestalTopY) {
    const geometry = new THREE.IcosahedronGeometry(0.75, 1);
    const material = new THREE.MeshStandardMaterial({
      color: 0xd4a359,
      roughness: 0.3,
      metalness: 0.6,
      wireframe: false
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(data.position.x, pedestalTopY + 1.0, data.position.z);
    mesh.castShadow = true;
    mesh.userData.exhibit = data;

    this.interactables.push(mesh);
    this.animatedObjects.push(mesh);
    return mesh;
  }

  update(delta) {
    for (const mixer of this.mixers) {
      mixer.update(delta);
    }
    for (const obj of this.animatedObjects) {
      obj.rotation.y += delta * 0.35;
    }
  }
}