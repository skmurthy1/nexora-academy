import "dotenv/config";
import fs from "node:fs";
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { hash } from "@node-rs/argon2";
import matter from "gray-matter";

const db = new PrismaClient();

async function main() {
  const ownerEmail = (process.env.OWNER_EMAIL ?? "owner@nexorasoftwares.com").toLowerCase();
  const ownerPassword = process.env.OWNER_PASSWORD ?? "Nexora@2026";
  const ownerName = process.env.OWNER_NAME ?? "Nexora Owner";

  const owner = await db.user.upsert({
    where: { email: ownerEmail },
    update: { role: "OWNER", isActive: true },
    create: {
      email: ownerEmail,
      name: ownerName,
      role: "OWNER",
      passwordHash: await hash(ownerPassword, { algorithm: 2 }),
      emailVerifiedAt: new Date(),
      locale: "en",
    },
  });

  const program = await db.program.upsert({
    where: { slug: "ai-software-builder" },
    update: {},
    create: {
      slug: "ai-software-builder",
      titleEn: "AI Software Builder",
      titleKn: "ಎಐ ಸಾಫ್ಟ್‌ವೇರ್ ಬಿಲ್ಡರ್",
      taglineEn: "Build websites, apps and full-stack products without writing code.",
      taglineKn: "ಕೋಡ್ ಬರೆಯದೆಯೇ ವೆಬ್‌ಸೈಟ್, ಆ್ಯಪ್ ಮತ್ತು ಪೂರ್ಣ ಸ್ಟಾಕ್ ಉತ್ಪನ್ನಗಳನ್ನು ನಿರ್ಮಿಸಿ.",
      pricePaise: 500000,
      supportMonths: 12,
    },
  });

  const existingBatches = await db.batch.count();
  if (existingBatches === 0) {
    const now = new Date();
    const start1 = new Date(now.getFullYear(), now.getMonth() + 1, 5, 10, 0);
    const start2 = new Date(now.getFullYear(), now.getMonth() + 1, 19, 10, 0);
    const start3 = new Date(now.getFullYear(), now.getMonth() + 2, 2, 10, 0);
    const day = 86_400_000;

    await db.batch.createMany({
      data: [
        {
          programId: program.id,
          code: "BLR-OFF-01",
          name: "Bengaluru Offline · Weekend batch",
          mode: "OFFLINE",
          startDate: start1,
          endDate: new Date(start1.getTime() + 35 * day),
          capacity: 30,
          location: "Nexora Lab, Bengaluru",
          language: "en",
          status: "OPEN",
        },
        {
          programId: program.id,
          code: "BLR-OFF-KN-02",
          name: "Bengaluru Offline · Kannada batch",
          mode: "OFFLINE",
          startDate: start2,
          endDate: new Date(start2.getTime() + 35 * day),
          capacity: 30,
          location: "Nexora Lab, Bengaluru",
          language: "kn",
          status: "OPEN",
        },
        {
          programId: program.id,
          code: "ONL-03",
          name: "Online · Live evening batch",
          mode: "ONLINE",
          startDate: start3,
          endDate: new Date(start3.getTime() + 35 * day),
          capacity: 40,
          location: "Online (live)",
          language: "en",
          status: "OPEN",
        },
      ],
    });
  }

  await db.setting.upsert({
    where: { key: "app" },
    update: {},
    create: {
      key: "app",
      value: {
        upiId: "nexorasoftwares@upi",
        payeeName: "Nexora Softwares",
        supportPhone: "+91 90000 00000",
        whatsappUrl: "https://wa.me/919000000000",
        gstin: "29ABCDE1234F1Z5",
        legalName: "Nexora Softwares",
        address: "Nexora Softwares, Bengaluru, Karnataka 560001",
        gstRate: 18,
        pricePaise: 500000,
      },
      updatedById: owner.id,
    },
  });

  const lessonsDir = path.resolve("content/lessons/en");
  const lessonFiles = fs.existsSync(lessonsDir)
    ? fs.readdirSync(lessonsDir).filter((f) => f.endsWith(".md")).sort()
    : [];
  for (const file of lessonFiles) {
    const { data, content } = matter(fs.readFileSync(path.join(lessonsDir, file), "utf8"));
    const slug = file.replace(/^\d+-/, "").replace(/\.md$/, "");
    const lesson = await db.lesson.upsert({
      where: { programId_slug: { programId: program.id, slug } },
      update: { orderIndex: data.order, minutes: data.minutes, isPublished: true },
      create: { programId: program.id, slug, orderIndex: data.order, minutes: data.minutes },
    });
    await db.lessonTranslation.upsert({
      where: { lessonId_locale: { lessonId: lesson.id, locale: "en" } },
      update: {
        title: data.title,
        objective: data.objective ?? "",
        bodyMarkdown: content,
        translationStatus: "published",
      },
      create: {
        lessonId: lesson.id,
        locale: "en",
        title: data.title,
        objective: data.objective ?? "",
        bodyMarkdown: content,
      },
    });
  }

  const lessonCount = await db.lesson.count({ where: { programId: program.id } });
  console.log(
    `Seeded: owner ${owner.email}, program ${program.slug}, batches ${await db.batch.count()}, lessons ${lessonCount}`,
  );
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => db.$disconnect());
