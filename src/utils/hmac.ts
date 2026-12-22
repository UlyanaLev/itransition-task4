import type { HmacCommitment, MoveItem } from "../types/game";

function bytesToHex(bytes: Uint8Array): string {
  return Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");
}

function hexToBytes(hex: string): Uint8Array {
  const clean = hex.trim();
  if (!/^(?:[\da-f]{2})+$/i.test(clean)) {
    throw new Error("Hexadecimal input must contain complete byte pairs.");
  }
  const bytes = new Uint8Array(clean.length / 2);
  for (let byteIndex = 0; byteIndex < bytes.length; byteIndex += 1) {
    bytes[byteIndex] = Number.parseInt(
      clean.slice(byteIndex * 2, byteIndex * 2 + 2),
      16,
    );
  }
  return bytes;
}

export async function computeHmacSha256Hex(
  secretKeyHex: string,
  message: string,
): Promise<string> {
  if (!/^[\da-f]{64}$/i.test(secretKeyHex.trim())) {
    throw new Error("HMAC-SHA-256 keys must contain exactly 32 bytes.");
  }
  const keyBytes = hexToBytes(secretKeyHex);
  const cryptoKey = await crypto.subtle.importKey(
    "raw",
    keyBytes.buffer as ArrayBuffer,
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signature = await crypto.subtle.sign(
    "HMAC",
    cryptoKey,
    new TextEncoder().encode(message),
  );
  return bytesToHex(new Uint8Array(signature));
}

export async function createCommitment(
  moves: MoveItem[],
): Promise<HmacCommitment> {
  const randomBytes = new Uint8Array(32);
  crypto.getRandomValues(randomBytes);
  const secretKeyHex = bytesToHex(randomBytes);

  const moveIndex = Math.floor(Math.random() * moves.length);
  const computerMoveName = moves[moveIndex].name;
  const hmacHex = await computeHmacSha256Hex(secretKeyHex, computerMoveName);

  return { secretKeyHex, computerMoveName, hmacHex };
}

export async function verifyCommitment(
  secretKeyHex: string,
  computerMoveName: string,
  expectedHmacHex: string,
): Promise<boolean> {
  const cleanKeyHex = secretKeyHex.trim();
  const cleanExpectedHmacHex = expectedHmacHex.trim();
  if (
    !/^[\da-f]{64}$/i.test(cleanKeyHex) ||
    !/^[\da-f]{64}$/i.test(cleanExpectedHmacHex)
  ) {
    return false;
  }
  const actualHex = await computeHmacSha256Hex(secretKeyHex, computerMoveName);
  return actualHex.toLowerCase() === cleanExpectedHmacHex.toLowerCase();
}
