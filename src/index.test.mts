import { describe, expect, it } from "vitest";
import { formDataToURLSearchParams } from "./index.mjs";

describe("formDataToURLSearchParams", () => {
  it("takes a FormData object and returns a URLSearchParams object", () => {
    const formData = new FormData();
    const urlSearchParams = formDataToURLSearchParams(formData);

    expect(urlSearchParams instanceof URLSearchParams).toStrictEqual(true);
  });

  it("returned URLSearchParams object contains expected key/value pairs", () => {
    const formData = new FormData();
    formData.set("a", "1");
    formData.set("b", "2");
    formData.set("c", "3");

    const urlSearchParams = formDataToURLSearchParams(formData);

    const entries = Array.from(urlSearchParams.entries());
    expect(entries).toStrictEqual([
      ["a", "1"],
      ["b", "2"],
      ["c", "3"],
    ]);
  });

  it("works with duplicate keys", () => {
    const formData = new FormData();
    formData.set("a", "1");
    formData.append("a", "2");
    formData.append("b", "3");

    const urlSearchParams = formDataToURLSearchParams(formData);

    const entries = Array.from(urlSearchParams.entries());
    expect(entries).toStrictEqual([
      ["a", "1"],
      ["a", "2"],
      ["b", "3"],
    ]);
  });
});
