import { describe, expect, it } from "vitest";

import { decode, encode } from "@/operator/codec";

const key = new Uint8Array([7, 200, 13, 99, 0, 255]);
const operator = { name: "Jürgen Müller", email: "mail@example.com", street: "Straße 1" };

describe("operator codec", () => {
  it("decodes what it encoded, including non-ASCII text", () => {
    expect(decode(encode(operator, key))).toEqual(operator);
  });

  it("leaves no plain text in the encoded data", () => {
    const { data } = encode(operator, key);
    expect(atob(data)).not.toContain("@");
    expect(atob(data)).not.toContain("example");
  });

  it("refuses an empty key", () => {
    expect(() => encode(operator, new Uint8Array())).toThrow();
  });
});
