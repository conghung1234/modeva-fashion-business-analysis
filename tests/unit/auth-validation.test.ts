import { describe, expect, it } from "vitest";
import { authFieldErrors, emailError, registrationPasswordError, loginPasswordError, normalizeLoginEmail } from "../../src/lib/auth-validation";
import { registrationRequestInput, parseAuthInput } from "../../database/account-input";

describe("customer registration policy and legacy login compatibility", () => {
  const password = "Abcdefghijklmno";
  it.each(["a@gmail.com", "buyer@yahoo.com", "a.b@outlook.com", "123@shop.vn", "A@EXAMPLE.COM"])("accepts the agreed registration email syntax: %s", email => {
    expect(emailError(email)).toBeUndefined();
    const parsed = parseAuthInput(registrationRequestInput, { loginEmail: "  " + email + "  ", password, confirmPassword: password, displayName: "Khách hàng" });
    expect(parsed.loginEmail).toBe(email.trim().toLowerCase()); expect(parsed).not.toHaveProperty("confirmPassword");
  });
  it.each(["", "aexample.com", "a@@example.com", "@example.com", "a@", "a@b", ".a@example.com", "a.@example.com", "a..b@example.com", "a@example..com", "a@.example.com", "a@exam-ple.com", "a+b@example.com", "a_b@example.com", "a%b@example.com", "a-b@example.com", "a b@example.com", "đ@example.com", "a@tên.vn", "a\tb@example.com", "a".repeat(65) + "@example.com", "a@" + "b".repeat(64) + ".com"])("rejects invalid registration email: %s", email => {
    expect(emailError(email)).toBeTypeOf("string");
    expect(registrationRequestInput.safeParse({ loginEmail: email, password, confirmPassword: password, displayName: "Khách" }).success).toBe(false);
  });
  it("enforces the same 15 and 128 boundaries in browser and server checks", () => {
    for (const length of [14, 15, 128, 129]) {
      const candidate = "A".repeat(length);
      expect(registrationPasswordError(candidate) === undefined).toBe(length >= 15 && length <= 128);
      expect(registrationRequestInput.safeParse({ loginEmail: "a@example.com", password: candidate, confirmPassword: candidate, displayName: "Khách" }).success).toBe(length >= 15 && length <= 128);
    }
    expect(registrationPasswordError("A".repeat(15))).toBeUndefined(); // No digit/lowercase requirement.
  });
  it.each(["", "abcdefghijklmnop", "123456789012345", "Abcdefghijklm!1", " Abcdefghijklmno", "Abcdefghijklmno ", "Abcdefghi jklmno", "Abcdefghijklmno\n", "Abcdefghijklmno\t", "Ábcdefghijklmno", "AbcdefghijklmnĐ", "Abcdefghijklmnđ", "Abcdefghijklm🧵", "A\u0301bcdefghijklmno", "Ａbcdefghijklmno", "PasswordPassword"])("rejects forbidden registration password without changing it: %s", candidate => {
    expect(registrationPasswordError(candidate)).toBeTypeOf("string");
    expect(registrationRequestInput.safeParse({ loginEmail: "a@example.com", password: candidate, confirmPassword: candidate, displayName: "Khách" }).success).toBe(false);
  });
  it("requires confirmation, compares exactly, and never includes passwords in errors", () => {
    for (const confirmPassword of [undefined, "", password.toLowerCase(), password + " "]) {
      const input = { loginEmail: "a@example.com", displayName: "Khách", password, confirmPassword };
      try { parseAuthInput(registrationRequestInput, input); expect.fail("confirmation must fail"); }
      catch (error) { expect(error).toMatchObject({ status: 422, fields: [expect.objectContaining({ field: "confirmPassword" })] }); expect(JSON.stringify(error)).not.toContain(password); }
    }
    const empty = authFieldErrors({ loginEmail: "", password: "", confirmPassword: "", displayName: "" }, true);
    expect(empty).toHaveProperty("loginEmail"); expect(Object.keys(empty)[0]).toBe("displayName");
  });
  it("preserves old login email and password forms without applying new registration restrictions", () => {
    expect(normalizeLoginEmail(" Old+tag@EXAMPLE.COM ")).toBe("old+tag@example.com");
    expect(emailError("old+tag@example.com", true)).toBeUndefined();
    for (const oldPassword of ["short", "alllowercasepassword", "  mật khẩu cũ!  ", "🧵".repeat(128)]) {
      expect(loginPasswordError(oldPassword)).toBeUndefined();
      expect(authFieldErrors({ loginEmail: "old+tag@example.com", password: oldPassword }, false)).toEqual({});
    }
  });
});
