import { defineConfig, triggers } from "cf/config";

export default defineConfig(({ mode }) => {
  const staging = mode === "staging";
  return {
    accountId: "40dcead1e5c29162226edcfe61fb0434",
    worker: {
      name: staging ? "enrico-domains-staging" : "enrico-domains",
      compatibilityDate: "2026-11-26",
      assets: {
        htmlHandling: "drop-trailing-slash",
        notFoundHandling: "404-page",
      },
      triggers: staging || mode === "preview"
        ? undefined
        : [triggers.fetch({ pattern: "enrico.domains/*", zone: "enrico.domains" })],
      workersDev: staging,
      previewUrls: staging,
    },
  };
});
