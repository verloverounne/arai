// Datos de contacto. WhatsApp confirmado; correo de ejemplo del prototipo.
export const CONTACTO = {
  whatsapp: "5493794947900",
  correo: "contacto@arai.example",
};

export const enlaceWhatsApp = (texto: string) =>
  `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`;

export const enlaceCorreo = (asunto?: string, cuerpo?: string) =>
  asunto === undefined
    ? `mailto:${CONTACTO.correo}`
    : `mailto:${CONTACTO.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo ?? "")}`;
