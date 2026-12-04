"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { getCurrentUser } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { batchSchema } from "@/lib/validation";
import { writeAudit } from "@/lib/audit";

export async function createBatchAction(formData: FormData) {
  const ui = String(formData.get("uiLocale") ?? "en");
  const user = await getCurrentUser();
  if (!user || !["OWNER", "TRAINER"].includes(user.role)) redirect(`/${ui}/admin`);

  const parsed = batchSchema.safeParse({
    code: formData.get("code"),
    name: formData.get("name"),
    mode: formData.get("mode"),
    startDate: formData.get("startDate"),
    endDate: formData.get("endDate") ?? "",
    capacity: formData.get("capacity"),
    status: formData.get("status"),
    location: formData.get("location") ?? "",
    language: formData.get("language"),
  });
  if (!parsed.success) redirect(`/${ui}/admin/batches?error=1`);

  const program = await db.program.findFirst({ where: { isActive: true }, orderBy: { createdAt: "asc" } });
  if (!program) redirect(`/${ui}/admin/batches?error=1`);

  const v = parsed.data;
  const start = new Date(v.startDate);
  if (Number.isNaN(start.getTime())) redirect(`/${ui}/admin/batches?error=1`);
  const end = v.endDate ? new Date(v.endDate) : new Date(start.getTime() + 35 * 86_400_000);

  const existing = await db.batch.findUnique({ where: { code: v.code } });
  if (existing) redirect(`/${ui}/admin/batches?error=1`);

  const batch = await db.batch.create({
    data: {
      programId: program.id,
      code: v.code,
      name: v.name,
      mode: v.mode,
      startDate: start,
      endDate: end,
      capacity: v.capacity,
      status: v.status,
      location: v.location || null,
      language: v.language,
    },
  });

  await writeAudit({
    actorId: user.id,
    actorRole: user.role,
    action: "batch.created",
    entityType: "Batch",
    entityId: batch.id,
    after: { code: batch.code, capacity: batch.capacity, status: batch.status },
  });

  revalidatePath(`/${ui}/admin/batches`);
  revalidatePath(`/${ui}/batches`);
  redirect(`/${ui}/admin/batches?saved=1`);
}

export async function updateBatchStatusAction(formData: FormData) {
  const ui = String(formData.get("uiLocale") ?? "en");
  const user = await getCurrentUser();
  if (!user || !["OWNER", "TRAINER"].includes(user.role)) redirect(`/${ui}/admin`);

  const id = String(formData.get("batchId") ?? "");
  const status = String(formData.get("status") ?? "");
  const allowed = ["PLANNED", "OPEN", "FULL", "RUNNING", "COMPLETED", "CANCELLED"];
  if (!id || !allowed.includes(status)) redirect(`/${ui}/admin/batches?error=1`);

  const before = await db.batch.findUnique({ where: { id } });
  if (!before) redirect(`/${ui}/admin/batches?error=1`);

  await db.batch.update({ where: { id }, data: { status: status as typeof before.status } });
  await writeAudit({
    actorId: user.id,
    actorRole: user.role,
    action: "batch.status_changed",
    entityType: "Batch",
    entityId: id,
    before: { status: before.status },
    after: { status },
  });

  revalidatePath(`/${ui}/admin/batches`);
  revalidatePath(`/${ui}/batches`);
  redirect(`/${ui}/admin/batches?saved=1`);
}
