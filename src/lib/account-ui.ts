export const roleLabels: Record<string, string> = { Admin: "Quản trị kỹ thuật", "Store Manager": "Quản lý cửa hàng", "Sales Staff": "Nhân viên bán hàng", "Warehouse Staff": "Nhân viên kho", Customer: "Khách hàng", Guest: "Khách vãng lai" };
export type Contact = { name: string; phone: string | null; email: string | null };
export type Address = { addressKey: string; recipient: Contact; addressText: string; isDefault: boolean };
export type Profile = { id: string; version: string; contact: Contact & { verificationState: string }; identityState: string; addresses: Address[] };
export type Staff = { id: string; version: string; loginKey: string; state: "active" | "locked" | "retired"; roles: string[]; authVersion: string; identityEvidencePresent: boolean; credentialReady: boolean };
export type CustomerWork = Omit<Profile, "addresses">;
export type Operation = { id: string; version: string; kind: string; state: string; resultType: string | null; resultId: string | null; nextAction: string };
export type MatrixRow = { action: string; grants: Record<string, string>; condition: string };
