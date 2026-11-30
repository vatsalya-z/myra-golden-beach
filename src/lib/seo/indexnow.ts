import { SITE_URL } from "@/lib/constants";
import { blogPosts } from "@/data/blogPosts";
import { getCanonicalUrl } from "@/lib/seo/canonical";

const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";
const REQUEST_TIMEOUT_MS = 8000;
const MAX_BATCH_SIZE = 10000;
const SITE_HOST = new URL(SITE_URL).host;

export interface IndexNowSubmissionResult {
  success: boolean;
  configured: boolean;
  status?: number;
  submittedUrls: string[];
  rejectedUrls: string[];
  message: string;
}

export function getIndexNowConfig() {
  const apiKey = process.env.INDEXNOW_API_KEY?.trim() || "";
  const adminSecret = process.env.INDEXNOW_ADMIN_SECRET?.trim() || "";
  return {
    configured: Boolean(apiKey),
    hasAdminSecret: Boolean(adminSecret),
    keyLocation: `${SITE_URL}/indexnow-key.txt`,
    host: SITE_HOST,
  };
}

/** Returns all canonical, indexable public URLs across the resort website. */
export function getAllIndexableUrls(): string[] {
  const staticPaths = [
    "/",
    "/about",
    "/rooms",
    "/facilities",
    "/gallery",
    "/blog",
    "/contact",
  ];
  const blogPaths = blogPosts.map((post) => `/blog/${post.slug}`);
  return Array.from(
    new Set([...staticPaths, ...blogPaths].map((p) => getCanonicalUrl(p)))
  );
}

/** Validates and deduplicates URLs so only canonical public URLs on our host are submitted. */
export function partitionIndexNowUrls(inputUrls: string[]): {
  valid: string[];
  rejected: string[];
} {
  const validSet = new Set<string>();
  const rejected: string[] = [];
  const blockedPrefixes = ["/api/", "/admin/", "/_next/"];

  for (const raw of inputUrls) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    try {
      const candidate = trimmed.startsWith("/")
        ? new URL(trimmed, SITE_URL)
        : new URL(trimmed);

      const isSameHost =
        candidate.host === SITE_HOST && candidate.protocol === "https:";
      const isBlockedPath = blockedPrefixes.some((prefix) =>
        candidate.pathname.startsWith(prefix)
      );

      if (!isSameHost || isBlockedPath) {
        rejected.push(trimmed);
        continue;
      }

      validSet.add(getCanonicalUrl(candidate.pathname));
    } catch {
      rejected.push(trimmed);
    }
  }

  return { valid: Array.from(validSet), rejected };
}

async function postWithRetry(
  payload: Record<string, unknown>,
  attempt = 0
): Promise<Response> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(INDEXNOW_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json; charset=utf-8",
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if ((response.status === 429 || response.status >= 500) && attempt < 1) {
      await new Promise((r) => setTimeout(r, 800));
      return postWithRetry(payload, attempt + 1);
    }

    return response;
  } finally {
    clearTimeout(timeout);
  }
}

/**
 * Submits validated public URLs to Bing / IndexNow API in spec-compliant batches.
 * Never logs or returns the secret API key.
 */
export async function submitUrlsToIndexNow(
  urls: string[]
): Promise<IndexNowSubmissionResult> {
  const apiKey = process.env.INDEXNOW_API_KEY?.trim();
  const { valid, rejected } = partitionIndexNowUrls(urls);

  if (!apiKey) {
    return {
      success: false,
      configured: false,
      submittedUrls: [],
      rejectedUrls: rejected,
      message:
        "INDEXNOW_API_KEY environment variable is not configured. Add it in your hosting environment before submitting.",
    };
  }

  if (valid.length === 0) {
    return {
      success: false,
      configured: true,
      submittedUrls: [],
      rejectedUrls: rejected,
      message: "No valid indexable URLs provided for IndexNow submission.",
    };
  }

  const submittedUrls: string[] = [];
  let lastStatus = 200;

  for (let i = 0; i < valid.length; i += MAX_BATCH_SIZE) {
    const batch = valid.slice(i, i + MAX_BATCH_SIZE);
    const payload = {
      host: SITE_HOST,
      key: apiKey,
      keyLocation: `${SITE_URL}/indexnow-key.txt`,
      urlList: batch,
    };

    try {
      const response = await postWithRetry(payload);
      lastStatus = response.status;

      if (!response.ok) {
        console.error(
          `[IndexNow] Submission failed with HTTP ${response.status} for ${batch.length} URL(s).`
        );
        return {
          success: false,
          configured: true,
          status: response.status,
          submittedUrls,
          rejectedUrls: rejected,
          message: `IndexNow API returned HTTP ${response.status}. Ensure ${SITE_URL}/indexnow-key.txt is publicly reachable.`,
        };
      }

      submittedUrls.push(...batch);
      console.info(
        `[IndexNow] Accepted ${batch.length} URL(s) (HTTP ${response.status}).`
      );
    } catch (error) {
      const errMessage =
        error instanceof Error ? error.message : "Network request failed";
      console.error("[IndexNow] Network error:", errMessage);
      return {
        success: false,
        configured: true,
        submittedUrls,
        rejectedUrls: rejected,
        message: `IndexNow request failed: ${errMessage}`,
      };
    }
  }

  return {
    success: true,
    configured: true,
    status: lastStatus,
    submittedUrls,
    rejectedUrls: rejected,
    message: `Submitted ${submittedUrls.length} URL(s) to IndexNow successfully.`,
  };
}
