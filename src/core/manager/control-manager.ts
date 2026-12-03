import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';

export class ControlManager {
  private orbitControl: OrbitControls | null = null;

  constructor(camera: THREE.Camera, canvas: HTMLCanvasElement) {
    this.createOrbitControl(camera, canvas);
  }

  createOrbitControl(camera: THREE.Camera, canvas: HTMLCanvasElement) {
    this.orbitControl?.dispose();
    this.orbitControl = new OrbitControls(camera, canvas);
    this.update();
  }

  update(): void {
    this.orbitControl?.update();
  }

  get(): OrbitControls | null {
    return this.orbitControl;
  }

  dispose(): void {
    this.orbitControl?.dispose();
    this.orbitControl = null;
  }
};