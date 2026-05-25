import { describe, expect, it } from "vitest";
import { createWidgetRegistry } from "../src";

describe("widget registry", () => {
  it("creates a registry", () => {
    const registry = createWidgetRegistry({
      Demo: { component: () => null },
    });

    expect(registry.has("Demo")).toBe(true);
  });
});
