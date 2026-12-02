import { PrismaClient } from "@prisma/client";

function databaseUrl() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is required. The API does not connect with PGHOST, PGUSER, PGPORT, or PGDATABASE.");
  }
  return withAzureSsl(url);
}

function withAzureSsl(url: string) {
  try {
    const parsed = new URL(url);
    if (!parsed.hostname.endsWith(".postgres.database.azure.com")) return url;
    if (!parsed.searchParams.has("sslmode")) parsed.searchParams.set("sslmode", "require");
    return parsed.toString();
  } catch {
    return url;
  }
}

export function databaseTarget(url = databaseUrl()) {
  const parsed = new URL(url);
  const name = parsed.pathname.replace(/^\//, "") || "(default)";
  return `${parsed.hostname}:${parsed.port || "5432"}/${name}`;
}

export const prisma = new PrismaClient({
  datasources: {
    db: { url: databaseUrl() },
  },
});

export async function connectDatabase() {
  const target = databaseTarget();
  let code = "";
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    try {
      await prisma.$connect();
      console.log(`Database connected using DATABASE_URL at ${target}`);
      return;
    } catch (error) {
      code = error && typeof error === "object" && "code" in error && typeof error.code === "string" ? error.code : "";
      console.error(`Database connection failed using DATABASE_URL at ${target} (attempt ${attempt} of 5)`);
      if (attempt < 5) await new Promise((resolve) => setTimeout(resolve, 3000));
    }
  }
  throw new Error(`The database could not be reached${code ? ` (${code})` : ""}.`);
}
