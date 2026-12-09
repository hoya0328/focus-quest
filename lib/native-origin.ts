// The bundled iOS app calls these Bearer-token APIs from capacitor://localhost; no cookies are involved.
export const NATIVE_APP_ORIGIN = "capacitor://localhost";
const NATIVE_API_PATHS = ["/api/account", "/api/support"];

export function nativeCorsHeaders(origin: string | null, pathname: string) {
  if (origin !== NATIVE_APP_ORIGIN || !NATIVE_API_PATHS.includes(pathname)) return null;
  return {
    "Access-Control-Allow-Origin": NATIVE_APP_ORIGIN,
    "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, content-type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}
