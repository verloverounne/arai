// Movimiento de la cámara: giros suaves hacia una nube, giro automático y caminar por el cielo.
import { avanzar, PASO_TECLA } from "./desplazamiento";
import { estado, rad } from "./estado";
import { anguloHacia } from "./nubes";
import type { Cuerpo3D, LookControls } from "./tipos";

interface Giro {
  t0: number;
  dur: number;
  y: number;
  dy: number;
  p: number;
  dp: number;
}

export function crearCamara(lc: LookControls, cuerpo: Cuerpo3D) {
  let giro: Giro | null = null;
  /** Lugar al que la persona quiere llegar; la cámara lo alcanza suavemente. */
  let destino = { x: 0, z: 0 };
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
    const d = estado.desplazamiento;
    const f = estado.reducir ? 1 : 0.14;
    d.x += (destino.x - d.x) * f;
    d.z += (destino.z - d.z) * f;
    cuerpo.position.x = d.x;
    cuerpo.position.z = d.z;
    cuadro = requestAnimationFrame(paso);
  }

  return {
    lc,
    irA,
    /** Gira hacia la nube `i`; con el panel abierto la corre para que no quede tapada. */
    mirar(i: number, conPanel = false) {
      const s = estado.posiciones[i];
      if (!s) return;
      const dx = conPanel && innerWidth > 700 ? rad(14) : 0;
      const dp = conPanel && innerWidth <= 700 ? rad(-24) : 0;
      const hacia = anguloHacia(s.az, s.el, destino);
      irA(-(rad(hacia.az) + dx), Math.max(-0.2, Math.min(0.9, rad(hacia.el) + dp)));
    },
    /** Avanza o se corre de costado respecto de hacia dónde se mira. */
    desplazar(adelante: number, costado: number) {
      destino = avanzar(destino, cuerpo.rotation.y, adelante, costado);
    },
    /** Flechas: arriba y abajo acercan o alejan; izquierda y derecha corren de costado. */
    moverConTecla(tecla: string) {
      if (tecla === "ArrowUp") this.desplazar(PASO_TECLA, 0);
      if (tecla === "ArrowDown") this.desplazar(-PASO_TECLA, 0);
      if (tecla === "ArrowLeft") this.desplazar(0, -PASO_TECLA);
      if (tecla === "ArrowRight") this.desplazar(0, PASO_TECLA);
    },
    /** Vuelve al centro del cielo. */
    centrar() {
      destino = { x: 0, z: 0 };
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
