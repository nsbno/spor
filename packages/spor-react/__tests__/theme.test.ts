import type * as chakra from "@chakra-ui/react";
import { describe, expect, test, vi } from "vitest";

// The source, since the mock doesn't reach the built package
import { system, themes } from "../src/theme";
import { Brand } from "../src/theme/brand";

const created = vi.hoisted(() => ({ count: 0 }));

vi.mock("@chakra-ui/react", async (importOriginal) => {
  const original = await importOriginal<typeof chakra>();
  const createSystem: typeof original.createSystem = (...configs) => {
    created.count++;
    return original.createSystem(...configs);
  };
  return { ...original, createSystem };
});

describe("themes", () => {
  test("creates a brand's system the first time it is used", () => {
    // Only the default system, which is exported on its own
    expect(created.count).toBe(1);
    expect(themes[Brand.VyDigital]).toBe(system);
    expect(created.count).toBe(1);

    const cargoNet = themes[Brand.CargoNet];
    expect(created.count).toBe(2);
    expect(themes[Brand.CargoNet]).toBe(cargoNet);
    expect(created.count).toBe(2);
  });

  test("lists every brand", () => {
    expect(new Set(Object.keys(themes))).toEqual(new Set(Object.values(Brand)));
  });
});
