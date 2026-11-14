import createMiddleware from "next-intl/middleware";
import { NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { getPagePreferences } from "./lib/accept.mjs";
import { getPathWithoutLocale } from "./lib/seo";
import { SITE_ORIGIN } from "./lib/site";
 
const intlMiddleware = createMiddleware(routing);
const nextRouterHeaders = [
  "RSC",
  "Next-Router-State-Tree",
  "Next-Router-Prefetch",
  "Next-Router-Segment-Prefetch",
];

export default async function proxy(request) {
  const forwardedHost = request.headers.get("x-forwarded-host");
  const host = forwardedHost ?? request.headers.get("host");
  const hostname = host?.split(":")[0].toLowerCase();
  const pathname = request.nextUrl.pathname;
  const isRootPath = pathname === "/";

  if (hostname === "synttek.com") {
    const url = new URL(SITE_ORIGIN);
    url.pathname = pathname;
    url.search = request.nextUrl.search;

    if (isRootPath) {
      url.pathname = `/${routing.defaultLocale}`;
    }

    return NextResponse.redirect(url, 308);
  }

  if (isRootPath) {
    const url = request.nextUrl.clone();
    url.pathname = `/${routing.defaultLocale}`;

    return NextResponse.redirect(url, 308);
  }

  const response = intlMiddleware(request);
  if (response.headers.has("Location")) return response;

  const locale = pathname.split("/")[1];
  if (!routing.locales.includes(locale)) return response;
  if (request.method !== "GET" && request.method !== "HEAD") return response;

  // Some Next renderers replace Vary. Require HTTP revalidation for documents
  // while retaining Next's prerendered HTML and its separate Flight cache.
  response.headers.append("Vary", "Accept");
  if (request.headers.has("Next-Action") ||
      request.headers.has("x-nextjs-data") ||
      nextRouterHeaders.some((name) => request.headers.has(name))) return response;
  response.headers.set("Cache-Control", "private, no-cache, must-revalidate");

  const { htmlAccepted, markdownPreferred } = getPagePreferences(request.headers.get("Accept"));
  if (htmlAccepted && !markdownPreferred) return response;

  const rewrite = response.headers.get("x-middleware-rewrite");
  const resolvedPath = rewrite ? new URL(rewrite).pathname : pathname;
  let decodedPath;
  try {
    decodedPath = decodeURI(resolvedPath);
  } catch {
    decodedPath = resolvedPath;
  }
  const internalPath = getPathWithoutLocale(decodedPath);
  const { getDocumentRepresentation } = await import("./lib/markdown");
  const document = await getDocumentRepresentation({ internalPath, locale, htmlAccepted, markdownPreferred });
  if (!document) return response;

  return new NextResponse(request.method === "HEAD" ? null : document.body, {
    status: document.status,
    headers: {
      "Content-Type": `${document.type}; charset=utf-8`,
      "Content-Language": locale,
      "Cache-Control": "private, no-store",
      "Vary": ["Accept", ...nextRouterHeaders].join(", "),
      "Link": `<${SITE_ORIGIN}/llms.txt>; rel="describedby"`,
    },
  });
}
 
export const config = {
  // Match all pathnames except for
  // - … if they start with `/api`, `/trpc`, `/_next` or `/_vercel`
  // - … the ones containing a dot (e.g. `favicon.ico`)
  matcher: "/((?!(?:api|trpc|_next|_vercel|\\.well-known)(?:/|$)|.*\\..*).*)"
};
