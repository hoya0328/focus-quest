import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { apiUrl, isNativeApp, siteHref } from "../lib/native-app.ts";
import { NATIVE_APP_ORIGIN, nativeCorsHeaders } from "../lib/native-origin.ts";
import { PUBLIC_SERVICE_URL } from "../lib/service-config.ts";

test("native features stay off outside the iOS shell", () => {
  assert.equal(isNativeApp(), false);
  globalThis.Capacitor = { isNativePlatform: () => true };
  assert.equal(isNativeApp(), true);
  delete globalThis.Capacitor;
});

test("only the app origin may call the two Bearer-token APIs", () => {
  assert.ok(nativeCorsHeaders(NATIVE_APP_ORIGIN, "/api/account"));
  assert.ok(nativeCorsHeaders(NATIVE_APP_ORIGIN, "/api/support"));
  assert.equal(nativeCorsHeaders(NATIVE_APP_ORIGIN, "/api/operations"), null);
  assert.equal(nativeCorsHeaders("https://example.com", "/api/account"), null);
  assert.equal(nativeCorsHeaders(null, "/api/account"), null);
});

test("the bundled app loads its own files and reaches the website for server calls", async () => {
  const config = JSON.parse(await readFile(new URL("../capacitor.config.json", import.meta.url), "utf8"));
  assert.equal(config.server, undefined);
  assert.equal(config.webDir, "native-web");
  assert.equal(apiUrl("/api/account"), "/api/account");
  globalThis.Capacitor = { isNativePlatform: () => true };
  assert.equal(apiUrl("/api/account"), `${PUBLIC_SERVICE_URL}/api/account`);
  assert.equal(siteHref(), `${PUBLIC_SERVICE_URL}/`);
  delete globalThis.Capacitor;
});
