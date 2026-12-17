import { describe, expect, it } from "vitest";

import { angulosDe, DISTANCIA_TEXTO, DISTANCIA_IMAGEN, esArrastre } from "@/aframe/nubes";
import { ALTURA_VISTA, ESCALA_INICIAL, RADIO_CIELO } from "@/aframe/cielo";
import { registrarComponentes } from "@/aframe/componentes";
import { estado } from "@/aframe/estado";
import type { AFrame, Vec3 } from "@/aframe/tipos";

const rad = (g: number) => (g * Math.PI) / 180;

describe("Profundidad de las imágenes", () => {
  it("todas las imágenes recuperan el plano original común, sin azar", () => {
    expect(DISTANCIA_IMAGEN).toBe(10);
    expect(DISTANCIA_IMAGEN).toBe(DISTANCIA_TEXTO);
  });

  it("las imágenes quedan dentro del cielo desde su tamaño inicial", () => {
    const bordeMasCercano = RADIO_CIELO * (ESCALA_INICIAL - ALTURA_VISTA) - 1.6;
    expect(DISTANCIA_IMAGEN).toBeLessThan(bordeMasCercano);
  });

  it("conserva la misma profundidad y tamaño al proyectar cada nube", () => {
    let proyectar: ((this: unknown) => void) | undefined;
    registrarComponentes({
      components: {},
      registerComponent(nombre, definicion) {
        if (nombre === "nubes") proyectar = (definicion as { tock(): void }).tock;
      },
    } as AFrame);
    const ancla = document.createElement("div");
    const imagen = document.createElement("div");
    const anterior = { anclas: estado.anclas, imagenes: estado.imagenes, camara: estado.camara };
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
      for (let i = 0; i < 6; i++) {
        proyectar?.call({ el: { camera: { updateMatrixWorld() {} } }, v });
        expect(imagen.style.transform).toContain("scale(1)");
        expect(imagen.dataset["profundidad"]).toBe("10");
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
