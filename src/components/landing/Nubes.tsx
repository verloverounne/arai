// Las nubes flotantes. La escena mueve cada ancla para que siga su lugar en el cielo.
import type { CSSProperties } from "react";

import { estado } from "@/aframe/estado";
import { SERVICIOS } from "@/data/servicios";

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
            style={{ "--d": `${-i * 1.3}s` } as CSSProperties}
            onClick={() => onAbrir(i)}
          >
            <svg viewBox="0 0 150 78">
              <use href="#iso" />
            </svg>
            <span className="et">{s.nube}</span>
          </button>
        </div>
      ))}
    </div>
  );
}
