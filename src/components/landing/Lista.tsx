// Vista alternativa: todos los servicios como una lista de texto (también en /?lista).
import { enlaceCorreo, enlaceWhatsApp } from "@/config/contacto";
import { SERVICIOS } from "@/data/servicios";

interface Props {
  abierta: boolean;
  onCerrar(): void;
}

export function Lista({ abierta, onCerrar }: Props) {
  const [arai, ...servicios] = SERVICIOS;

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
          {arai?.bajada}
        </p>
        <div id="l-items" style={{ display: "grid", gap: 26 }}>
          {servicios.map((s) => (
            <article key={s.id}>
              <h2>{s.nube}</h2>
              <p>{s.bajada}</p>
              <ul>
                {s.puntos.map((punto) => (
                  <li key={punto}>{punto}</li>
                ))}
              </ul>
            </article>
          ))}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <a
              className="btn primario"
              target="_blank"
              rel="noopener"
              href={enlaceWhatsApp("Hola ARAI, quiero consultar por sus servicios.")}
            >
              Consultar por WhatsApp
            </a>
            <a className="btn" href={enlaceCorreo()}>
              Escribir por correo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
