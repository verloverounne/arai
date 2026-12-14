// La landing completa: une la escena, las nubes, la barra, el menú, el panel y la lista.
import { ClientOnly } from "@tanstack/react-router";
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";

import { esMovil, estado, rad } from "@/aframe/estado";
import { SERVICIOS } from "@/data/servicios";

import { BarraSuperior } from "./BarraSuperior";
import { Escena, type EscenaApi } from "./Escena";
import { Intro } from "./Intro";
import { IsotipoSimbolo } from "./IsotipoSimbolo";
import { Lista } from "./Lista";
import { Menu } from "./Menu";
import { Nubes } from "./Nubes";
import { Panel } from "./Panel";

const FLECHAS = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"];

const enfocar = (el: Element | null) => {
  if (el instanceof HTMLElement) el.focus({ preventScroll: true });
};

export function Landing() {
  const escena = useRef<EscenaApi>(null);
  const gatillo = useRef<Element | null>(null);
  const listaRef = useRef(false);

  const [actual, setActual] = useState(-1);
  const [mostrado, setMostrado] = useState<number | null>(null);
  const [listaAbierta, setListaAbierta] = useState(false);
  const [introFuera, setIntroFuera] = useState(false);
  const [pistaOculta, setPistaOculta] = useState(false);
  const [giroDisponible, setGiroDisponible] = useState(false);
  const [giroActivo, setGiroActivo] = useState(false);

  const abrir = useCallback((i: number) => {
    estado.actual = i;
    estado.interactuo = true;
    setActual(i);
    setMostrado(i);
    setPistaOculta(true);
    escena.current?.mirar(i, true);
    gatillo.current = document.activeElement;
    setTimeout(() => enfocar(document.getElementById("panel")), estado.reducir ? 0 : 200);
  }, []);

  const cerrar = useCallback(() => {
    estado.actual = -1;
    setActual(-1);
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
    setIntroFuera(true);
    escena.current?.entrar();
    setTimeout(() => setPistaOculta(true), 9000);
    enfocar(document.querySelector("#chips .chip"));
  };

  const alternarGiro = async () => {
    const activo = !giroActivo;
    const permiso = window.DeviceOrientationEvent as unknown as {
      requestPermission?: () => Promise<string>;
    };
    if (activo && typeof permiso.requestPermission === "function") {
      try {
        if ((await permiso.requestPermission()) !== "granted") return;
      } catch {
        return;
      }
    }
    setGiroActivo(activo);
    escena.current?.giroscopio(activo);
  };

  useEffect(() => {
    estado.reducir = matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (estado.reducir) document.documentElement.classList.add("rm");

    // Vista de lista directa con ?lista, o si el navegador no puede dibujar la escena.
    if (new URLSearchParams(location.search).has("lista") || !window.WebGLRenderingContext) {
      listaRef.current = true;
      setListaAbierta(true);
    }

    setGiroDisponible(
      esMovil() && matchMedia("(pointer:coarse)").matches && "DeviceOrientationEvent" in window,
    );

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
        escena.current?.girarConTecla(e.key);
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
    };
  }, [cerrar, cerrarLista]);

  return (
    <div className={actual >= 0 ? "arai panel" : "arai"}>
      <IsotipoSimbolo />

      <ClientOnly fallback={null}>
        <Escena ref={escena} entro={introFuera} />
      </ClientOnly>

      <Nubes actual={actual} onAbrir={abrir} />

      <div id="hud">
        <BarraSuperior
          giroDisponible={giroDisponible}
          giroActivo={giroActivo}
          onMarca={() => {
            cerrar();
            escena.current?.irA(0, rad(9));
          }}
          onGiro={alternarGiro}
          onLista={abrirLista}
          onContacto={() => abrir(0)}
        />
        <div id="pista" role="status" style={pistaOculta ? { opacity: 0 } : undefined}>
          Arrastrá para mirar. Tocá una nube.
        </div>
        <Menu
          actual={actual}
          onAbrir={abrir}
          onFoco={(i) => {
            if (estado.actual < 0) escena.current?.mirar(i);
          }}
        />
      </div>

      <Panel
        abierto={actual >= 0}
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
