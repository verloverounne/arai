// Componentes A-Frame de la landing. Se registran una sola vez, antes de montar la escena.
import { SERVICIOS } from "@/data/servicios";
import { imagenBruma } from "./cielo";
import { esMovil, estado, rad } from "./estado";
import { DISTANCIA_TEXTO, oscilacion, profundidadImagen } from "./nubes";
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
      if (estado.profundidades.length !== SERVICIOS.length) {
        estado.profundidades = SERVICIOS.map(() => profundidadImagen(Math.random()));
      }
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
        const a = rad(pos.az + osc.az);
        const e = rad(pos.el + osc.el);
        this.v
          .set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e))
          .multiplyScalar(DISTANCIA_TEXTO);
        this.v.y += 1.6;
        this.v.project(cam);
        const visible = this.v.z < 1 && Math.abs(this.v.x) < 1.15 && Math.abs(this.v.y) < 1.15;
        ancla.classList.toggle("on", visible && estado.ready);
        ancla.dataset["profundidad"] = `${DISTANCIA_TEXTO}`;
        if (visible) {
          ancla.style.transform = `translate3d(${(this.v.x * 0.5 + 0.5) * w}px,${(-this.v.y * 0.5 + 0.5) * h}px,0)`;
        }
        const imagen = estado.imagenes[i];
        const distancia = estado.profundidades[i];
        if (!imagen || distancia === undefined) return;
        this.v
          .set(Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e))
          .multiplyScalar(distancia);
        this.v.y += 1.6;
        this.v.project(cam);
        // Compartir visibilidad y ángulos mantiene el PNG ligado a su botón al arrastrar.
        imagen.classList.toggle("on", visible && estado.ready);
        imagen.dataset["profundidad"] = `${distancia}`;
        imagen.style.zIndex = `${Math.round((20 - distancia) * 100)}`;
        if (visible) {
          // El PNG es HTML: su caja ya conserva el tamaño en pantalla. No aplicar
          // la reducción por distancia equivale a compensar la perspectiva 3D.
          imagen.style.transform = `translate3d(${(this.v.x * 0.5 + 0.5) * w}px,${(-this.v.y * 0.5 + 0.5) * h}px,0) scale(1)`;
        }
      });
    },
  });
}
