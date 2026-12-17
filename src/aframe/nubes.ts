// Lugar de cada nube en el cielo y arrastre: la persona puede mover una nube a otro punto del cielo.
import { estado } from "./estado";
import type { Vec3 } from "./tipos";

/** Movimiento del puntero, en píxeles, a partir del cual un toque pasa a ser un arrastre. */
export const UMBRAL_ARRASTRE = 6;

export const esArrastre = (dx: number, dy: number) => Math.hypot(dx, dy) > UMBRAL_ARRASTRE;

/** El recorte de pantalla lo hace #nubes; el ancla sigue moviéndose fuera de sus bordes. */
export function proyectarAncla(ancla: HTMLElement, punto: Pick<Vec3, "x" | "y" | "z">, w: number, h: number, ready: boolean) {
  const delante = punto.z >= -1 && punto.z < 1 && Number.isFinite(punto.x) && Number.isFinite(punto.y);
  ancla.classList.toggle("on", delante && ready);
  // No dejar la última posición visible mientras se desvanece una nube detrás de la cámara.
  ancla.style.visibility = delante ? "" : "hidden";
  if (delante) {
    ancla.style.transform = `translate3d(${(punto.x * 0.5 + 0.5) * w}px,${(-punto.y * 0.5 + 0.5) * h}px,0)`;
  }
}

const EL_MIN = -35;
const EL_MAX = 80;
const grados = (r: number) => (r * 180) / Math.PI;

/** Vaivén suave de la nube `i` alrededor de su lugar, en grados. */
export function oscilacion(i: number, ahora: number) {
  if (estado.reducir) return { az: 0, el: 0 };
  return { az: 3 * Math.sin(ahora / 7000 + i * 1.7), el: 1.2 * Math.sin(ahora / 5200 + i) };
}

/** Dirección desde la cámara → posición en el cielo, en grados (inversa de la proyección). */
export function angulosDe(x: number, y: number, z: number) {
  const largo = Math.hypot(x, y, z) || 1;
  return { az: grados(Math.atan2(x, -z)), el: grados(Math.asin(y / largo)) };
}

let punto: Vec3 | null = null;
let origen: Vec3 | null = null;

/** Lleva la nube `i` al punto del cielo que hoy se ve en el píxel (x, y) de la pantalla. */
export function moverNube(i: number, x: number, y: number) {
  const cam = estado.camara;
  const THREE = window.AFRAME?.THREE;
  const pos = estado.posiciones[i];
  if (!cam || !THREE || !pos) return;
  punto ??= new THREE.Vector3();
  origen ??= new THREE.Vector3();
  cam.updateMatrixWorld();
  punto.set((x / innerWidth) * 2 - 1, -((y / innerHeight) * 2 - 1), 0.5).unproject(cam);
  cam.getWorldPosition(origen);
  punto.sub(origen);
  const { az, el } = angulosDe(punto.x, punto.y, punto.z);
  const osc = oscilacion(i, performance.now());
  pos.az = az - osc.az;
  pos.el = Math.max(EL_MIN, Math.min(EL_MAX, el - osc.el));
}
