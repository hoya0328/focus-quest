import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { isNativeApp } from "../lib/native-app.ts";
import { PUBLIC_SERVICE_URL } from "../lib/service-config.ts";

test("native features stay off outside the iOS shell", () => {
  assert.equal(isNativeApp(), false);
  globalThis.Capacitor = { isNativePlatform: () => true };
  assert.equal(isNativeApp(), true);
  delete globalThis.Capacitor;
});

test("the iOS shell loads the public service", async () => {
  const config = JSON.parse(await readFile(new URL("../capacitor.config.json", import.meta.url), "utf8"));
  assert.equal(config.server.url, PUBLIC_SERVICE_URL);
});
