import fs from "node:fs";
import { randomBytes } from "node:crypto";
import * as argon2 from "argon2";
import { Long } from "mongodb";
import { loadLocalEnvironment, assertLocalDemoSetup } from "./environment";
import { createDatabaseClient } from "./client";
import { parseInput, emailInput, requireCondition } from "./account-input";
import { record, fence, audit } from "./account-policy";

loadLocalEnvironment(); const env = assertLocalDemoSetup();
const email = parseInput(emailInput, process.argv.find(v => v.startsWith("--email="))?.slice(8));
const person = process.argv.find(v => v.startsWith("--person="))?.slice(9);
requireCondition(email.endsWith("@modeva.test") && person && /^SIM-PERSON:[a-z0-9_-]{3,60}$/.test(person), 422, "VALIDATION_FAILED");
const client = createDatabaseClient(env.uri);
try {
  await client.connect(); const db = client.db(env.name);
  const user = await db.collection("users").findOne({ loginKey: email, sourceRef: "SIM-P09-02:staff", state: "locked", authHandle: null });
  requireCondition(user, 409, "STATE_CONFLICT");
  fs.mkdirSync(".credentials", { recursive: true });
  const file = `.credentials/staff-${user._id.toHexString()}.local.json`;
  if (!fs.existsSync(file)) fs.writeFileSync(file, JSON.stringify({ evidenceType: "simulated", email, personKey: person, password: randomBytes(24).toString("base64url") }, null, 2), { mode: 0o600, flag: "wx" });
  const credential = JSON.parse(fs.readFileSync(file, "utf8"));
  requireCondition(credential.email === email && credential.personKey === person, 409, "STATE_CONFLICT");
  const verifier = await argon2.hash(credential.password);
  await client.withSession(s => s.withTransaction(async () => {
    await fence(db, s);
    const result = await db.collection("users").updateOne({ _id: user._id, state: "locked", authHandle: null, version: user.version }, { $set: { authHandle: verifier, personKey: person, identityEvidenceRef: "SIM-P09-02:operator-declared-fictional-person" }, $inc: { authVersion: Long.ONE, version: Long.ONE } }, { session: s });
    requireCondition(result.modifiedCount === 1, 409, "STATE_CONFLICT");
    await audit(db, "auth.local_simulated_provision", "user", user._id.toHexString(), null, s, null, "applied", { reason: "Local fictional identity only; does not prove independent real persons", changes: [{ fieldPath: "identityEvidenceRef", beforeText: null, afterText: record("SIM").sourceRef }] });
  }));
  console.log(JSON.stringify({ status: "credential_ready_still_locked", credentialsFile: file, evidenceType: "simulated" }));
} catch { console.error("PROVISION_FAILED_NO_RESET: target must be a locked unprovisioned local demo staff account."); process.exitCode = 1; }
finally { await client.close(); }
