import { test, expect } from "bun:test";
import { GlobalRegistrator } from "@happy-dom/global-registrator";
GlobalRegistrator.register();

test("document is defined", () => {
  console.log("Global document type:", typeof global.document);
  expect(global.document).toBeDefined();
  expect(window.document).toBeDefined();
  expect(document).toBeDefined();
});
