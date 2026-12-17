import { describe, expect, it } from "vitest";

import { angulosDe, DISTANCIA_TEXTO, esArrastre, profundidadImagen } from "@/aframe/nubes";
import { ALTURA_VISTA, ESCALA_INICIAL, RADIO_CIELO } from "@/aframe/cielo";
import { registrarComponentes } from "@/aframe/componentes";
import { estado } from "@/aframe/estado";
import type { AFrame, Vec3 } from "@/aframe/tipos";

const rad = (g: number) => (g * Math.PI) / 180;

describe("Profundidad de las imágenes", () => {
  it("cada PNG queda detrás del plano común de todos los textos", () => {
    for (const azar of [0, 0.2, 0.5, 0.8, 1]) {
      expect(profundidadImagen(azar)).toBeGreaterThan(DISTANCIA_TEXTO);
    }
  });

  it("el azar cambia solo la distancia de la imagen, no el plano del texto", () => {
    expect(profundidadImagen(0)).not.toBe(profundidadImagen(1));
    expect(DISTANCIA_TEXTO).toBe(10);
  });

  it("limita la variación aleatoria a exactamente cuatro unidades", () => {
    expect(profundidadImagen(1) - profundidadImagen(0)).toBe(4);
    expect(profundidadImagen(-1)).toBe(profundidadImagen(0));
    expect(profundidadImagen(2)).toBe(profundidadImagen(1));
  });

  it("hasta la nube más lejana queda dentro del cielo desde su tamaño inicial", () => {
    const bordeMasCercano = RADIO_CIELO * (ESCALA_INICIAL - ALTURA_VISTA) - 1.6;
    expect(profundidadImagen(1)).toBeLessThan(bordeMasCercano);
  });

  it("no encoge el PNG al alejarlo: conserva su escala visible anterior", () => {
    let proyectar: ((this: unknown) => void) | undefined;
    registrarComponentes({
      components: {},
      registerComponent(nombre, definicion) {
        if (nombre === "nubes") proyectar = (definicion as { tock(): void }).tock;
      },
    } as AFrame);
    const ancla = document.createElement("div");
    const imagen = document.createElement("div");
    const anterior = { anclas: estado.anclas, imagenes: estado.imagenes, profundidades: estado.profundidades, camara: estado.camara };
    estado.anclas = [ancla];
    estado.imagenes = [imagen];
    const v: Vec3 = {
      x: 0, y: 0, z: 0,
      set() { return this; },
      multiplyScalar() { return this; },
      project() { this.x = 0; this.y = 0; this.z = 0; return this; },
      unproject() { return this; },
      sub() { return this; },
    };
    try {
      expect(proyectar).toBeDefined();
      for (const azar of [0, 0.5, 1]) {
        estado.profundidades = [profundidadImagen(azar)];
        proyectar?.call({ el: { camera: { updateMatrixWorld() {} } }, v });
        expect(imagen.style.transform).toContain("scale(1)");
      }
    } finally {
      Object.assign(estado, anterior);
    }
  });
});

describe("Arrastre de nubes", () => {
  it("un toque que casi no se mueve sigue siendo un clic y abre el servicio", () => {
    expect(esArrastre(0, 0)).toBe(false);
    expect(esArrastre(3, -4)).toBe(false);
  });

  it("mover el puntero más allá del umbral es un arrastre y no abre el servicio", () => {
    expect(esArrastre(12, 0)).toBe(true);
    expect(esArrastre(-5, 5)).toBe(true);
  });

  it("recupera el lugar del cielo al que apunta una dirección", () => {
    const az = rad(-95);
    const el = rad(31);
    const r = angulosDe(Math.sin(az) * Math.cos(el), Math.sin(el), -Math.cos(az) * Math.cos(el));
    expect(r.az).toBeCloseTo(-95, 6);
    expect(r.el).toBeCloseTo(31, 6);
  });
});
