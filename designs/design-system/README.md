# MODEVA — Design System v0.1

[Bản xem desktop](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/design-system/previews/overview-desktop.png)

**Mô phỏng thiết kế phục vụ học tập.** Clone repository rồi mở [index.html](index.html) bằng trình duyệt để xem gallery; không cần cài ứng dụng hoặc tải font từ CDN. Đây là mẫu thành phần tương tác cục bộ, chưa website bán hàng/API/database.

- [Hướng dẫn và18 nhóm component](DESIGN_SYSTEM.md), [tokens JSON](tokens.json), [CSS tokens](tokens.css).
- [Logo SVG](assets/logo-ink.svg), [logo nguồn](logo-source.json), [asset credits/OFL](ASSET_CREDITS.md).
- [Preview desktop đầy đủ](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/design-system/previews/style-guide-desktop.png), [mobile](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/design-system/previews/style-guide-mobile.png), [evidence Chrome](qa-evidence.json).
- [UX Foundation](../../docs/07-ui-ux-design/UX_FOUNDATION.md), [44 Screen ID Proposed](../../docs/07-ui-ux-design/SCREEN_REGISTER.md). Các màn nghiệp vụ chưa được wireframe/mockup ở phần này.

Sinh/kiểm token/logo/tài liệu bằng `python -X utf8 scripts/design_system_pipeline.py --write` rồi `--check` tại root. Kiểm gallery bằng `node scripts/design_gallery_qa.cjs --write` hoặc `--check`, cần Playwright module +Chrome; có thể chỉ định `MODEVA_PLAYWRIGHT_MODULE` và `MODEVA_CHROME` theo môi trường. Đây là công cụ tài liệu, không dependency của ứng dụng MODEVA. Không cần các công cụ này chỉ để mở HTML.

Kiểm hiện có giới hạn ở gallery/token/glyph và các viewport được ghi; không full WCAG conformance, usability với người thật hoặc product/UAT Passed.
