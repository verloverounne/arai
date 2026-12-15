// Niebla de entrada: un velo azul de la paleta que se funde con el cielo en modo multiply.
// En multiply, el blanco no cambia nada: disipar la niebla es llevar su tinte hacia el blanco.
export const NIEBLA_OPACIDAD = 0.4;

/** --azul de la paleta (#0066E2). */
const AZUL = [0, 102, 226] as const;

/** Tinte de la niebla para una opacidad entre 0 (sin niebla, blanco) y 1 (azul pleno). */
export function tinteNiebla(opacidad: number) {
  const a = Math.max(0, Math.min(1, opacidad));
  const [r, g, b] = AZUL.map((c) => Math.round(255 + (c - 255) * a));
  return `rgb(${r},${g},${b})`;
}
