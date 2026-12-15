import { describe, expect, it } from "vitest";

import {
  ALTURA_VISTA,
  BRUMA_OPACIDAD,
  RADIO_CIELO,
  alturaCielo,
  escalaCielo,
  opacidadBruma,
} from "@/aframe/cielo";

describe("Esfera del cielo", () => {
  it("deja el punto de vista un 15% del radio por encima del centro", () => {
    expect(ALTURA_VISTA).toBe(0.15);
    expect(alturaCielo()).toBe(-RADIO_CIELO * 0.15);
  });

  it("crece de la mitad al tamaño completo, sin saltos ni retrocesos", () => {
    expect(escalaCielo(0)).toBe(0.5);
    expect(escalaCielo(1)).toBe(1);
    expect(escalaCielo(0.5)).toBeCloseTo(0.75, 5);
    expect(escalaCielo(0.01) - escalaCielo(0)).toBeLessThan(0.0001);
    expect(escalaCielo(1) - escalaCielo(0.99)).toBeLessThan(0.0001);
    let previa = escalaCielo(0);
    for (let k = 0.05; k <= 1; k += 0.05) {
      const actual = escalaCielo(k);
      expect(actual).toBeGreaterThanOrEqual(previa);
      previa = actual;
    }
  });
});

describe("Bruma sobre la unión del cielo", () => {
  it("es plena sobre la unión y se desvanece del todo hacia los costados", () => {
    expect(opacidadBruma(0.5)).toBe(BRUMA_OPACIDAD);
    expect(opacidadBruma(0)).toBe(0);
    expect(opacidadBruma(1)).toBe(0);
    expect(opacidadBruma(0.25)).toBeCloseTo(opacidadBruma(0.75), 10);
    expect(opacidadBruma(0.25)).toBeLessThan(opacidadBruma(0.4));
  });
});
