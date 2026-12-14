/** Se llama desde el toque de entrada: Safari exige un gesto para pedir permiso. */
export async function solicitarGiroscopio(): Promise<boolean> {
  const dispositivoMovil =
    /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (/Mac/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1) ||
    (matchMedia("(pointer:coarse)").matches && matchMedia("(max-width:700px)").matches);

  if (!dispositivoMovil || typeof window.DeviceOrientationEvent === "undefined") return false;

  const orientacion = window.DeviceOrientationEvent as unknown as {
    requestPermission?: () => Promise<string>;
  };
  if (typeof orientacion.requestPermission !== "function") return true;

  try {
    // Si ya está concedido, Safari devuelve granted sin volver a mostrar el aviso.
    return (await orientacion.requestPermission()) === "granted";
  } catch {
    // Sin permiso, se conserva el control por arrastre.
    return false;
  }
}
