#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const SOURCE_DIRS = ["app", "components", "lib", "constants"];
const SERVER_ONLY_ENV_KEYS = ["RESEND_API_KEY", "CONTACT_SMOKE_TEST_SECRET"];
const errors = [];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith(".") && entry.name !== ".next") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walk(full));
    } else {
      results.push(full);
    }
  }
  return results;
}

function isClientModule(content) {
  const firstLines = content.split("\n").slice(0, 5).join("\n");
  return /["']use client["']/.test(firstLines);
}

// 1. Verify server-only boundary on contact-email module
const contactEmailPath = path.join(ROOT, "lib", "contact-email.ts");
if (!fs.existsSync(contactEmailPath)) {
  errors.push("Missing lib/contact-email.ts");
} else {
  const content = fs.readFileSync(contactEmailPath, "utf8");
  if (!/import\s+["']server-only["']/.test(content)) {
    errors.push('lib/contact-email.ts must import "server-only"');
  }
}

// 2. Scan source files
const sourceFiles = SOURCE_DIRS.flatMap((dir) => walk(path.join(ROOT, dir))).filter(
  (file) => /\.(ts|tsx|js|jsx|mjs|cjs)$/.test(file)
);
sourceFiles.push(path.join(ROOT, "next.config.ts"));
if (fs.existsSync(path.join(ROOT, ".env.example"))) {
  sourceFiles.push(path.join(ROOT, ".env.example"));
}

for (const file of sourceFiles) {
  if (!fs.existsSync(file)) continue;
  const rel = path.relative(ROOT, file);
  const content = fs.readFileSync(file, "utf8");

  for (const secret of SERVER_ONLY_ENV_KEYS) {
    if (content.includes(`NEXT_PUBLIC_${secret}`)) {
      errors.push(`${rel}: forbidden NEXT_PUBLIC_${secret} exposure`);
    }
  }

  if (isClientModule(content)) {
    for (const secret of SERVER_ONLY_ENV_KEYS) {
      if (content.includes(secret)) {
        errors.push(`${rel}: server secret ${secret} referenced in a "use client" module`);
      }
    }
    if (/from\s+["']resend["']|require\(["']resend["']\)/.test(content)) {
      errors.push(`${rel}: resend SDK imported in a "use client" module`);
    }
  }
}

// 3. Scan built client static bundles (.next/static) if present
const staticDir = path.join(ROOT, ".next", "static");
if (fs.existsSync(staticDir)) {
  const chunks = walk(staticDir).filter((file) => /\.(js|mjs|css)$/.test(file));
  const actualKey = process.env.RESEND_API_KEY?.trim();

  for (const chunk of chunks) {
    const rel = path.relative(ROOT, chunk);
    const content = fs.readFileSync(chunk, "utf8");

    for (const secret of SERVER_ONLY_ENV_KEYS) {
      if (content.includes(secret)) {
        errors.push(`${rel}: server secret name "${secret}" leaked into client bundle`);
      }
    }
    if (actualKey && actualKey.length >= 8 && content.includes(actualKey)) {
      errors.push(`${rel}: RESEND_API_KEY value leaked into client bundle!`);
    }
  }
  console.log(`Scanned ${chunks.length} client bundle file(s) in .next/static.`);
} else {
  console.warn("Note: .next/static not found; run `npm run build` before `npm run check:secrets` for full bundle scan.");
}

if (errors.length > 0) {
  console.error("Server-only secret check FAILED:");
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(`Secret boundary check passed across ${sourceFiles.length} source file(s).`);
