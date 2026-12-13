import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

describe("Footer demo mode", () => {
  it("ships with an explicit non-production warning and contact", () => {
    const config = readFileSync(resolve(process.cwd(), "client/footer-config.js"), "utf8");
    expect(config).toContain("demo_mode: true");
    expect(config).toContain("không có giá trị pháp lý hoặc giao dịch thực tế");
    expect(config).toContain("demo@mail.protechvn.io.vn");
    expect(config).toContain("demo_popup_enabled: true");
    expect(config).toContain("demo_contact");
  });

  it("renders an accessible warning only when demo mode is enabled", () => {
    const renderer = readFileSync(resolve(process.cwd(), "client/footer-renderer.js"), "utf8");
    expect(renderer).toContain("footer-demo-notice");
    expect(renderer).toContain("demo-mode-popup");
    expect(renderer).toContain("demoModePopupClose");
    expect(renderer).toContain("mailto:${config.bct.demo_contact}");
    expect(renderer).toContain("config.bct.demo_mode");
  });

  it("exposes the demo toggle and editable warning fields in admin", () => {
    const admin = readFileSync(resolve(process.cwd(), "client/admin.js"), "utf8");
    expect(admin).toContain("footerDemoMode");
    expect(admin).toContain("footerDemoNotice");
    expect(admin).toContain("footerDemoContact");
  });
});
