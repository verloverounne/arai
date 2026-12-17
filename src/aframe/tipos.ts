// Tipos mínimos de lo que la landing usa de A-Frame (que se carga como script de la página).
import type { DetailedHTMLProps, HTMLAttributes } from "react";

export interface Vec3 {
  x: number;
  y: number;
  z: number;
  set(x: number, y: number, z: number): Vec3;
  multiplyScalar(n: number): Vec3;
  project(camara: unknown): Vec3;
  unproject(camara: unknown): Vec3;
  sub(otro: Vec3): Vec3;
}

export interface Camara3D {
  updateMatrixWorld(): void;
  getWorldPosition(destino: Vec3): Vec3;
}

/** Lugar y giro de una entidad de la escena. */
export interface Cuerpo3D {
  position: { x: number; y: number; z: number };
  rotation: { y: number };
}

export interface AFrame {
  components: Record<string, unknown>;
  registerComponent(nombre: string, definicion: object): void;
  THREE: { Vector3: new () => Vec3 };
}

export interface LookControls {
  yawObject: { rotation: { y: number } };
  pitchObject: { rotation: { x: number } };
  data: { magicWindowTrackingEnabled: boolean };
  updateMagicWindowOrientation?: () => void;
  touchStarted?: boolean;
}

export interface AEntity extends HTMLElement {
  hasLoaded?: boolean;
  components?: Record<string, unknown>;
  object3D?: Cuerpo3D & { scale: { y: number; set(x: number, y: number, z: number): unknown } };
  getObject3D(nombre: string):
    | {
        material: {
          opacity: number;
          premultipliedAlpha: boolean;
          needsUpdate: boolean;
          color: { set(valor: string): unknown };
        };
      }
    | undefined;
}

export interface AScene extends AEntity {
  camera?: Camara3D;
}

type PropsAFrame = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> &
  Record<string, unknown>;

declare global {
  interface Window {
    AFRAME?: AFrame;
  }
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "a-scene": PropsAFrame;
      "a-sky": PropsAFrame;
      "a-entity": PropsAFrame;
    }
  }
}
