import type { ApplicationStatus, PaymentStatus } from "@prisma/client";

export const paymentTransitions: Record<PaymentStatus, PaymentStatus[]> = {
  PENDING_PAYMENT: ["PROOF_SUBMITTED"],
  PROOF_SUBMITTED: ["VERIFIED", "REJECTED"],
  REJECTED: ["PROOF_SUBMITTED"],
  VERIFIED: ["REFUNDED"],
  REFUNDED: [],
};

export const applicationTransitions: Record<ApplicationStatus, ApplicationStatus[]> = {
  AWAITING_PAYMENT: ["PROOF_SUBMITTED", "CANCELLED"],
  PROOF_SUBMITTED: ["ACTIVE", "REJECTED", "WAITLISTED"],
  ACTIVE: ["REFUNDED", "CANCELLED"],
  WAITLISTED: ["ACTIVE", "CANCELLED"],
  REJECTED: ["AWAITING_PAYMENT", "CANCELLED"],
  CANCELLED: [],
  REFUNDED: [],
};

export function canTransitionPayment(from: PaymentStatus, to: PaymentStatus) {
  return paymentTransitions[from]?.includes(to) ?? false;
}

export function canTransitionApplication(from: ApplicationStatus, to: ApplicationStatus) {
  return applicationTransitions[from]?.includes(to) ?? false;
}
