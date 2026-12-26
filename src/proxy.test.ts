/** @jest-environment node */

import * as auth from "@/lib/auth";
import { proxy } from "@/proxy";
import type { NextRequest } from "next/server";

jest.mock("@/lib/auth", () => ({
  parseSessionCookie: jest.fn(),
}));

describe("proxy", () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  it("redirects unauthenticated users away from protected routes", async () => {
    (auth.parseSessionCookie as jest.Mock).mockResolvedValue(null);

    const request = {
      nextUrl: { pathname: "/dashboard" },
      cookies: { get: jest.fn(() => undefined) },
      url: "http://localhost/dashboard",
    } as unknown as NextRequest;

    const response = await proxy(request);

    expect(response.status).toBe(307);
    expect(decodeURIComponent(response.headers.get("location") ?? "")).toContain("/login?redirect=/dashboard");
  });

  it("allows authenticated users to access protected routes", async () => {
    (auth.parseSessionCookie as jest.Mock).mockResolvedValue({
      id: "user-user",
      name: "Regular User",
      email: "user@demo.com",
      role: "user",
    });

    const request = {
      nextUrl: { pathname: "/dashboard" },
      cookies: { get: jest.fn(() => ({ value: "signed-session" })) },
      url: "http://localhost/dashboard",
    } as unknown as NextRequest;

    const response = await proxy(request);

    expect(response.status).toBe(200);
  });

  it("redirects non-admin users away from admin routes", async () => {
    (auth.parseSessionCookie as jest.Mock).mockResolvedValue({
      id: "user-user",
      name: "Regular User",
      email: "user@demo.com",
      role: "user",
    });

    const request = {
      nextUrl: { pathname: "/admin" },
      cookies: { get: jest.fn(() => ({ value: "signed-session" })) },
      url: "http://localhost/admin",
    } as unknown as NextRequest;

    const response = await proxy(request);

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe("http://localhost/unauthorized");
  });

});
