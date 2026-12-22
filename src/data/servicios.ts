import recorridoPortada from "@/assets/estero-alma-recorrido-360.jpg.asset.json";
import recorridoVideo from "@/assets/estero-alma-recorrido-360.mp4.asset.json";

// Las seis nubes de la landing. `az` y `el` son la posición de cada nube en el cielo, en grados.
export interface Servicio {
  id: string;
  cat: string;
  nube: string;
  imagen: string;
  /** Video corto 16:9 de la tarjeta; sin él se muestra el espacio reservado. */
  video?: string;
  /** Imagen que se ve antes de reproducir el video. */
  portada?: string;
  az: number;
  el: number;
  big?: boolean;
  bajada: string;
  puntos: string[];
}

export const SERVICIOS: Servicio[] = [
  {
    id: "arai",
    cat: "Quiénes somos",
    nube: "ARAI",
    imagen: "/assets/nubes/nube-1.png",
    az: 0,
    el: 27,
    big: true,
    bajada:
      "Producimos el material audiovisual de los pueblos del Iberá y, sobre ese mismo archivo, armamos experiencias para recorrer el territorio desde el celular.",
    puntos: [
      "Equipo de Corrientes: Verónica Seniquel (diseño y experiencias) y Carlos Richieri (tecnología y conectividad)",
      "Antecedentes: Casa Iberá, Huellas en Loreto, Riachuelo y Empedrado",
      "Trabajamos con jóvenes y guías del lugar",
    ],
  },
  {
    id: "audiovisual",
    cat: "Servicio 1",
    nube: "Producción audiovisual",
    imagen: "/assets/nubes/nube-2.png",
    az: -45,
    el: 20,
    bajada:
      "Videos turísticos, patrimoniales y de eventos, con dron, cámara 4K y motion, para municipios y operadores.",
    puntos: [
      "Convenio anual de 3 producciones",
      "Video turístico con dron y video patrimonial con motion",
      "Cobertura de eventos y jornadas de registro para el archivo del pueblo",
    ],
  },
  {
    id: "360",
    cat: "Servicio 2",
    nube: "Recorridos 360° y VR",
    imagen: "/assets/nubes/nube-3.png",
    video: recorridoVideo.url,
    portada: recorridoPortada.url,
    az: 45,
    el: 25,
    bajada:
      "Tours panorámicos para recorrer un lugar desde el celular, la compu o un visor, con el material propio del pueblo.",
    puntos: [
      "Pack dron y 360° por locación",
      "Tour 360° simple o avanzado",
      "Modo visor VR en el navegador, sin instalar nada",
    ],
  },
  {
    id: "ra",
    cat: "Servicio 3",
    nube: "Realidad aumentada",
    imagen: "/assets/nubes/nube-4.png",
    az: -95,
    el: 31,
    bajada:
      "Rutas y salas con realidad aumentada que se abren con el celular, sin descargar aplicaciones.",
    puntos: [
      "Rutas gamificadas con GPS, como Huellas en Loreto",
      "RA por QR en museos y centros de interpretación",
      "Contenidos pensados en español, guaraní y portugués",
    ],
  },
  {
    id: "ludico",
    cat: "Servicio 4",
    nube: "Webs lúdicas y juegos serios",
    imagen: "/assets/nubes/nube-5.png",
    az: 95,
    el: 18,
    bajada:
      "Páginas con retos, insignias y búsquedas del tesoro, y videojuegos web sobre territorio, biodiversidad y memoria.",
    puntos: [
      "Micrositios lúdicos que el municipio puede actualizar",
      "Videojuegos serios web, como Yateí y TEKO",
      "Mapas interactivos y paneles de uso",
    ],
  },
  {
    id: "internet",
    cat: "Servicio 5",
    nube: "Internet para eventos",
    imagen: "/assets/nubes/nube-6.png",
    az: 180,
    el: 26,
    bajada:
      "Conexión satelital Starlink en el lugar del evento, con el Wi-Fi dividido en dos redes: una pública y otra para la organización.",
    puntos: [
      "Red pública para asistentes",
      "Red dedicada para acreditaciones, cobros y transmisión",
      "Se contrata sola o junto con la cobertura del evento",
    ],
  },
];
