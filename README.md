# Museo Virtual 3D: Exhibición Interactiva de Paleontología

Aplicación gráfica interactiva en 3D desarrollada en tiempo real sobre WebGL y Three.js que simula una sala de exhibición paleontológica. Permite al usuario explorar libremente el recinto en primera persona, observar modelos tridimensionales de dinosaurios iluminados con reflectores y proyección de sombras suaves, visualizar partículas en suspensión e inspeccionar fichas técnicas mediante detección por Raycasting.

## Integrante
* **Emiliano Fuentes Luera** — Ingeniería en Sistemas Computacionales (ESCOM - IPN)

## Tecnologías Utilizadas
* **Motor Gráfico:** Three.js (WebGL 2.0)
* **Lenguaje de Programación:** JavaScript (ES6+ Modular)
* **Entorno de Desarrollo y Empaquetado:** Vite + Node.js
* **Estándar de Modelos 3D:** glTF / GLB (`GLTFLoader`)

## Características Gráficas Implementadas
* **Navegación en Primera Persona:** Control de cámara en perspectiva mediante `PointerLockControls` con desplazamiento por teclado (`W, A, S, D` o flechas) y rotación libre con el ratón.
* **Detección de Colisiones AABB:** Restricción espacial independiente por ejes contra los muros perimetrales de la sala y los pedestales de exhibición.
* **Iluminación y Sombras Dinámicas:** Luz hemisférica ambiental combinada con cuatro reflectores (`SpotLight`) dirigidos a cada espécimen, mapeo de sombras suaves (`PCFSoftShadowMap`) y *tone mapping* ACES Filmic.
* **Texturizado Procedural y Mapeo UV:** Generación dinámica de texturas con repetición (`CanvasTexture`) para piso y muros, junto con materiales PBR en los modelos 3D.
* **Interacción por Raycasting:** Lanzamiento de rayos desde el centro de la cámara (`THREE.Raycaster`) para detectar especímenes a corta distancia y desplegar su ficha paleontológica al presionar la tecla `E`.
* **Sistema de Partículas y Animación:** Simulación de motas de polvo iluminadas mediante `THREE.Points` y reproducción de animaciones con `AnimationMixer`.

## Estructura del Proyecto
```text
museo-dinosaurios-3d/
├── docs/                  # Capturas de pantalla para documentación
├── public/
│   └── models/            # Modelos 3D en formato .glb
├── src/
│   ├── controls/          # Control en primera persona y colisiones AABB
│   ├── core/              # Gestor de escena, renderizador e iluminación
│   ├── effects/           # Sistema de partículas ambientales
│   ├── ui/                # Interacción por Raycasting y fichas técnicas
│   ├── world/             # Arquitectura de la sala y gestor de exhibiciones
│   ├── main.js            # Punto de entrada y bucle de renderizado
│   └── style.css          # Estilos de interfaz HUD
├── index.html
└── package.json
```

## Requisitos e Instalación
1. Clonar el repositorio en tu equipo local:
   ```bash
   git clone [https://github.com/EmiiFuentess/museo-dinosaurios-3d.git](https://github.com/EmiiFuentess/museo-dinosaurios-3d.git)
   cd museo-dinosaurios-3d
   ```
2. Instalar las dependencias del proyecto:
   ```bash
   npm install
   ```

## Instrucciones de Ejecución
1. Iniciar el servidor de desarrollo local:
   ```bash
   npm run dev
   ```
2. Abrir en el navegador web la dirección indicada en consola (por defecto `http://localhost:5173/`).
3. Hacer clic sobre la pantalla inicial para bloquear el cursor e iniciar el recorrido:
   * **Moverse:** `W`, `A`, `S`, `D` o flechas de dirección.
   * **Mirar alrededor:** Movimiento del ratón.
   * **Inspeccionar dinosaurio:** Apuntar al espécimen y presionar `E`.
   * **Pausar / liberar cursor:** `ESC`.

## Atribución de Recursos Externos
| Recurso | Archivo | Fuente / Autor | Licencia |
| :--- | :--- | :--- | :--- |
| Modelo 3D *Tyrannosaurus rex* | `public/models/trex.glb` | Poly Pizza / Quaternius | CC0 1.0 |
| Modelo 3D *Triceratops* | `public/models/triceratops.glb` | Poly Pizza / Quaternius | CC0 1.0 |
| Modelo 3D *Velociraptor* | `public/models/velociraptor.glb` | Poly Pizza / Quaternius | CC0 1.0 |
| Modelo 3D *Stegosaurus* | `public/models/stegosaurus.glb` | Poly Pizza / Quaternius | CC0 1.0 |

## Evidencias Visuales del Funcionamiento

### 1. Vista general de la sala de exhibición e iluminación
![Vista general del museo](docs/captura1.png)

### 2. Renderizado de modelo 3D sobre pedestal con sombras suaves
![Modelo 3D iluminado](docs/captura2.png)

### 3. Interacción por Raycasting y despliegue de ficha técnica
![Ficha técnica interactiva](docs/captura3.png)