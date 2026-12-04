import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth/session";
import { readStoredFile } from "@/lib/storage";

const STAFF = ["OWNER", "COUNSELLOR", "TRAINER", "FINANCE"];

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const asset = await db.fileAsset.findUnique({ where: { id } });
  if (!asset) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const isStaff = STAFF.includes(user.role);
  let allowed = isStaff || asset.uploadedById === user.id;
  if (!allowed && asset.purpose === "CERTIFICATE") {
    allowed = Boolean(
      await db.certificate.findFirst({
        where: { pdfFileId: asset.id, enrollment: { userId: user.id } },
        select: { id: true },
      }),
    );
  }
  if (!allowed && asset.purpose === "RECEIPT") {
    allowed = Boolean(
      await db.receipt.findFirst({
        where: { pdfFileId: asset.id, enrollment: { userId: user.id } },
        select: { id: true },
      }),
    );
  }
  if (!allowed) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  try {
    const buffer = await readStoredFile(asset.storageKey);
    return new NextResponse(new Uint8Array(buffer), {
      headers: {
        "Content-Type": asset.mime,
        "Content-Length": String(buffer.length),
        "Content-Disposition": `attachment; filename="${asset.originalName.replace(/[^\w.-]+/g, "_")}"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return NextResponse.json({ error: "File missing" }, { status: 410 });
  }
}
