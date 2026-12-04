export type GstSplit = {
  totalPaise: number;
  taxablePaise: number;
  cgstPaise: number;
  sgstPaise: number;
  igstPaise: number;
};

export function splitGstInclusive(totalPaise: number, ratePercent = 18, intraState = true): GstSplit {
  const taxable = Math.round((totalPaise * 100) / (100 + ratePercent));
  const tax = totalPaise - taxable;
  if (intraState) {
    const half = Math.floor(tax / 2);
    return { totalPaise, taxablePaise: taxable, cgstPaise: half, sgstPaise: tax - half, igstPaise: 0 };
  }
  return { totalPaise, taxablePaise: taxable, cgstPaise: 0, sgstPaise: 0, igstPaise: tax };
}
