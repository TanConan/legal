// Obfuscation, not encryption: the operator's details are neither in the page source nor as plain text in the bundle,
// so scrapers that grep pages or scripts for addresses and email addresses do not find them. Anyone who runs the page
// can still decode them – that is the point, a visitor reveals them with a button.

export interface Encoded {
  key: string;
  data: string;
}

function toBase64(bytes: Uint8Array) {
  return btoa(String.fromCharCode(...bytes));
}

function fromBase64(text: string) {
  return Uint8Array.from(atob(text), (char) => char.charCodeAt(0));
}

function xor(bytes: Uint8Array, key: Uint8Array) {
  return bytes.map((byte, index) => byte ^ (key[index % key.length] ?? 0));
}

export function encode(value: unknown, key: Uint8Array): Encoded {
  if (key.length === 0) {
    throw new Error("The key must not be empty");
  }
  return { key: toBase64(key), data: toBase64(xor(new TextEncoder().encode(JSON.stringify(value)), key)) };
}

export function decode<T>(encoded: Encoded): T {
  return JSON.parse(new TextDecoder().decode(xor(fromBase64(encoded.data), fromBase64(encoded.key)))) as T;
}
