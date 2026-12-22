# Rà soát bước 02.05 — Catalogue, MoSCoW và coverage Phase 2

| Thuộc tính | Giá trị |
|---|---|
| Review ID | CTRL-REVIEW-008 |
| Version / ngày soạn | 0.1 / 2026-12-19 |
| Loại | Review nội bộ cùng người soạn có AI hỗ trợ, kiểm cấu trúc/số liệu bằng Python |
| Trạng thái | Đủ đầu ra/review nội bộ bước 02.05 và 12 loại hồ sơ Phase 2; chưa baseline hoặc gate code |

## Đầu vào và đầu ra

Đã đọc prompt bước 02.05, phần Phase 2 gốc, Scope/BO/ASM, hồ sơ bước 02.01…04 và trạng thái quản lý. Git đầu phiên sạch, main local/remote cùng `84d629db69e75ae66fb5ba4dc4ff04241aa7ebf0`. Người dùng giao đúng bước 02.05 và cho phép công bố đủ/commit/push từng phần đã kiểm. Không có AGENTS.md áp dụng được tìm thấy ở repository hoặc các thư mục cha/đầu ra đã kiểm.

| Đầu ra | Nội dung hoàn thành | Giới hạn |
|---|---|---|
| [REQUIREMENTS_CATALOGUE.md](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md) | 80 ID: 10 BR/9 SHR/41 FR/15 NFR/5 TR; chi tiết và mapping ngược 21 CND | Mức elicitation, chưa BRD/SRS/FRD/AC/TC hoặc implementation |
| [requirements-catalogue.csv](../02-requirement-elicitation/requirements-catalogue.csv) | Nguồn chỉnh sửa, 80 dòng/19 cột, đủ 10 trường bắt buộc cùng classification/trace/OQ/phạm vi/lý do/cách kiểm | Mọi dòng Simulated; 21 Proposed, 59 Needs clarification; không Approved/Implemented |
| [MOSCOW_PRIORITIZATION.md](../02-requirement-elicitation/MOSCOW_PRIORITIZATION.md) | Quy tắc, trade-off, phân bố, lý do/BO/hệ quả hoãn/dependency đủ 80 ID | Đề xuất core, chưa fit capacity hay phê duyệt scope/budget |
| [OPEN_QUESTIONS_LOG.md](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md) | 24 OQ: thêm 021…024; OQ-016 rõ thêm một phần | 8 Partially clarified — Proposed/16 Open/0 Closed; không chốt policy/ngưỡng tùy ý |

[Pipeline](../../scripts/requirements_pipeline.py) đọc CSV và sinh/kiểm cả catalogue/MoSCoW bằng `--write`/`--check`; tham số `--include-moscow` dùng ở các increment trước vẫn được nhận. [Checker tài liệu](../../scripts/check_documents.py) đã thêm guard anchor trùng. Đây là script tài liệu được phép trước gate, không phát triển ứng dụng.

## Kiểm tra đã chạy

| Kiểm tra | Kết quả / bằng chứng |
|---|---|
| CSV/schema/ID | Passed: 80 dòng, đúng 19 trường không trống; ID duy nhất/liên tiếp trong từng loại; name/description không trùng nguyên văn; trạng thái/priority/evidence hợp lệ |
| Đồng bộ bản xuất | Passed: `python -X utf8 scripts/requirements_pipeline.py --write`, sau đó `--check`; Markdown và MoSCoW khớp CSV, mỗi ID đúng một lần/đúng nhóm; đủ hàng priority/lý do/hệ quả |
| Truy nguồn | Passed: source file/anchor tồn tại, mỗi dòng có nguồn gốc trực tiếp từ transcript/Scope/prompt và có thể thêm nguồn phân tích; các mục suy ra từ prompt không giả là lời stakeholder |
| Phân rã và dependency | Passed: parent đúng tầng BR→SHR→FR, NFR/TR đóng góp BR/SHR; không tự tham chiếu, không có dependency vòng, Must không phụ thuộc mục ưu tiên thấp hoặc sau core. Parent/OQ không bị dùng như cùng một loại dependency |
| Coverage CND/BO | Passed: mapping đủ 21 CND, BO-001…009; CND/BO/PP/OQ không bị đếm như requirement mới; BR-010 bổ sung góc nguồn hàng/bổ sung kho, không tạo BO thứ mười |
| Kiểm độc lập | Passed: Python đọc CSV riêng kiểm số đếm, so tên/description/class/status/lý do/hệ quả trong từng block Markdown; graphlib kiểm thứ tự dependency; đọc trạng thái từng block OQ |
| Bảy kiểm từ chối | Passed: mô phỏng trong bộ nhớ các đầu vào ID trùng, ô trống, OQ-999, parent sai tầng, demote dependency của Must, dependency vòng và anchor Markdown trùng; cả bảy bị checker từ chối. Không sửa CSV gốc khi thử |
| OQ | Passed: partial đúng 001/003/004/006/007/010/013/016, 16 Open/0 Closed. 021 hiệu năng, 022 restore, 023 notification conditional, 024 review/moderation có nguồn/owner/mốc/tiêu chí đóng |
| Chất lượng nội dung | Review nội bộ: BR là nhu cầu kinh doanh, SHR là nhu cầu vai trò, FR là hành vi, NFR là ràng buộc, TR là chuyển tiếp. Một nhóm năng lực ở mức catalogue vẫn cần phân rã/định lượng tại Phase 4, không gọi số lượng này là đã đủ mọi đặc tả |
| Baseline và simulation | Passed qua đối chiếu: không thay ASM/BO/nhân sự, không biến survey thành actual, không đặt TTL/7–30 ngày/hạn mức duyệt/p95/RPO/RTO hoặc giả kết quả test. Ba loại source nội bộ cùng người soạn không là triangulation độc lập |
| File/link/encoding | Passed: `python -X utf8 scripts/check_documents.py` trên 55 Markdown/29 business Document ID duy nhất; link/anchor nội bộ tồn tại, không anchor trùng; đọc UTF-8, không replacement character |
| Git/public | `git diff --check` và staged check Passed; không thấy mẫu credential/private key phổ biến trong các file được quét. Kiểm pattern giới hạn, không phải kiểm toán bảo mật đầy đủ |
| App build/test/UAT/pilot, Phase 8 gate | **Not Run**: chưa có ứng dụng; các kiểm CSV/tài liệu và guard không phải product tests hoặc phê duyệt kinh doanh |

Các kiểm độc lập/bảy trường hợp từ chối được chạy bằng Python trực tiếp trong phiên. Hai script đã lưu tái chạy các kiểm tra dữ liệu/bản xuất và file/link/ID. Chỉ rà trùng nguyên văn bằng máy; phân biệt trùng nghĩa thực hiện qua review cấp độ/năng lực, không tuyên bố tự động hiểu hết ngữ nghĩa.

### Lỗi đã phát hiện và sửa

Sau increment đầu, review bản xuất phát hiện vòng lặp in toàn bộ 80 dòng dưới mỗi loại, trong khi CSV không trùng. Đã lọc đúng Classification, thêm kiểm danh sách anchor theo CSV/đúng nhóm và guard anchor trùng toàn repository; kiểm độc lập xác nhận bản hiện tại có đúng 80 block. Sửa/push bằng commit mới `442a7fc`, không rewrite hoặc giấu commit có lỗi. Không để lỗi này trong kết quả cuối.

## MoSCoW và khả năng nhận core

68 Must/9 Should/1 Could/2 Won't core là số dòng gồm nhiều tầng; riêng FR 30/8/1/2. Không tính tỷ lệ này thành effort hoặc % sản phẩm. Toàn vẹn/quyền/audit/hậu mãi cần cho core nên không hoãn chỉ để giảm số Must; có 59 dòng Needs clarification, còn phải phân rã/ước lượng/phân bổ capacity trước gate. **Chưa chứng minh** tập core này tương đương 400 giờ/48 triệu quy đổi hoặc đã nằm trong một lịch được chấp nhận.

FR-007 Should/core có workaround bàn giao có chủ thể/căn cứ từ FR-004. FR-021 workflow đổi tự động để sau nhưng core vẫn FR-020/022 và kiểm cam kết SKU khi hứa thay. FR-041 stacking Should/full scope; FR-034 wishlist/FR-038 review Won't core vẫn thuộc full scope bắt buộc. FR-039 notification Could/Conditional design chưa được chọn hoặc hứa gửi thật. Không biến một voucher/core thành cắt yêu cầu gốc.

## Đối chiếu phạm vi chức năng prompt gốc

Các số A/B dưới đây là số mục trong phần Phase 9 của [prompt gốc](MASTER_PROMPT.txt), dùng để kiểm không mất phạm vi; không phải ID implementation/TC. Ánh xạ là năng lực cấp catalogue, chưa bằng chứng đã code.

| Mục website khách | Requirement bao phủ |
|---|---|
| A01 Trang chủ | FR-002 |
| A02 Danh mục | FR-001/002 |
| A03 Bộ sưu tập | FR-033 (sau core) |
| A04 Tìm kiếm | FR-002 |
| A05 Lọc giá/size/màu/danh mục | FR-002 |
| A06 Sắp xếp | FR-002 |
| A07 Chi tiết sản phẩm | FR-002 |
| A08 Chọn biến thể | FR-001/002/008 |
| A09 Hướng dẫn size | FR-001/002, NFR-014 |
| A10 Kiểm tồn | FR-003/010 |
| A11 Đăng ký | FR-029 |
| A12 Đăng nhập | FR-029 |
| A13 Đăng xuất | FR-029 |
| A14 Hồ sơ cá nhân | FR-029 |
| A15 Địa chỉ | FR-005/029 |
| A16 Yêu thích | FR-034 (sau core) |
| A17 Giỏ | FR-008 |
| A18 Voucher | FR-017/018/041 |
| A19 Checkout | FR-009 |
| A20 COD | FR-012 |
| A21 Online mô phỏng | FR-013 |
| A22 Xác nhận đơn | FR-006/009/014 |
| A23 Lịch sử đơn | FR-029 |
| A24 Theo dõi trạng thái | FR-014/028 |
| A25 Hủy có điều kiện | FR-015 |
| A26 Yêu cầu đổi/trả | FR-020/021/022 |
| A27 Review đã mua | FR-038 (sau core) |
| A28 Chính sách giao/đổi trả | FR-031 |
| A29 Liên hệ | FR-031 |
| A30 Giới thiệu thương hiệu | FR-031 |

| Mục quản trị | Requirement bao phủ |
|---|---|
| B01 Dashboard | FR-027/037 |
| B02 Biểu đồ ngày/tháng/năm | FR-037 |
| B03 Danh mục | FR-001 |
| B04 Sản phẩm | FR-001 |
| B05 SKU/màu/size | FR-001 |
| B06 Hình ảnh | FR-001/033, NFR-014 |
| B07 Tồn kho | FR-003/010/025 |
| B08 Nhập kho | FR-023 |
| B09 Điều chỉnh tồn | FR-024 |
| B10 Lịch sử kho | FR-025 |
| B11 Nhà cung cấp | FR-035 |
| B12 Quản lý đơn | FR-006/014/016 |
| B13 Xác nhận/xử lý | FR-014 |
| B14 Trạng thái giao | FR-014/028/032 |
| B15 Hủy | FR-015 |
| B16 Khách hàng | FR-005 |
| B17 Nhân viên | FR-030 |
| B18 Phân quyền | FR-030, NFR-001/002 |
| B19 Khuyến mãi | FR-019/041 |
| B20 Voucher | FR-017/018/019 |
| B21 Đổi trả | FR-020/021 |
| B22 Hoàn tiền mock | FR-022 |
| B23 Review moderation | FR-038 |
| B24 Báo cáo | FR-026/027/037 |
| B25 Excel/CSV | FR-040, NFR-015 |
| B26 Nhật ký hoạt động | NFR-002, FR-016/025/028/030 theo loại tác động |
| B27 Tồn thấp | FR-036 |
| B28 POS MVP | FR-011 |

Vai trò Admin/Manager/Sales/Warehouse/Customer/Guest, quyền frontend/server và sở hữu dữ liệu: FR-029/030, NFR-001/006. ORD là nhiệm vụ/tập quyền, không tự tăng người hoặc thêm application role. Yêu cầu kỹ thuật Phase 9 D được giữ qua NFR-001…015, nguồn database/migration/seed Windows/Docker ở NFR-013; validation NFR-007, transaction/concurrency/retry NFR-003/004/005, dữ liệu/credential NFR-006, responsive/accessibility/lỗi/loading/empty NFR-007/008/009, báo cáo/export NFR-015. Pagination/performance cần refine tại OQ-021/Phase 4–6; không tự chốt công nghệ/phiên bản.

## Coverage 12 loại hồ sơ Phase 2

| Loại đầu ra theo prompt | Evidence | Trạng thái hồ sơ |
|---|---|---|
| 1. Elicitation Plan | [Plan](../02-requirement-elicitation/ELICITATION_PLAN.md) | Đã soạn, tracking tách khỏi lịch Planned |
| 2. Interview Questions | [Question bank](../02-requirement-elicitation/INTERVIEW_QUESTIONS.md) | 12 câu/vai trò ×6, giữ đầy đủ |
| 3. Simulated Transcripts | INT-001…006 liên kết tại Plan | 6 bản/72 cặp hỏi–đáp, nguồn/BA note tách riêng |
| 4. Meeting Minutes | MTG-001…003 liên kết tại Plan | 3 bản, action update ghi sau không backdate |
| 5. Customer Survey Questionnaire | [Questionnaire](../02-requirement-elicitation/SURVEY_QUESTIONNAIRE.md) | 19 câu, codebook/skip logic/cách tạo |
| 6. Simulated Survey Results | [Results](../02-requirement-elicitation/SURVEY_RESULTS.md), [CSV](../02-requirement-elicitation/survey-data.csv) | 80 tổng hợp/72 đủ điều kiện, không actual |
| 7. Observation Notes | [7 OBS](../02-requirement-elicitation/OBSERVATION_NOTES.md) | Walkthrough giấy, không quan sát thật |
| 8. Workshop Notes | [3 WKS](../02-requirement-elicitation/WORKSHOP_NOTES.md) | Role-play/6 WSD Proposed, không sign-off |
| 9. Requirements Catalogue | Catalogue/CSV ở bảng đầu | 80 dòng/5 loại/đủ trường, chưa baseline |
| 10. Pain Point Analysis | [9 PP](../02-requirement-elicitation/PAIN_POINT_ANALYSIS.md) | PB/BO/nguồn/giả thuyết/kiểm tiếp |
| 11. Conflict Resolution | [5 CFX](../02-requirement-elicitation/REQUIREMENT_CONFLICT_RESOLUTION.md) | Phương án/trade-off/khuyến nghị; OQ vẫn theo dõi |
| 12. Open Questions Log | Sổ ở bảng đầu | 24 mục/8 partial/16 Open/0 Closed |

Các mức tối thiểu Phase 2 về 6 transcript, 10–15 câu/vai trò, một survey/dataset, ba biên bản và năm conflict đã có. Về số lượng catalogue hiện có 10 BR/41 FR/15 NFR, nhưng không tuyên bố hoàn thành Phase 4: còn toàn bộ đặc tả/refinement, ít nhất 30 BRL/25 UC/40 US và AC/RTM… theo đúng lượt. Chưa có hoặc tạo giả API/TC/kết quả phần mềm.

## Kết luận, giới hạn và Git

Đủ đầu ra/review nội bộ **bước 02.05 và bộ hồ sơ Phase 2**; đề xuất bước 03.01 khi người dùng giao. Không có sign-off khách hàng, baseline kinh doanh thật, xác nhận effect/ROI hoặc điều kiện code. OQ cần giữ mở theo mốc, đặc biệt policy/permission/TTL/công thức/measurement/performance/restore. Không đổi assumption/BO chỉ vì đã có catalogue.

Đã push và đối chiếu local/remote sau từng nhóm: A [ebc8f3a](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/ebc8f3a829e0ee0e04cb13bfa47c14fba1d4ad43), bản sửa xuất [442a7fc](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/442a7fcab32224dfa5fee0cbb4afe888dbf0fd06), B [e977fbd](https://github.com/conghung1234/modeva-fashion-business-analysis/commit/e977fbd382f442d008e1eba7f745e542d80e4ec9). Nhóm C review/index/trạng thái được commit riêng sau kiểm; mã cuối tra Git log/remote sau push để tránh tự tham chiếu. Dừng sau bước 02.05, chưa thực hiện bước 03.01 hoặc code.
