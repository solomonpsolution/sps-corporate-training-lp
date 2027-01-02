import { describe, expect, it } from "vitest";

import { unwrapLayers } from "../../old-phones";
import { OLD_PHONE_HELPERS } from "../lib/old-phones";

describe("older phones", () => {
  it("keeps every rule and its order when the layers are taken out", () => {
    expect(
      unwrapLayers('@layer a,b;@layer a{.x{color:red}@media (min-width:1px){.y{top:0}}}@layer b{.z:after{content:"}"}}.w\\{{left:0}'),
    ).toBe('.x{color:red}@media (min-width:1px){.y{top:0}}.z:after{content:"}"}.w\\{{left:0}');
  });

  it("adds the missing functions", () => {
    const names = [
      [Object, "hasOwn"],
      [Array.prototype, "at"],
      [Array.prototype, "toSorted"],
      [Array.prototype, "toSpliced"],
    ] as const;
    const saved = names.map(([o, n]) => Object.getOwnPropertyDescriptor(o, n));
    try {
      names.forEach(([o, n]) => delete (o as unknown as Record<string, unknown>)[n]);
      new Function(OLD_PHONE_HELPERS)();
      expect(Object.hasOwn({ a: 1 }, "a")).toBe(true);
      expect(Object.hasOwn({ a: 1 }, "toString")).toBe(false);
      expect([1, 2, 3].at(-1)).toBe(3);
      const list = [3, 1, 2] as unknown as { toSorted(): number[]; toSpliced(a: number, b: number): number[] };
      expect(list.toSorted()).toEqual([1, 2, 3]);
      expect(list.toSpliced(0, 1)).toEqual([1, 2]);
      expect(list).toEqual([3, 1, 2]);
    } finally {
      names.forEach(([o, n], i) => saved[i] && Object.defineProperty(o, n, saved[i]!));
    }
  });
});
