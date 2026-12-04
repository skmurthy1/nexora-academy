import QRCode from "qrcode";

export function buildUpiUri(params: {
  upiId: string;
  payeeName: string;
  amountPaise: number;
  reference: string;
}) {
  const amount = (params.amountPaise / 100).toFixed(2);
  const query = new URLSearchParams({
    pa: params.upiId,
    pn: params.payeeName,
    am: amount,
    cu: "INR",
    tn: params.reference,
  });
  return `upi://pay?${query.toString()}`;
}

export async function upiQrDataUrl(uri: string) {
  return QRCode.toDataURL(uri, { margin: 1, width: 320, errorCorrectionLevel: "M" });
}

export async function qrPngBuffer(text: string, width = 240) {
  return QRCode.toBuffer(text, { margin: 1, width, errorCorrectionLevel: "M" });
}
