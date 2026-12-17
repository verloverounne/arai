import { act, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { useAmbiente } from "@/components/landing/useAmbiente";

function Controles() {
  const { audio, iniciar, alternar, silenciado } = useAmbiente();
  return <>
    <audio ref={audio} />
    <button onClick={iniciar}>Entrar</button>
    <button onClick={alternar}>{silenciado ? "Activar" : "Silenciar"}</button>
  </>;
}

afterEach(() => vi.restoreAllMocks());

describe("Ambiente al entrar", () => {
  it("no reproduce al cargar y comienza al tocar la entrada", async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const { unmount } = render(<Controles />);
    expect(play).not.toHaveBeenCalled();
    await act(async () => screen.getByText("Entrar").click());
    expect(play).toHaveBeenCalledTimes(1);
    unmount();
  });

  it("silencia y vuelve a activar el sonido sin reiniciar la posición", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    vi.spyOn(HTMLMediaElement.prototype, "paused", "get").mockReturnValue(false);
    const { container, unmount } = render(<Controles />);
    const audio = container.querySelector("audio")!;
    audio.currentTime = 12;
    await act(async () => screen.getByText("Silenciar").click());
    expect(audio.muted).toBe(true);
    await act(async () => screen.getByText("Activar").click());
    expect(audio.muted).toBe(false);
    expect(audio.currentTime).toBe(12);
    unmount();
  });

  it("permite reintentar si el navegador rechaza el primer intento", async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play")
      .mockRejectedValueOnce(new Error("Reproducción bloqueada"))
      .mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const { unmount } = render(<Controles />);
    await act(async () => screen.getByText("Entrar").click());
    await act(async () => screen.getByText("Activar").click());
    expect(play).toHaveBeenCalledTimes(2);
    expect(screen.getByText("Silenciar")).toBeTruthy();
    unmount();
  });
});