import * as THREE from 'three';

export class SceneManager {

  private scene: THREE.Scene;

  constructor() {
    this.scene = new THREE.Scene();    
  }; 

  add(object: THREE.Object3D): void {
    this.scene.add(object);
  }

  remove(object: THREE.Object3D): void {
    this.scene.remove(object);
  }
  
  get(): THREE.Scene {
    return this.scene;
  }

  dispose(): void {
    this.scene.clear();
  }
};