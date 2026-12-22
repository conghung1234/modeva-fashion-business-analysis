# MODEVA — GitHub Portfolio

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-277 |
| Phạm vi | MASTER_PROMPT Phase14; trình bày repository hiện có |

Điểm vào là [README tiếng Anh](../../README.md) và [README tiếng Việt](../../README.vi.md). Hai bản có cùng 26 nhóm nội dung và đường dẫn trực tiếp tới 12 bộ tài liệu BA cùng website demo. Đây là trình bày sản phẩm/tài liệu đã làm, không tạo CV, câu trả lời phỏng vấn hoặc slide của Phase16.

## Lộ trình đọc 2–3 phút

1. Đọc overview, bài toán, giải pháp và scope ở README để biết dự án giải quyết gì.
2. Mở [case study](CASE_STUDY.md): chọn một quyết định, xem đường truy từ yêu cầu đến test thay vì đếm file.
3. Xem ảnh website/báo cáo thật và [giới hạn bằng chứng](EVIDENCE_GUIDE.md).
4. Dùng [repository map](REPOSITORY_MAP.md) để đi sâu BRD/SRS/BPMN/model/API/RTM và QA.

## Đầu ra

| Đầu ra | Vai trò |
|---|---|
| Hai README | Tổng quan, 26 nhóm, preview và điều hướng song ngữ |
| [Repository map](REPOSITORY_MAP.md) | Ánh xạ cấu trúc gợi ý sang canonical paths đang dùng |
| [Case study](CASE_STUDY.md) | Phân tích ba quyết định và giới hạn kết quả |
| [Evidence guide](EVIDENCE_GUIDE.md) | Phân biệt design/runtime/local/online/CI và lỗi còn mở |
| [Asset credits](../../ASSET_CREDITS.md) | Điểm vào nguồn ảnh/logo/font và screenshots |
| [Manifest](portfolio-map.json) | Danh sách section, navigation và SHA256 ảnh/sơ đồ |
| [Checker](../../scripts/check_portfolio.py) | Kiểm section/link/ảnh nguồn, không thay product tests |
| [Self-review](../project-control/REVIEW_PHASE14.md) | Phản ví dụ, quyết định và phạm vi hoàn thành |

Không di chuyển tài liệu gốc hoặc tạo repository thay thế. Tên repo hiện hành là modeva-fashion-commerce, đã có remote và Render liên kết; tên trong prompt là gợi ý cấu trúc được điều chỉnh theo framework. Hình mới không được tạo để giả bằng chứng runtime. Nội dung trước khi viết lại README được giữ trong [Git baseline](https://github.com/conghung1234/modeva-fashion-commerce/tree/e8ce730d3b902425a1a727a4a9f752f33715e1b2).

## Kiểm tra

Chạy `python -X utf8 scripts/check_portfolio.py` và `python -X utf8 scripts/check_documents.py`. Product/CI evidence chỉ nhận theo đúng SHA và phạm vi trong Evidence Guide. Việc Git push thành công không chứng minh Render đã sync hoặc toàn bộ hành trình online đã đạt.

## Kết quả kiểm chứng mốc portfolio

[CI tài liệu f5cb9e3](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51086388236) đã Success: hai entry point,26nhóm/bản,12BA shortcuts,7visualhash ở commit đó và toàn bộ local links/IDs. Bổ sung hash logo trong bản chốt thành8visuals; hai checker local đạt439Markdown/331DocumentIDs/17948links. Đây là kiểm tra tài liệu, không product regression hoặc live acceptance. Workflow fullapplication của cùng commit được theo dõi riêng; không thay bằng kết quả workflow tài liệu.

Sau mốc này dừng theo yêu cầu, chờ người dùng giao việc tiếp.
