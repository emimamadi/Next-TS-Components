import { getSafeRedirectPath } from "@/lib/redirect";

describe("getSafeRedirectPath", () => {
  it("preserves safe internal paths", () => {
    expect(getSafeRedirectPath("/dashboard?tab=profile#details")).toBe(
      "/dashboard?tab=profile#details",
    );
  });

  it.each([
    null,
    "https://example.com",
    "//example.com/path",
    "/\\example.com",
  ])("rejects unsafe redirect target %s", (target) => {
    expect(getSafeRedirectPath(target)).toBe("/dashboard");
  });
});
