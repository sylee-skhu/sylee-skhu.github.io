// @ts-check
import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Former project detail pages; keep old links working by sending them to the list.
const formerProjectPages = [
  "global-robot-simulator",
  "vlm-mot",
  "industrial-safety-monitoring",
  "action-detection-2d-cnn",
  "identity-theft-prevention",
  "context-aware-mot-tst",
  "ai-integration-mot",
];

// https://astro.build/config
export default defineConfig({
  site: "https://sylee-skhu.github.io",
  base: "/",
  trailingSlash: "ignore",
  i18n: {
    defaultLocale: "en",
    locales: ["en", "ko"],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  redirects: {
    // Former address of the research outputs page.
    "/publications": "/research-outputs",
    "/ko/publications": "/ko/research-outputs",
    ...Object.fromEntries(
      formerProjectPages.flatMap((slug) => [
        [`/projects/${slug}`, "/projects"],
        [`/ko/projects/${slug}`, "/ko/projects"],
      ]),
    ),
  },
  integrations: [
    sitemap({
      // /people only redirects to the home page.
      filter: (page) => !/\/people\/?$/.test(page),
      i18n: {
        defaultLocale: "en",
        locales: { en: "en", ko: "ko" },
      },
    }),
  ],
});
