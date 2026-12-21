import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import { Lista } from "@/components/landing/Lista";

afterEach(() => vi.restoreAllMocks());

describe("Lista con fondo de nubes", () => {
  it("reproduce sin sonido solo al abrir y se detiene al cerrar", async () => {
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const { container, rerender, unmount } = render(<Lista abierta={false} onCerrar={() => {}} />);
    expect(play).not.toHaveBeenCalled();
    await act(async () => rerender(<Lista abierta onCerrar={() => {}} />));
    const video = container.querySelector(".lista-fondo video") as HTMLVideoElement;
    expect(play).toHaveBeenCalledTimes(1);
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    rerender(<Lista abierta={false} onCerrar={() => {}} />);
    expect(pause).toHaveBeenCalledTimes(1);
    expect(container.querySelector(".lista-fondo")).toBeNull();
    unmount();
  });

  it("usa una imagen fija si se prefiere movimiento reducido", () => {
    vi.spyOn(window, "matchMedia").mockImplementation((query) => ({
      matches: true, media: query, onchange: null,
      addListener: vi.fn(), removeListener: vi.fn(),
      addEventListener: vi.fn(), removeEventListener: vi.fn(), dispatchEvent: vi.fn(),
    }));
    const { container, unmount } = render(<Lista abierta onCerrar={() => {}} />);
    expect(container.querySelector(".lista-fondo img")).not.toBeNull();
    expect(container.querySelector(".lista-fondo video")).toBeNull();
    unmount();
  });

  it("mantiene una sola tarjeta desplegada y permite cerrarla al volver a tocar", async () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    const { unmount } = render(<Lista abierta onCerrar={() => {}} />);
    const audiovisual = screen.getByRole("button", { name: "Producción audiovisual" });
    const recorridos = screen.getByRole("button", { name: "Recorridos 360° y VR" });
    await act(async () => fireEvent.click(audiovisual));
    expect(audiovisual).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("heading", { name: "Producción audiovisual" })).toBeTruthy();
    fireEvent.click(recorridos);
    expect(audiovisual).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("heading", { name: "Producción audiovisual" })).toBeNull();
    expect(screen.getByRole("heading", { name: "Recorridos 360° y VR" })).toBeTruthy();
    fireEvent.click(recorridos);
    expect(recorridos).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("region", { name: "Recorridos 360° y VR" })).toBeNull();
    unmount();
  });
});