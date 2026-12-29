import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { LOCALE_COOKIE } from "@/lib/i18n";

export async function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;

  // /uz/about-team → remember Uzbek and open /about-team
  const language = pathname.match(/^\/(en|uz|ru)(\/.*)?$/);
  if (language) {
    const url = req.nextUrl.clone();
    url.pathname = (language[2] ?? "/").replace(/^[/\\]+/, "/");
    const res = NextResponse.redirect(url);
    res.cookies.set(LOCALE_COOKIE, language[1], { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
    return res;
  }

  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const isAdmin = token?.role === "admin";
  const isLoggedIn = !!token;

  // Admin on any non-admin page → redirect to dashboard
  if (isAdmin && !pathname.startsWith("/admin")) {
    return NextResponse.redirect(new URL("/admin/dashboard", req.url));
  }

  // Non-admin trying to access admin dashboard → redirect to admin login
  if (!isAdmin && pathname.startsWith("/admin/dashboard")) {
    return NextResponse.redirect(new URL("/admin/login", req.url));
  }

  // Unauthenticated user trying to watch a lesson video (3rd level deep)
  if (!isLoggedIn && pathname.match(/^\/lessons\/[^/]+\/[^/]+/)) {
    return NextResponse.redirect(new URL(`/auth/login?callbackUrl=${encodeURIComponent(pathname)}`, req.url));
  }

  // Unauthenticated user trying to access protected student pages
  if (!isLoggedIn && (pathname.startsWith("/profile") || pathname.startsWith("/dashboard") || pathname.startsWith("/checkout"))) {
    return NextResponse.redirect(new URL(`/auth/login?callbackUrl=${encodeURIComponent(pathname)}`, req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next/static|_next/image|favicon.ico|icons|manifest.json|robots.txt|sitemap.xml|news-images|hero|sponsors|videos).*)"],
};
