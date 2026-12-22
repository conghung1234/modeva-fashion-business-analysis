# MODEVA · Mockup khám phá sản phẩm & tài khoản

**bước 07.02 · MÔ PHỎNG học tập · Designed-Draft-Proposed.** Đây là prototype thiết kế HTML cục bộ, chưa ứng dụng bán hàng hoặc đăng nhập thật.

Tải repository, mở [index.html](index.html) bằng Chrome/Edge. Không cần Node, database, tài khoản hoặc cài package để xem. GitHub hiển thị source HTML; muốn tương tác cần mở file trên máy. Thanh trên cùng chọn Screen ID và trạng thái. Thay đổi kích thước cửa sổ để xem responsive; đây là công cụ review thiết kế, không menu chọn quyền của sản phẩm.

| Màn | Desktop 1440 | Tablet 768 | Mobile 390 |
|---|---|---|---|
| SCR-001 · Trang chủ | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-001-1440.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-001-768.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-001-390.png) |
| SCR-002 · Danh sách/tìm kiếm | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-002-1440.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-002-768.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-002-390.png) |
| SCR-003 · Chi tiết/SKU | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-003-1440.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-003-768.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-003-390.png) |
| SCR-008 · Đăng ký | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-008-1440.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-008-768.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-008-390.png) |
| SCR-009 · Đăng nhập | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-009-1440.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-009-768.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-009-390.png) |
| SCR-010 · Hồ sơ/địa chỉ | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-010-1440.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-010-768.png) | [Ảnh](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/previews/SCR-010-390.png) |

Thử luồng ngắn: trang chủ → sản phẩm → lọc Đen/M → áo thun → chọn L để xem unknown, chọn M để xem preview → bảng size → tài khoản → gửi form trống để xem lỗi. Ở hồ sơ, dùng `SIM-PHONE-A` cho số liên hệ giả; không nhập dữ liệu thật. Form hợp lệ chỉ báo chưa gửi/chưa lưu. Dữ liệu nhập chỉ tồn tại trong DOM, reload bỏ bản nháp.

Có loading/empty/error/validation/permission/conflict/pending bằng bộ chọn trạng thái. View state là mô phỏng cưỡng bức, chưa gây lỗi mạng/thu quyền thật. Empty ở form mới là draft chưa nhập; validation của home chỉ đọc không áp dụng. Cart SCR-004, chính sách đầy đủ, order và các màn ngoài phần này còn Planned. Wishlist/full collection/media quản trị giữ phạm vi hoãn, không có nút giả thành công.

[Wireframe cùng layout](../../wireframes/customer-discovery/index.html) · [6 Screen Specifications và exact AC trace](../../../docs/07-ui-ux-design/CUSTOMER_DISCOVERY.md) · [Design System](../../design-system/DESIGN_SYSTEM.md).

## Nguồn và quyền sử dụng asset

bước 07.03 đã bổ sung [giỏ/thanh toán/đơn/chính sách](../customer-purchase/README.md). Header có giỏ mẫu, sau chọn SKU có link xem thiết kế giỏ, hồ sơ có đơn mua và footer có chính sách. Link mở fixture có sẵn, chưa thêm sản phẩm, chuyển credential hoặc tạo phiên. Handoff ghi Planned trong phạm vi bước 07.02 nay có artifact thiết kế; backend vẫn chưa thực hiện.

- [fashion-triptych.png](https://github.com/conghung1234/modeva-fashion-commerce/blob/b114d5f/designs/mockups/customer-discovery/assets/fashion-triptych.png): tạo riêng bằng công cụ OpenAI image_gen tích hợp, không reference hoặc stock bên ngoài. Gồm người mẫu trưởng thành giả định, sơ mi ngà và áo thun đen, không phải người dùng/sản phẩm thật. [Prompt nguyên văn, mode và thông tin nguồn](assets/generation.json). Model cụ thể không được tool trả về, không suy đoán.
- Giữ nguyên PNG đầu ra; CSS/ResizeObserver chỉ bố trí và cắt khung xem từng panel, giữ tỉ lệ ảnh, không sửa pixel. Hash nguồn ảnh nằm trong [qa-evidence.json](qa-evidence.json). Có nhãn AI-generated ở prototype và không tuyên bố bản quyền độc quyền hoặc ảnh sản phẩm bán thật.
- Logo MODEVA SVG gốc, font Be Vietnam Pro/Lora tự host, license OFL và nguồn đầy đủ kế thừa [ASSET_CREDITS](../../design-system/ASSET_CREDITS.md). Không thêm icon/font CDN; ký hiệu điều hướng là text Unicode.
- `index.html`, `prototype.css`, `prototype.js` là nguồn chỉnh sửa; wireframe dùng chung renderer, đổi fidelity bằng thuộc tính HTML để tránh hai layout lệch nhau. Ảnh preview là screenshot Chrome thực của chính source trong repository.

## Kiểm tra tái lập

Trên môi trường đã có Playwright và Chrome, đặt `MODEVA_PLAYWRIGHT_MODULE` tới module nếu không có trong Node resolution; có thể đặt `MODEVA_CHROME` tới Chrome executable. Chạy từ gốc repository:

```powershell
node scripts/customer_discovery_qa.cjs --check
python -X utf8 scripts/customer_discovery_pipeline.py --check
python -X utf8 scripts/ux_foundation_pipeline.py --check
```

Khi sửa nguồn UI, dùng `customer_discovery_qa.cjs --write` để chạy lại và chụp lại ảnh, rồi `customer_discovery_pipeline.py --write` sinh tài liệu. Evidence có hash nguồn/screenshot; không đổi thủ công kết quả. Các dependency công cụ chỉ dùng để kiểm artifact, chưa chọn framework/package ứng dụng hoặc lockfile production.

QA đã chạy60 kiểm layout/96 render state/40 screenshot và các hành vi nêu trong evidence. Đây không AC sản phẩm Passed, full WCAG audit, test quyền server, UI–API–MongoDB hoặc usability với người thật. API bước 06.05/06, gate8, product/UAT/deploy chưa thực hiện.
