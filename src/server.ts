import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";
import express from "express";
import { loadDotEnv, loadEnv } from "./config/env";

function applyMigrations() {
  const cli = path.resolve(process.cwd(), "node_modules/prisma/build/index.js");
  if (!existsSync(cli)) throw new Error("Prisma CLI is not installed, so the database schema cannot be created.");
  return new Promise<void>((resolve, reject) => {
    const child = spawn(process.execPath, [cli, "migrate", "deploy"], { stdio: "inherit" });
    child.on("error", reject);
    child.on("exit", (code) => {
      if (code === 0) resolve();
      else reject(new Error("Prisma migrate deploy failed."));
    });
  });
}

function failure(error: unknown) {
  const message = error instanceof Error ? error.message : "The hospital API could not start.";
  console.error(message.replace(/postgres(?:ql)?:\/\/\S+/gi, "DATABASE_URL"));
  process.exit(1);
}

async function main() {
  loadDotEnv();
  const env = loadEnv();
  const { createApp } = await import("./app");
  const { createInlineQueue, createMailer, createObjectStorage, createPaystack, createRedisQueue } = await import("./providers");
  const mailer = createMailer(env);
  const storage = createObjectStorage();
  const paystack = createPaystack(env);
  const queue = env.REDIS_URL
    ? await createRedisQueue(env.REDIS_URL, async (name, payload) => {
        if (name === "email") await mailer.send({ to: payload.to, subject: payload.subject, text: payload.text });
      })
    : createInlineQueue(async (name, payload) => {
        if (name === "email") await mailer.send({ to: payload.to, subject: payload.subject, text: payload.text });
      });
  const api = createApp(env, mailer, storage, paystack, queue);
  let ready = false;
  const root = express();
  root.use((req, res, next) => {
    if (ready || req.path === "/api/health") return next();
    res.status(503).json({ error: { code: "starting", message: "The hospital API is still starting." } });
  });
  root.use(api);
  const server = createServer(root);
  const { attachCallSocket } = await import("./realtime/calls");
  attachCallSocket(server, env);
  await new Promise<void>((resolve) => {
    server.listen(env.PORT, "0.0.0.0", () => {
      console.log(`OOUTH API listening on 0.0.0.0:${env.PORT}`);
      resolve();
    });
  });
  if (env.NODE_ENV !== "test") await applyMigrations();
  const { connectDatabase, prisma } = await import("./lib/prisma");
  await connectDatabase();
  const { ensurePreviewCatalog } = await import("./bootstrap/ensure-catalog");
  await ensurePreviewCatalog(prisma, env.DEMO_STAFF_PASSWORD);
  const { ensureCorporateCatalog } = await import("./bootstrap/ensure-corporate-catalog");
  await ensureCorporateCatalog(prisma);
  const { ensureHospitalWards } = await import("./bootstrap/ensure-wards");
  await ensureHospitalWards(prisma);
  ready = true;
  console.log("OOUTH API is ready.");
}

main().catch(failure);
