// Local loopback-only replica set; never resets an existing set.
try { rs.status(); }
catch (error) {
  if (error.code !== 94) throw error;
  rs.initiate({ _id: "rs0", members: [{ _id: 0, host: "localhost:27018" }] });
}
if (rs.conf()._id !== "rs0") throw new Error("Unexpected replica set; setup stopped.");
for (let attempt = 0; attempt < 60; attempt++) {
  if (db.adminCommand({ hello: 1 }).isWritablePrimary) { print("MODEVA local replica set rs0 ready."); quit(0); }
  sleep(1000);
}
throw new Error("Replica set did not become writable.");
