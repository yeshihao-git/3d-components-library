export class RenderLoop {

  private isRunning: boolean = false;
  private frameId: number | null = null;
  private lastTime: number | null = null;

  private callback: ((deltaTime: number) => void) | null = null;

  constructor(callback: (deltaTime: number) => void) {
    this.setCallback(callback);
  }

  private tick = (time: number) => {
    if (!this.isRunning) return;
    
    const deltaTime = this.lastTime === null ? 0 : (time - this.lastTime) / 1000;
    this.lastTime = time;
    this.callback?.(deltaTime);
    this.frameId = requestAnimationFrame(this.tick);
  }

  start() {
    if (this.isRunning) return;
    this.isRunning = true;
    this.lastTime = null;

    this.frameId = requestAnimationFrame(this.tick);
  }

  stop() {
    this.isRunning = false;

    if (this.frameId !== null) {
      cancelAnimationFrame(this.frameId);
      this.frameId = null;
    }
  }

  setCallback(callback:(deltaTime: number) => void) {
    this.callback = callback;
  }
};