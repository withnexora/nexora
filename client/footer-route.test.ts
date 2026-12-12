import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("Footer admin route contract", () => {
  it("publishes the canonical /admin Command Deck route", () => {
    const manifest = JSON.parse(readFileSync(resolve(process.cwd(), "client/public/manus-routes.json"), "utf8"));
    expect(manifest.routes).toEqual(expect.arrayContaining([{ path: "/admin", title: "NEXORA Command Deck" }]));
  });

  it("maps /admin and the legacy footer alias to the existing Command Deck template", () => {
    const vite = readFileSync(resolve(process.cwd(), "server/_core/vite.ts"), "utf8");
    expect(vite).toContain('"/admin": "admin.html"');
    expect(vite).toContain('app.get(["/admin", "/admin/", "/admin/footer", "/admin/footer/"]');
  });
});
