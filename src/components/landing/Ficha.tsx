// Contenido de la tarjeta de un servicio; lo comparten el panel de las nubes y la vista de lista.
import { enlaceCorreo, enlaceWhatsApp } from "@/config/contacto";
import { SERVICIOS, type Servicio } from "@/data/servicios";

interface Props {
  servicio: Servicio | undefined;
  /** Prefijo de los id de la tarjeta, para que cada copia en la página tenga los suyos. */
  prefijo: string;
}

export function Ficha({ servicio: s, prefijo }: Props) {
  const mensaje = s
    ? s === SERVICIOS[0]
      ? "Hola ARAI, quiero hacerles una consulta."
      : `Hola ARAI, quiero consultar por ${s.nube.toLowerCase()}.`
    : undefined;

  return (
    <div className="ficha">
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
      <div className="cta">
        <a
          className="btn primario"
          id={`${prefijo}-wa`}
          target="_blank"
          rel="noopener"
          href={mensaje ? enlaceWhatsApp(mensaje) : undefined}
        >
          Consultar por WhatsApp
        </a>
        <a
          className="btn"
          id={`${prefijo}-mail`}
          href={s && mensaje ? enlaceCorreo(`Consulta: ${s.nube}`, mensaje) : undefined}
        >
          Escribir por correo
        </a>
      </div>
    </div>
  );
}
