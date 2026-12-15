import { describe, expect, it } from "vitest";

import { enlaceCorreo, enlaceWhatsApp } from "@/config/contacto";
import { SERVICIOS } from "@/data/servicios";

describe("Contenido de la landing", () => {
  it("dirige el correo a la dirección confirmada y conserva asunto y mensaje", () => {
    expect(enlaceCorreo()).toBe("mailto:info@arai.com.ar");
    expect(enlaceCorreo("Consulta: ARAI", "Hola ARAI")).toBe(
      "mailto:info@arai.com.ar?subject=Consulta%3A%20ARAI&body=Hola%20ARAI",
    );
  });

  it("tiene las seis nubes del prototipo, con ARAI primero", () => {
    expect(SERVICIOS).toHaveLength(6);
    expect(SERVICIOS[0]?.nube).toBe("ARAI");
    expect(new Set(SERVICIOS.map((s) => s.id)).size).toBe(6);
  });

  it("arma el enlace de WhatsApp con el número configurado y el mensaje codificado", () => {
    expect(enlaceWhatsApp("Hola ARAI, quiero hacerles una consulta.")).toBe(
      "https://wa.me/5493794947900?text=Hola%20ARAI%2C%20quiero%20hacerles%20una%20consulta.",
    );
  });
});
