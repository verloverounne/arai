// Las nubes flotantes. La escena mueve cada ancla para que siga su lugar en el cielo.
import type { CSSProperties } from "react";

import { estado } from "@/aframe/estado";
import { SERVICIOS } from "@/data/servicios";

import { ISOTIPO_MASCARA } from "./IsotipoSimbolo";

interface Props {
  actual: number;
  onAbrir(i: number): void;
}

export function Nubes({ actual, onAbrir }: Props) {
  return (
    <div id="nubes" aria-hidden="false">
      {SERVICIOS.map((s, i) => (
        <div
          key={s.id}
          className="anchor"
          style={{ transitionDelay: `${i * 170}ms` }}
          ref={(el) => {
            estado.anclas[i] = el;
          }}
        >
          <button
            type="button"
            className={`nube${s.big ? " big" : ""}${i === actual ? " sel" : ""}`}
            tabIndex={-1}
            aria-hidden="true"
            style={{ "--d": `${-i * 1.3}s`, "--iso-ancho": i < 3 ? "34%" : "26%" } as CSSProperties}
            onClick={() => onAbrir(i)}
          >
            <span className="nube-imagen">
              <img src={s.imagen} alt="" loading="eager" />
              <span
                className="isotipo-vidrio"
                aria-hidden="true"
                style={{ maskImage: ISOTIPO_MASCARA, WebkitMaskImage: ISOTIPO_MASCARA }}
              />
            </span>
            <span className="et">{s.nube}</span>
          </button>
        </div>
      ))}
    </div>
  );
}
