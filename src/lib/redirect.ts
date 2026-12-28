export function getSafeRedirectPath(
  value: FormDataEntryValue | null | undefined,
  fallback = "/dashboard",
): string {
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value.startsWith("/\\")
  ) {
    return fallback;
  }

  try {
    const destination = new URL(value, "http://localhost");

    if (
      destination.origin !== "http://localhost" ||
      !destination.pathname.startsWith("/")
    ) {
      return fallback;
    }

    return `${destination.pathname}${destination.search}${destination.hash}`;
  } catch {
    return fallback;
  }
}
