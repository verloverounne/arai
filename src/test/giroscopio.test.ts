import { afterEach, describe, expect, it, vi } from "vitest";

import { solicitarGiroscopio } from "@/aframe/giroscopio";

const dispositivo = (userAgent: string, maxTouchPoints = 0) => {
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue(userAgent);
  Object.defineProperty(navigator, "maxTouchPoints", { configurable: true, value: maxTouchPoints });
};

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe("Giroscopio automático", () => {
  it("activa móviles sin pedir permiso si el navegador no lo exige", async () => {
    dispositivo("Android");
    vi.stubGlobal("DeviceOrientationEvent", class {});
    expect(await solicitarGiroscopio()).toBe(true);
  });

  it("solicita el permiso de iPhone y activa cuando está concedido", async () => {
    dispositivo("iPhone");
    const requestPermission = vi.fn().mockResolvedValue("granted");
    vi.stubGlobal("DeviceOrientationEvent", { requestPermission });
    expect(await solicitarGiroscopio()).toBe(true);
    expect(requestPermission).toHaveBeenCalledOnce();
  });

  it("reconoce iPad con identificación de escritorio", async () => {
    dispositivo("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)", 5);
    const requestPermission = vi.fn().mockResolvedValue("granted");
    vi.stubGlobal("DeviceOrientationEvent", { requestPermission });
    expect(await solicitarGiroscopio()).toBe(true);
    expect(requestPermission).toHaveBeenCalledOnce();
  });

  it("no activa ni solicita sensores en computadoras", async () => {
    dispositivo("Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15)");
    const requestPermission = vi.fn();
    vi.stubGlobal("DeviceOrientationEvent", { requestPermission });
    expect(await solicitarGiroscopio()).toBe(false);
    expect(requestPermission).not.toHaveBeenCalled();
  });

  it("mantiene el arrastre si se rechaza el permiso", async () => {
    dispositivo("iPad");
    vi.stubGlobal("DeviceOrientationEvent", {
      requestPermission: vi.fn().mockResolvedValue("denied"),
    });
    expect(await solicitarGiroscopio()).toBe(false);
  });

  it("mantiene el arrastre si el navegador bloquea la solicitud", async () => {
    dispositivo("iPhone");
    vi.stubGlobal("DeviceOrientationEvent", {
      requestPermission: vi.fn().mockRejectedValue(new Error("Blocked")),
    });
    expect(await solicitarGiroscopio()).toBe(false);
  });

  it("no activa un sensor que no existe", async () => {
    dispositivo("Android");
    vi.stubGlobal("DeviceOrientationEvent", undefined);
    expect(await solicitarGiroscopio()).toBe(false);
  });
});
