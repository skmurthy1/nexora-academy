import { createHash, randomUUID } from "node:crypto";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { db } from "@/lib/db";
import { env } from "@/lib/env";
import type { FilePurpose } from "@prisma/client";

const MAX_BYTES = 10 * 1024 * 1024;

const SIGNATURES: { mime: string; ext: string; test: (b: Buffer) => boolean }[] = [
  { mime: "image/jpeg", ext: "jpg", test: (b) => b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff },
  { mime: "image/png", ext: "png", test: (b) => b.subarray(0, 4).toString("hex") === "89504e47" },
  {
    mime: "application/pdf",
    ext: "pdf",
    test: (b) => b.subarray(0, 4).toString("latin1") === "%PDF",
  },
  {
    mime: "image/webp",
    ext: "webp",
    test: (b) => b.subarray(0, 4).toString("latin1") === "RIFF" && b.subarray(8, 12).toString("latin1") === "WEBP",
  },
];

export function sniffType(buffer: Buffer) {
  return SIGNATURES.find((s) => s.test(buffer)) ?? null;
}

export async function saveUploadedFile(input: {
  file: File;
  purpose: FilePurpose;
  uploadedById?: string;
}) {
  const { file } = input;
  if (file.size > MAX_BYTES) {
    return { ok: false as const, error: "FILE_TOO_LARGE" };
  }
  const buffer = Buffer.from(await file.arrayBuffer());
  const kind = sniffType(buffer);
  if (!kind) {
    return { ok: false as const, error: "UNSUPPORTED_TYPE" };
  }
  const now = new Date();
  const subdir = path.join(String(now.getFullYear()), String(now.getMonth() + 1).padStart(2, "0"));
  const filename = `${randomUUID()}.${kind.ext}`;
  const dir = path.join(env.uploadDir, subdir);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), buffer);

  const asset = await db.fileAsset.create({
    data: {
      storageKey: path.posix.join(subdir, filename),
      originalName: file.name.slice(0, 200) || `upload.${kind.ext}`,
      mime: kind.mime,
      sizeBytes: buffer.length,
      sha256: createHash("sha256").update(buffer).digest("hex"),
      purpose: input.purpose,
      uploadedById: input.uploadedById,
    },
  });
  return { ok: true as const, asset };
}

export async function readStoredFile(storageKey: string) {
  return readFile(path.join(env.uploadDir, storageKey));
}

export async function saveBufferAsFile(input: {
  buffer: Buffer;
  filename: string;
  mime: string;
  purpose: FilePurpose;
}) {
  const now = new Date();
  const subdir = path.join(String(now.getFullYear()), String(now.getMonth() + 1).padStart(2, "0"));
  const ext = path.extname(input.filename) || ".bin";
  const filename = `${randomUUID()}${ext}`;
  const dir = path.join(env.uploadDir, subdir);
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), input.buffer);
  return db.fileAsset.create({
    data: {
      storageKey: path.posix.join(subdir, filename),
      originalName: input.filename,
      mime: input.mime,
      sizeBytes: input.buffer.length,
      sha256: createHash("sha256").update(input.buffer).digest("hex"),
      purpose: input.purpose,
    },
  });
}
