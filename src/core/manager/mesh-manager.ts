import * as THREE from 'three';
import type { SceneManager } from './scene-manager';

export class MeshManager {

  private meshes = new Map<string, THREE.Mesh>();
  private sceneManager: SceneManager; 

  constructor(sceneManager: SceneManager) {
    this.sceneManager = sceneManager;
  }

  createCone() {
    const geo = new THREE.ConeGeometry();
    const material = new THREE.MeshBasicMaterial({ color: 0x44aa88 });
    const mesh = new THREE.Mesh(geo, material);
    return mesh;
  }

  add(id: string, mesh: THREE.Mesh) {
    this.meshes.set(id, mesh);
    this.sceneManager.add(mesh);
  }

  get(id: string) {
    return this.meshes.get(id);
  }
  
  remove(id: string) {
    const mesh = this.meshes.get(id);

    if (!mesh) return;

    this.sceneManager.remove(mesh);
    this.meshes.delete(id);
  }

  dispose(): void {
    for (const value of this.meshes.values()) {
      value?.dispose();
    }
  }
};