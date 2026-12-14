import type { AFrame } from "./tipos";

export const AFRAME_URL = "https://aframe.io/releases/1.8.0/aframe.min.js";

/** Espera a que el script de A-Frame de la página termine de cargar. Solo en el navegador. */
export function cargarAFrame(): Promise<AFrame> {
  return new Promise((resolve, reject) => {
    if (window.AFRAME) {
      resolve(window.AFRAME);
      return;
    }
    let script = document.querySelector<HTMLScriptElement>(`script[src="${AFRAME_URL}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = AFRAME_URL;
      document.head.appendChild(script);
    }
    script.addEventListener("load", () => {
      if (window.AFRAME) resolve(window.AFRAME);
      else reject(new Error("A-Frame no quedó disponible"));
    });
    script.addEventListener("error", () => reject(new Error("No se pudo cargar A-Frame")));
  });
}
