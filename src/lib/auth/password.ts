import { hash, verify } from "@node-rs/argon2";

// 2 = Argon2id; the package exposes a const enum that isolatedModules cannot read.
export async function hashPassword(password: string) {
  return hash(password, { algorithm: 2 });
}

export async function verifyPassword(hashValue: string, password: string) {
  try {
    return await verify(hashValue, password);
  } catch {
    return false;
  }
}
