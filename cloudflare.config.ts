import { defineConfig } from "cf/config";

export default defineConfig({
  ...(process.env.CLOUDFLARE_ACCOUNT_ID
    ? { accountId: process.env.CLOUDFLARE_ACCOUNT_ID }
    : {}),
  worker: {
    name: "love-log",
    compatibilityDate: "2026-12-26",
    domains: ["love.hangtu.top"],
    assets: {
      notFoundHandling: "single-page-application",
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
  },
});
