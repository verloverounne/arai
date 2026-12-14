// Menú inferior: un botón por servicio.
import { SERVICIOS } from "@/data/servicios";

interface Props {
  actual: number;
  onAbrir(i: number): void;
  onFoco(i: number): void;
}

export function Menu({ actual, onAbrir, onFoco }: Props) {
  return (
    <nav id="chips" aria-label="Servicios de ARAI">
      {SERVICIOS.map((s, i) => (
        <button
          key={s.id}
          type="button"
          className="chip"
          aria-current={actual < 0 ? undefined : i === actual ? "true" : "false"}
          onClick={() => onAbrir(i)}
          onFocus={() => onFoco(i)}
        >
          {s.nube}
        </button>
      ))}
    </nav>
  );
}
