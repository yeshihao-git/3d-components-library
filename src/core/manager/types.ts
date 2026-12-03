import * as THREE from 'three';

// 灯光设置
export interface LightOptions {
  color?: THREE.ColorRepresentation;
  intensity?: number;
  position?: THREE.Vector3;
}

// 相机设置
export interface CameraOptions {
  position?: THREE.Vector3;
  near?: number;
  far?: number;
};

export interface PerspectiveCameraOptions extends CameraOptions {
  fov?: number;
  aspect?: number;
};

export interface OrthographicCameraOptions extends CameraOptions {
  left?: number;
  right?: number;
  top?: number;
  bottom?: number;
}