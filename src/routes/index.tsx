import { createFileRoute } from "@tanstack/react-router";

import { AFRAME_URL } from "@/aframe/cargar";
import { Landing } from "@/components/landing/Landing";

const TITULO = "ARAI | Producción audiovisual y experiencias inmersivas del Iberá";
const DESCRIPCION =
  "ARAI produce el material audiovisual de los pueblos del Iberá y lo convierte en experiencias 360°, realidad aumentada, webs lúdicas e internet para eventos.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITULO },
      { name: "description", content: DESCRIPCION },
      { name: "theme-color", content: "#26224D" },
      { property: "og:title", content: "ARAI. El Iberá, contado desde adentro." },
      {
        property: "og:description",
        content:
          "Producción audiovisual, recorridos 360°, realidad aumentada, juegos serios e internet para eventos.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      {
        rel: "preload",
        href: "/assets/fonts/MPLUSRounded1c-Regular.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
      {
        rel: "preload",
        href: "/assets/fonts/MPLUSRounded1c-ExtraBold.woff2",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous",
      },
    ],
    // A-Frame se carga como script de la página, no como paquete.
    scripts: [{ src: AFRAME_URL }],
  }),
  component: Index,
});

function Index() {
  return <Landing />;
}
