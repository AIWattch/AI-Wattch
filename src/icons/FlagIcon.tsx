import { useState, useEffect, useRef } from "react";
import { sendToBackground } from "../core";
import { MESSAGE_TYPES } from "../constants";
import { isAllowedFlagIconUrl } from "../shared/utils/flagIconUrl";

// In-memory cache of URL → blobURL
const iconCache = new Map<string, string>();

const FlagIcon = ({
  flagIcon,
  countryCode,
  className,
}: {
  flagIcon?: string;
  countryCode: string;
  className?: string;
}) => {
  const [src, setSrc] = useState(flagIcon);

  const refetch = useRef({
    hasTriedFallback: false,
    hasRetriedFallback: false,
  });

  // --------------------------
  // Fetch + Cache helper
  // --------------------------
  const fetchAndCacheIcon = async (url: string) => {
    // Only fetch from the flag CDN allowlist
    if (!isAllowedFlagIconUrl(url)) {
      throw new Error("Disallowed flag icon URL");
    }

    // Hit cache first
    if (iconCache.has(url)) {
      return iconCache.get(url)!;
    }

    const res = await fetch(url, { cache: "force-cache" });
    if (!res.ok) throw new Error("Failed to fetch icon");

    const svgText = await res.text();
    const blobUrl = URL.createObjectURL(
      new Blob([svgText], { type: "image/svg+xml" }),
    );

    iconCache.set(url, blobUrl);
    return blobUrl;
  };

  // --------------------------
  // Fallback logic
  // --------------------------
  const getIconFallBack = async (isRetry: boolean = false) => {
    if (!flagIcon) return;
    if (!isAllowedFlagIconUrl(flagIcon)) return;

    if (
      refetch.current.hasTriedFallback &&
      refetch.current.hasRetriedFallback
    ) {
      return;
    }

    if (!isRetry) refetch.current.hasTriedFallback = true;
    else refetch.current.hasRetriedFallback = true;

    try {
      const blobUrl = await fetchAndCacheIcon(flagIcon);
      setSrc(blobUrl);
      return;
    } catch (err) {
      if (!refetch.current.hasRetriedFallback) {
        return setTimeout(() => getIconFallBack(true), 500);
      }
      // background notification to fetch the icon
      const blobUrl = await sendToBackground({
        type: MESSAGE_TYPES.FETCH_IMAGE,
        data: { flagIcon },
      });
      if (typeof blobUrl !== "string") {
        console.error("Failed to load fallback flag:", err);
        return;
      }
      iconCache.set(flagIcon, blobUrl);

      setSrc(blobUrl);
      console.error("Failed to load fallback flag:", err);
    }
  };

  // Cleanup blob URL on unmount or src change
  useEffect(() => {
    return () => {
      if (src?.startsWith("blob:") && !iconCache.has(flagIcon!)) {
        URL.revokeObjectURL(src);
      }
    };
  }, [src, flagIcon]);

  // Try loading from cache immediately on mount
  useEffect(() => {
    if (!flagIcon) return;

    if (iconCache.has(flagIcon)) {
      setSrc(iconCache.get(flagIcon)!);
    } else {
      setSrc(flagIcon);
    }
  }, [flagIcon]);

  if (!src) return null;

  return (
    <img
      src={src}
      alt={countryCode}
      onError={() => getIconFallBack().catch(console.error)}
      className={className || "w-[15px] h-[15px] rounded-full object-cover"}
    />
  );
};

export default FlagIcon;
