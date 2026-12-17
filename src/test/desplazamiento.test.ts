import { describe, expect, it } from "vitest";

import { avanzar, escalaNube, LIMITE, opacidadNube } from "@/aframe/desplazamiento";
import { anguloHacia, lugarDelRayo } from "@/aframe/nubes";

describe("Opacidad de las nubes", () => {
  it("queda siempre entre 80% y 90%", () => {
    expect(opacidadNube(0)).toBeCloseTo(0.8, 10);
    expect(opacidadNube(1)).toBeCloseTo(0.9, 10);
    for (let i = 0; i < 200; i++) {
      const o = opacidadNube(Math.random());
      expect(o).toBeGreaterThanOrEqual(0.8);
      expect(o).toBeLessThanOrEqual(0.9);
    }
  });
});

describe("Caminar por el cielo", () => {
  const centro = { x: 0, z: 0 };

  it("en la vista inicial, adelante y atrás mueven sobre el eje Z", () => {
    const cerca = avanzar(centro, 0, 2, 0);
    expect(cerca.x).toBeCloseTo(0, 10);
    expect(cerca.z).toBeCloseTo(-2, 10);
    expect(avanzar(centro, 0, -2, 0).z).toBeCloseTo(2, 10);
  });

  it("en la vista inicial, los costados mueven sobre el eje X", () => {
    const derecha = avanzar(centro, 0, 0, 3);
    expect(derecha.x).toBeCloseTo(3, 10);
    expect(derecha.z).toBeCloseTo(0, 10);
    expect(avanzar(centro, 0, 0, -3).x).toBeCloseTo(-3, 10);
  });

  it("nunca deja pasar el límite, así no se llega hasta las nubes", () => {
    let lugar = centro;
    for (let i = 0; i < 50; i++) lugar = avanzar(lugar, 0.7, 1, 0.5);
    expect(Math.hypot(lugar.x, lugar.z)).toBeCloseTo(LIMITE, 10);
  });

  it("las nubes se agrandan al acercarse y se achican al alejarse", () => {
    expect(escalaNube(10)).toBe(1);
    expect(escalaNube(5)).toBe(2);
    expect(escalaNube(16)).toBeCloseTo(0.625, 10);
  });

  it("después de moverse, mirar y arrastrar apuntan al mismo lugar del cielo", () => {
    const desde = { x: 3, z: -2 };
    const r = (g: number) => (g * Math.PI) / 180;
    const hacia = anguloHacia(-95, 31, desde);
    const a = r(hacia.az);
    const e = r(hacia.el);
    const lugar = lugarDelRayo(desde, Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
    expect(lugar.az).toBeCloseTo(-95, 6);
    expect(lugar.el).toBeCloseTo(31, 6);
  });
});
