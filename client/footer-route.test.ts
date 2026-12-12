import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("Footer admin route contract", () => {
  it("publishes a JSON route manifest with the deep footer route", () => {
    const manifest = JSON.parse(readFileSync(resolve(process.cwd(), "client/public/manus-routes.json"), "utf8"));
    expect(manifest.routes).toEqual(expect.arrayContaining([{ path: "/admin/footer", title: "Footer Management" }]));
  });

  it("maps the deep route to the existing Command Deck template", () => {
    const vite = readFileSync(resolve(process.cwd(), "server/_core/vite.ts"), "utf8");
    expect(vite).toContain('"/admin/footer": "admin.html"');
    expect(vite).toContain('app.get(["/admin/footer", "/admin/footer/"]');
  });
});
