import EmbeddedPostgres from "embedded-postgres";
import { existsSync, mkdirSync } from "node:fs";
import path from "node:path";

const dataDir = path.resolve(".pgdata");
const stop = process.argv.includes("--stop");

if (stop) {
  const bin = path.resolve("node_modules/@embedded-postgres/windows-x64/native/bin/pg_ctl.exe");
  if (!existsSync(bin)) {
    console.error("pg_ctl not found. Stop the `npm run db` terminal with Ctrl+C instead.");
    process.exit(1);
  }
  const { spawnSync } = await import("node:child_process");
  const r = spawnSync(bin, ["-D", dataDir, "-m", "fast", "stop"], { stdio: "inherit" });
  process.exit(r.status ?? 0);
}

mkdirSync(dataDir, { recursive: true });

const pg = new EmbeddedPostgres({
  databaseDir: dataDir,
  user: "nexora",
  password: "nexora",
  port: 55432,
  persistent: true,
  initdbFlags: ["--encoding=UTF8", "--locale=C"],
});

const alreadyInstalled = existsSync(path.join(dataDir, "PG_VERSION"));

try {
  if (!alreadyInstalled) {
    console.log("Initialising embedded Postgres in .pgdata (first run only)...");
    await pg.initialise();
  }
  await pg.start();
  try {
    await pg.createDatabase("nexora_academy");
  } catch {
    // database already exists
  }
  console.log("Postgres ready at postgresql://nexora:nexora@localhost:55432/nexora_academy");
  console.log("Press Ctrl+C to stop.");

  const shutdown = async () => {
    console.log("\nStopping Postgres...");
    try {
      await pg.stop();
    } catch {}
    process.exit(0);
  };
  process.on("SIGINT", shutdown);
  process.on("SIGTERM", shutdown);

  // Keep the process alive; embedded-postgres runs as a child process.
  setInterval(() => {}, 1 << 30);
} catch (err) {
  console.error("Failed to start embedded Postgres:", err);
  process.exit(1);
}
