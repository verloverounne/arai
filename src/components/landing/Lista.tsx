// Vista alternativa (también en /?lista): un botón por nube que despliega su misma tarjeta.
import { useEffect, useRef, useState } from "react";

// El video ya trae la ida y la vuelta, así el bucle no salta al reiniciarse.
import fondo from "@/assets/nubes-y-yacare-ida-y-vuelta.mp4.asset.json";
import respaldo from "@/assets/nubes-y-yacare.jpg.asset.json";
import { SERVICIOS } from "@/data/servicios";

import { Ficha } from "./Ficha";

interface Props {
  abierta: boolean;
  onCerrar(): void;
}

export function Lista({ abierta, onCerrar }: Props) {
  const [desplegado, setDesplegado] = useState<string | null>(null);
  const [reducido, setReducido] = useState(true);
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const preferencia = matchMedia("(prefers-reduced-motion: reduce)");
    const actualizar = () => setReducido(preferencia.matches);
    actualizar();
    preferencia.addEventListener("change", actualizar);
    return () => preferencia.removeEventListener("change", actualizar);
  }, []);

  useEffect(() => {
    const el = video.current;
    if (!el) return;
    void el.play().catch(() => { /* El poster queda visible si se bloquea la reproducción. */ });
    return () => el.pause();
  }, [abierta, reducido]);

  return (
    <section
      id="lista"
      className={abierta ? "abierta" : undefined}
      aria-label="Servicios de ARAI en lista"
    >
      {abierta && (
        <div className="lista-fondo" aria-hidden="true">
          <img src={respaldo.url} alt="" width={1280} height={720} />
          {!reducido && (
            <video ref={video} src={fondo.url} poster={respaldo.url} autoPlay muted loop playsInline />
          )}
        </div>
      )}
      <div className="in">
        <button type="button" className="enlace cerrar" id="l-cerrar" onClick={onCerrar}>
          Volver a las nubes
        </button>
        <h1>ARAI</h1>
        <p className="lead" id="l-lead">
          {SERVICIOS[0]?.bajada}
        </p>
        <ul id="l-items">
          {SERVICIOS.map((s) => {
            const abierto = desplegado === s.id;
            return (
              <li key={s.id}>
                <button
                  type="button"
                  className="enlace item"
                  id={`l-${s.id}-boton`}
                  aria-expanded={abierto}
                  aria-controls={`l-${s.id}-tarjeta`}
                  onClick={() => setDesplegado(abierto ? null : s.id)}
                >
                  <span>{s.nube}</span>
                  <span className="signo" aria-hidden="true">
                    {abierto ? "−" : "+"}
                  </span>
                </button>
                {abierto && (
                  <div
                    className="tarjeta"
                    id={`l-${s.id}-tarjeta`}
                    role="region"
                    aria-labelledby={`l-${s.id}-boton`}
                  >
                    <Ficha servicio={s} prefijo={`l-${s.id}`} />
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
