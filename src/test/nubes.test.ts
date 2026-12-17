import { describe, expect, it } from "vitest";

import { angulosDe, esArrastre } from "@/aframe/nubes";

const rad = (g: number) => (g * Math.PI) / 180;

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
