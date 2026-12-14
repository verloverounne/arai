// Movimiento de la cámara: giros suaves hacia una nube, giro automático y flechas del teclado.
import { SERVICIOS } from "@/data/servicios";
import { estado, rad } from "./estado";
import type { LookControls } from "./tipos";

interface Giro {
  t0: number;
  dur: number;
  y: number;
  dy: number;
  p: number;
  dp: number;
}

export function crearCamara(lc: LookControls) {
  let giro: Giro | null = null;
  let cuadro = 0;

  function irA(yaw: number, pitch: number, ms = 1100) {
    const y = lc.yawObject.rotation.y;
    const p = lc.pitchObject.rotation.x;
    const dy =
      ((((yaw - y + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI;
    giro = { t0: performance.now(), dur: estado.reducir ? 1 : ms, y, dy, p, dp: pitch - p };
  }

  function paso() {
    if (giro) {
      const k = Math.min(1, (performance.now() - giro.t0) / giro.dur);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      lc.yawObject.rotation.y = giro.y + giro.dy * e;
      lc.pitchObject.rotation.x = giro.p + giro.dp * e;
      if (k >= 1) giro = null;
    } else if (!estado.interactuo && estado.ready && !estado.reducir && estado.actual < 0) {
      lc.yawObject.rotation.y -= 0.0016;
    }
    cuadro = requestAnimationFrame(paso);
  }

  return {
    lc,
    irA,
    /** Gira hacia la nube `i`; con el panel abierto la corre para que no quede tapada. */
    mirar(i: number, conPanel = false) {
      const s = SERVICIOS[i];
      if (!s) return;
      const dx = conPanel && innerWidth > 700 ? rad(14) : 0;
      const dp = conPanel && innerWidth <= 700 ? rad(-24) : 0;
      irA(-(rad(s.az) + dx), Math.max(-0.2, Math.min(0.9, rad(s.el) + dp)));
    },
    girarConTecla(tecla: string) {
      const d = rad(6);
      if (tecla === "ArrowLeft") lc.yawObject.rotation.y += d;
      if (tecla === "ArrowRight") lc.yawObject.rotation.y -= d;
      if (tecla === "ArrowUp")
        lc.pitchObject.rotation.x = Math.min(0.9, lc.pitchObject.rotation.x + d);
      if (tecla === "ArrowDown")
        lc.pitchObject.rotation.x = Math.max(-0.9, lc.pitchObject.rotation.x - d);
    },
    soltar() {
      giro = null;
    },
    arrancar() {
      cuadro = requestAnimationFrame(paso);
    },
    parar() {
      cancelAnimationFrame(cuadro);
    },
  };
}

export type Camara = ReturnType<typeof crearCamara>;
