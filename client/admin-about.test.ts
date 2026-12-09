import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const root = resolve(process.cwd(), "client");
const read = (name: string) => readFileSync(resolve(root, name), "utf8");

describe("NEXORA Admin About workspace", () => {
  it("exposes the About view and official project links", () => {
    const html = read("admin.html");
    expect(html).toContain('data-view="about"');
    expect(html).toContain('data-admin-view="about"');
    expect(html).toContain("NEXORA Contributes");
    expect(html).toContain("https://github.com/withnexora/nexora");
    expect(html).toContain("https://donate.protechvn.io.vn");
    expect(html).toContain("https://github.com/protech-code");
  });

  it("keeps GitHub version and contributor loading logic in the admin module", () => {
    const js = read("admin.js");
    const version = read("nexora-version.js");
    expect(version).toContain('NEXORA_VERSION = "v1.0"');
    expect(version).toContain('NEXORA_GITHUB_REPOSITORY = "withnexora/nexora"');
    expect(js).toContain("loadAboutData");
    expect(js).toContain("releases/latest");
    expect(js).toContain("contributors?per_page=30");
    expect(js).toContain("aboutUpdateStatus");
  });

  it("includes responsive About styling", () => {
    const css = read("admin.css");
    expect(css).toContain(".about-grid");
    expect(css).toContain(".contributors-grid");
    expect(css).toContain("@media(max-width:760px)");
  });
});
