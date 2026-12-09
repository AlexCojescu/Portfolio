import { checkRateLimit } from "@vercel/firewall";
import { siteUrl } from "@/lib/site";
import { handleContactRequest } from "@/lib/contact";

export const runtime = "nodejs";
export const maxDuration = 15;

export async function POST(request: Request) {
  return handleContactRequest(request, {
    env: process.env,
    allowedSiteUrl: siteUrl,
    checkRateLimit,
    fetchImpl: fetch,
  });
}
