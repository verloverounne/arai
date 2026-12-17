<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project architecture
- Keep the single landing page at `src/routes/index.tsx`; no app-owned server logic or persistence is needed.
- The landing lives in `src/components/landing/`, its content in `src/data/servicios.ts` and `src/config/contacto.ts`; edit copy and contact details there, not in components.
- A-Frame loads as a page script from the route `head()`, never from npm; everything that touches it lives in `src/aframe/` and its components are registered once in `src/aframe/componentes.ts`, so the scene never runs on the server.
- Per-frame scene state (camera, cloud anchors) lives in `src/aframe/estado.ts`, outside React, so animation does not re-render the page.
- Request orientation permission through `src/aframe/giroscopio.ts` from the entry gesture and pass its result to the scene as state; this preserves browser gesture requirements and permissions granted before A-Frame finishes loading.
- Landing styles stay in `src/landing.css` (IDs and classes, not Tailwind utilities) to preserve the prototype and requested visual refinements; `docs/` and existing `public/assets/` files are read-only references.
- Cloud images are declared by each service's `imagen` field and stored at `/assets/nubes/`; render them decoratively below an overlaid isotipo without changing the scene's anchors or dimensions.
- Scale only the cloud PNG image in CSS, keeping its layout box unchanged so the overlaid isotipo and button label retain their dimensions and positions.
- Preserve the header logo's intrinsic aspect ratio with accurate image dimensions and automatic width when CSS sets its height, avoiding distortion at any viewport.
- The isotipo symbol and frosted-glass mask share the same geometry in `IsotipoSimbolo`; clip the veil, backdrop blur and grain to that mask to preserve the original shape. The resplandor token is exclusively for glow shadows and radial gradients.
- Cloud sky positions live in `estado.posiciones` (seeded from `servicios.ts`) and every reader (projection, camera `mirar`, dragging) uses them, so a dragged cloud and its chip stay in sync; drag maths and the tap-vs-drag threshold live in `src/aframe/nubes.ts`.
- The entry fog is a textureless sphere blended in multiply mode; its tint and opacity live in `src/aframe/niebla.ts` and it fades by moving the tint toward white, because multiply needs premultiplied alpha and ignores plain opacity.
- Panel visibility is its own state in `Landing.tsx`, separate from the selected service, so a chip can turn the camera first and show the card after a short wait.
- Sky sphere radius, viewpoint height and entry growth live in `src/aframe/cielo.ts`; raise the viewpoint by lowering the sphere, not the camera, so cloud projection and dragging stay untouched, and keep the fog sphere smaller than the sky at its starting scale and keep the sphere's negative X scale, which A-Frame uses to show the image from inside.
- The sky image's seam sits behind the starting view and is hidden by a white haze strip (`#bruma`) whose width and opacity live in `src/aframe/cielo.ts`; hide the seam there, never by editing the sky images, which the user supplies.
- The service card content lives in `src/components/landing/Ficha.tsx` and is rendered by both the cloud panel and the list view, so both always show the same card.
- Walking through the sky moves the camera entity; its offset lives in `estado.desplazamiento` with limits and step sizes in `src/aframe/desplazamiento.ts` and input in `src/aframe/gestos.ts`. Cloud projection, `mirar` and dragging must all read that offset, so clouds stay where the pointer is after moving.
