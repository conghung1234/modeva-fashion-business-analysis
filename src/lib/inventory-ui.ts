export type InventoryLine = { lineId: string; skuId: string; qAtCount: number | null; countedQty: number | null; comparisonVersion: string | null; deltaQ: number | null };
export type InventoryDocument = { id: string; version: string; kind: "count" | "adjustment"; reference: string; state: string; lines: InventoryLine[]; approvalDecision: string; appliedOperationId: string | null };
