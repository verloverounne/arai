// Estado compartido entre la interfaz y la escena. Se lee en cada cuadro de animación,
// por eso vive fuera de React.
export const estado = {
  /** La niebla ya se disipó y las nubes pueden mostrarse. */
  ready: false,
  /** La persona pidió reducir el movimiento en su sistema. */
  reducir: false,
  /** La persona ya movió la cámara o tocó algo: se detiene el giro automático. */
  interactuo: false,
  /** Índice del servicio abierto en el panel, o -1. */
  actual: -1,
  /** Un ancla en pantalla por cada nube, en el orden de SERVICIOS. */
  anclas: [] as (HTMLElement | null)[],
};

export const rad = (grados: number) => (grados * Math.PI) / 180;

export const esMovil = () =>
  matchMedia("(max-width:700px)").matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
