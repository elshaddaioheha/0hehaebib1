import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import { caseStudyPath, caseStudyProjects, findCaseStudy, type CaseStudyProject } from "./src/data/caseStudies";
import {
  renderCaseStudyContent,
  renderCrawlerContent,
  renderHeadMeta,
  renderJsonLd,
  renderLlmsTxt,
  renderSitemap,
} from "./src/seo/render";

function seo(): Plugin {
  const today = new Date().toISOString().slice(0, 10);
  let builtTemplate: string | undefined;

  function renderPage(html: string, project?: CaseStudyProject) {
    return html
      .replace("<!-- seo:meta -->", () => renderHeadMeta(project))
      .replace("<!-- seo:jsonld -->", () => project ? "" : renderJsonLd(today))
      .replace("<!-- seo:content -->", () => project ? renderCaseStudyContent(project) : renderCrawlerContent());
  }

  return {
    name: "portfolio-seo",
    transformIndexHtml(html, context) {
      if (context.bundle) builtTemplate = html;
      return renderPage(html, findCaseStudy(context.originalUrl ?? context.path));
    },
    generateBundle: {
      order: "post",
      handler() {
        if (!builtTemplate) this.error("The portfolio HTML template was not built.");
        for (const project of caseStudyProjects) {
          this.emitFile({
            type: "asset",
            fileName: `${caseStudyPath(project.caseStudy.slug).slice(1)}.html`,
            source: renderPage(builtTemplate, project),
          });
        }
        this.emitFile({ type: "asset", fileName: "llms.txt", source: renderLlmsTxt() });
        this.emitFile({ type: "asset", fileName: "sitemap.xml", source: renderSitemap(today) });
      },
    },
  };
}

export default defineConfig({
  plugins: [react(), seo()],
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.ts",
    globals: true,
    css: true,
  },
});
