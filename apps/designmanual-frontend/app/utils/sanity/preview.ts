import crypto from "node:crypto";

import { createCookieSessionStorage } from "react-router";

import { VITE_SANITY_TOKEN } from "~/utils/sanity/config";
import type { loadQuery } from "~/utils/sanity/loader";

const { getSession, commitSession, destroySession } =
  createCookieSessionStorage({
    cookie: {
      httpOnly: true,
      name: "__sanity_preview",
      path: "/",
      sameSite: import.meta.env.DEV ? "lax" : "none",
      secrets: [crypto.randomBytes(16).toString("hex")],
      secure: !import.meta.env.DEV,
    },
  });

async function previewContext(
  headers: Headers,
): Promise<{ preview: boolean; options: Parameters<typeof loadQuery>[2] }> {
  const previewSession = await getSession(headers.get("Cookie"));

  const preview = previewSession.get("projectId") === VITE_SANITY_TOKEN;

  return {
    preview,
    options: preview
      ? {
          perspective: "previewDrafts",
          stega: true,
        }
      : {
          perspective: "published",
          stega: false,
        },
  };
}

/**
 * Drafts bypass the API CDN and show unpublished content, so the query
 * parameter only counts together with a preview session.
 */
async function isDraftMode(request: Request) {
  const perspective = new URL(request.url).searchParams.get(
    "sanity-preview-perspective",
  );
  if (perspective !== "drafts") return false;
  const { preview } = await previewContext(request.headers);
  return preview;
}

export {
  commitSession,
  destroySession,
  getSession,
  isDraftMode,
  previewContext,
};
