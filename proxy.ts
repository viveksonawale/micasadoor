import { NextRequest, NextResponse } from "next/server";
import { get } from "@vercel/global-config";

const BYPASS_COOKIE_NAME = "micasa_preview_bypass";

export async function proxy(req: NextRequest) {
  const { nextUrl } = req;

  // Allow optional preview bypass when MAINTENANCE_BYPASS_SECRET is configured
  const bypassSecret = process.env.MAINTENANCE_BYPASS_SECRET;
  if (bypassSecret) {
    const previewParam = nextUrl.searchParams.get("preview");
    if (previewParam === bypassSecret) {
      const cleanUrl = nextUrl.clone();
      cleanUrl.searchParams.delete("preview");
      const res = NextResponse.redirect(cleanUrl);
      res.cookies.set(BYPASS_COOKIE_NAME, bypassSecret, {
        httpOnly: true,
        sameSite: "lax",
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 60 * 60 * 24 * 7, // 7 days
      });
      return res;
    }

    if (req.cookies.get(BYPASS_COOKIE_NAME)?.value === bypassSecret) {
      return NextResponse.next();
    }
  }

  let isUnderConstruction = false;

  try {
    if (process.env.GLOBAL_CONFIG || process.env.EDGE_CONFIG) {
      const edgeFlag = await get<boolean>("underConstruction");
      isUnderConstruction = Boolean(edgeFlag);
    } else {
      isUnderConstruction = process.env.UNDER_CONSTRUCTION === "true";
    }
  } catch (error) {
    console.error("Failed to read Edge Config for underConstruction:", error);
    isUnderConstruction = process.env.UNDER_CONSTRUCTION === "true";
  }

  if (isUnderConstruction && nextUrl.pathname !== "/under-construction") {
    const rewriteUrl = nextUrl.clone();
    rewriteUrl.pathname = "/under-construction";
    return NextResponse.rewrite(rewriteUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes
     * - _next/static, _next/image
     * - public static assets & metadata files
     * - under-construction page itself
     */
    "/((?!api|_next/static|_next/image|under-construction|favicon\\.ico|icon\\.svg|opengraph-image\\.png|logo/|hero-image/|doors/|banner/|about/|factory/|install-door/|leadership/|project/|.*\\.(?:svg|png|jpg|jpeg|webp|avif|gif|ico|css|js|woff2?)$).*)",
  ],
};
