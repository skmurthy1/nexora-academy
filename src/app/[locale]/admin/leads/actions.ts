"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";
import { requireStaff } from "@/lib/auth/guards";
import { writeAudit } from "@/lib/audit";

const leadUpdateSchema = z.object({
  status: z.enum(["NEW", "CONTACTED", "QUALIFIED", "CONVERTED", "LOST"]),
  notes: z.string().trim().max(1000).optional().or(z.literal("")),
});

export async function updateLeadAction(formData: FormData) {
  const locale = String(formData.get("uiLocale") ?? "en");
  const actor = await requireStaff(locale);
  if (actor.role !== "OWNER" && actor.role !== "COUNSELLOR") redirect(`/${locale}/admin`);

  const leadId = String(formData.get("leadId") ?? "");
  const parsed = leadUpdateSchema.safeParse({
    status: formData.get("status"),
    notes: formData.get("notes") ?? "",
  });
  if (!parsed.success || !leadId) redirect(`/${locale}/admin/leads?error=1`);

  const lead = await db.lead.findUnique({ where: { id: leadId } });
  if (!lead) redirect(`/${locale}/admin/leads?error=1`);

  const notes = parsed.data.notes || null;
  await db.lead.update({ where: { id: lead.id }, data: { status: parsed.data.status, notes } });
  await writeAudit({
    actorId: actor.id,
    actorRole: actor.role,
    action: "lead.updated",
    entityType: "Lead",
    entityId: lead.id,
    before: { status: lead.status, notes: lead.notes },
    after: { status: parsed.data.status, notes },
  });

  revalidatePath(`/${locale}/admin/leads`);
  revalidatePath(`/${locale}/admin`);
  redirect(`/${locale}/admin/leads?saved=1`);
}
