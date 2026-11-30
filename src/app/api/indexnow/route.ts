import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import {
  getAllIndexableUrls,
  getIndexNowConfig,
  submitUrlsToIndexNow,
} from "@/lib/seo/indexnow";

export const dynamic = "force-dynamic";

function isAuthorized(request: Request): boolean {
  const expectedSecret = process.env.INDEXNOW_ADMIN_SECRET?.trim();
  if (!expectedSecret) return false;

  const authHeader = request.headers.get("authorization") || "";
  const token = authHeader.startsWith("Bearer ")
    ? authHeader.slice(7).trim()
    : "";

  if (!token) return false;

  const expectedBuf = Buffer.from(expectedSecret, "utf8");
  const actualBuf = Buffer.from(token, "utf8");
  if (expectedBuf.length !== actualBuf.length) return false;

  return timingSafeEqual(expectedBuf, actualBuf);
}

export async function GET() {
  const config = getIndexNowConfig();
  const urls = getAllIndexableUrls();

  return NextResponse.json(
    {
      configured: config.configured,
      adminSecretConfigured: config.hasAdminSecret,
      host: config.host,
      keyLocation: config.keyLocation,
      indexableUrlCount: urls.length,
    },
    {
      headers: {
        "Cache-Control": "no-store",
        "X-Robots-Tag": "noindex, nofollow",
      },
    }
  );
}

export async function POST(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json(
      {
        error:
          "Unauthorized. Provide Authorization: Bearer <INDEXNOW_ADMIN_SECRET>.",
      },
      {
        status: 401,
        headers: { "X-Robots-Tag": "noindex, nofollow" },
      }
    );
  }

  let body: { urls?: unknown; submitAll?: unknown };
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400, headers: { "X-Robots-Tag": "noindex, nofollow" } }
    );
  }

  const submitAll = body.submitAll === true;
  const targetUrls = submitAll
    ? getAllIndexableUrls()
    : Array.isArray(body.urls)
      ? body.urls.filter((u): u is string => typeof u === "string")
      : [];

  if (targetUrls.length === 0) {
    return NextResponse.json(
      { error: "Provide a non-empty 'urls' string array or 'submitAll: true'." },
      { status: 400, headers: { "X-Robots-Tag": "noindex, nofollow" } }
    );
  }

  const result = await submitUrlsToIndexNow(targetUrls);
  const statusCode = result.success ? 200 : result.configured ? 502 : 503;

  return NextResponse.json(result, {
    status: statusCode,
    headers: {
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
    },
  });
}
