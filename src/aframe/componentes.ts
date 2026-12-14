// Componentes A-Frame de la landing. Se registran una sola vez, antes de montar la escena.
import { SERVICIOS } from "@/data/servicios";
import { esMovil, estado, rad } from "./estado";
import type { AEntity, AFrame, AScene, Vec3 } from "./tipos";

interface ComponenteCielo {
  el: AEntity;
}

interface ComponenteNubes {
  el: AScene;
  v: Vec3;
}

export function registrarComponentes(AFRAME: AFrame) {
  if (AFRAME.components["arai-sky"]) return;

  // Cielo: imagen liviana en celulares, grande en el resto.
  AFRAME.registerComponent("arai-sky", {
    init(this: ComponenteCielo) {
      this.el.setAttribute("material", {
        shader: "flat",
        src: esMovil() ? "/assets/cielo-azul-2048.jpg" : "/assets/cielo-azul-4096.jpg",
      } as unknown as string);
    },
  });

  // Nubes: en cada cuadro proyecta la posición de cada servicio en el cielo a la pantalla
  // y mueve su ancla.
  AFRAME.registerComponent("nubes", {
    init(this: ComponenteNubes) {
      this.v = new AFRAME.THREE.Vector3();
    },
    tock(this: ComponenteNubes) {
      const cam = this.el.camera;
      if (!cam) return;
      cam.updateMatrixWorld();
      const w = innerWidth;
      const h = innerHeight;
      SERVICIOS.forEach((s, i) => {
        const ancla = estado.anclas[i];
        if (!ancla) return;
        const ahora = performance.now();
        const a = rad(s.az + (estado.reducir ? 0 : 3 * Math.sin(ahora / 7000 + i * 1.7)));
        const e = rad(s.el + (estado.reducir ? 0 : 1.2 * Math.sin(ahora / 5200 + i)));
        this.v
          .set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e))
          .multiplyScalar(10);
        this.v.y += 1.6;
        this.v.project(cam);
        const visible = this.v.z < 1 && Math.abs(this.v.x) < 1.15 && Math.abs(this.v.y) < 1.15;
        ancla.classList.toggle("on", visible && estado.ready);
        if (visible) {
          ancla.style.transform = `translate3d(${(this.v.x * 0.5 + 0.5) * w}px,${(-this.v.y * 0.5 + 0.5) * h}px,0)`;
        }
      });
    },
  });
}
