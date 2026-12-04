import { db } from "@/lib/db";
import type { Prisma } from "@prisma/client";

export type AppSettings = {
  upiId: string;
  payeeName: string;
  supportPhone: string;
  whatsappUrl: string;
  gstin: string;
  legalName: string;
  address: string;
  gstRate: number;
  pricePaise: number;
  bankAccountName: string;
  bankName: string;
  bankBranch: string;
  bankAccountNumber: string;
  bankIfsc: string;
};

export const defaultSettings: AppSettings = {
  upiId: "nexorasoftwares@upi",
  payeeName: "Nexora Softwares",
  supportPhone: "+91 90000 00000",
  whatsappUrl: "https://wa.me/919000000000",
  gstin: "29ABCDE1234F1Z5",
  legalName: "Nexora Softwares",
  address: "Nexora Softwares, Bangalore, Karnataka 560001",
  gstRate: 18,
  pricePaise: 500000,
  bankAccountName: "Nexora Softwares",
  bankName: "Kotak Mahindra Bank",
  bankBranch: "Malleshwaram, Bengaluru 560055",
  bankAccountNumber: "8250516456",
  bankIfsc: "KKBK0000418",
};

export const SETTINGS_KEY = "app";

export async function getAppSettings(): Promise<AppSettings> {
  const row = await db.setting.findUnique({ where: { key: SETTINGS_KEY } });
  const stored = (row?.value ?? {}) as Partial<AppSettings>;
  return {
    ...defaultSettings,
    ...stored,
    upiId: process.env.UPI_ID || stored.upiId || defaultSettings.upiId,
    payeeName: process.env.UPI_PAYEE_NAME || stored.payeeName || defaultSettings.payeeName,
    supportPhone: process.env.SUPPORT_PHONE || stored.supportPhone || defaultSettings.supportPhone,
    whatsappUrl: process.env.WHATSAPP_URL || stored.whatsappUrl || defaultSettings.whatsappUrl,
  };
}

export async function saveAppSettings(patch: Partial<AppSettings>, updatedById: string) {
  const current = await getAppSettings();
  const next = { ...current, ...patch } satisfies AppSettings;
  await db.setting.upsert({
    where: { key: SETTINGS_KEY },
    create: { key: SETTINGS_KEY, value: next as unknown as Prisma.InputJsonValue, updatedById },
    update: { value: next as unknown as Prisma.InputJsonValue, updatedById },
  });
  return next;
}
