// middleware.ts
import { NextResponse, NextRequest } from "next/server";
import jwt from "jsonwebtoken";

const jwtSecretKey = process.env.JWT_SECRET_KEY as string;

export function middleware(req: NextRequest) {
  const { cookies, nextUrl } = req;

  // Public paths which don't require auth
  const publicPaths = ["/login", "/signup"];
  if (publicPaths.some(path => nextUrl.pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Get JWT token from cookie
  const token = cookies.get("token")?.value;

  // Redirect to login if no token
  if (!token) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  try {
    // Verify token
    jwt.verify(token, jwtSecretKey);

    // Allow request to proceed
    return NextResponse.next();
  } catch {
    // Invalid or expired token - redirect to login
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }
}

// Configure middleware to run on protected routes only
export const config = {
  matcher: ["/dashboard/:path*", "/tasks/:path*", "/"], // adjust routes as needed
};
