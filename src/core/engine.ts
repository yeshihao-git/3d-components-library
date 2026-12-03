import * as THREE from 'three';
import { CanvasManager } from './manager/canvas-manager';
import { RendererManager } from './manager/renderer-manager';
import { SceneManager } from './manager/scene-manager';
import { CameraManager } from './manager/camera-manager';
import { ControlManager } from './manager/control-manager';
import { MeshManager } from './manager/mesh-manager';
import { LightManager } from './manager/light-manager';
import { RenderLoop } from './render-loop';

export class Engine {
  private canvasManager: CanvasManager = new CanvasManager();
  private sceneManager: SceneManager = new SceneManager();
  private cameraManager: CameraManager;
  private controlManager: ControlManager | null = null;
  private lightManager: LightManager
  private rendererManager: RendererManager;
  private meshManager: MeshManager;

  private renderLoop: RenderLoop;

  private container: HTMLElement | null = null;

  private isInitialized: boolean | null = false;

  constructor(container: HTMLElement) {
    this.container = container;
    this.canvasManager.mount(this.container)

    this.renderLoop = new RenderLoop(() => {
      this.update();
      this.render();
    });

    this.cameraManager = new CameraManager(this.sceneManager);
    const camera = this.cameraManager.getActivateCamera()
    if (camera) {
      this.controlManager = new ControlManager(camera, this.canvasManager.getCanvas());
    }
    this.lightManager = new LightManager(this.sceneManager);
    this.rendererManager = new RendererManager(this.sceneManager, this.cameraManager, this.canvasManager.getCanvas());
    this.meshManager = new MeshManager(this.sceneManager);
  }

  init() {
    if (this.isInitialized) {
      return;
    }

    this.resize();

    this.isInitialized = true;
  }
  
  createCone() {
    return this.meshManager.createCone();
  }

  add(object: THREE.Object3D) {
    this.sceneManager.add(object);
  }

  remove(object: THREE.Object3D) {
    this.sceneManager.remove(object);
  }

  start() {
    this.renderLoop.start();
  }

  stop() {
    this.renderLoop.stop();
  }

  update() {
    this.controlManager?.update();
  }

  render() {
    this.rendererManager.render();
  }

  resize() {
    if (!this.container) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;

    this.cameraManager.resize(width, height);
    this.rendererManager.resize(width, height);
  }

  dispose() {
    this.renderLoop.stop();

    this.canvasManager?.dispose();
    this.sceneManager?.dispose();
    this.cameraManager?.dispose();
    this.controlManager?.dispose();
    this.lightManager?.dispose();
    this.rendererManager?.dispose();
    this.meshManager?.dispose();
  }
};