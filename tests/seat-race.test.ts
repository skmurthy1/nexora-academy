import "dotenv/config";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { PrismaClient } from "@prisma/client";

// Integration test against the local database. Run with:
//   RUN_DB_TESTS=1 npm test tests/seat-race.test.ts
const runDb = process.env.RUN_DB_TESTS === "1";
const suite = runDb ? describe : describe.skip;

const db = new PrismaClient();
const stamp = `t${Date.now().toString(36)}`;
let programId = "";
let batchId = "";

suite("seat allocation under concurrency", () => {
  beforeAll(async () => {
    const program = await db.program.create({
      data: { slug: `race-${stamp}`, titleEn: "Race test", titleKn: "Race test", pricePaise: 500_000 },
    });
    programId = program.id;
    const batch = await db.batch.create({
      data: {
        programId,
        code: `RACE-${stamp}`,
        name: "Race test batch",
        mode: "ONLINE",
        startDate: new Date("2027-01-05T10:00:00Z"),
        capacity: 3,
        status: "OPEN",
      },
    });
    batchId = batch.id;
  });

  afterAll(async () => {
    if (batchId) await db.batch.delete({ where: { id: batchId } });
    if (programId) await db.program.delete({ where: { id: programId } });
    await db.$disconnect();
  });

  it("never oversells a batch when claims run in parallel", async () => {
    // Same statement as src/lib/payments/activation.ts
    const claim = () =>
      db.$queryRaw<{ id: string }[]>`
        UPDATE "Batch"
        SET "seatsBooked" = "seatsBooked" + 1
        WHERE id = ${batchId}
          AND status IN ('OPEN', 'PLANNED', 'RUNNING')
          AND "seatsBooked" < capacity
        RETURNING id`;

    const results = await Promise.all(Array.from({ length: 6 }, claim));
    const winners = results.filter((rows) => rows.length === 1).length;
    const losers = results.filter((rows) => rows.length === 0).length;

    expect(winners).toBe(3);
    expect(losers).toBe(3);

    const batch = await db.batch.findUniqueOrThrow({ where: { id: batchId } });
    expect(batch.seatsBooked).toBe(3);

    await db.$executeRaw`
      UPDATE "Batch" SET status = 'FULL'
      WHERE id = ${batchId} AND "seatsBooked" >= capacity AND status IN ('OPEN', 'PLANNED')`;
    const full = await db.batch.findUniqueOrThrow({ where: { id: batchId } });
    expect(full.status).toBe("FULL");
  });

  it("rejects further claims once FULL", async () => {
    const rows = await db.$queryRaw<{ id: string }[]>`
      UPDATE "Batch"
      SET "seatsBooked" = "seatsBooked" + 1
      WHERE id = ${batchId}
        AND status IN ('OPEN', 'PLANNED', 'RUNNING')
        AND "seatsBooked" < capacity
      RETURNING id`;
    expect(rows).toHaveLength(0);
  });
});
