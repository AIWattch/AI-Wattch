/**
 * Host allowed for flag icon fetches. Flag icons are only ever served from
 * flagcdn.com (see locationService.ts), so anything else is rejected.
 */
export const ALLOWED_FLAG_ICON_HOST = "flagcdn.com";

/**
 * Returns true only for https URLs whose host is exactly flagcdn.com
 * (no subdomains, no other ports, no credentials).
 */
export const isAllowedFlagIconUrl = (value: unknown): value is string => {
  if (typeof value !== "string") return false;

  let url: URL;
  try {
    url = new URL(value);
  } catch {
    return false;
  }

  return (
    url.protocol === "https:" &&
    url.host === ALLOWED_FLAG_ICON_HOST &&
    url.username === "" &&
    url.password === ""
  );
};
