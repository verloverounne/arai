// Menú inferior: un botón por servicio. En pantallas angostas la barra se desplaza de costado.
import { useEffect, useRef, type PointerEvent } from "react";

import { estado } from "@/aframe/estado";
import { esArrastre } from "@/aframe/nubes";
import { SERVICIOS } from "@/data/servicios";

interface Props {
  actual: number;
  onAbrir(i: number): void;
  onFoco(i: number): void;
}

export function Menu({ actual, onAbrir, onFoco }: Props) {
  const barra = useRef<HTMLElement>(null);
  const gesto = useRef<{ id: number; x0: number; inicio: number; arrastra: boolean } | null>(null);
  const arrastro = useRef(false);

  // Avisar al estilo de qué lado quedan botones ocultos, para desvanecer ese borde.
  useEffect(() => {
    const nav = barra.current;
    if (!nav) return;
    const medir = () => {
      const resto = nav.scrollWidth - nav.clientWidth;
      nav.classList.toggle("mas-izq", nav.scrollLeft > 2);
      nav.classList.toggle("mas-der", nav.scrollLeft < resto - 2);
    };
    medir();
    nav.addEventListener("scroll", medir, { passive: true });
    const observador = new ResizeObserver(medir);
    observador.observe(nav);
    return () => {
      nav.removeEventListener("scroll", medir);
      observador.disconnect();
    };
  }, []);

  // El servicio abierto queda a la vista, centrado en la barra.
  useEffect(() => {
    const nav = barra.current;
    const chip = nav?.children[actual];
    if (!nav || !(chip instanceof HTMLElement)) return;
    nav.scrollTo({
      left: chip.offsetLeft - (nav.clientWidth - chip.offsetWidth) / 2,
      behavior: estado.reducir ? "auto" : "smooth",
    });
  }, [actual]);

  // Con mouse, la barra también se desplaza arrastrándola; con el dedo lo hace el navegador.
  const alPresionar = (e: PointerEvent<HTMLElement>) => {
    arrastro.current = false;
    if (e.pointerType !== "mouse" || e.button !== 0) return;
    gesto.current = {
      id: e.pointerId,
      x0: e.clientX,
      inicio: e.currentTarget.scrollLeft,
      arrastra: false,
    };
  };

  const alMover = (e: PointerEvent<HTMLElement>) => {
    const g = gesto.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.x0;
    if (!g.arrastra) {
      if (!esArrastre(dx, 0)) return;
      g.arrastra = true;
      arrastro.current = true;
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    e.currentTarget.scrollLeft = g.inicio - dx;
  };

  const alSoltar = (e: PointerEvent<HTMLElement>) => {
    if (gesto.current?.id === e.pointerId) gesto.current = null;
  };

  return (
    <nav
      id="chips"
      ref={barra}
      aria-label="Servicios de ARAI"
      onPointerDown={alPresionar}
      onPointerMove={alMover}
      onPointerUp={alSoltar}
      onPointerCancel={alSoltar}
      onClickCapture={(e) => {
        // El clic que llega al soltar después de desplazar la barra no abre ningún servicio.
        if (!arrastro.current) return;
        arrastro.current = false;
        e.stopPropagation();
        e.preventDefault();
      }}
    >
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
