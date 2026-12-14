// Panel lateral con el detalle del servicio elegido.
import { enlaceCorreo, enlaceWhatsApp } from "@/config/contacto";
import { SERVICIOS } from "@/data/servicios";

interface Props {
  abierto: boolean;
  /** Último servicio abierto; se sigue mostrando mientras el panel se cierra. */
  indice: number | null;
  onCerrar(): void;
  onAnterior(): void;
  onSiguiente(): void;
}

export function Panel({ abierto, indice, onCerrar, onAnterior, onSiguiente }: Props) {
  const s = indice === null ? undefined : SERVICIOS[indice];
  const mensaje = s
    ? indice === 0
      ? "Hola ARAI, quiero hacerles una consulta."
      : `Hola ARAI, quiero consultar por ${s.nube.toLowerCase()}.`
    : undefined;

  return (
    <aside
      id="panel"
      className={abierto ? "abierto" : undefined}
      role="dialog"
      aria-modal="false"
      aria-labelledby="p-titulo"
      tabIndex={-1}
    >
      <button type="button" id="cerrar" aria-label="Cerrar" onClick={onCerrar}>
        ×
      </button>
      <span className="cat" id="p-cat">
        {s?.cat}
      </span>
      <h2 id="p-titulo">{s?.nube}</h2>
      <p id="p-baj">{s?.bajada}</p>
      <ul id="p-pts">
        {s?.puntos.map((punto) => (
          <li key={punto}>{punto}</li>
        ))}
      </ul>
      <div className="cta">
        <a
          className="btn primario"
          id="p-wa"
          target="_blank"
          rel="noopener"
          href={mensaje ? enlaceWhatsApp(mensaje) : undefined}
        >
          Consultar por WhatsApp
        </a>
        <a
          className="btn"
          id="p-mail"
          href={s && mensaje ? enlaceCorreo(`Consulta: ${s.nube}`, mensaje) : undefined}
        >
          Escribir por correo
        </a>
      </div>
      <div className="nav">
        <button type="button" className="btn" id="p-ant" onClick={onAnterior}>
          ← Anterior
        </button>
        <button type="button" className="btn" id="p-sig" onClick={onSiguiente}>
          Siguiente →
        </button>
      </div>
    </aside>
  );
}
