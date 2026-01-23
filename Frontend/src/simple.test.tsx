import { test, expect } from "bun:test";

test("document is defined", () => {
  expect(global.document).toBeDefined();
  expect(window.document).toBeDefined();
  expect(document).toBeDefined();
});
