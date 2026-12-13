const MAX = {
  text: 240,
  description: 900,
  columns: 8,
  linksPerColumn: 12,
  socials: 10,
  methods: 12,
};

export const DEFAULT_FOOTER_CONFIG = {
  singleton: true,
  is_enabled: true,
  theme: {
    accent_color: "#38bdf8",
    accent_alt_color: "#a78bfa",
    surface_color: "#080e1a",
    text_color: "#ebf5ff",
    muted_color: "#91a7bf",
  },
  brand: {
    logo_url: "/media/nexora-logo_3c03446b.png",
    logo_alt: "NEXORA",
    brand_name: "NEXORA",
    description: "Thiết bị đúng chuẩn.\nMức giá đúng thời điểm.",
  },
  company: {
    legal_name: "NEXORA Tech Store",
    address: "Việt Nam",
    hotline: "",
    email: "support@nexora.vn",
    hours: "Thứ 2 — Thứ 7 / 09:00–18:00",
  },
  sections: {
    columns_enabled: true,
    contact_enabled: true,
    commerce_enabled: true,
    social_enabled: true,
    newsletter_enabled: true,
    legal_enabled: true,
    compliance_enabled: true,
    back_to_top_enabled: true,
  },
  columns: [
    {
      id: "explore",
      title: "Khám phá",
      sort_order: 10,
      is_visible: true,
      links: [
        { id: "catalog", label: "Catalog", href: "#products", sort_order: 10, is_visible: true, open_new_tab: false },
        { id: "shops", label: "Gian hàng", href: "#shops", sort_order: 20, is_visible: true, open_new_tab: false },
        { id: "sale", label: "Flash Sale", href: "#flash-sale", sort_order: 30, is_visible: true, open_new_tab: false },
        { id: "categories", label: "Danh mục", href: "#categories", sort_order: 40, is_visible: true, open_new_tab: false },
      ],
    },
    {
      id: "support",
      title: "Hỗ trợ khách hàng",
      sort_order: 20,
      is_visible: true,
      links: [
        { id: "orders", label: "Đơn hàng của tôi", href: "/orders.html", sort_order: 10, is_visible: true, open_new_tab: false },
        { id: "contact", label: "Trung tâm hỗ trợ", href: "/info.html?page=contact", sort_order: 20, is_visible: true, open_new_tab: false },
        { id: "shipping", label: "Giao hàng & đổi trả", href: "/info.html?page=shipping-returns", sort_order: 30, is_visible: true, open_new_tab: false },
        { id: "affiliate", label: "Dashboard Affiliate", href: "/affiliate.html", sort_order: 40, is_visible: true, open_new_tab: false },
      ],
    },
    {
      id: "policies",
      title: "Chính sách",
      sort_order: 30,
      is_visible: true,
      links: [
        { id: "privacy", label: "Bảo mật dữ liệu", href: "/info.html?page=privacy", sort_order: 10, is_visible: true, open_new_tab: false },
        { id: "terms", label: "Điều khoản sử dụng", href: "/info.html?page=terms", sort_order: 20, is_visible: true, open_new_tab: false },
        { id: "returns", label: "Chính sách đổi trả", href: "/info.html?page=shipping-returns", sort_order: 30, is_visible: true, open_new_tab: false },
        { id: "admin", label: "Quản trị cửa hàng", href: "/admin", sort_order: 40, is_visible: true, open_new_tab: false },
      ],
    },
  ],
  socials: [
    { id: "github", label: "GitHub", href: "https://github.com/withnexora/nexora", icon: "github", sort_order: 10, is_visible: true, open_new_tab: true },
    { id: "facebook", label: "Facebook", href: "", icon: "facebook", sort_order: 20, is_visible: false, open_new_tab: true },
    { id: "instagram", label: "Instagram", href: "", icon: "instagram", sort_order: 30, is_visible: false, open_new_tab: true },
  ],
  payment_methods: [
    { id: "vietqr", label: "VietQR", logo_url: "", sort_order: 10, is_visible: true },
    { id: "wallet", label: "Ví điện tử", logo_url: "", sort_order: 20, is_visible: true },
    { id: "cod", label: "COD", logo_url: "", sort_order: 30, is_visible: true },
  ],
  shipping_methods: [
    { id: "nationwide", label: "Giao hàng toàn quốc", logo_url: "", sort_order: 10, is_visible: true },
    { id: "tracking", label: "Theo dõi hành trình", logo_url: "", sort_order: 20, is_visible: true },
  ],
  newsletter: {
    enabled: true,
    title: "Nhận tín hiệu ưu đãi",
    description: "Đăng ký để nhận đợt sale, sản phẩm mới và thông tin vận hành từ NEXORA.",
    placeholder: "email@cuaban.vn",
    button_label: "Đăng ký",
    consent_text: "Bạn có thể hủy đăng ký bất cứ lúc nào.",
  },
  legal: {
    enabled: true,
    legal_text: "Thông tin sản phẩm, giá và chính sách được công bố rõ ràng trước khi giao dịch.",
    copyright_text: "© {year} NEXORA Tech Store",
    credit_text: "Design by Nexora Contributes",
    credit_href: "https://github.com/withnexora",
    privacy_href: "/info.html?page=privacy",
    terms_href: "/info.html?page=terms",
  },
  bct: {
    demo_mode: true,
    demo_notice: "ĐÂY LÀ WEBSITE DEMO / KIỂM THỬ — Logo chứng nhận và mọi thông tin hiển thị chỉ là mẫu, không có giá trị pháp lý hoặc giao dịch thực tế.",
    demo_contact: "demo@mail.protechvn.io.vn",
    demo_popup_enabled: true,
    demo_popup_title: "WEBSITE DEMO / KIỂM THỬ",
    demo_popup_message: "Bạn đang xem phiên bản kiểm thử. Logo chứng nhận và mọi thông tin hiển thị chỉ là dữ liệu mẫu, không có giá trị pháp lý hoặc giao dịch thực tế.",
    enabled: true,
    logo_url: "/media/footer/bct-da-dang-ky-1.png",
    href: "https://online.gov.vn/",
    target_blank: true,
    alt_text: "Đã đăng ký Bộ Công Thương",
    items: [
      { id: "bct-notice-1", logo_url: "/media/footer/bct-da-dang-ky-1.png", href: "https://online.gov.vn/", alt_text: "Đã đăng ký Bộ Công Thương", target_blank: true, is_visible: true, sort_order: 10 },
      { id: "bct-notice-2", logo_url: "/media/footer/bct-da-dang-ky-2.png", href: "https://online.gov.vn/", alt_text: "Đã đăng ký Bộ Công Thương", target_blank: true, is_visible: true, sort_order: 20 },
      { id: "bct-trust", logo_url: "/media/footer/bct-fingerprint.png", href: "https://online.gov.vn/", alt_text: "Dấu xác thực thương mại điện tử", target_blank: true, is_visible: true, sort_order: 30 },
    ],
    company_label: "NEXORA Tech Store",
    address_label: "Văn phòng NEXORA, Hà Nội, Việt Nam",
    support_label: "Hỗ trợ khách hàng: liên hệ qua hotline hoặc email bên dưới",
    responsible_label: "Đơn vị chịu trách nhiệm nội dung: NEXORA Team",
    business_label: "Thông tin đăng ký doanh nghiệp được cập nhật theo hồ sơ vận hành",
    copyright_label: "© {year} Bản quyền thuộc về NEXORA Tech Store",
  },
};

const clone = (value) => JSON.parse(JSON.stringify(value));
const text = (value, fallback = "", max = MAX.text) => String(value ?? fallback).trim().slice(0, max);
const bool = (value, fallback = false) => (typeof value === "boolean" ? value : fallback);
const sortItems = (items) => [...items].sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0));

export function normalizeFooterConfig(source = {}) {
  const base = clone(DEFAULT_FOOTER_CONFIG);
  const input = source && typeof source === "object" ? source : {};
  const output = {
    ...base,
    ...input,
    theme: { ...base.theme, ...(input.theme || {}) },
    brand: { ...base.brand, ...(input.brand || {}) },
    company: { ...base.company, ...(input.company || {}) },
    sections: { ...base.sections, ...(input.sections || {}) },
    newsletter: { ...base.newsletter, ...(input.newsletter || {}) },
    legal: { ...base.legal, ...(input.legal || {}) },
    bct: { ...base.bct, ...(input.bct || {}) },
  };
  output.is_enabled = bool(input.is_enabled, base.is_enabled);
  for (const key of Object.keys(output.theme)) output.theme[key] = text(output.theme[key], base.theme[key], 20);
  for (const key of ["logo_url", "logo_alt", "brand_name"]) output.brand[key] = text(output.brand[key], base.brand[key], MAX.text);
  output.brand.description = text(output.brand.description, base.brand.description, MAX.description);
  for (const key of Object.keys(output.company)) output.company[key] = text(output.company[key], base.company[key], MAX.text);
  for (const key of Object.keys(output.sections)) output.sections[key] = bool(output.sections[key], base.sections[key]);
  output.columns = sortItems(Array.isArray(input.columns) ? input.columns : base.columns).slice(0, MAX.columns).map((column, columnIndex) => ({
    id: text(column.id, `column-${columnIndex + 1}`, 80),
    title: text(column.title, `Cột ${columnIndex + 1}`, 100),
    sort_order: Number(column.sort_order || (columnIndex + 1) * 10),
    is_visible: bool(column.is_visible, true),
    links: sortItems(Array.isArray(column.links) ? column.links : []).slice(0, MAX.linksPerColumn).map((link, linkIndex) => ({
      id: text(link.id, `link-${columnIndex + 1}-${linkIndex + 1}`, 80),
      label: text(link.label, "Liên kết", 120),
      href: text(link.href, "#", 1000),
      sort_order: Number(link.sort_order || (linkIndex + 1) * 10),
      is_visible: bool(link.is_visible, true),
      open_new_tab: bool(link.open_new_tab, false),
    })),
  }));
  const list = (value, fallback, limit, mapper) => sortItems(Array.isArray(value) ? value : fallback).slice(0, limit).map(mapper);
  output.socials = list(input.socials, base.socials, MAX.socials, (item, index) => ({ id: text(item.id, `social-${index + 1}`, 80), label: text(item.label, "Mạng xã hội", 80), href: text(item.href, "", 1000), icon: text(item.icon, "link", 30), sort_order: Number(item.sort_order || (index + 1) * 10), is_visible: bool(item.is_visible, true), open_new_tab: bool(item.open_new_tab, true) }));
  const methodMapper = (item, index) => ({ id: text(item.id, `method-${index + 1}`, 80), label: text(item.label, "Phương thức", 100), logo_url: text(item.logo_url, "", 1000), sort_order: Number(item.sort_order || (index + 1) * 10), is_visible: bool(item.is_visible, true) });
  output.payment_methods = list(input.payment_methods, base.payment_methods, MAX.methods, methodMapper);
  output.shipping_methods = list(input.shipping_methods, base.shipping_methods, MAX.methods, methodMapper);
  for (const key of Object.keys(output.newsletter)) output.newsletter[key] = text(output.newsletter[key], base.newsletter[key], key === "description" || key === "consent_text" ? 500 : 180);
  output.newsletter.enabled = bool(input.newsletter?.enabled, base.newsletter.enabled);
  for (const key of ["legal_text", "copyright_text", "credit_text", "credit_href", "privacy_href", "terms_href"]) output.legal[key] = text(output.legal[key], base.legal[key], key === "legal_text" ? 500 : 500);
  output.legal.enabled = bool(input.legal?.enabled, base.legal.enabled);
  output.bct.logo_url = text(output.bct.logo_url, "", 1000);
  output.bct.demo_mode = bool(input.bct?.demo_mode, base.bct.demo_mode);
  output.bct.demo_notice = text(output.bct.demo_notice, base.bct.demo_notice, 360);
  output.bct.demo_contact = text(output.bct.demo_contact, base.bct.demo_contact, 180);
  output.bct.demo_popup_enabled = bool(input.bct?.demo_popup_enabled, base.bct.demo_popup_enabled);
  output.bct.demo_popup_title = text(output.bct.demo_popup_title, base.bct.demo_popup_title, 120);
  output.bct.demo_popup_message = text(output.bct.demo_popup_message, base.bct.demo_popup_message, 360);
  output.bct.href = text(output.bct.href, base.bct.href, 1000);
  output.bct.alt_text = text(output.bct.alt_text, base.bct.alt_text, 180);
  output.bct.company_label = text(output.bct.company_label, base.bct.company_label, 180);
  output.bct.address_label = text(output.bct.address_label, base.bct.address_label, 240);
  output.bct.support_label = text(output.bct.support_label, base.bct.support_label, 300);
  output.bct.responsible_label = text(output.bct.responsible_label, base.bct.responsible_label, 240);
  output.bct.business_label = text(output.bct.business_label, base.bct.business_label, 300);
  output.bct.copyright_label = text(output.bct.copyright_label, base.bct.copyright_label, 180);
  output.bct.items = (Array.isArray(input.bct?.items) ? input.bct.items : base.bct.items).slice(0, 8).map((item, index) => ({
    id: text(item.id, `bct-${index + 1}`, 80), logo_url: text(item.logo_url, "", 1000), href: text(item.href, base.bct.href, 1000), alt_text: text(item.alt_text, base.bct.alt_text, 180), target_blank: bool(item.target_blank, true), is_visible: bool(item.is_visible, true), sort_order: Number(item.sort_order || (index + 1) * 10),
  }));
  output.bct.enabled = bool(input.bct?.enabled, base.bct.enabled);
  output.bct.target_blank = bool(input.bct?.target_blank, base.bct.target_blank);
  return output;
}

export function isSafePublicUrl(value, { allowEmpty = false } = {}) {
  const url = String(value || "").trim();
  if (!url) return allowEmpty;
  if (/^(#|\/|mailto:|tel:)/i.test(url)) return true;
  try { return new URL(url).protocol === "https:"; } catch { return false; }
}

export function validateFooterConfig(source) {
  const config = normalizeFooterConfig(source);
  const errors = [];
  const hex = /^#[0-9a-f]{6}$/i;
  for (const [key, value] of Object.entries(config.theme)) if (!hex.test(value)) errors.push(`theme.${key} phải là mã màu hex 6 ký tự.`);
  for (const [key, value] of Object.entries(config.brand)) if (key === "logo_url" ? !isSafePublicUrl(value, { allowEmpty: true }) : !value) errors.push(`brand.${key} không hợp lệ.`);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(config.company.email)) errors.push("Email doanh nghiệp không hợp lệ.");
  for (const column of config.columns) {
    if (!column.title) errors.push("Tên cột Footer không được trống.");
    for (const link of column.links) if (!link.label || !isSafePublicUrl(link.href)) errors.push(`Liên kết “${link.label || link.id}” không hợp lệ.`);
  }
  for (const social of config.socials) if (social.is_visible && (!social.label || !isSafePublicUrl(social.href))) errors.push(`Mạng xã hội “${social.label || social.id}” cần URL HTTPS hợp lệ.`);
  for (const method of [...config.payment_methods, ...config.shipping_methods]) if (method.is_visible && method.logo_url && !isSafePublicUrl(method.logo_url)) errors.push(`Logo “${method.label}” không hợp lệ.`);
  if (config.newsletter.enabled && !config.newsletter.title) errors.push("Tiêu đề newsletter không được trống.");
  for (const key of ["credit_href", "privacy_href", "terms_href"]) if (!isSafePublicUrl(config.legal[key])) errors.push(`legal.${key} không hợp lệ.`);
  if (config.bct.enabled) {
    if (!config.bct.logo_url || !isSafePublicUrl(config.bct.logo_url)) errors.push("Logo BCT phải là URL HTTPS.");
    if (!/^https:\/\//i.test(config.bct.href)) errors.push("Liên kết xác thực BCT phải dùng HTTPS.");
    if (!config.bct.alt_text || config.bct.alt_text.length < 4) errors.push("Alt Text BCT cần ít nhất 4 ký tự.");
    for (const item of config.bct.items) {
      if (item.is_visible && (!isSafePublicUrl(item.logo_url) || !/^https:\/\//i.test(item.href))) errors.push(`Chứng nhận “${item.alt_text || item.id}” cần logo và href HTTPS hợp lệ.`);
      if (item.is_visible && item.alt_text.length < 4) errors.push(`Alt Text chứng nhận “${item.id}” quá ngắn.`);
    }
  }
  return { valid: errors.length === 0, errors, config };
}

export function footerConfigToRpcPayload(source) {
  const result = validateFooterConfig(source);
  if (!result.valid) return result;
  const { config } = result;
  return {
    valid: true,
    config: {
      singleton: true,
      is_enabled: config.is_enabled,
      theme: config.theme,
      brand: config.brand,
      company: config.company,
      sections: config.sections,
      newsletter: config.newsletter,
      legal: config.legal,
      bct: config.bct,
      columns: config.columns,
      socials: config.socials,
      payment_methods: config.payment_methods,
      shipping_methods: config.shipping_methods,
    },
  };
}

export function normalizeNewsletterEmail(value) { return String(value || "").trim().toLowerCase(); }
export function isValidNewsletterEmail(value) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(normalizeNewsletterEmail(value)); }
