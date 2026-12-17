import { describe, expect, it } from "vitest";

import { angulosDe, DISTANCIA_TEXTO, esArrastre, profundidadImagen } from "@/aframe/nubes";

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
