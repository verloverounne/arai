// Menú superior: un enlace de texto por servicio. En pantallas angostas se despliega desde la hamburguesa.
import { SERVICIOS } from "@/data/servicios";

interface Props {
  actual: number;
  abierto: boolean;
  onAbrir(i: number): void;
  onFoco(i: number): void;
}

export function Menu({ actual, abierto, onAbrir, onFoco }: Props) {
  return (
    <nav id="menu" className={abierto ? "abierto" : undefined} aria-label="Servicios de ARAI">
      {SERVICIOS.map((s, i) =>
        // ARAI no lleva enlace: su lugar en el menú lo ocupa el logo de la barra.
        i === 0 ? null : (
          <button
            key={s.id}
            type="button"
            className="enlace"
            aria-current={actual < 0 ? undefined : i === actual ? "true" : "false"}
            onClick={() => onAbrir(i)}
            onFocus={() => onFoco(i)}
          >
            {s.nube}
          </button>
        ),
      )}
    </nav>
  );
}
