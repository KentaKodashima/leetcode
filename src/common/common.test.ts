import { describe, it, expect } from "vitest";
import { arrayToList, listToArray, arrayToTree, treeToArray } from ".";

describe("list helpers", () => {
  it.each([[[]], [[1]], [[1, 2, 3]]])("round-trips %j", (values) => {
    expect(listToArray(arrayToList(values))).toEqual(values);
  });
});

describe("tree helpers", () => {
  it.each([[[]], [[1]], [[1, null, 2, 3]], [[3, 9, 20, null, null, 15, 7]]])(
    "round-trips %j",
    (values) => {
      expect(treeToArray(arrayToTree(values))).toEqual(values);
    },
  );
});
