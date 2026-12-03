import * as THREE from 'three';
import { SceneManager } from './scene-manager';
import type { OrthographicCameraOptions, PerspectiveCameraOptions } from './types';

export class CameraManager {
  private cameras = new Map<string, THREE.Camera>();
  private sceneManager: SceneManager;
  private activateCamera: THREE.Camera | null = null;

  constructor(sceneManager: SceneManager) {
    this.sceneManager = sceneManager;
    const camera = this.createPerspectiveCamera();
    this.setActivateCamera(camera);
  }

  createPerspectiveCamera(options: PerspectiveCameraOptions = {})
  : THREE.Camera {
    const camera = new THREE.PerspectiveCamera(
      options.fov ?? 75, 
      options.aspect ?? window.innerWidth / window.innerHeight, 
      options.near ?? 0.1, 
      options.far ?? 1000
    );

    camera.position.copy(options.position ?? new THREE.Vector3(0, 0, 5));
    camera.lookAt(0, 0, 0);

    return this.add(camera);
  }

  createOrthographicCamera(options: OrthographicCameraOptions = {}) 
  : THREE.Camera {
    const camera = new THREE.OrthographicCamera(
      options.left ?? -5,
      options.right ?? 5,
      options.top ?? 5,
      options.bottom ?? -5,
      options.near ?? 0.1,
      options.far ?? 1000
    );
    return this.add(camera);
  }

  add(camera: THREE.Camera): THREE.Camera {
    const id = THREE.MathUtils.generateUUID();
    
    this.cameras.set(id, camera);
    this.sceneManager.add(camera);

    return camera;
  }

  remove(id: string): void {
    const light = this.cameras.get(id);

    if (!light) {
      return;
    }

    this.sceneManager.remove(light);
    this.cameras.delete(id);
  }

  get(id: string): THREE.Camera| undefined {
    return this.cameras.get(id);
  }

  getActivateCamera(): THREE.Camera | null {
    return this.activateCamera;
  };

  setActivateCamera(camera: THREE.Camera): void {
    if (![...this.cameras.values()].includes(camera)) {
      throw new Error('Camera is not managed by CameraManager');
    }

    this.activateCamera = camera;
  }

  resize(width: number, height: number): void {
    const aspect = width / height;
    const camera = this.getActivateCamera();

    if (!camera) return;

    if (camera instanceof THREE.PerspectiveCamera) {
      camera.aspect = aspect;
      camera.updateProjectionMatrix();
    } else {
      // 正交相机的情况
      console.log('正交相机 resize');
    }
  }

  dispose(): void {
    for (const id of this.cameras.keys()) {
      this.remove(id);
    }
  }
};