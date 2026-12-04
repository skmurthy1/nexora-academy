import { db } from "@/lib/db";
import type { Prisma } from "@prisma/client";

export async function writeAudit(input: {
  actorId?: string | null;
  actorRole?: string | null;
  action: string;
  entityType: string;
  entityId: string;
  before?: unknown;
  after?: unknown;
  ip?: string | null;
  userAgent?: string | null;
}) {
  await db.auditLog.create({
    data: {
      actorId: input.actorId ?? undefined,
      actorRole: input.actorRole ?? undefined,
      action: input.action,
      entityType: input.entityType,
      entityId: input.entityId,
      before: input.before === undefined ? undefined : (input.before as Prisma.InputJsonValue),
      after: input.after === undefined ? undefined : (input.after as Prisma.InputJsonValue),
      ip: input.ip ?? undefined,
      userAgent: input.userAgent ?? undefined,
    },
  });
}
