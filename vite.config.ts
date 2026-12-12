import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { crx } from "@crxjs/vite-plugin";
import manifest from "./manifest.json";

// @ts-ignore
const TARGET_BROWSER = process?.env?.TARGET_BROWSER || "chrome";
console.log(`Building for target browser: ${TARGET_BROWSER}`);

export default defineConfig(({ mode }) => ({
  // In production builds, strip console.log / console.debug calls (marked
  // pure so the minifier removes them) while keeping console.warn /
  // console.error for real problems.
  esbuild:
    mode === "production"
      ? { pure: ["console.log", "console.debug"] }
      : undefined,
  plugins: [react(), crx({ manifest, browser: TARGET_BROWSER })],
  server: {
    cors: {
      origin: [/chrome-extension:\/\//],
    },
  },
}));
