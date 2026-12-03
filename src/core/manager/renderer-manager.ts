import * as THREE from 'three';
import type { SceneManager } from './scene-manager';
import type { CameraManager } from './camera-manager';

export class RendererManager {

  private renderer: THREE.WebGLRenderer | null = null;
  private scene: THREE.Scene | null = null;
  private camera: THREE.Camera | null = null;
  private canvas: HTMLCanvasElement;

  constructor(sceneManager: SceneManager, cameraManager: CameraManager, canvas: HTMLCanvasElement) {
    this.scene = sceneManager.get();
    this.camera = cameraManager.getActivateCamera();
    this.canvas = canvas;
    this.init();
  }

  init() {
    if (this.renderer) return;
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(window.devicePixelRatio);
  }

  get(): THREE.WebGLRenderer | null {
    return this.renderer;
  }

  render() {
    if (!this.renderer || !this.scene || !this.camera) {
      console.log('渲染未就绪');
      return;
    }

    this.renderer.render(this.scene, this.camera);
  }

  resize(width: number, height: number): void {
    if (!this.renderer) return;

    this.renderer.setSize(width, height);
  }

  dispose(): void {
    this.renderer?.dispose();
    this.renderer = null;
  }
};