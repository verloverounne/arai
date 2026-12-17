// Componentes A-Frame de la landing. Se registran una sola vez, antes de montar la escena.
import { SERVICIOS } from "@/data/servicios";
import { imagenBruma } from "./cielo";
import { DISTANCIA_NUBES, escalaNube } from "./desplazamiento";
import { esMovil, estado } from "./estado";
import { direccionDe, oscilacion, proyectarAncla } from "./nubes";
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

  // Bruma: una franja blanca y difusa sobre la unión de la imagen del cielo.
  AFRAME.registerComponent("arai-bruma", {
    init(this: ComponenteCielo) {
      this.el.setAttribute("material", {
        shader: "flat",
        side: "back",
        transparent: true,
        depthWrite: false,
        src: imagenBruma(),
      } as unknown as string);
    },
  });

  // Niebla: el modo multiply de la escena solo funciona con alfa premultiplicado.
  AFRAME.registerComponent("arai-niebla", {
    dependencies: ["material"],
    init(this: ComponenteCielo) {
      const malla = this.el.getObject3D("mesh");
      if (!malla) return;
      malla.material.premultipliedAlpha = true;
      malla.material.needsUpdate = true;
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
      estado.camara = cam;
      cam.updateMatrixWorld();
      const w = innerWidth;
      const h = innerHeight;
      const ahora = performance.now();
      SERVICIOS.forEach((_, i) => {
        const ancla = estado.anclas[i];
        const pos = estado.posiciones[i];
        if (!ancla || !pos) return;
        const osc = oscilacion(i, ahora);
        const d = direccionDe(pos.az + osc.az, pos.el + osc.el);
        this.v.set(d.x, d.y, d.z).multiplyScalar(DISTANCIA_NUBES);
        // De cerca la nube se ve más grande; de lejos, más chica.
        const escala = escalaNube(
          Math.hypot(this.v.x - estado.desplazamiento.x, this.v.y, this.v.z - estado.desplazamiento.z),
        );
        this.v.y += 1.6;
        this.v.project(cam);
        proyectarAncla(ancla, this.v, w, h, estado.ready, escala);
      });
    },
  });
}
