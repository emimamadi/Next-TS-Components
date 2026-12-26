import {
  authenticateUser,
  createSessionCookieValue,
  parseSessionCookie,
} from "@/lib/auth";

describe("auth utility", () => {
  it("authenticates valid admin credentials", () => {
    expect(authenticateUser("emad", "emad")).toMatchObject({
      name: "Emad",
      email: "emad",
      role: "admin",
    });
  });

  it("rejects invalid credentials", () => {
    expect(authenticateUser("emad", "wrong-password")).toBeNull();
    expect(authenticateUser("unknown@demo.com", "emad")).toBeNull();
  });

  it("creates and parses a signed session cookie", async () => {
    const user = {
      id: "user-admin",
      name: "Emad",
      email: "emad",
      role: "admin" as const,
    };

    const cookie = await createSessionCookieValue(user);
    const parsed = await parseSessionCookie(cookie);

    expect(cookie).toContain(".");
    expect(parsed).toEqual(user);
  });

  it("rejects tampered session cookies", async () => {
    const user = {
      id: "user-user",
      name: "Regular User",
      email: "user@demo.com",
      role: "user" as const,
    };

    const cookie = await createSessionCookieValue(user);
    const tampered = `invalid.${cookie.split(".")[1]}`;

    await expect(parseSessionCookie(tampered)).resolves.toBeNull();
  });
});
