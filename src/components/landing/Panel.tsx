// Panel lateral con el detalle del servicio elegido.
import { SERVICIOS } from "@/data/servicios";

import { Ficha } from "./Ficha";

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

  return (
    <aside
      id="panel"
      className={abierto ? "abierto" : undefined}
      role="dialog"
      aria-modal="false"
      aria-labelledby="p-titulo"
      tabIndex={-1}
    >
      <button type="button" className="enlace" id="cerrar" aria-label="Cerrar" onClick={onCerrar}>
        ×
      </button>
      <Ficha servicio={s} prefijo="p" />
      <div className="nav">
        <button type="button" className="enlace" id="p-ant" onClick={onAnterior}>
          ← Anterior
        </button>
        <button type="button" className="enlace" id="p-sig" onClick={onSiguiente}>
          Siguiente →
        </button>
      </div>
    </aside>
  );
}
