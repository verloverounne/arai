// Contenido de la tarjeta de un servicio; lo comparten el panel de las nubes y la vista de lista.
import { useRef, useState } from "react";

import type { Servicio } from "@/data/servicios";

interface Props {
  servicio: Servicio | undefined;
  /** Prefijo de los id de la tarjeta, para que cada copia en la página tenga los suyos. */
  prefijo: string;
}

export function Ficha({ servicio: s, prefijo }: Props) {
  const caja = useRef<HTMLDivElement>(null);
  // Respaldo para navegadores que no dejan ampliar un bloque a pantalla completa (iPhone).
  const [amplio, setAmplio] = useState(false);

  const alternarPantalla = () => {
    const el = caja.current;
    if (!el) return;
    if (document.fullscreenElement) void document.exitFullscreen();
    else if (amplio || !el.requestFullscreen) setAmplio((v) => !v);
    else void el.requestFullscreen().catch(() => setAmplio(true));
  };

  return (
    <div className="ficha">
      <div className={amplio ? "video amplio" : "video"} id={`${prefijo}-video`} ref={caja}>
        {s?.video ? (
          <video src={s.video} poster={s.portada} controls playsInline preload="none" />
        ) : (
          <span className="video-vacio">
            <svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true">
              <path d="M8 5.5v13l11-6.5z" />
            </svg>
            Video
          </span>
        )}
        <button
          type="button"
          className="video-pantalla"
          aria-label="Pantalla completa"
          onClick={alternarPantalla}
        >
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" />
          </svg>
        </button>
      </div>
      <span className="cat" id={`${prefijo}-cat`}>
        {s?.cat}
      </span>
      <h2 id={`${prefijo}-titulo`}>{s?.nube}</h2>
      <p id={`${prefijo}-baj`}>{s?.bajada}</p>
      <ul id={`${prefijo}-pts`}>
        {s?.puntos.map((punto) => (
          <li key={punto}>{punto}</li>
        ))}
      </ul>
    </div>
  );
}
