import { describe, expect, it } from "vitest";
import { strictJson, parseInput, registerInput, loginInput, addressesInput, versionHeader, passwordInput } from "../../database/account-input";
import { authConfiguration } from "../../database/account-auth";
import { defaultGrant, eligible, validateGrants } from "../../database/account-policy";

describe("account input and six-role boundaries", () => {
  it("normalizes email and name but keeps password whitespace/codepoints", () => {
    const result = parseInput(registerInput, { loginEmail: "  A@EXAMPLE.TEST ", displayName: "  Tên mô phỏng  ", password: "Abcdefghijklmno" });
    expect(result.loginEmail).toBe("a@example.test"); expect(result.displayName).toBe("Tên mô phỏng"); expect(result.password).toBe("Abcdefghijklmno");
    expect(parseInput(loginInput, { loginEmail: "  Old+tag@EXAMPLE.TEST ", password: "  mật khẩu mô phỏng  " })).toEqual({ loginEmail: "old+tag@example.test", password: "  mật khẩu mô phỏng  " });
    expect(passwordInput.safeParse("🧵".repeat(14)).success).toBe(false); expect(passwordInput.safeParse("🧵".repeat(15)).success).toBe(true);
  });
  it("rejects mass-assignment staff role and password examples", () => {
    expect(() => parseInput(registerInput, { loginEmail: "a@example.test", displayName: "A", password: "modevamodevamodeva", role: "Admin" })).toThrow();
    expect(() => parseInput(registerInput, { loginEmail: "a@example.test", displayName: "A", password: "123456789012345" })).toThrow();
  });
  it.each(['{"contact":{},"contact":{}}', '{"x":{"a":1,"a":2}}', '{"a":1,"\\u0061":2}', '{"a":1,}', '{/*comment*/"a":1}'])('rejects ambiguous JSON %s', json => { expect(() => strictJson(json)).toThrow("BAD_REQUEST"); });
  it("accepts a repeated key in different objects only", () => { expect(strictJson('{"rows":[{"a":1},{"a":2}]}')).toEqual({ rows: [{ a: 1 }, { a: 2 }] }); });
  it("requires unique address keys and at most one default", () => {
    const a = { addressKey: "home", recipient: { name: "Mô phỏng", phone: null, email: null }, addressText: "Địa chỉ mô phỏng", isDefault: true };
    expect(() => parseInput(addressesInput, { addresses: [a, { ...a, addressKey: "work" }] })).toThrow();
    expect(() => parseInput(addressesInput, { addresses: [a, { ...a, isDefault: false }] })).toThrow();
  });
  it("validates version syntax and BSON Int64 bounds", () => {
    expect(() => versionHeader(null)).toThrow("PRECONDITION_REQUIRED"); expect(() => versionHeader('"v9223372036854775808"')).toThrow(); expect(versionHeader('"v2"')).toBe("2");
  });
  it("keeps Admin technical and Guest without an account grant", () => {
    expect(defaultGrant("Admin").capabilityCodes).toContain("role.manage_grant"); expect(defaultGrant("Admin").capabilityCodes).not.toContain("profile.read_scope");
    expect(eligible("Guest", "role.manage_grant")).toBe(false); expect(eligible("Warehouse Staff", "staff.manage_identity")).toBe(false);
  });
  it("denies empty/wildcard scope and capabilities forbidden for the role", () => {
    const base = defaultGrant("Sales Staff"); expect(() => validateGrants([{ ...base, scopeKeys: [] }])).toThrow();
    expect(() => validateGrants([{ ...base, capabilityCodes: ["role.manage_grant"] }])).toThrow();
    expect(() => validateGrants([{ ...base, scopeKeys: ["*"] }])).toThrow();
  });
  it("uses local/prod cookie names and refuses missing secrets or nonlocal HTTP", () => {
    const env = { APP_ORIGIN: "http://127.0.0.1:3000", MODEVA_ALLOW_DEMO_SETUP: "true", SESSION_PASSWORD: "s".repeat(48) };
    expect(authConfiguration(env).cookieName).toBe("modeva_session_dev");
    expect(authConfiguration({ ...env, APP_ORIGIN: "https://modeva.example" })).toMatchObject({ secure: true, cookieName: "__Host-modeva_session" });
    expect(() => authConfiguration({ ...env, SESSION_PASSWORD: "" })).toThrow(); expect(() => authConfiguration({ ...env, APP_ORIGIN: "http://modeva.example" })).toThrow();
  });
  it("uses only configured origins, rejects the old placeholder and keeps hosted cookies secure", () => {
    const env = { SESSION_PASSWORD: "s".repeat(48), APP_ORIGIN: "https://modeva-demo.onrender.com" };
    expect(authConfiguration(env)).toMatchObject({ origin: env.APP_ORIGIN, secure: true, cookieName: "__Host-modeva_session" });
    for (const APP_ORIGIN of ["https://modeva.invalid", "https://sub.modeva.invalid", "https://modeva-demo.onrender.com/", "https://modeva-demo.onrender.com/path", "https://user:pass@modeva-demo.onrender.com", "https://modeva-demo.onrender.com?x=1"]) expect(() => authConfiguration({ ...env, APP_ORIGIN })).toThrow();
  });
});
