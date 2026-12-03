import * as THREE from 'three';
import { SceneManager } from './scene-manager';
import type { LightOptions } from './types';

export class LightManager {

  private lights = new Map<string, THREE.Light>();
  private sceneManager: SceneManager; 

  constructor(sceneManager: SceneManager) {
    this.sceneManager = sceneManager;
  }

  createAmbientLight(options: LightOptions = {}) {
    const light = new THREE.AmbientLight(
      options.color ?? 0xffffff, 
      options.intensity ?? 1
    );

    return this.add(light);
  }

  createHemisphereLight(options: LightOptions = {}) {
    const light = new THREE.DirectionalLight(
      options.color ?? 0xffffff,
      options.intensity ?? 1
    );

    if (options.position) {
      light.position.copy(options.position);
    }

    return this.add(light);
  }

  createDirectionalLight(options: LightOptions = {}) {
    const light = new THREE.DirectionalLight(
      options.color ?? 0xffffff,
      options.intensity ?? 1
    );

    if (options.position) {
      light.position.copy(options.position);
    }

    return this.add(light);
  }

  createPointLight(options: LightOptions = {}) {
    const light = new THREE.PointLight(
      options.color ?? 0xffffff,
      options.intensity ?? 1
    );

    if (options.position) {
      light.position.copy(options.position);
    }

    return this.add(light);
  }

  add(light: THREE.Light): void {
    const id = THREE.MathUtils.generateUUID();
    this.lights.set(id, light);
    this.sceneManager.add(light);
  }

  remove(id: string): void {
    const light = this.lights.get(id);

    if (!light) {
      return;
    }

    this.sceneManager.remove(light);
    this.lights.delete(id);
  }

  get(id: string): THREE.Light | undefined {
    return this.lights.get(id);
  }

  dispose(): void {
    for (const id of this.lights.keys()) {
      this.remove(id);
    }
  }
};