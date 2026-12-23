import { z } from "zod";
import { visit } from "jsonc-parser";
import { emailError, registrationPasswordError, loginPasswordError, normalizeLoginEmail } from "../src/lib/auth-validation";

export class AccountError extends Error {
  constructor(public status: number, public code: string, public fields?: { field: string; code: string; message: string }[], public retryAfter?: number) { super(code); }
}
export function requireCondition(value: unknown, status: number, code: string): asserts value {
  if (!value) throw new AccountError(status, code);
}
export const roles = ["Admin", "Store Manager", "Sales Staff", "Warehouse Staff", "Customer", "Guest"] as const;
export type Role = typeof roles[number];
export const staffRoles = ["Admin", "Store Manager", "Sales Staff", "Warehouse Staff"] as const;
const text = (max: number) => z.string().transform(v => v.normalize("NFC").trim()).pipe(z.string().min(1).max(max));
export const emailInput = z.string().trim().toLowerCase().max(254).regex(/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,63}$/);
// Retained legacy validator for existing internal consumers; registration and
// login intentionally use separate policies below. No password is normalized.
export const passwordInput = z.string().refine(v => [...v].length >= 15 && [...v].length <= 128, "Mật khẩu cần 15–128 ký tự.");
const authString = (check: (value: string) => string | undefined) => z.string().superRefine((value, context) => { const message = check(value); if (message) context.addIssue({ code: "custom", message }); });
export const registrationEmailInput = authString(value => emailError(value)).transform(normalizeLoginEmail);
export const newPasswordInput = authString(registrationPasswordError);
export const contactInput = z.strictObject({ name: text(100), phone: text(30).nullable(), email: emailInput.nullable() });
export const addressInput = z.strictObject({ addressKey: z.string().regex(/^[A-Za-z0-9_-]{3,100}$/), recipient: contactInput, addressText: text(300), isDefault: z.boolean() });
export const addressesInput = z.strictObject({ addresses: z.array(addressInput).max(10).refine(a => new Set(a.map(x => x.addressKey)).size === a.length && a.filter(x => x.isDefault).length <= 1, "Khóa địa chỉ trùng hoặc có nhiều địa chỉ mặc định.") });
export const registerInput = z.strictObject({ loginEmail: registrationEmailInput, password: newPasswordInput, displayName: text(100) });
export const registrationRequestInput = registerInput.extend({ confirmPassword: z.string() }).superRefine((value, context) => {
  if (!value.confirmPassword) context.addIssue({ code: "custom", path: ["confirmPassword"], message: "Vui lòng xác nhận mật khẩu." });
  else if (value.confirmPassword !== value.password) context.addIssue({ code: "custom", path: ["confirmPassword"], message: "Mật khẩu xác nhận không khớp." });
}).transform(value => ({ loginEmail: value.loginEmail, password: value.password, displayName: value.displayName }));
export const loginInput = z.strictObject({ loginEmail: authString(value => emailError(value, true)).transform(normalizeLoginEmail), password: authString(loginPasswordError) });
export const ownProfileInput = z.strictObject({ contact: contactInput });
export const profileInput = ownProfileInput.extend({ reason: text(500) });
export const customerInput = profileInput.extend({ requestId: z.string().regex(/^[0-9a-f]{24}$/) });
export const staffCreateInput = z.strictObject({ loginKey: emailInput, reason: text(500) });
export const staffStateInput = z.strictObject({ state: z.enum(["active", "locked", "retired"]), reason: text(500) });
export const grantsInput = z.strictObject({ grants: z.array(z.strictObject({ role: z.enum(staffRoles), capabilityCodes: z.array(text(100)).min(1).max(86), scopeKeys: z.array(text(120)).min(1).max(50), state: z.enum(["active", "revoked", "pending"]), authorityRef: text(120) })).max(4), reason: text(500) });
export type ContactInput = z.infer<typeof contactInput>;
export type GrantInput = z.infer<typeof grantsInput>["grants"][number];
export function parseAuthInput<T>(schema: z.ZodType<T>, input: unknown): T {
  const parsed = schema.safeParse(input);
  if (!parsed.success) throw new AccountError(422, "VALIDATION_FAILED", parsed.error.issues.slice(0, 50).map(issue => ({ field: issue.path.join("."), code: "INVALID", message: issue.code === "custom" ? issue.message : issue.path[0] === "displayName" ? "Vui lòng nhập họ tên từ 1 đến 100 ký tự." : "Vui lòng nhập thông tin hợp lệ." })));
  return parsed.data;
}
export function parseInput<T>(schema: z.ZodType<T>, input: unknown): T {
  const parsed = schema.safeParse(input);
  if (!parsed.success) throw new AccountError(422, "VALIDATION_FAILED", parsed.error.issues.slice(0, 50).map(i => ({ field: i.path.join("."), code: "INVALID", message: "Kiểm tra định dạng và giới hạn của trường này." })));
  return parsed.data;
}
export function strictJson(source: string): unknown {
  const stack: Set<string>[] = []; let invalid = false;
  visit(source, {
    onObjectBegin: () => { stack.push(new Set()); },
    onObjectProperty: name => { const keys = stack.at(-1)!; if (keys.has(name)) invalid = true; keys.add(name); },
    onObjectEnd: () => { stack.pop(); }, onError: () => { invalid = true; },
  }, { disallowComments: true, allowTrailingComma: false });
  requireCondition(!invalid, 400, "BAD_REQUEST");
  try { return JSON.parse(source); } catch { throw new AccountError(400, "BAD_REQUEST"); }
}
export function versionHeader(value: string | null) {
  requireCondition(value, 428, "PRECONDITION_REQUIRED");
  requireCondition(/^"v[1-9][0-9]{0,18}"$/.test(value) && BigInt(value.slice(2, -1)) <= 9223372036854775807n, 400, "BAD_REQUEST");
  return value.slice(2, -1);
}
