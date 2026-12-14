import { NextResponse, type NextRequest } from "next/server";
import { SESSION_COOKIE } from "@/lib/session";

export function proxy(request: NextRequest) {
  const hasSession = Boolean(request.cookies.get(SESSION_COOKIE)?.value);
  const { pathname } = request.nextUrl;

  const selectedRoute = appRoutes.find(
    (route) =>
      pathname.startsWith(route.path) && route.hasSession !== hasSession,
  );
  if (selectedRoute) {
    return NextResponse.redirect(new URL(selectedRoute.sendTo, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/diet/:path*",
    "/diet-detail/:path*",
    "/body-metrics/:path*",
    "/login",
  ],
};

export const appRoutes = [
  { path: "/dashboard", sendTo: "/login", hasSession: true },
  { path: "/diet", sendTo: "/login", hasSession: true },
  { path: "/diet-detail", sendTo: "/login", hasSession: true },
  { path: "/body-metrics", sendTo: "/login", hasSession: true },
  { path: "/login", sendTo: "/dashboard", hasSession: false },
];
