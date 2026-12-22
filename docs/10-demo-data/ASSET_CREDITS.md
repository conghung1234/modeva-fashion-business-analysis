# Nguồn ảnh cho catalogue demo

Tám ảnh atlas tại `public/media/demo`: shirts, tees, knitwear, outerwear, trousers, skirts, dresses, denim. Được tạo mới bằng **built-in OpenAI imagegen** cho MODEVA; không tải ảnh thương mại của shop khác. Mỗi ảnh 1536×1024, 4 cột × 2 hàng. Prompt nguyên văn và hash của từng file tại [catalogue-assets.json](catalogue-assets.json).

Đã review toàn bộ 64 ô về đúng loại hàng, layout, màu, không text/logo/human. 58 ô dùng trong dataset; không tính 6 ô chưa dùng thành sản phẩm. Hai ảnh mẫu foundation tiếp tục dùng nguồn [nhận diện MODEVA hiện hành](../09-development/BRAND_REFRESH.md). Không đổi màu quần áo bằng filter. Hình chỉ minh họa giả lập, không là hình hàng thực đang kinh doanh.

Đường dẫn public được allowlist theo key trong `src/lib/assets.ts`, credit dùng chung với server. Giữ rightsRef cũ làm ID tương thích; manifest này bổ sung provenance cho ảnh mới, không tuyên bố đây là atlas cũ. Không đưa file credential/ảnh chụp chứa password vào nguồn công khai.

## Ảnh hero bên phải

`public/media/hero-summer-dress.png` là ảnh mới tạo bằng built-in OpenAI imagegen theo yêu cầu người dùng: người mẫu mặc đầm xanh nhạt, đội nón cói, đeo kính đen. [Prompt, hash và nguồn](hero-summer-dress.json). Chỉ ô hero bên phải thay ảnh; ô trái vẫn dùng panel0 của everyday-collection.png với byte/hash giữ nguyên. Áo thun đen trong catalogue giữ ảnh sản phẩm hiện tại.
