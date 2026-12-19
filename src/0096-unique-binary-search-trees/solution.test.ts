import { describe, it, expect } from "vitest";
import { uniqueBinarySearchTrees } from "./solution";

type Case = [args: Parameters<typeof uniqueBinarySearchTrees>, expected: ReturnType<typeof uniqueBinarySearchTrees>];

const cases: Case[] = [
  // [[arg1, arg2], expected],
];

describe("uniqueBinarySearchTrees", () => {
  if (cases.length === 0) it.todo("add test cases");
  else
    it.each(cases)("%j -> %j", (args, expected) => {
      expect(uniqueBinarySearchTrees(...args)).toEqual(expected);
    });
});
