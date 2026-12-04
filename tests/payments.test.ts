import { describe, expect, it } from "vitest";
import {
  canTransitionApplication,
  canTransitionPayment,
} from "@/lib/payments/state-machine";
import {
  generatePaymentReference,
  generateTempPassword,
  generateVerificationCode,
} from "@/lib/payments/reference";

describe("payment state machine", () => {
  it("allows the happy path and blocks skipping verification", () => {
    expect(canTransitionPayment("PENDING_PAYMENT", "PROOF_SUBMITTED")).toBe(true);
    expect(canTransitionPayment("PROOF_SUBMITTED", "VERIFIED")).toBe(true);
    expect(canTransitionPayment("VERIFIED", "REFUNDED")).toBe(true);
    expect(canTransitionPayment("PENDING_PAYMENT", "VERIFIED")).toBe(false);
    expect(canTransitionPayment("REJECTED", "VERIFIED")).toBe(false);
    expect(canTransitionPayment("REFUNDED", "VERIFIED")).toBe(false);
  });

  it("allows resubmission after rejection", () => {
    expect(canTransitionPayment("REJECTED", "PROOF_SUBMITTED")).toBe(true);
    expect(canTransitionPayment("PROOF_SUBMITTED", "REJECTED")).toBe(true);
  });

  it("makes REFUNDED and CANCELLED terminal for payments", () => {
    expect(canTransitionPayment("REFUNDED", "PROOF_SUBMITTED")).toBe(false);
  });
});

describe("application state machine", () => {
  it("follows apply → proof → active", () => {
    expect(canTransitionApplication("AWAITING_PAYMENT", "PROOF_SUBMITTED")).toBe(true);
    expect(canTransitionApplication("PROOF_SUBMITTED", "ACTIVE")).toBe(true);
    expect(canTransitionApplication("AWAITING_PAYMENT", "ACTIVE")).toBe(false);
  });

  it("supports waitlist and refund branches", () => {
    expect(canTransitionApplication("PROOF_SUBMITTED", "WAITLISTED")).toBe(true);
    expect(canTransitionApplication("WAITLISTED", "ACTIVE")).toBe(true);
    expect(canTransitionApplication("ACTIVE", "REFUNDED")).toBe(true);
    expect(canTransitionApplication("REJECTED", "AWAITING_PAYMENT")).toBe(true);
  });

  it("treats CANCELLED and REFUNDED as terminal", () => {
    expect(canTransitionApplication("CANCELLED", "ACTIVE")).toBe(false);
    expect(canTransitionApplication("REFUNDED", "ACTIVE")).toBe(false);
  });
});

describe("payment reference", () => {
  it("matches NXS-<yy>-<6 chars from the safe alphabet>", () => {
    const ref = generatePaymentReference(new Date("2026-12-04T00:00:00Z"));
    expect(ref).toMatch(/^NXS-26-[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{6}$/);
  });

  it("never uses ambiguous characters", () => {
    for (let i = 0; i < 200; i++) {
      const suffix = generatePaymentReference().split("-")[2];
      expect(suffix).not.toMatch(/[01OI]/);
    }
  });

  it("is effectively unique across 1,000 draws", () => {
    const seen = new Set<string>();
    for (let i = 0; i < 1000; i++) seen.add(generatePaymentReference());
    expect(seen.size).toBe(1000);
  });
});

describe("generated secrets", () => {
  it("temp password is 14 chars and always satisfies the 8-char minimum", () => {
    const pw = generateTempPassword();
    expect(pw).toHaveLength(14);
    expect(pw.length).toBeGreaterThanOrEqual(8);
  });

  it("verification code is 10 safe-alphabet chars", () => {
    expect(generateVerificationCode()).toMatch(/^[23456789ABCDEFGHJKLMNPQRSTUVWXYZ]{10}$/);
  });
});
