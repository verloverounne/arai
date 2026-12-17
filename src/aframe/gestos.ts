// Gestos para caminar por el cielo: rueda, pellizco, botón del medio y dos dedos.
import type { Camara } from "./camara";
import { PASO_ARRASTRE, PASO_PELLIZCO, PASO_RUEDA } from "./desplazamiento";
import { estado } from "./estado";
import type { LookControls } from "./tipos";

const enCielo = (destino: EventTarget | null) =>
  destino instanceof Element && !!destino.closest("a-scene, #nubes");

/** Escucha los gestos sobre el cielo y devuelve cómo dejar de escucharlos. */
export function escucharDesplazamiento(camara: Camara, lc: LookControls) {
  let medio: { id: number; x: number } | null = null;
  let dedos: { separacion: number; centro: number } | null = null;

  const medir = (a: Touch, b: Touch) => ({
    separacion: Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY),
    centro: (a.clientX + b.clientX) / 2,
  });

  const alRodar = (e: WheelEvent) => {
    if (!estado.ready || !enCielo(e.target)) return;
    e.preventDefault();
    const linea = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1;
    // Pellizcar en un panel táctil llega como rueda con Ctrl y pasos muy cortos.
    const k = linea * PASO_RUEDA * (e.ctrlKey ? 8 : 1);
    camara.desplazar(-e.deltaY * k, e.deltaX * k);
  };

  const alPresionar = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || e.button !== 1 || !estado.ready || !enCielo(e.target)) return;
    e.preventDefault();
    medio = { id: e.pointerId, x: e.clientX };
  };
  const alMover = (e: PointerEvent) => {
    if (!medio || medio.id !== e.pointerId) return;
    // Como al arrastrar el cielo: el entorno acompaña al puntero.
    camara.desplazar(0, -(e.clientX - medio.x) * PASO_ARRASTRE);
    medio.x = e.clientX;
  };
  const alSoltar = (e: PointerEvent) => {
    if (medio?.id === e.pointerId) medio = null;
  };
  // Evita el desplazamiento automático del navegador con el botón del medio.
  const sinAutoscroll = (e: MouseEvent) => {
    if (e.button === 1 && estado.ready && enCielo(e.target)) e.preventDefault();
  };

  const alTocar = (e: TouchEvent) => {
    if (e.touches.length !== 2 || !estado.ready) {
      dedos = null;
      return;
    }
    const [a, b] = Array.from(e.touches);
    if (!a || !b || !enCielo(a.target) || !enCielo(b.target)) return;
    // Con dos dedos se camina: el giro del cielo con un dedo queda en pausa.
    lc.touchStarted = false;
    dedos = medir(a, b);
  };
  const alDeslizar = (e: TouchEvent) => {
    const [a, b] = Array.from(e.touches);
    if (!dedos || !a || !b || e.touches.length !== 2) return;
    e.preventDefault();
    const ahora = medir(a, b);
    camara.desplazar(
      (ahora.separacion - dedos.separacion) * PASO_PELLIZCO,
      -(ahora.centro - dedos.centro) * PASO_ARRASTRE,
    );
    dedos = ahora;
  };
  const alLevantar = (e: TouchEvent) => {
    if (e.touches.length < 2) dedos = null;
  };

  const activo = { passive: false } as const;
  addEventListener("wheel", alRodar, activo);
  addEventListener("pointerdown", alPresionar);
  addEventListener("pointermove", alMover);
  addEventListener("pointerup", alSoltar);
  addEventListener("pointercancel", alSoltar);
  addEventListener("mousedown", sinAutoscroll);
  addEventListener("touchstart", alTocar, { passive: true });
  addEventListener("touchmove", alDeslizar, activo);
  addEventListener("touchend", alLevantar);
  addEventListener("touchcancel", alLevantar);

  return () => {
    removeEventListener("wheel", alRodar);
    removeEventListener("pointerdown", alPresionar);
    removeEventListener("pointermove", alMover);
    removeEventListener("pointerup", alSoltar);
    removeEventListener("pointercancel", alSoltar);
    removeEventListener("mousedown", sinAutoscroll);
    removeEventListener("touchstart", alTocar);
    removeEventListener("touchmove", alDeslizar);
    removeEventListener("touchend", alLevantar);
    removeEventListener("touchcancel", alLevantar);
  };
}
