// Caminar por el cielo: la persona se acerca, se aleja o se corre de costado respecto de las nubes.

/** Distancia de las nubes al centro del cielo. */
export const DISTANCIA_NUBES = 10;
/** Hasta dónde puede alejarse la persona del centro, sin llegar nunca a las nubes. */
export const LIMITE = 6;

export const PASO_TECLA = 1;
export const PASO_RUEDA = 0.01;
export const PASO_PELLIZCO = 0.03;
export const PASO_ARRASTRE = 0.02;

export interface Lugar {
  x: number;
  z: number;
}

/**
 * Nuevo lugar al avanzar (`adelante`) o correrse a la derecha (`costado`) según hacia dónde
 * se mira (`giro`, en radianes). En la vista inicial adelante es el eje Z y el costado el eje X.
 */
export function avanzar(desde: Lugar, giro: number, adelante: number, costado: number): Lugar {
  const x = desde.x - Math.sin(giro) * adelante + Math.cos(giro) * costado;
  const z = desde.z - Math.cos(giro) * adelante - Math.sin(giro) * costado;
  const largo = Math.hypot(x, z);
  const k = largo > LIMITE ? LIMITE / largo : 1;
  return { x: x * k, z: z * k };
}

/** Una nube se ve más grande de cerca y más chica de lejos. */
export const escalaNube = (distancia: number) =>
  Math.max(0.5, Math.min(2.5, DISTANCIA_NUBES / Math.max(distancia, 0.001)));

/** Opacidad de la imagen de una nube: entre 80% y 90% según el azar (de 0 a 1). */
export const opacidadNube = (azar: number) => 0.8 + Math.max(0, Math.min(1, azar)) * 0.1;
