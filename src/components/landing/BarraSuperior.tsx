// Barra superior: el logo, el menú de servicios (hamburguesa en pantallas angostas) y la vista de lista.
import { useEffect, useRef, useState } from "react";

import { Menu } from "./Menu";

interface Props {
  actual: number;
  onMarca(): void;
  onLista(): void;
  onAbrir(i: number): void;
  onFoco(i: number): void;
}

export function BarraSuperior({ actual, onMarca, onLista, onAbrir, onFoco }: Props) {
  const barra = useRef<HTMLElement>(null);
  const [menuAbierto, setMenuAbierto] = useState(false);

  // El menú desplegado se cierra al tocar fuera o con Escape.
  useEffect(() => {
    if (!menuAbierto) return;
    const alTocar = (e: PointerEvent) => {
      if (e.target instanceof Node && !barra.current?.contains(e.target)) setMenuAbierto(false);
    };
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMenuAbierto(false);
      document.getElementById("b-menu")?.focus();
    };
    addEventListener("pointerdown", alTocar);
    addEventListener("keydown", alTeclear);
    return () => {
      removeEventListener("pointerdown", alTocar);
      removeEventListener("keydown", alTeclear);
    };
  }, [menuAbierto]);

  return (
    <header id="barra" ref={barra}>
      <a
        id="marca"
        href="#"
        aria-label="ARAI, inicio"
        onClick={(e) => {
          e.preventDefault();
          setMenuAbierto(false);
          onMarca();
        }}
      >
        <img src="/assets/arai-logo-horizontal-blanco.png" alt="ARAI" width={1400} height={384} />
      </a>
      <Menu
        actual={actual}
        abierto={menuAbierto}
        onAbrir={(i) => {
          setMenuAbierto(false);
          onAbrir(i);
        }}
        onFoco={onFoco}
      />
      <button type="button" className="btn" id="b-lista" onClick={onLista}>
        <span className="l">Ver como </span>lista
      </button>
      <button
        type="button"
        id="b-menu"
        aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
        aria-expanded={menuAbierto}
        aria-controls="menu"
        onClick={() => setMenuAbierto((v) => !v)}
      >
        <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
          <path d={menuAbierto ? "M5 5l14 14M19 5L5 19" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>
    </header>
  );
}
