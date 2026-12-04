import { describe, expect, it } from "vitest";
import { splitGstInclusive } from "@/lib/money";

describe("splitGstInclusive", () => {
  it("splits ₹5,000 at 18% into taxable + CGST + SGST with no rounding loss", () => {
    const gst = splitGstInclusive(500_000, 18, true);
    expect(gst.taxablePaise + gst.cgstPaise + gst.sgstPaise).toBe(500_000);
    expect(gst.taxablePaise).toBe(423_729);
    expect(gst.cgstPaise).toBe(38_135);
    expect(gst.sgstPaise).toBe(38_136);
    expect(gst.igstPaise).toBe(0);
  });

  it("puts the full tax in IGST for inter-state supply", () => {
    const gst = splitGstInclusive(500_000, 18, false);
    expect(gst.cgstPaise).toBe(0);
    expect(gst.sgstPaise).toBe(0);
    expect(gst.igstPaise).toBe(76_271);
    expect(gst.taxablePaise + gst.igstPaise).toBe(500_000);
  });

  it("keeps CGST + SGST equal to the tax for odd paise amounts", () => {
    for (const total of [1, 99, 1_234, 99_999]) {
      const gst = splitGstInclusive(total, 18, true);
      expect(gst.cgstPaise + gst.sgstPaise).toBe(total - gst.taxablePaise);
      expect(gst.cgstPaise + gst.sgstPaise + gst.taxablePaise).toBe(total);
      expect(Math.abs(gst.cgstPaise - gst.sgstPaise)).toBeLessThanOrEqual(1);
    }
  });

  it("handles a 0% rate", () => {
    const gst = splitGstInclusive(123_456, 0, true);
    expect(gst.taxablePaise).toBe(123_456);
    expect(gst.cgstPaise + gst.sgstPaise).toBe(0);
  });
});
