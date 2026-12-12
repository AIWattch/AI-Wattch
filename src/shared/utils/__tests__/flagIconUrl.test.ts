import { describe, expect, it } from "vitest";
import { isAllowedFlagIconUrl } from "../flagIconUrl";

describe("isAllowedFlagIconUrl", () => {
  it("accepts https flagcdn.com URLs", () => {
    expect(isAllowedFlagIconUrl("https://flagcdn.com/fr.svg")).toBe(true);
    expect(isAllowedFlagIconUrl("https://flagcdn.com/us.svg?x=1")).toBe(true);
    expect(isAllowedFlagIconUrl("https://FLAGCDN.com/in.svg")).toBe(true);
  });

  it("rejects non-https schemes", () => {
    expect(isAllowedFlagIconUrl("http://flagcdn.com/fr.svg")).toBe(false);
    expect(isAllowedFlagIconUrl("file:///etc/passwd")).toBe(false);
    expect(isAllowedFlagIconUrl("data:image/svg+xml,<svg/>")).toBe(false);
    expect(isAllowedFlagIconUrl("javascript:alert(1)")).toBe(false);
  });

  it("rejects other hosts, subdomains and look-alikes", () => {
    expect(isAllowedFlagIconUrl("https://evil.com/fr.svg")).toBe(false);
    expect(isAllowedFlagIconUrl("https://cdn.flagcdn.com/fr.svg")).toBe(false);
    expect(isAllowedFlagIconUrl("https://flagcdn.com.evil.com/fr.svg")).toBe(
      false,
    );
    expect(isAllowedFlagIconUrl("https://evilflagcdn.com/fr.svg")).toBe(false);
    expect(isAllowedFlagIconUrl("https://flagcdn.com@evil.com/fr.svg")).toBe(
      false,
    );
    expect(isAllowedFlagIconUrl("https://user:pw@flagcdn.com/fr.svg")).toBe(
      false,
    );
    expect(isAllowedFlagIconUrl("https://flagcdn.com:8443/fr.svg")).toBe(
      false,
    );
    expect(isAllowedFlagIconUrl("https://127.0.0.1/fr.svg")).toBe(false);
  });

  it("rejects non-string and malformed input", () => {
    expect(isAllowedFlagIconUrl(undefined)).toBe(false);
    expect(isAllowedFlagIconUrl(null)).toBe(false);
    expect(isAllowedFlagIconUrl(42)).toBe(false);
    expect(isAllowedFlagIconUrl({ href: "https://flagcdn.com/fr.svg" })).toBe(
      false,
    );
    expect(isAllowedFlagIconUrl("")).toBe(false);
    expect(isAllowedFlagIconUrl("not a url")).toBe(false);
    expect(isAllowedFlagIconUrl("/fr.svg")).toBe(false);
  });
});
