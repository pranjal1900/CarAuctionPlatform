// middleware.ts
import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import path from "path";

const SECRET_KEY = new TextEncoder().encode(
  process.env.JWT_SECRET || "your_secret_key"
);

// Utility function to parse and verify JWT using Web Crypto API
async function verifyJWT(token: string, secret: Uint8Array) {
  try {
    const [, payload, signature] = token.split(".");
    const data = `${token.split(".").slice(0, 2).join(".")}`;

    const key = await crypto.subtle.importKey(
      "raw",
      secret,
      { name: "HMAC", hash: "SHA-256" },
      false,
      ["verify"]
    );

    const valid = await crypto.subtle.verify(
      "HMAC",
      key,
      Uint8Array.from(
        atob(signature.replace(/-/g, "+").replace(/_/g, "/")),
        (c) => c.charCodeAt(0)
      ),
      new TextEncoder().encode(data)
    );

    if (!valid) throw new Error("Invalid token");

    return JSON.parse(atob(payload));
  } catch (err) {
    console.error("JWT Verification failed:", err);
    return null;
  }
}

export async function middleware(req: NextRequest) {
  const { cookies } = req;
  const token = cookies.get("token"); // Replace 'token' with your actual cookie name

  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/dashboard")) {
    if (!token) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    const decodedToken = await verifyJWT(token.value, SECRET_KEY);

    if (!decodedToken) {
      return NextResponse.redirect(new URL("/login", req.url));
    }

    const userRole = decodedToken.role;

    if (pathname.startsWith("/dashboard")) {
      if (userRole === "private-user" || userRole === "business-user") {
        return NextResponse.next(); // Allow access
      } else {
        return NextResponse.redirect(new URL("/login", req.url)); // Redirect if role does not match
      }
    }

    if (pathname.startsWith("/admin/dashboard")) {
      if (userRole === "ADMIN" || userRole === "SUPER_ADMIN") {
        return NextResponse.next(); // Allow access
      } else {
        return NextResponse.redirect(new URL("/admin/auth/login", req.url));
      }
    }

    return NextResponse.next();
  } else {
    return NextResponse.next();
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/:path*"],
};
