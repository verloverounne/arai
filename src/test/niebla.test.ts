import { describe, expect, it } from "vitest";

import { NIEBLA_OPACIDAD, tinteNiebla } from "@/aframe/niebla";

describe("Niebla de entrada", () => {
  it("arranca con 40% de opacidad", () => {
    expect(NIEBLA_OPACIDAD).toBe(0.4);
  });

  it("es el azul de la paleta y se disipa hacia el blanco, que en multiply no tiñe", () => {
    expect(tinteNiebla(1)).toBe("rgb(0,102,226)");
    expect(tinteNiebla(0)).toBe("rgb(255,255,255)");
    expect(tinteNiebla(0.4)).toBe("rgb(153,194,243)");
  });
});
