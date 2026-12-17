// Las nubes flotantes. La escena mueve cada ancla para que siga su lugar en el cielo.
// Un toque abre el servicio; arrastrar una nube la lleva a otro lugar del cielo sin abrirlo.
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

import { opacidadNube } from "@/aframe/desplazamiento";
import { estado } from "@/aframe/estado";
import { esArrastre, moverNube } from "@/aframe/nubes";
import { SERVICIOS } from "@/data/servicios";

import { ISOTIPO_MASCARA } from "./IsotipoSimbolo";

interface Props {
  actual: number;
  onAbrir(i: number): void;
}

interface Gesto {
  id: number;
  i: number;
  x0: number;
  y0: number;
  /** Distancia entre el puntero y el centro de la nube al empezar, para que no salte. */
  dx: number;
  dy: number;
  arrastra: boolean;
}

export function Nubes({ actual, onAbrir }: Props) {
  const gesto = useRef<Gesto | null>(null);
  const arrastro = useRef(false);
  const [arrastrada, setArrastrada] = useState(-1);
  // El azar se sortea en el navegador, una vez por visita, para no diferir del servidor.
  const [opacidades, setOpacidades] = useState<number[]>([]);
  useEffect(() => setOpacidades(SERVICIOS.map(() => opacidadNube(Math.random()))), []);

  const alPresionar = (i: number, e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const ancla = estado.anclas[i];
    if (!ancla) return;
    const caja = ancla.getBoundingClientRect();
    arrastro.current = false;
    gesto.current = {
      id: e.pointerId,
      i,
      x0: e.clientX,
      y0: e.clientY,
      dx: caja.left - e.clientX,
      dy: caja.top - e.clientY,
      arrastra: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const alMover = (e: PointerEvent<HTMLButtonElement>) => {
    const g = gesto.current;
    if (!g || g.id !== e.pointerId) return;
    if (!g.arrastra) {
      if (!esArrastre(e.clientX - g.x0, e.clientY - g.y0)) return;
      g.arrastra = true;
      arrastro.current = true;
      setArrastrada(g.i);
    }
    moverNube(g.i, e.clientX + g.dx, e.clientY + g.dy);
  };

  const alSoltar = (e: PointerEvent<HTMLButtonElement>) => {
    if (gesto.current?.id !== e.pointerId) return;
    gesto.current = null;
    setArrastrada(-1);
  };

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
            className={`nube${s.big ? " big" : ""}${s.id === "arai" ? " marca" : ""}${i === actual ? " sel" : ""}${i === arrastrada ? " arrastrando" : ""}`}
            tabIndex={-1}
            aria-hidden="true"
            style={{ "--d": `${-i * 1.3}s`, "--iso-ancho": i < 3 ? "34%" : "26%" } as CSSProperties}
            onPointerDown={(e) => alPresionar(i, e)}
            onPointerMove={alMover}
            onPointerUp={alSoltar}
            onPointerCancel={alSoltar}
            onClick={() => {
              // El clic que llega al soltar después de arrastrar no abre el servicio.
              if (arrastro.current) {
                arrastro.current = false;
                return;
              }
              onAbrir(i);
            }}
          >
            <span className="nube-imagen">
              <img
                src={s.imagen}
                alt=""
                loading="eager"
                draggable={false}
                style={{ opacity: opacidades[i] ?? opacidadNube(0.5) }}
              />
              {s.id === "arai" ? (
                <span className="logo-marca" aria-hidden="true" />
              ) : (
                <span
                  className="isotipo-vidrio"
                  aria-hidden="true"
                  style={{ maskImage: ISOTIPO_MASCARA, WebkitMaskImage: ISOTIPO_MASCARA }}
                />
              )}
            </span>
            {s.id === "arai" ? null : <span className="et">{s.nube}</span>}
          </button>
        </div>
      ))}
    </div>
  );
}
