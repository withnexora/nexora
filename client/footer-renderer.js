import { DEFAULT_FOOTER_CONFIG, isValidNewsletterEmail, normalizeFooterConfig } from "./footer-config.js";

const escapeHtml = (value) => String(value ?? "").replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#039;", '"': "&quot;" }[character]));
const safeHref = (value) => {
  const href = String(value || "").trim();
  if (/^(#|\/|mailto:|tel:)/i.test(href)) return href;
  try { return new URL(href).protocol === "https:" ? href : "#"; } catch { return "#"; }
};
const iconMap = { github: "fa-brands fa-github", facebook: "fa-brands fa-facebook", instagram: "fa-brands fa-instagram", youtube: "fa-brands fa-youtube", tiktok: "fa-brands fa-tiktok", linkedin: "fa-brands fa-linkedin", link: "fa-solid fa-arrow-up-right-from-square" };
const targetAttrs = (open) => open ? ' target="_blank" rel="noopener noreferrer"' : "";
const replaceYear = (value) => String(value || "").replaceAll("{year}", String(new Date().getFullYear()));
const renderComplianceItems = (items) => items.filter((item) => item.is_visible !== false && item.logo_url).map((item) => `<a class="footer-compliance-badge" href="${escapeHtml(safeHref(item.href))}"${targetAttrs(item.target_blank)} rel="noopener noreferrer"><img src="${escapeHtml(safeHref(item.logo_url))}" alt="${escapeHtml(item.alt_text)}" loading="lazy" /><span class="sr-only">${escapeHtml(item.alt_text)}</span></a>`).join("");

function renderItems(items, icon = "fa-solid fa-circle") {
  return items.filter((item) => item.is_visible !== false).map((item) => item.logo_url ? `<span class="footer-method" title="${escapeHtml(item.label)}"><img src="${escapeHtml(safeHref(item.logo_url))}" alt="${escapeHtml(item.label)}" loading="lazy" />${escapeHtml(item.label)}</span>` : `<span class="footer-method"><i class="${icon}" aria-hidden="true"></i>${escapeHtml(item.label)}</span>`).join("");
}

export function buildFooterMarkup(source = DEFAULT_FOOTER_CONFIG, { preview = false } = {}) {
  const config = normalizeFooterConfig(source);
  const columns = config.columns.filter((column) => column.is_visible !== false && column.links.some((link) => link.is_visible !== false));
  const logo = config.brand.logo_url ? `<img data-site-logo src="${escapeHtml(safeHref(config.brand.logo_url))}" alt="${escapeHtml(config.brand.logo_alt)}" width="40" height="40" />` : `<span class="footer-brand-mark" aria-hidden="true">N</span>`;
  const contact = config.sections.contact_enabled ? `<section class="footer-contact" aria-labelledby="footerContactTitle"><span class="footer-eyebrow">NEXORA / CONTACT</span><h3 id="footerContactTitle">Thông tin doanh nghiệp</h3><p>${escapeHtml(config.company.legal_name)}</p><address><span id="footerAddress"><i class="fa-solid fa-location-dot" aria-hidden="true"></i>${escapeHtml(config.company.address)}</span>${config.company.hotline ? `<a href="${escapeHtml(safeHref(`tel:${config.company.hotline.replace(/[^+\d]/g, "")}`))}" id="footerSupportPhone"><i class="fa-solid fa-phone" aria-hidden="true"></i>${escapeHtml(config.company.hotline)}</a>` : ""}<a id="footerSupportEmail" href="${escapeHtml(safeHref(`mailto:${config.company.email}`))}"><i class="fa-solid fa-envelope" aria-hidden="true"></i>${escapeHtml(config.company.email)}</a><span id="footerSupportHours"><i class="fa-regular fa-clock" aria-hidden="true"></i>${escapeHtml(config.company.hours)}</span></address></section>` : "";
  const columnMarkup = config.sections.columns_enabled ? columns.map((column) => `<section class="footer-column" data-footer-column="${escapeHtml(column.id)}"><span class="footer-eyebrow">${escapeHtml(column.title)}</span>${column.links.filter((link) => link.is_visible !== false).map((link) => `<a href="${escapeHtml(safeHref(link.href))}"${targetAttrs(link.open_new_tab)}>${escapeHtml(link.label)}${link.open_new_tab ? ' <i class="fa-solid fa-arrow-up-right-from-square footer-external-icon" aria-hidden="true"></i>' : ""}</a>`).join("")}</section>`).join("") : "";
  const socials = config.sections.social_enabled ? config.socials.filter((item) => item.is_visible !== false && item.href).map((item) => `<a class="footer-social" href="${escapeHtml(safeHref(item.href))}"${targetAttrs(item.open_new_tab)} aria-label="${escapeHtml(item.label)}" title="${escapeHtml(item.label)}"><i class="${iconMap[item.icon] || iconMap.link}" aria-hidden="true"></i><span>${escapeHtml(item.label)}</span></a>`).join("") : "";
  const commerce = config.sections.commerce_enabled ? `<div class="footer-commerce"><div><span class="footer-eyebrow">THANH TOÁN</span><div class="footer-methods">${renderItems(config.payment_methods, "fa-solid fa-credit-card")}</div></div><div><span class="footer-eyebrow">VẬN CHUYỂN</span><div class="footer-methods">${renderItems(config.shipping_methods, "fa-solid fa-truck-fast")}</div></div></div>` : "";
  const newsletter = config.sections.newsletter_enabled && config.newsletter.enabled ? `<section class="footer-newsletter" aria-labelledby="footerNewsletterTitle"><div><span class="footer-eyebrow">SIGNAL / NEWSLETTER</span><h3 id="footerNewsletterTitle">${escapeHtml(config.newsletter.title)}</h3><p>${escapeHtml(config.newsletter.description)}</p></div><form id="footerNewsletterForm" novalidate><div class="footer-newsletter-field"><label class="sr-only" for="footerNewsletterEmail">Email nhận tin</label><input id="footerNewsletterEmail" name="email" type="email" maxlength="254" autocomplete="email" placeholder="${escapeHtml(config.newsletter.placeholder)}" required /><button type="submit">${escapeHtml(config.newsletter.button_label)} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button></div><small>${escapeHtml(config.newsletter.consent_text)}</small><p class="footer-form-feedback" id="footerNewsletterFeedback" role="status" aria-live="polite"></p></form></section>` : "";
  const legal = config.sections.legal_enabled && config.legal.enabled ? `<div class="footer-legal"><p>${escapeHtml(config.legal.legal_text)}</p><div class="footer-legal-links"><a href="${escapeHtml(safeHref(config.legal.privacy_href))}">Bảo mật</a><a href="${escapeHtml(safeHref(config.legal.terms_href))}">Điều khoản</a>${config.bct.enabled && config.bct.logo_url ? `<a class="footer-bct" href="${escapeHtml(safeHref(config.bct.href))}"${targetAttrs(config.bct.target_blank)} rel="noopener noreferrer"><img src="${escapeHtml(safeHref(config.bct.logo_url))}" alt="${escapeHtml(config.bct.alt_text)}" loading="lazy" /><span>${escapeHtml(config.bct.alt_text)}</span></a>` : ""}</div></div>` : "";
  const compliance = config.sections.compliance_enabled && config.bct.enabled ? `<section class="footer-compliance" aria-label="Chứng nhận và thông tin pháp lý"><div class="footer-compliance-badges">${renderComplianceItems(config.bct.items)}</div><p><strong>${escapeHtml(config.bct.company_label)}</strong></p><p>${escapeHtml(config.bct.address_label)}</p><p>${escapeHtml(config.bct.support_label)}</p><p>${escapeHtml(config.bct.responsible_label)}</p><p>${escapeHtml(config.bct.business_label)}</p><p>${escapeHtml(replaceYear(config.bct.copyright_label))}</p></section>` : "";
  const demoNotice = config.bct.demo_mode ? `<aside class="footer-demo-notice" role="note"><i class="fa-solid fa-triangle-exclamation" aria-hidden="true"></i><div><strong>DEMO / KIỂM THỬ</strong><span>${escapeHtml(config.bct.demo_notice)}</span><small>${escapeHtml(config.bct.demo_contact)}</small></div></aside>` : "";
  const credit = replaceYear(config.legal.copyright_text);
  const backTop = config.sections.back_to_top_enabled ? `<button class="footer-back-top" id="footerBackToTop" type="button" aria-label="Quay lại đầu trang"><span>TOP</span><i class="fa-solid fa-arrow-up" aria-hidden="true"></i></button>` : "";
  return `<footer class="site-footer modern-footer${config.is_enabled ? "" : " is-disabled"}" data-footer-preview="${preview ? "true" : "false"}" style="--footer-accent:${escapeHtml(config.theme.accent_color)};--footer-accent-alt:${escapeHtml(config.theme.accent_alt_color)};--footer-surface:${escapeHtml(config.theme.surface_color)};--footer-text:${escapeHtml(config.theme.text_color)};--footer-muted:${escapeHtml(config.theme.muted_color)}"><div class="site-frame footer-main"><div class="footer-brand-panel"><a class="brand footer-brand-lockup" href="#top"><span class="footer-logo-wrap">${logo}</span><span data-site-name>${escapeHtml(config.brand.brand_name)}</span></a><p id="footerTagline">${escapeHtml(config.brand.description).replace(/\n/g, "<br />")}</p>${contact}</div><div class="footer-nav-grid">${columnMarkup}</div></div>${commerce}${newsletter}<div class="site-frame footer-meta">${demoNotice}${config.sections.social_enabled ? `<div class="footer-socials">${socials}</div>` : ""}${legal}${compliance}<div class="footer-bottom"><span id="footerCredit">${escapeHtml(credit)}</span><span class="footer-credit-fixed">${escapeHtml(config.legal.credit_text)} · <a href="${escapeHtml(safeHref(config.legal.credit_href))}" target="_blank" rel="noopener noreferrer">GitHub</a></span><span class="footer-signal" id="footerSignal"><i aria-hidden="true"></i><span id="footerSiteStatus">${escapeHtml(config.company.legal_name ? "WEBSITE ĐANG HOẠT ĐỘNG" : "")}</span></span></div></div>${backTop}</footer>`;
}

export function mountFooter(container, source, { onNewsletterSubmit } = {}) {
  if (!container) return null;
  container.outerHTML = buildFooterMarkup(source);
  const footer = document.querySelector(".site-footer");
  if (!footer) return null;
  const backTop = footer.querySelector("#footerBackToTop");
  backTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  const form = footer.querySelector("#footerNewsletterForm");
  form?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const input = form.querySelector("input[name='email']");
    const feedback = form.querySelector("#footerNewsletterFeedback");
    if (!isValidNewsletterEmail(input?.value)) { if (feedback) { feedback.textContent = "Hãy nhập email hợp lệ."; feedback.dataset.type = "error"; } input?.focus(); return; }
    if (feedback) { feedback.textContent = "Đang đăng ký…"; feedback.dataset.type = "loading"; }
    try { await onNewsletterSubmit?.(input.value, feedback, form); } catch (error) { if (feedback) { feedback.textContent = error?.message || "Không thể đăng ký lúc này."; feedback.dataset.type = "error"; } }
  });
  return footer;
}

export function mountFooterPreview(container, source) { if (container) container.innerHTML = buildFooterMarkup(source, { preview: true }); }
