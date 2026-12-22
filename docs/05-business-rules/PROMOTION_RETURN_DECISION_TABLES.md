# MODEVA — Decision Tables khuyến mãi và trả hàng core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-095 |
| Phần / trạng thái | bước 05.03; Draft/Proposed, mọi dữ liệu/tình huống mô phỏng |

Nguồn sửa: [promotion-return-model.json](promotion-return-model.json), sinh/kiểm bằng [pipeline](../../scripts/promotion_return_pipeline.py). Dùng [Promotion Rules](PROMOTION_RULES.md), [Return/Refund Rules](RETURN_REFUND_RULES.md), tái dùng [trần/hoàn tiền](PAYMENT_RULES.md#refund-cap) và [bảng kho](INVENTORY_DECISION_TABLES.md). Không test API/database thật, không rule shop đã được phê duyệt.

Dấu `-` nghĩa không ảnh hưởng kết quả dòng. PR-DT01/02 giả định đã kiểm quyền/proof/scope trước tra operation/usage riêng tư. Replay chỉ khi đúng ý định/nội dung gốc; key khác payload phải Conflict. Valid bao gồm một mã core, đầy đủ căn cứ/tổng/rounding/hiệu lực/tương thích/eligibility và version. Available phải đủ cả quota tổng và theo khách; identity chưa rõ là Unknown. Allow khôi phục bao gồm kết quả/policy/authority/phần usage chưa xử lý, không chỉ có request hủy.

<a id="pr-dt01"></a>
## PR-DT01 — Chốt ưu đãi core theo bản và quota

| Dòng | Operation/nội dung | Rule/hiệu lực/basis/tương thích | Quota tổng/theo khách tại ghi | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | Replay | - | - | Tra kết quả/snapshot cũ đúng scope, không chiếm lượt/SKU thêm hoặc đổi giá đơn vì rule mới. |
| 2 | Conflict | - | - | Cùng key khác nội dung giữ việc tra, không overwrite hoặc tạo cam kết mới mù. |
| 3 | New | Invalid | - | Nêu điều kiện không đạt, giữ giỏ để chọn/đồng ý lại; không commit mã hoặc giảm tiền tay. |
| 4 | New | Unknown | - | Chờ rule/rounding/nguồn/phí cần cho tổng, không hứa đã chốt thành công. |
| 5 | New | Valid | Exhausted | Quota tổng hoặc theo khách không đủ, không ưu tiên kênh hoặc giả identity. |
| 6 | New | Valid | Unknown | Tra usage/identity/nguồn quota, không coi chưa rõ là còn lượt. |
| 7 | New | Valid | Available | Cam kết đúng usage cùng đơn/SKU/snapshot một lần sau tái kiểm mọi guard. |

<a id="pr-dt02"></a>
## PR-DT02 — Khôi phục usage đã có nguồn

| Dòng | Operation/nội dung | Usage gốc | Kết quả/authority/policy khôi phục | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | Replay | - | - | Trả kết quả khôi phục cũ, không tăng quota lần hai. |
| 2 | Conflict | - | - | Giữ nguồn xung đột, chưa sửa usage/counter. |
| 3 | New | Restored | - | Usage đã khôi phục đúng phần thì không tạo effect thêm dù request ID mới. |
| 4 | New | Unknown | - | Tra usage gốc/phần đã xử lý, không reset counter để khớp mong muốn. |
| 5 | New | Active | Deny | Giữ quyết định/lý do, không khôi phục. |
| 6 | New | Active | Unknown | Giữ chờ nguồn/policy, hủy request/hoàn phần không tự trả lượt. |
| 7 | New | Active | Allow | Ghi restoration đúng usage/phần một lần; không xóa lịch sử hoặc bật lại campaign hết hạn. |

<a id="pr-dt03"></a>
## PR-DT03 — Xét phương án trả theo đúng quyền và căn cứ

| Dòng | Quyền/proof/scope | Eligibility theo policy | Căn cứ cần cho phương án | Kết quả kỳ vọng |
|---|---|---|---|---|
| 1 | Denied | - | - | Không lộ/sửa case ngoài scope; chưa được đọc private order để xét tiếp. |
| 2 | Unknown | - | - | Chờ proof/scope, không dùng số điện thoại làm quyền. |
| 3 | Enough | Ineligible | - | Giữ yêu cầu/lý do/version/evidence hợp lệ, không xóa vì bị từ chối. |
| 4 | Enough | Unknown | - | Chờ rule/ngoại lệ/mốc rõ; quá hạn đơn lẻ hoặc hàng lỗi chưa đủ tự kết luận. |
| 5 | Enough | Eligible | Missing | Giữ chờ/bổ sung đúng phần, chưa hứa đã nhận đủ/hoàn/sẵn bán. |
| 6 | Enough | Eligible | Unknown | Tra nguồn nhận/kiểm/tiền cần cho phương án, không gán chưa rõ thành0. |
| 7 | Enough | Eligible | Enough | Đưa phương án tới người đủ authority và khách chọn khi cần; chưa tự refund/restock/đổi hàng. |

Ba bảng21 dòng bao phủ81 tổ hợp khớp duy nhất. Eligibility Ineligible cho ca quá hạn chỉ khi mốc/policy/ngoại lệ đã đủ căn cứ; nếu chưa rõ ngoại lệ thì Unknown. Căn cứ “Enough” theo phương án đã được policy cho phép, không ép mọi case phải nhận hàng trước khi xét hoặc coi hàng lỗi luôn bị từ chối. ReadyToAssess chưa là đã approve/hoàn/nhập kho; capability và guard thực thi còn riêng.

<a id="promotion-return-fixtures"></a>
## 19 fixture kỳ vọng

Giá trị VND nguyên ở kết quả, trừ ca cố ý có phần lẻ để chờ rounding. Mỗi fixture giá là quote, chưa usage/SKU/tiền; phí0 chỉ là giả định được nêu cho ca mẫu. Bộ dữ liệu không phải campaign, đơn hoặc bảng chính sách thật.

| Fixture | Tình huống | Kết quả kỳ vọng |
|---|---|---|
| PR-F01 | 400k giảm15% cap50k còn350k | QuoteOnly; giảm=50.000, tổng=350.000 VND; chưa chiếm lượt |
| PR-F02 | Thay bằng mã30k còn370k | QuoteOnly; giảm=30.000, tổng=370.000 VND; chưa chiếm lượt |
| PR-F03 | Đúng minimum300k | QuoteOnly; giảm=45.000, tổng=255.000 VND; chưa chiếm lượt |
| PR-F04 | Thiếu minimum1 VND | BelowMinimum; giảm=?, tổng=? VND; chưa chiếm lượt |
| PR-F05 | Hai mã core không tự ra320k | TooManyCoupons; giảm=?, tổng=? VND; chưa chiếm lượt |
| PR-F06 | Số giảm lẻ chưa có rounding | NeedsRounding; giảm=?, tổng=? VND; chưa chiếm lượt |
| PR-F07 | Phí chưa rõ không coi0 | NeedsFees; giảm=50.000, tổng=? VND; chưa chiếm lượt |
| PR-F08 | Giá sản phẩm đã giảm320k, mã30k được phép | QuoteOnly; giảm=30.000, tổng=290.000 VND; chưa chiếm lượt |
| PR-F09 | Tương thích giảm sản phẩm chưa rõ | NeedsCompatibility; giảm=?, tổng=? VND; chưa chiếm lượt |
| PR-F10 | Giảm vượt tiền hàng bị chặn, không clamp | InvalidDiscount; giảm=?, tổng=? VND; chưa chiếm lượt |
| PR-F11 | Biên hiệu lực giả định[start,end) | Theo riêng giả định[start,end):tại start được xét, trước end được xét, tại end hết hiệu lực; chưa chốt timezone/cut-off chung. |
| PR-F12 | Quá hạn rõ, không ngoại lệ áp dụng | Ineligible; giữ case, không tự refund/restock. |
| PR-F13 | Quá hạn nhưng ngoại lệ còn chưa rõ | Unknown; giữ case, không tự refund/restock. |
| PR-F14 | Nhận2/kiểm1 đạt1 lỗi, eligibility tiền riêng | H2 kiểm1 đạt/1 lỗi hoặc chờ → Q1/R0/H1/I0/A1;2 phần có thể đủ xét hoàn theo giả định policy, chưa gửi tiền. |
| PR-F15 | Đã giao3/đã trả1, yêu cầu3 vượt phần còn2 | Phần còn2, yêu cầu3 không đủ điều kiện xét toàn bộ; giữ case/lý do và phạm vi từng phần, không tự nhận hàng/hoàn. |
| PR-F16 | Hết L: chờ khách chọn, không tự đổi/hoàn | A0, giữ WaitChoice, không thay SKU/giữ hàng mới/hoàn tự động; FR-021 đầy đủ ngoài core. |
| PR-F17 | Restore1 lượt rồi replay không thêm, mã vẫn hết hạn | Used tổng100→99/theo khách2→1 một lần; replay giữ99/1, usage gốc còn và mã vẫn Expired. |
| PR-F18 | Hoàn phần không tự restore cả lượt | Policy khôi phục chưa rõ:WaitPolicy, used tổng/theo khách giữ100/2, không tự trả cả lượt. |
| PR-F19 | Rule cấm mã trên hàng đã giảm phải từ chối | Incompatible; giảm=?, tổng=? VND; chưa chiếm lượt |

PR-F08 chỉ một giảm sản phẩm có nguồn và một mã tương thích, không lách hai mã A/B. PR-F11 dùng mốc số trừu tượng, không phải thời hạn/ngày/timezone đã được chọn cho shop. PR-F12/13 không tự chọn W hoặc quyền ngoại lệ. PR-F17 chỉ khôi phục khi Given kết quả/policy/authority cho phép, không mở lại hiệu lực mã.

## Ba lịch sử tranh quota mô phỏng

- PR-H01:used tổng99/limit100, mỗi khách đủ điều kiện riêng; A cam kết trước dùng lượt100, B bị chặn dù quote trước còn lượt.
- PR-H02:đảo thứ tự, B thắng/A bị chặn, không ưu tiên kênh.
- PR-H03:tổng còn nhiều nhưng cùng một khách có used1/limit2, hai đơn khác nhau cùng quote đủ; chỉ một được cam kết, used khách2 và tổng90→91.

Đơn vị một lượt/đơn là giả định riêng của fixture. Lịch sử là hai/ba thứ tự kiểm nhất quán kỳ vọng, chưa transaction đồng thời/database lock/rollback thật. Kho/đơn/quota/snapshot phải chốt nhất quán khi triển khai; timeout chưa đủ giải phóng hoặc khôi phục lượt. Không có account Guest giả hoặc reset usage để vượt giới hạn.

## Trace FR/UC/AC đã có

| Story | FR | UC | AC nguồn |
|---|---|---|---|
| [US-009](../04-requirements-specification/user-stories/US-009.md) | FR-017, FR-018 | UC-009 | [AC-025](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-025), [AC-026](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-026), [AC-027](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-027) |
| [US-036](../04-requirements-specification/user-stories/US-036.md) | FR-019, FR-017, FR-018 | UC-022 | [AC-106](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-106), [AC-107](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-107), [AC-108](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-108) |
| [US-018](../04-requirements-specification/user-stories/US-018.md) | FR-020 | UC-018 | [AC-052](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-052), [AC-053](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-053), [AC-054](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-054) |
| [US-030](../04-requirements-specification/user-stories/US-030.md) | FR-020, FR-023 | UC-018, UC-020 | [AC-088](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-088), [AC-089](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-089), [AC-090](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-090) |
| [US-019](../04-requirements-specification/user-stories/US-019.md) | FR-022 | UC-018, UC-019 | [AC-055](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-055), [AC-056](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-056), [AC-057](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-057) |
| [US-029](../04-requirements-specification/user-stories/US-029.md) | FR-015, FR-010, FR-018 | UC-017 | [AC-085](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-085), [AC-086](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-086), [AC-087](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-087) |

Trace ở mức story/cụm hành vi để đối chiếu refinement, không khẳng định mỗi fixture kiểm từng AC/FR hoặc đã có TC. FR-021/041 giữ boundary ngoài core, không cấp story mới hoặc nhận là đã triển khai. Model/source AC không đổi; PR-F/PR-H/PR-DT là nhãn cục bộ, không ID test canonical.

UI cần giữ giỏ/nội dung case khi lỗi, nêu rõ thay đổi tại commit/lý do mã bị chặn và phần điều kiện chờ; tách yêu cầu/nhận kiểm/quyết định/tiền. Xem [hướng UI core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff). Chưa prototype/Screen/API, UX/product/UAT/gate8 hoặc thanh toán thật; OQ/policy chưa đủ vẫn chờ/từ chối đúng phạm vi.
