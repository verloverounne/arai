import { describe, expect, it } from "vitest";

import { CONTACTO, enlaceWhatsApp } from "@/config/contacto";
import { SERVICIOS } from "@/data/servicios";

describe("Contenido de la landing", () => {
  it("tiene las seis nubes del prototipo, con ARAI primero", () => {
    expect(SERVICIOS).toHaveLength(6);
    expect(SERVICIOS[0]?.nube).toBe("ARAI");
    expect(new Set(SERVICIOS.map((s) => s.id)).size).toBe(6);
  });

  it("arma el enlace de WhatsApp con el número configurado y el mensaje codificado", () => {
    expect(enlaceWhatsApp("Hola ARAI, quiero hacerles una consulta.")).toBe(
      `https://wa.me/${CONTACTO.whatsapp}?text=Hola%20ARAI%2C%20quiero%20hacerles%20una%20consulta.`,
    );
  });
});
