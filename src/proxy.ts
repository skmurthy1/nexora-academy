import { NextResponse, type NextRequest } from "next/server";
import { securityHeaders } from "@/lib/security-headers";

export function proxy(request: NextRequest) {
  const response = NextResponse.redirect(new URL("/en", request.url), 307);
  for (const [key, value] of Object.entries(securityHeaders)) {
    response.headers.set(key, value);
  }
  return response;
}

export const config = {
  matcher: "/",
};
