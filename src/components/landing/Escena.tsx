// Escena A-Frame: el cielo, la niebla de entrada y la cámara. Solo se monta en el navegador.
import { useCallback, useEffect, useImperativeHandle, useRef, useState, type Ref } from "react";

import { crearCamara, type Camara } from "@/aframe/camara";
import { cargarAFrame } from "@/aframe/cargar";
import {
  BRUMA_ANCHO,
  CRECIMIENTO_MS,
  ESCALA_INICIAL,
  RADIO_CIELO,
  alturaCielo,
  escalaCielo,
} from "@/aframe/cielo";
import { registrarComponentes } from "@/aframe/componentes";
import { estado, rad } from "@/aframe/estado";
import { escucharDesplazamiento } from "@/aframe/gestos";
import { NIEBLA_OPACIDAD, tinteNiebla } from "@/aframe/niebla";
import type { AEntity, AScene, LookControls } from "@/aframe/tipos";

export interface EscenaApi {
  /** Disipa la niebla y sube la cámara. */
  entrar(): void;
  irA(yaw: number, pitch: number, ms?: number): void;
  mirar(i: number, conPanel?: boolean): void;
  /** Flechas: acercarse, alejarse o correrse de costado. */
  moverConTecla(tecla: string): void;
  /** Volver al centro del cielo. */
  centrar(): void;
  soltar(): void;
}

interface Props {
  ref: Ref<EscenaApi>;
  /** La persona ya tocó "Andar por las nubes". */
  entro: boolean;
  giroActivo: boolean;
}

export function Escena({ ref, entro, giroActivo }: Props) {
  const [aframeListo, setAframeListo] = useState(false);
  const [cargada, setCargada] = useState(false);
  const escena = useRef<HTMLElement>(null);
  const camara = useRef<Camara | null>(null);
  const yaEntro = useRef(false);

  // Entrada: la niebla se disipa y la cámara sube hacia las nubes. Corre una sola vez.
  const entrada = useCallback(() => {
    if (yaEntro.current || !camara.current) return;
    yaEntro.current = true;
    const niebla = escena.current?.querySelector<AEntity>("#niebla");
    const t0 = performance.now();
    const dur = estado.reducir ? 10 : 2600;
    const disipar = () => {
      const k = Math.min(1, (performance.now() - t0) / dur);
      const malla = niebla?.getObject3D("mesh");
      malla?.material.color.set(tinteNiebla(NIEBLA_OPACIDAD * (1 - k * k * (3 - 2 * k))));
      if (k < 1) requestAnimationFrame(disipar);
      else {
        niebla?.setAttribute("visible", "false");
        estado.ready = true;
      }
    };
    disipar();
    // La esfera del cielo crece despacio hasta su tamaño completo.
    const cielo = escena.current?.querySelector<AEntity>("#cielo");
    const crecer = () => {
      const k = estado.reducir ? 1 : Math.min(1, (performance.now() - t0) / CRECIMIENTO_MS);
      // A-Frame invierte la esfera en X para mostrar la imagen por dentro: se conserva.
      const e = escalaCielo(k);
      cielo?.object3D?.scale.set(-e, e, e);
      if (k < 1) requestAnimationFrame(crecer);
    };
    crecer();
    setTimeout(
      () => {
        estado.ready = true;
      },
      estado.reducir ? 0 : 900,
    );
    camara.current.irA(0, rad(9), estado.reducir ? 1 : 2400);
  }, []);

  useImperativeHandle(
    ref,
    () => ({
      entrar: entrada,
      irA: (yaw, pitch, ms) => camara.current?.irA(yaw, pitch, ms),
      mirar: (i, conPanel) => camara.current?.mirar(i, conPanel),
      moverConTecla: (tecla) => camara.current?.moverConTecla(tecla),
      centrar: () => camara.current?.centrar(),
      soltar: () => camara.current?.soltar(),
    }),
    [entrada],
  );

  // 1. Esperar el script de A-Frame y registrar los componentes antes de montar la escena.
  useEffect(() => {
    let vivo = true;
    cargarAFrame()
      .then((AFRAME) => {
        if (!vivo) return;
        registrarComponentes(AFRAME);
        setAframeListo(true);
      })
      .catch((error: unknown) => console.error(error));
    return () => {
      vivo = false;
    };
  }, []);

  // 2. Cuando la escena termina de cargar, tomar el control de la cámara.
  useEffect(() => {
    const scene = escena.current as AScene | null;
    if (!aframeListo || !scene) return;
    let cam: AEntity | null = null;
    let dejarDeEscuchar: (() => void) | undefined;

    const lista = () => {
      const lc = cam?.components?.["look-controls"] as LookControls | undefined;
      if (!lc || !cam?.object3D) return;
      lc.pitchObject.rotation.x = rad(2);
      camara.current = crearCamara(lc, cam.object3D);
      camara.current.arrancar();
      dejarDeEscuchar = escucharDesplazamiento(camara.current, lc);
      setCargada(true);
    };
    const iniciar = () => {
      cam = scene.querySelector<AEntity>("[camera]");
      if (!cam) return;
      if (cam.components?.["look-controls"]) lista();
      else cam.addEventListener("loaded", lista, { once: true });
    };

    if (scene.hasLoaded) iniciar();
    else scene.addEventListener("loaded", iniciar, { once: true });

    return () => {
      scene.removeEventListener("loaded", iniciar);
      cam?.removeEventListener("loaded", lista);
      dejarDeEscuchar?.();
      camara.current?.parar();
      camara.current = null;
    };
  }, [aframeListo]);

  // Si la persona entró antes de que la escena terminara de cargar, la entrada corre al cargar.
  useEffect(() => {
    if (entro && cargada) entrada();
  }, [entro, cargada, entrada]);

  // Conservar el permiso aunque llegue antes que A-Frame o antes que la cámara.
  useEffect(() => {
    const scene = escena.current as AScene | null;
    if (!cargada || !scene) return;
    scene
      .querySelector("[camera]")
      ?.setAttribute(
        "look-controls",
        `magicWindowTrackingEnabled:${giroActivo};reverseMouseDrag:false;touchEnabled:true`,
      );
    if (giroActivo) {
      const permiso = scene.components?.["device-orientation-permission-ui"] as
        { permissionGranted?: boolean } | undefined;
      if (permiso) permiso.permissionGranted = true;
      scene.dispatchEvent(new CustomEvent("deviceorientationpermissiongranted"));
    }
  }, [cargada, giroActivo]);

  if (!aframeListo) return null;

  return (
    <a-scene
      ref={escena}
      loading-screen="enabled:false"
      vr-mode-ui="enabled:false"
      device-orientation-permission-ui="enabled:false"
      renderer="antialias:false;colorManagement:true"
      nubes=""
    >
      <a-sky
        id="cielo"
        radius={RADIO_CIELO}
        position={`0 ${alturaCielo()} 0`}
        scale={`${-ESCALA_INICIAL} ${ESCALA_INICIAL} ${ESCALA_INICIAL}`}
        rotation="0 -90 0"
        arai-sky=""
      />
      {/* La unión de la imagen queda detrás del punto de vista inicial (fi = 90°). */}
      <a-entity
        id="bruma"
        geometry={`primitive:sphere;radius:400;segmentsWidth:32;segmentsHeight:24;phiStart:${90 - BRUMA_ANCHO / 2};phiLength:${BRUMA_ANCHO}`}
        position="0 1.6 0"
        arai-bruma=""
      />
      <a-sky
        id="niebla"
        radius="500"
        rotation="0 -90 0"
        material={`shader:flat;transparent:true;blending:multiply;color:${tinteNiebla(NIEBLA_OPACIDAD)}`}
        arai-niebla=""
      />
      <a-entity
        camera="fov:72"
        look-controls="magicWindowTrackingEnabled:false;reverseMouseDrag:false;touchEnabled:true"
        wasd-controls="enabled:false"
        position="0 1.6 0"
      />
    </a-scene>
  );
}
