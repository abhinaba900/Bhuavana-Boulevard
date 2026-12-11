import { test } from "node:test";
import assert from "node:assert/strict";
import { coverSizes } from "../lib/image-sizes.ts";

const wide = { width: 2560, height: 1440 };

test("16:9 image in a square frame asks for 1.78x the frame width", () => {
  assert.equal(coverSizes("(min-width: 768px) 42vw, 100vw", wide, "aspect-square"), "(min-width: 768px) 75vw, 178vw");
});

test("uses the tallest frame among responsive aspect classes", () => {
  assert.equal(coverSizes("100vw", wide, "aspect-[4/5] sm:aspect-[21/10]"), "223vw");
});

test("leaves sizes alone when the frame is not taller than the image", () => {
  assert.equal(coverSizes("66vw", wide, "aspect-[16/10]"), "74vw");
  assert.equal(coverSizes("66vw", wide, "aspect-[21/8]"), "66vw");
  assert.equal(coverSizes("50vw", wide, undefined), "50vw");
});
