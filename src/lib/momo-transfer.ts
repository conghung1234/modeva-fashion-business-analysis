// Store-owner image, copied byte-for-byte from D:\web\anh1.jpg. Never derive a wallet from contact details.
export const momoTransfer = {
  image: "/payments/momo-owner.jpg",
  sha256: "96073f12cab5833aa0dbb2e82e3a89f5f80ef50a85b85e90dea19a14bab3f2da",
  recipient: "NGUYEN NGO CONG HUNG",
  notice: "Chuyển khoản cần được cửa hàng xác nhận",
} as const;
export function momoMemo(orderCode: string) { return `MODEVA ${orderCode}`; }
export type MomoReport = { id: string; state: "needs_review"; reportedAt: string; amountVnd: string; memo: string; evidenceType: "simulated"; receiptConfirmed: false };
export type MomoPanel = { orderId: string; version: string; orderCode: string; amountVnd: string; memo: string; canReport: boolean; report: MomoReport | null; evidenceType: "simulated" };
