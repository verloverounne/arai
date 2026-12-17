import { useEffect, useRef, useState } from "react";

/** La reproducción se pide directamente desde el gesto de entrada, nunca al cargar la página. */
export function useAmbiente() {
  const audio = useRef<HTMLAudioElement>(null);
  const [silenciado, setSilenciado] = useState(false);

  useEffect(() => {
    const elemento = audio.current;
    return () => elemento?.pause();
  }, []);

  const iniciar = () => {
    const elemento = audio.current;
    if (!elemento) return;
    elemento.muted = false;
    setSilenciado(false);
    void elemento.play().catch(() => {
      // El control permite reintentar si el navegador rechaza la reproducción.
      elemento.muted = true;
      setSilenciado(true);
    });
  };

  const alternar = () => {
    const elemento = audio.current;
    if (!elemento) return;
    if (elemento.muted || elemento.paused) iniciar();
    else {
      elemento.muted = true;
      setSilenciado(true);
    }
  };

  return { audio, silenciado, iniciar, alternar };
}