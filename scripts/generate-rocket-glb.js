import fs from 'fs';
import path from 'path';

class FileReaderPolyfill {
  readAsArrayBuffer(blob) {
    setTimeout(async () => {
      this.result = await blob.arrayBuffer();
      if (typeof this.onload === 'function') this.onload({ target: this });
      if (typeof this.onloadend === 'function') this.onloadend({ target: this });
    }, 10);
  }
}
globalThis.FileReader = FileReaderPolyfill;

import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';

const scene = new THREE.Scene();

// Colors: warm red and brushed metallic
const redMat = new THREE.MeshStandardMaterial({
  color: 0xff3d2b,
  metalness: 0.35,
  roughness: 0.42,
});

const bodyMat = new THREE.MeshStandardMaterial({
  color: 0xdcdce4,
  metalness: 0.85,
  roughness: 0.22,
});

const darkMetalMat = new THREE.MeshStandardMaterial({
  color: 0x24242c,
  metalness: 0.8,
  roughness: 0.3,
});

const glassMat = new THREE.MeshStandardMaterial({
  color: 0x0f1118,
  metalness: 0.9,
  roughness: 0.1,
});

const rocketGroup = new THREE.Group();
rocketGroup.name = 'Rocket';

// 1. Nose Cone
const noseGeo = new THREE.ConeGeometry(0.38, 1.15, 32);
const noseMesh = new THREE.Mesh(noseGeo, redMat);
noseMesh.position.set(0, 1.48, 0);
rocketGroup.add(noseMesh);

// 2. Main Body Fuselage
const bodyGeo = new THREE.CylinderGeometry(0.38, 0.38, 1.45, 32);
const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
bodyMesh.position.set(0, 0.25, 0);
rocketGroup.add(bodyMesh);

// 3. Accent Red Band
const bandGeo = new THREE.CylinderGeometry(0.386, 0.386, 0.24, 32);
const bandMesh = new THREE.Mesh(bandGeo, redMat);
bandMesh.position.set(0, 0.65, 0);
rocketGroup.add(bandMesh);

// 4. Secondary Chrome Ring
const ringGeo = new THREE.TorusGeometry(0.386, 0.02, 16, 32);
const ringMesh = new THREE.Mesh(ringGeo, darkMetalMat);
ringMesh.rotation.x = Math.PI / 2;
ringMesh.position.set(0, 0.05, 0);
rocketGroup.add(ringMesh);

// 5. Porthole / Window Outer Bezel
const bezelGeo = new THREE.CylinderGeometry(0.15, 0.15, 0.08, 24);
const bezelMesh = new THREE.Mesh(bezelGeo, redMat);
bezelMesh.rotation.x = Math.PI / 2;
bezelMesh.position.set(0, 0.65, 0.36);
rocketGroup.add(bezelMesh);

// 5b. Porthole Glass
const glassGeo = new THREE.CylinderGeometry(0.11, 0.11, 0.09, 24);
const glassMesh = new THREE.Mesh(glassGeo, glassMat);
glassMesh.rotation.x = Math.PI / 2;
glassMesh.position.set(0, 0.65, 0.37);
rocketGroup.add(glassMesh);

// 6. Lower Skirt / Transition
const skirtGeo = new THREE.CylinderGeometry(0.38, 0.48, 0.35, 32);
const skirtMesh = new THREE.Mesh(skirtGeo, darkMetalMat);
skirtMesh.position.set(0, -0.58, 0);
rocketGroup.add(skirtMesh);

// 7. Engine Nozzle
const nozzleGeo = new THREE.CylinderGeometry(0.24, 0.36, 0.32, 24);
const nozzleMesh = new THREE.Mesh(nozzleGeo, darkMetalMat);
nozzleMesh.position.set(0, -0.85, 0);
rocketGroup.add(nozzleMesh);

// 8. Fins (3 swept aerodynamic wings)
const finAngles = [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3];
finAngles.forEach((angle) => {
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.lineTo(0.55, -0.45);
  finShape.lineTo(0.5, -0.75);
  finShape.lineTo(0, -0.5);
  finShape.closePath();

  const extrudeSettings = { depth: 0.035, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.01, bevelThickness: 0.01 };
  const finGeo = new THREE.ExtrudeGeometry(finShape, extrudeSettings);
  const finMesh = new THREE.Mesh(finGeo, redMat);
  finMesh.position.set(Math.sin(angle) * 0.36, -0.15, Math.cos(angle) * 0.36);
  finMesh.rotation.y = -angle + Math.PI / 2;
  rocketGroup.add(finMesh);
});

scene.add(rocketGroup);

const exporter = new GLTFExporter();
try {
  const gltf = await exporter.parseAsync(scene, { binary: true });
  const outputDir = path.resolve('public/models');
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }
  const outputPath = path.join(outputDir, 'rocket.glb');
  fs.writeFileSync(outputPath, Buffer.from(gltf));
  console.log(`Successfully exported rocket.glb to ${outputPath} (${fs.statSync(outputPath).size} bytes)`);
} catch (err) {
  console.error('Error exporting GLTF:', err);
  process.exit(1);
}
