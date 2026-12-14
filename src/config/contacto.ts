// Datos de contacto. Son los valores de ejemplo del prototipo: reemplazar por los reales.
export const CONTACTO = {
  whatsapp: "5493790000000",
  correo: "contacto@arai.example",
};

export const enlaceWhatsApp = (texto: string) =>
  `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(texto)}`;

export const enlaceCorreo = (asunto?: string, cuerpo?: string) =>
  asunto === undefined
    ? `mailto:${CONTACTO.correo}`
    : `mailto:${CONTACTO.correo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo ?? "")}`;
