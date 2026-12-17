// La landing completa: une la escena, las nubes, la barra, el menú, el panel y la lista.
import { ClientOnly } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { estado, rad } from "@/aframe/estado";
import { solicitarGiroscopio } from "@/aframe/giroscopio";
import { SERVICIOS } from "@/data/servicios";

import { BarraSuperior } from "./BarraSuperior";
import { Escena, type EscenaApi } from "./Escena";
import { Intro } from "./Intro";
import { IsotipoSimbolo } from "./IsotipoSimbolo";
import { Lista } from "./Lista";
import { Menu } from "./Menu";
import { Nubes } from "./Nubes";
import { Panel } from "./Panel";

/** Al elegir un chip, la tarjeta espera para que se vea el cielo girar hacia esa nube. */
const ESPERA_CHIP_MS = 700;

const FLECHAS = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];

const enfocar = (el: Element | null) => {
  if (el instanceof HTMLElement) el.focus({ preventScroll: true });
};

export function Landing() {
  const escena = useRef<EscenaApi>(null);
  const gatillo = useRef<Element | null>(null);
  const listaRef = useRef(false);
  const espera = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const [actual, setActual] = useState(-1);
  const [mostrado, setMostrado] = useState<number | null>(null);
  const [panelAbierto, setPanelAbierto] = useState(false);
  const [listaAbierta, setListaAbierta] = useState(false);
  const [introFuera, setIntroFuera] = useState(false);
  const [pistaOculta, setPistaOculta] = useState(false);
  const [giroActivo, setGiroActivo] = useState(false);

  // `demora` retrasa la tarjeta (no el giro del cielo) cuando todavía no hay ninguna abierta.
  const abrir = useCallback((i: number, demora = 0) => {
    const yaAbierto = estado.actual >= 0;
    clearTimeout(espera.current);
    estado.actual = i;
    estado.interactuo = true;
    setActual(i);
    setPistaOculta(true);
    escena.current?.mirar(i, true);
    if (!yaAbierto) gatillo.current = document.activeElement;
    const mostrar = () => {
      setMostrado(i);
      setPanelAbierto(true);
      setTimeout(() => enfocar(document.getElementById("panel")), estado.reducir ? 0 : 200);
    };
    if (demora > 0 && !yaAbierto && !estado.reducir) espera.current = setTimeout(mostrar, demora);
    else mostrar();
  }, []);

  const cerrar = useCallback(() => {
    clearTimeout(espera.current);
    estado.actual = -1;
    setActual(-1);
    setPanelAbierto(false);
    enfocar(gatillo.current);
  }, []);

  const abrirLista = useCallback(() => {
    listaRef.current = true;
    flushSync(() => setListaAbierta(true));
    document.getElementById("l-cerrar")?.focus();
  }, []);

  const cerrarLista = useCallback(() => {
    listaRef.current = false;
    flushSync(() => setListaAbierta(false));
    document.getElementById("b-lista")?.focus();
  }, []);

  const entrar = () => {
    // Pedirlo antes de cualquier espera, mientras sigue vigente el gesto del usuario.
    void solicitarGiroscopio().then(setGiroActivo);
    // De una vez, para que la barra inferior ya esté visible al enfocar su primer botón.
    flushSync(() => setIntroFuera(true));
    escena.current?.entrar();
    setTimeout(() => setPistaOculta(true), 9000);
    enfocar(document.querySelector("#chips .chip"));
  };

  useEffect(() => {
    estado.reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (estado.reducir) document.documentElement.classList.add("rm");

    // Vista de lista directa con ?lista, o si el navegador no puede dibujar la escena.
    if (new URLSearchParams(location.search).has("lista") || !window.WebGLRenderingContext) {
      listaRef.current = true;
      setListaAbierta(true);
    }

    const alTeclear = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (listaRef.current) cerrarLista();
        else if (estado.actual >= 0) cerrar();
      }
      if (
        FLECHAS.includes(e.key) &&
        !/BUTTON|A|INPUT/.test(document.activeElement?.tagName ?? "")
      ) {
        estado.interactuo = true;
        escena.current?.moverConTecla(e.key);
      }
    };
    const alInteractuar = () => {
      estado.interactuo = true;
      escena.current?.soltar();
    };
    const gestos = ["pointerdown", "wheel", "touchstart"] as const;

    addEventListener("keydown", alTeclear);
    gestos.forEach((ev) => addEventListener(ev, alInteractuar, { passive: true }));
    return () => {
      removeEventListener("keydown", alTeclear);
      gestos.forEach((ev) => removeEventListener(ev, alInteractuar));
      clearTimeout(espera.current);
    };
  }, [cerrar, cerrarLista]);

  return (
    <div className={["arai", panelAbierto ? "panel" : "", introFuera ? "" : "inicio"].join(" ").trim()}>
      <IsotipoSimbolo />

      <ClientOnly fallback={null}>
        <Escena ref={escena} entro={introFuera} giroActivo={giroActivo} />
      </ClientOnly>

      <Nubes actual={actual} onAbrir={abrir} />

      <div id="hud">
        <BarraSuperior
          onMarca={() => {
            cerrar();
            escena.current?.centrar();
            escena.current?.irA(0, rad(9));
          }}
          onLista={abrirLista}
          onContacto={() => abrir(0)}
        />
        {/* La pista aparece en el centro recién al entrar, y se va sola o al abrir una nube. */}
        <div id="pista" role="status" className={introFuera && !pistaOculta ? "visible" : undefined}>
          {introFuera ? "Arrastrá para mirar. Tocá una nube." : null}
        </div>
        <Menu
          actual={actual}
          onAbrir={(i) => abrir(i, ESPERA_CHIP_MS)}
          onFoco={(i) => {
            if (estado.actual < 0) escena.current?.mirar(i);
          }}
        />
      </div>

      <Panel
        abierto={panelAbierto}
        indice={mostrado}
        onCerrar={cerrar}
        onAnterior={() => abrir((estado.actual - 1 + SERVICIOS.length) % SERVICIOS.length)}
        onSiguiente={() => abrir((estado.actual + 1) % SERVICIOS.length)}
      />

      <Intro fuera={introFuera} onEntrar={entrar} />

      <Lista abierta={listaAbierta} onCerrar={cerrarLista} />
    </div>
  );
}
