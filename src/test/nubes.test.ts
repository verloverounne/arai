import { describe, expect, it } from "vitest";

import { angulosDe, esArrastre, proyectarAncla } from "@/aframe/nubes";

const rad = (g: number) => (g * Math.PI) / 180;

describe("Salida de las nubes por los bordes", () => {
  it.each([
    [{ x: 1.2, y: 0, z: 0.5 }, { x: 1.6, y: 0, z: 0.5 }, "translate3d(1300px,500px,0)"],
    [{ x: -1.2, y: 0, z: 0.5 }, { x: -1.6, y: 0, z: 0.5 }, "translate3d(-300.00000000000006px,500px,0)"],
    [{ x: 0, y: 1.2, z: 0.5 }, { x: 0, y: 1.6, z: 0.5 }, "translate3d(500px,-300.00000000000006px,0)"],
    [{ x: 0, y: -1.2, z: 0.5 }, { x: 0, y: -1.6, z: 0.5 }, "translate3d(500px,1300px,0)"],
  ])("sigue moviendo el ancla fuera de pantalla sin apagarla", (inicio, fin, transform) => {
    const ancla = document.createElement("div");
    proyectarAncla(ancla, inicio, 1000, 1000, true);
    const anterior = ancla.style.transform;
    proyectarAncla(ancla, fin, 1000, 1000, true);
    expect(ancla.style.transform).not.toBe(anterior);
    expect(ancla.style.transform).toBe(transform);
    expect(ancla.classList.contains("on")).toBe(true);
  });

  it("oculta inmediatamente las nubes detrás de la cámara y las recupera al volver", () => {
    const ancla = document.createElement("div");
    proyectarAncla(ancla, { x: 0, y: 0, z: 0.5 }, 1000, 1000, true);
    proyectarAncla(ancla, { x: 0, y: 0, z: 1.1 }, 1000, 1000, true);
    expect(ancla.style.visibility).toBe("hidden");
    expect(ancla.classList.contains("on")).toBe(false);
    proyectarAncla(ancla, { x: 0, y: 0, z: 0.5 }, 1000, 1000, true);
    expect(ancla.style.visibility).toBe("");
    expect(ancla.classList.contains("on")).toBe(true);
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
