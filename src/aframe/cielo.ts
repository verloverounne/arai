// Esfera del cielo: tamaño, altura del punto de vista y crecimiento suave al entrar.
export const RADIO_CIELO = 3000;

/** El punto de vista queda por encima del centro de la esfera, en fracción de su radio. */
export const ALTURA_VISTA = 0.15;

/** La esfera arranca a la mitad de su tamaño y crece hasta el tamaño completo. */
export const ESCALA_INICIAL = 0.5;

export const CRECIMIENTO_MS = 7000;

/** Posición vertical de la esfera: baja para que el punto de vista quede más alto. */
export const alturaCielo = () => -RADIO_CIELO * ALTURA_VISTA;

/** Escala de la esfera para un avance entre 0 y 1; arranca y frena sin saltos. */
export function escalaCielo(avance: number) {
  const k = Math.max(0, Math.min(1, avance));
  const suave = k * k * k * (k * (k * 6 - 15) + 10);
  return ESCALA_INICIAL + (1 - ESCALA_INICIAL) * suave;
}

/** Bruma que disimula la unión de la imagen del cielo: ancho de la franja en grados. */
export const BRUMA_ANCHO = 80;

/** Opacidad máxima de la bruma, justo sobre la unión. */
export const BRUMA_OPACIDAD = 1;

/** Opacidad de la bruma a lo ancho de la franja (0 y 1 son los bordes, 0.5 la unión). */
export function opacidadBruma(posicion: number) {
  const k = Math.max(0, Math.min(1, 1 - Math.abs(posicion * 2 - 1)));
  return BRUMA_OPACIDAD * k * k * k * (k * (k * 6 - 15) + 10);
}

/** Imagen de la bruma: blanca, plena sobre la unión y transparente hacia los costados. */
export function imagenBruma() {
  const lienzo = document.createElement("canvas");
  lienzo.width = 256;
  lienzo.height = 2;
  const ctx = lienzo.getContext("2d");
  if (!ctx) return "";
  for (let x = 0; x < lienzo.width; x++) {
    ctx.fillStyle = `rgba(255,255,255,${opacidadBruma(x / (lienzo.width - 1))})`;
    ctx.fillRect(x, 0, 1, lienzo.height);
  }
  return lienzo.toDataURL("image/png");
}
