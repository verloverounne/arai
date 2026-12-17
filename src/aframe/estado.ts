// Estado compartido entre la interfaz y la escena. Se lee en cada cuadro de animación,
// por eso vive fuera de React.
import { SERVICIOS } from "@/data/servicios";

import type { Camara3D } from "./tipos";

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
  /** PNG independientes: todos quedan detrás de la capa completa de rótulos. */
  imagenes: [] as (HTMLElement | null)[],
  /** Distancias elegidas una vez en el navegador, estables durante la visita. */
  profundidades: [] as number[],
  /** Lugar actual de cada nube en el cielo, en grados; cambia cuando la persona la arrastra. */
  posiciones: SERVICIOS.map((s) => ({ az: s.az, el: s.el })),
  /** Cámara de la escena, para pasar de un punto de la pantalla a un punto del cielo. */
  camara: null as Camara3D | null,
};

export const rad = (grados: number) => (grados * Math.PI) / 180;

export const esMovil = () =>
  matchMedia("(max-width:700px)").matches || /Android|iPhone|iPad/i.test(navigator.userAgent);
