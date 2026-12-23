#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { spawn } from "node:child_process";

const PORT = Number(process.env.AUDIT_PORT || 3099);
const EXTERNAL_BASE = process.env.AUDIT_BASE_URL?.replace(/\/+$/, "");
const BASE_URL = EXTERNAL_BASE || `http://127.0.0.1:${PORT}`;
const ROUTES = ["/", "/about", "/projects", "/qualifications", "/contact"];
const EXPECTED_CANONICAL_HOST = "https://www.alexandrucojescu.com";

const failures = [];
const warnings = [];

function fail(msg) {
  failures.push(msg);
  console.error(`  [FAIL] ${msg}`);
}

function pass(msg) {
  console.log(`  [PASS] ${msg}`);
}

async function waitForServer(url, timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.status < 500) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Timed out waiting for server at ${url}`);
}

function extractAttrValues(html, regex) {
  const results = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    results.push(match[1].replace(/&amp;/g, "&"));
  }
  return results;
}

async function runAudit() {
  let serverProc = null;

  if (!EXTERNAL_BASE) {
    console.log(`Starting Next.js production server on ${BASE_URL}...`);
    serverProc = spawn("npx", ["next", "start", "-p", String(PORT), "-H", "127.0.0.1"], {
      stdio: ["ignore", "pipe", "pipe"],
      env: { ...process.env, VERCEL_ENV: "production" },
    });
    serverProc.stderr.on("data", (chunk) => {
      const text = chunk.toString();
      if (text.toLowerCase().includes("error")) {
        process.stderr.write(text);
      }
    });
    await waitForServer(`${BASE_URL}/`);
  }

  try {
    // 1. Check favicon size on disk
    const icoPath = path.join(process.cwd(), "app", "favicon.ico");
    if (!fs.existsSync(icoPath)) {
      fail("app/favicon.ico does not exist");
    } else {
      const size = fs.statSync(icoPath).size;
      if (size > 20 * 1024) {
        fail(`app/favicon.ico is too large (${size} bytes; expected <= 20KB)`);
      } else {
        pass(`app/favicon.ico is lightweight (${size} bytes)`);
      }
    }

    // 2. Verify real HTTP 404 on unknown route
    const notFoundRes = await fetch(`${BASE_URL}/__prelaunch-nonexistent-route__`);
    const notFoundHtml = await notFoundRes.text();
    if (notFoundRes.status !== 404) {
      fail(`Custom 404 returned status ${notFoundRes.status} instead of 404`);
    } else if (!notFoundHtml.includes("Page not found")) {
      fail("Custom 404 page content did not render");
    } else {
      pass("Custom 404 returns real HTTP 404 status");
    }

    // 3. Verify robots.txt and sitemap.xml
    const robotsRes = await fetch(`${BASE_URL}/robots.txt`);
    const robotsTxt = await robotsRes.text();
    if (robotsRes.status !== 200) {
      fail(`/robots.txt returned HTTP ${robotsRes.status}`);
    } else if (/Disallow:\s*\/\s*$/m.test(robotsTxt)) {
      fail("robots.txt blocks entire site (Disallow: /)");
    } else if (!robotsTxt.includes("sitemap.xml")) {
      fail("robots.txt is missing sitemap reference");
    } else {
      pass("robots.txt allows crawling and references sitemap.xml");
    }

    const sitemapRes = await fetch(`${BASE_URL}/sitemap.xml`);
    const sitemapXml = await sitemapRes.text();
    if (sitemapRes.status !== 200) {
      fail(`/sitemap.xml returned HTTP ${sitemapRes.status}`);
    } else {
      for (const route of ROUTES) {
        const expectedLoc = `${EXPECTED_CANONICAL_HOST}${route === "/" ? "/" : route}`;
        if (!sitemapXml.includes(expectedLoc)) {
          fail(`sitemap.xml missing expected URL ${expectedLoc}`);
        }
      }
      pass("sitemap.xml includes all 5 canonical routes");
    }

    // 4. Verify OG image, icons, and manifest
    for (const assetPath of [
      "/opengraph-image",
      "/favicon.ico",
      "/icon.svg",
      "/apple-icon.png",
      "/manifest.webmanifest",
    ]) {
      const res = await fetch(`${BASE_URL}${assetPath}`);
      if (res.status !== 200) {
        fail(`${assetPath} returned HTTP ${res.status}`);
      } else {
        pass(`${assetPath} returned HTTP 200`);
      }
    }

    // 5. Audit every indexable route: status, security headers, SEO, noindex, internal links & images
    const checkedInternalAssets = new Set();
    const seenTitles = new Map();

    for (const route of ROUTES) {
      const res = await fetch(`${BASE_URL}${route}`);
      if (res.status !== 200) {
        fail(`${route} returned HTTP ${res.status}`);
        continue;
      }

      // Security headers check (once on /)
      if (route === "/") {
        for (const header of [
          "content-security-policy",
          "strict-transport-security",
          "x-content-type-options",
          "x-frame-options",
          "referrer-policy",
          "permissions-policy",
        ]) {
          if (!res.headers.get(header)) {
            fail(`Missing security header: ${header}`);
          }
        }
        pass("All required security headers present");
      }

      // Check leftover noindex headers
      const xRobots = res.headers.get("x-robots-tag") || "";
      if (/noindex/i.test(xRobots)) {
        fail(`${route} has leftover X-Robots-Tag: ${xRobots}`);
      }

      const html = await res.text();

      // Check leftover noindex meta tags
      const robotsMetas = extractAttrValues(
        html,
        /<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)["']/gi
      );
      for (const content of robotsMetas) {
        if (/noindex/i.test(content)) {
          fail(`${route} has leftover meta robots noindex: "${content}"`);
        }
      }

      // Title & description & canonical
      const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
      if (!titleMatch || !titleMatch[1].trim()) {
        fail(`${route} is missing a <title>`);
      } else {
        const title = titleMatch[1].trim();
        if (seenTitles.has(title)) {
          fail(`${route} duplicates title "${title}" from ${seenTitles.get(title)}`);
        }
        seenTitles.set(title, route);
      }

      const descMatch = html.match(
        /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i
      );
      if (!descMatch || descMatch[1].trim().length < 20) {
        fail(`${route} is missing a meaningful meta description`);
      }

      const canonicalMatch = html.match(
        /<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)["']/i
      );
      const expectedCanonical = `${EXPECTED_CANONICAL_HOST}${route === "/" ? "" : route}`;
      const expectedCanonicalSlash = `${EXPECTED_CANONICAL_HOST}${route}`;
      if (
        !canonicalMatch ||
        (canonicalMatch[1] !== expectedCanonical &&
          canonicalMatch[1] !== expectedCanonicalSlash)
      ) {
        fail(
          `${route} canonical mismatch: got "${canonicalMatch?.[1] ?? "none"}", expected "${expectedCanonical}"`
        );
      }

      // Check JSON-LD on home
      if (route === "/") {
        const ldMatch = html.match(
          /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/i
        );
        if (!ldMatch) {
          fail("/ is missing JSON-LD structured data");
        } else {
          const parsed = JSON.parse(ldMatch[1]);
          const types = (parsed["@graph"] || []).map((n) => n["@type"]);
          if (!types.includes("Person") || !types.includes("ProfilePage")) {
            fail(`JSON-LD missing Person/ProfilePage types (got: ${types.join(", ")})`);
          } else {
            pass("JSON-LD contains valid Person and ProfilePage structured data");
          }
        }
      }

      // Collect internal links & images
      const hrefs = extractAttrValues(html, /href=["'](\/[^"'#?]*)["']/g);
      const srcs = extractAttrValues(html, /src=["'](\/[^"']*)["']/g);

      for (const target of [...hrefs, ...srcs]) {
        if (checkedInternalAssets.has(target)) continue;
        checkedInternalAssets.add(target);
        const assetRes = await fetch(`${BASE_URL}${target}`);
        if (assetRes.status !== 200) {
          fail(`Broken internal asset/link on ${route}: ${target} (HTTP ${assetRes.status})`);
        }
      }

      pass(`${route} passed SEO, canonical, noindex, and internal asset checks`);
    }

    // 6. Verify /api/contact endpoint health and validation
    const apiGet = await fetch(`${BASE_URL}/api/contact`);
    if (apiGet.status !== 200) {
      fail(`GET /api/contact returned HTTP ${apiGet.status}`);
    } else {
      pass("GET /api/contact health check passed");
    }

    const apiBadPost = await fetch(`${BASE_URL}/api/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({}),
    });
    if (apiBadPost.status !== 400) {
      fail(`POST /api/contact with invalid payload returned ${apiBadPost.status}, expected 400`);
    } else {
      pass("POST /api/contact rejects invalid payloads with 400");
    }

    console.log(`\nChecked ${checkedInternalAssets.size} unique internal links/assets.`);
    if (warnings.length > 0) {
      console.warn(`Warnings (${warnings.length}):`, warnings);
    }

    if (failures.length > 0) {
      console.error(`\nPre-launch audit FAILED with ${failures.length} issue(s).`);
      process.exitCode = 1;
    } else {
      console.log("\nPre-launch audit PASSED with 0 issues.");
    }
  } finally {
    if (serverProc) {
      serverProc.kill("SIGTERM");
    }
  }
}

runAudit().catch((err) => {
  console.error(err);
  process.exit(1);
});
