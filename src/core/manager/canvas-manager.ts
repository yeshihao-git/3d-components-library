import * as THREE from 'three';

export class CanvasManager {
    private canvas: HTMLCanvasElement;

    constructor() {
      this.canvas = THREE.createCanvasElement();
    }

    mount(container: HTMLElement) {
      container.appendChild(this.canvas);
    }

    getCanvas() {
      return this.canvas;
    }

    dispose() {
      this.canvas.remove();
    }
};