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
