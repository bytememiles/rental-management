export type GeoPoint = { lat: number; lng: number };

export async function getBrowserLocation(options?: {
  enableHighAccuracy?: boolean;
  timeoutMs?: number;
}): Promise<GeoPoint> {
  const enableHighAccuracy = options?.enableHighAccuracy ?? true;
  const timeout = options?.timeoutMs ?? 10_000;

  if (!("geolocation" in navigator)) {
    throw new Error("Geolocation is not supported by this browser.");
  }

  return new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      (err) => {
        reject(
          new Error(
            err.message ||
              "Unable to read your current location. Please try again.",
          ),
        );
      },
      { enableHighAccuracy, timeout },
    );
  });
}

export function isFiniteNumberString(value: string) {
  const n = Number(value);
  return Number.isFinite(n);
}
