// La landing completa: une la escena, las nubes, la barra con su menú, el panel y la lista.
import { ClientOnly } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { estado, rad } from "@/aframe/estado";
import { solicitarGiroscopio } from "@/aframe/giroscopio";
import ambiente from "@/assets/ambiente-web.m4a.asset.json";
import { enlaceWhatsApp } from "@/config/contacto";
import { SERVICIOS } from "@/data/servicios";

import { BarraSuperior } from "./BarraSuperior";
import { Escena, type EscenaApi } from "./Escena";
import { Intro } from "./Intro";
import { IsotipoSimbolo } from "./IsotipoSimbolo";
import { Lista } from "./Lista";
import { Nubes } from "./Nubes";
import { Panel } from "./Panel";
import { useAmbiente } from "./useAmbiente";

/** Al elegir un servicio del menú, la tarjeta espera para que se vea el cielo girar hacia esa nube. */
const ESPERA_CHIP_MS = 700;

const FLECHAS = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];

const enfocar = (el: Element | null) => {
  if (el instanceof HTMLElement) el.focus({ preventScroll: true });
};

export function Landing() {
  const { audio, silenciado, iniciar, alternar } = useAmbiente();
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
    iniciar();
    // Pedirlo antes de cualquier espera, mientras sigue vigente el gesto del usuario.
    void solicitarGiroscopio().then(setGiroActivo);
    // De una vez, para que el menú ya esté visible al enfocar su primer enlace.
    flushSync(() => setIntroFuera(true));
    escena.current?.entrar();
    setTimeout(() => setPistaOculta(true), 9000);
    // En pantallas angostas los enlaces están plegados: el foco va a la hamburguesa.
    const enlace = document.querySelector<HTMLElement>("#menu .enlace");
    enfocar(enlace?.offsetParent ? enlace : document.getElementById("b-menu"));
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

  // El mensaje de WhatsApp nombra el servicio que está abierto.
  const abierto = panelAbierto && actual > 0 ? SERVICIOS[actual] : undefined;
  const consulta = abierto
    ? `Hola ARAI, quiero consultar por ${abierto.nube.toLowerCase()}.`
    : "Hola ARAI, quiero hacerles una consulta.";

  return (
    <div className={["arai", panelAbierto ? "panel" : "", introFuera ? "" : "inicio"].join(" ").trim()}>
      <IsotipoSimbolo />
      <audio ref={audio} src={ambiente.url} preload="none" loop />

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
          silenciado={silenciado}
          onSilencio={alternar}
          actual={actual}
          onAbrir={(i) => abrir(i, ESPERA_CHIP_MS)}
          onFoco={(i) => {
            if (estado.actual < 0) escena.current?.mirar(i);
          }}
        />
        {/* La pista aparece en el centro recién al entrar, y se va sola o al abrir una nube. */}
        <div id="pista" role="status" className={introFuera && !pistaOculta ? "visible" : undefined}>
          {introFuera ? "Arrastrá para mirar. Tocá una nube." : null}
        </div>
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

      <a
        id="wa"
        className="enlace"
        href={enlaceWhatsApp(consulta)}
        target="_blank"
        rel="noopener"
        aria-label="Contacto por WhatsApp"
      >
        <svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true">
          <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.2-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.07-.13-.27-.2-.57-.35zM12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88zm8.41-18.3A11.81 11.81 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.9c0 2.1.55 4.14 1.59 5.94L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.4z" />
        </svg>
      </a>
    </div>
  );
}
