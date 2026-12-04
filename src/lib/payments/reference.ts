import { randomInt } from "node:crypto";

const ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"; // no 0/O/1/I

export function generatePaymentReference(now = new Date()) {
  const yy = String(now.getFullYear()).slice(-2);
  let suffix = "";
  for (let i = 0; i < 6; i++) suffix += ALPHABET[randomInt(ALPHABET.length)];
  return `NXS-${yy}-${suffix}`;
}

export function generateVerificationCode() {
  let code = "";
  for (let i = 0; i < 10; i++) code += ALPHABET[randomInt(ALPHABET.length)];
  return code;
}

export function generateTempPassword() {
  const bytes = new Uint8Array(12);
  crypto.getRandomValues(bytes);
  return (
    Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("").slice(0, 10) + "Aa1!"
  );
}
