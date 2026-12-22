# Nguồn ảnh cho catalogue demo

Tám ảnh atlas tại `public/media/demo`: shirts, tees, knitwear, outerwear, trousers, skirts, dresses, denim. Được tạo mới bằng **built-in OpenAI imagegen** cho MODEVA; không tải ảnh thương mại của shop khác. Mỗi ảnh1536×1024,4cột×2hàng. Prompt nguyên văn và hash của từng file tại [catalogue-assets.json](catalogue-assets.json).

Đã review toàn bộ64ô về đúng loại hàng, layout, màu, không text/logo/human.58ô dùng trong dataset; không tính6ô chưa dùng thành sản phẩm. Hai ảnh mẫu foundation tiếp tục dùng nguồn [nhận diện MODEVA hiện hành](../09-development/BRAND_REFRESH.md). Không đổi màu quần áo bằng filter. Hình chỉ minh họa giả lập, không là hình hàng thực đang kinh doanh.

Đường dẫn public được allowlist theo key trong `src/lib/assets.ts`, credit dùng chung với server. Giữ rightsRef cũ làm ID tương thích; manifest này bổ sung provenance cho ảnh mới, không tuyên bố đây là atlas cũ. Không đưa file credential/ảnh chụp chứa password vào nguồn công khai.
