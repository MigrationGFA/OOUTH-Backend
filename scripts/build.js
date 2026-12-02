const { spawnSync } = require("node:child_process");

if (!process.env.DATABASE_URL) {
  process.env.DATABASE_URL = "postgresql://build:build@127.0.0.1:5432/oouth?schema=public";
  console.log("DATABASE_URL is not set. Prisma will generate the client without connecting.");
}

function run(script, args) {
  const result = spawnSync(process.execPath, [script, ...args], { stdio: "inherit", env: process.env });
  if (result.status !== 0) process.exit(result.status ?? 1);
}

run(require.resolve("prisma/build/index.js"), ["generate"]);
run(require.resolve("typescript/bin/tsc"), ["-p", "tsconfig.json"]);
