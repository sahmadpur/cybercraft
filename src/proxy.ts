import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { LEGACY_SERVICE_REDIRECTS } from "./content/services.registry";
import { routing } from "./i18n/routing";

const intl = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  // Permanently redirect renamed service slugs (e.g. the old "…-by-cybercraft" page)
  let path = request.nextUrl.pathname;
  try {
    path = decodeURIComponent(path);
  } catch {}
  const target = LEGACY_SERVICE_REDIRECTS.get(path.replace(/\/$/, ""));
  if (target) {
    const url = request.nextUrl.clone();
    url.pathname = target;
    return NextResponse.redirect(url, 308);
  }
  return intl(request);
}

export const config = {
  // Skip Next internals and all static files
  matcher: "/((?!api|_next|_vercel|.*\\..*).*)",
};
