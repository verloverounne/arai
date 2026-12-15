// Vista alternativa (también en /?lista): un botón por nube que despliega su misma tarjeta.
import { useState } from "react";

import { SERVICIOS } from "@/data/servicios";

import { Ficha } from "./Ficha";

interface Props {
  abierta: boolean;
  onCerrar(): void;
}

export function Lista({ abierta, onCerrar }: Props) {
  const [desplegado, setDesplegado] = useState<string | null>(null);

  return (
    <section
      id="lista"
      className={abierta ? "abierta" : undefined}
      aria-label="Servicios de ARAI en lista"
    >
      <div className="in">
        <button type="button" className="btn cerrar" id="l-cerrar" onClick={onCerrar}>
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
                  className="btn item"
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
