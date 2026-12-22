# Nhận diện MODEVA — Fashion & Everyday

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-203 |
| Nguồn yêu cầu | Người dùng chọn logo và giao diện mới ngày 22/12/2026 |

Nguồn chính thức: [logo](../../designs/brand/logo-selected.png), [mẫu UI](../../designs/brand/interface-selected.png). Ứng dụng dùng nguyên bản PNG logo, chỉ cắt khoảng trắng bằng khung CSS. SVG dẫn xuất phục vụ favicon/gallery. Token trắng/xanh, sans Be Vietnam Pro, focus ring, nút và panel bo góc dùng chung cho toàn bộ route hiện có.

Trang chủ theo bố cục mẫu: header/search, hero hai ảnh, nhóm khám phá, product cards, size, CTA và dịch vụ. Chỉ có hai sản phẩm công bố nên hiển thị đúng hai mẫu. Giá và size đọc DB; chọn size/thêm giỏ đi vào trang chi tiết để kiểm biến thể. Không chép các claim 200 SKU, giao 2H, giảm giá hoặc đổi miễn phí 30 ngày khi chưa có nguồn chính sách. Cart không hardcode số 2.

Đã gỡ 1.018 ảnh render giao diện cũ khỏi cây hiện tại, gồm evidence và mockup/wireframe. Lịch sử Git ở commit `b114d5f` giữ nguyên; liên kết bằng chứng cũ trỏ commit đó. Receipt cũ là lịch sử, không chứng minh giao diện mới. Bằng chứng mới dùng thư mục `evidence/brand-refresh`. Không rewrite lịch sử Git.

Nhãn đánh số giai đoạn được bỏ khỏi README và nội dung trình bày, đổi thành cách gọi bước trong lịch sử tài liệu. Original prompt, filename tham chiếu và sourceRef/policy ID đã lưu giữ nguyên để không làm mất tương thích dữ liệu; các ký hiệu tiền/quyền và chữ P trong từ bình thường giữ đúng ý nghĩa. Không sửa nguồn nghiệp vụ chỉ để đổi nhãn.

## Ảnh minh họa mới

Built-in imagegen tạo [everyday collection](../../public/media/everyday-collection.png). Đây là ảnh AI, không phải ảnh hàng thật. Prompt gốc: “Create one photorealistic fashion photography triptych image for MODEVA Vietnamese everyday fashion demo storefront. Landscape exact three equal-width edge-to-edge vertical panels, no gutters, each composed independently, no text, no logos, no graphics. Panel 1: adult Vietnamese woman wearing cream natural linen button-up long sleeve shirt, front portrait from head to hips outdoors at a sunlit contemporary cream building, warm natural smile. Panel 2: same cream linen shirt as a pristine ecommerce flat lay, front view with sleeves visible against very light cool blue-gray studio background. Panel 3: navy blue straight-leg cotton trousers, pristine ecommerce flat lay front full length against very light cool blue-gray studio background. Natural original garment colors, realistic fabric texture, clear polished natural lighting, modern accessible white-blue fashion website aesthetic. No monochrome or grayscale filter. No additional accessories, no labels. Output one landscape 3:2 image with three equal vertical panels.”

Prompt sửa sau khi đối chiếu catalogue: “Edit only the third (rightmost) equal-width panel. Replace the navy trousers entirely with a plain black short-sleeve crewneck cotton t-shirt, pristine ecommerce flat lay front view with sleeves fully visible, same light cool blue-gray background. No trousers in the third panel. Preserve the first and second panels exactly, preserve 3 equal-width triptych layout, same output size, no text/logos. Black shirt must retain natural black color and detailed cotton texture.” Chỉ bản sửa được đưa vào app. Asset keys giữ ổn định với dữ liệu cũ.

## Tự phản biện

Counterexample: sao chép số tồn/policy từ mẫu tạo thông tin sai → dùng dữ liệu thật, không tạo thêm hàng hay khuyến mại. Counterexample: xóa sourceRef để bỏ mã giai đoạn làm mất đơn cũ → giữ khóa nội bộ và bỏ nhãn trình bày. Counterexample: giữ ảnh cũ trong README gây nhầm bản hiện hành → xóa render cũ, liên kết lịch sử theo commit. Counterexample: nút thêm giỏ không có biến thể → yêu cầu chọn size ở trang chi tiết. Chạy hồi quy giao dịch hiện có cùng kiểm tra reflow 320/390/768/1440, ảnh tải đủ và keyboard skip link. Đây là self-review, không phải UAT độc lập.

Nguồn ảnh được khai báo một nơi tại `src/lib/assets.ts`; client ghi media, fixture mới và server dùng chung credit/rights. Credit legacy được allowlist chính xác để đọc hồ sơ cũ, không nhận credit tùy ý. Public projection trả credit/path của ảnh hiện đang phục vụ; metadata lưu gốc giữ nguyên, private master view vẫn thấy nguồn đã lưu. Kiểm tra Mongo `resolves reviewed legacy media…` quan sát cả public DTO và dữ liệu không bị ghi lại, rồi chứng minh credit lạ bị từ chối.

Hai lỗi hồi quy đầu đã được sửa: accessible name của ô tìm nhanh header tách khỏi ô lọc danh sách, và credit mới được nối đúng allowlist server. Chạy lại 18 ca account/catalogue Passed; không tính run lỗi là Passed. Crop hiển thị giữ nguyên tỷ lệ ảnh, thấy trọn áo và mặt người mẫu. [Review bản nhận diện](../project-control/REVIEW_BRAND_REFRESH.md) ghi bằng chứng cuối.
