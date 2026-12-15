// Datos de contacto confirmados por la usuaria.
export const CONTACTO = {
  whatsapp: "5493794947900",
  correo: "info@arai.com.ar",
};

export const enlaceWhatsApp = (texto: string) =>
  `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`;

export const enlaceCorreo = (asunto?: string, cuerpo?: string) =>
  asunto === undefined
    ? `mailto:${CONTACTO.correo}`
    : `mailto:${CONTACTO.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo ?? "")}`;
