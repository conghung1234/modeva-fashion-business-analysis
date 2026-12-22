# MODEVA — Quy tắc khuyến mãi cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-093 |
| Phần / phiên bản | bước 05.03 / 0.1 |
| Trạng thái | Draft/Proposed; mọi chương trình, số tiền và tình huống đều mô phỏng |
| Scope | FR-017/018/019 core; FR-041 full stacking giữ ngoài core |

Refinement của [BRL-014/015/033](../04-requirements-specification/BUSINESS_RULES_CATALOGUE.md), dựa trên [FRD](../04-requirements-specification/FRD.md), [UC-009](../04-requirements-specification/use-cases/UC-009.md), [UC-022](../04-requirements-specification/use-cases/UC-022.md) và [quyền](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md). Không biến ví dụ thành campaign thật hoặc tự đóng [OQ-004](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md#oq-004).

<a id="price-contract"></a>
## Căn cứ giá, minimum và cap

Mỗi rule cần có phiên bản, loại giảm, điều kiện khách/SKU, căn cứ tính minimum, căn cứ giảm, hiệu lực, cap/quota và tương thích với giảm sản phẩm. Các căn cứ có thể khác nhau; không dùng tổng gồm phí để vượt minimum nếu rule không cho phép. Chưa đủ rule/nguồn/phí/rounding thì nêu phần chưa rõ, chưa hứa tổng cuối.

| Thành phần | Công thức / điều kiện |
|---|---|
| Minimum | B_min là cơ sở xét ngưỡng theo rule; đạt khi B_min≥M theo định nghĩa minimum của ca mẫu. Không tự đổi sang tổng trước/sau giảm khác để đủ ngưỡng |
| Giảm phần trăm | D_raw=B_disc×p/100, p và B_disc đúng rule/nguồn. Nếu có cap đã cấu hình thì D=min(D_raw, cap), không giảm vượt cap |
| Giảm số tiền | D_raw=v; cap có cấu hình thì D=min(v, cap). Không tự coi “không có cap” là cap0 hoặc tự đặt cap mới |
| Giá trị hợp lệ | Số/căn cứ/đơn vị phải đủ; 0≤D≤B_disc≤tiền hàng thuộc phạm vi. Nếu tiền hàng sau giảm âm thì chặn và rà rule, không tự clamp hoặc sửa giá tay để che lỗi |
| Tổng | Tiền hàng sau mã=tiền hàng hiện hành đã xác minh−D. Tổng cần thanh toán còn cộng phí giao/phí hợp lệ khác theo nguồn. Phí chưa biết không mặc định0 |
| Snapshot | Lưu rule/bản, SKU/lượng, giá nguồn, căn cứ minimum/discount, D/cap/phí/tổng và nội dung khách đồng ý. Thay campaign hiện hành không đè snapshot đơn cũ |

**Fixture mô phỏng:** tiền hàng và hai căn cứ đều400.000 VND, minimum300.000, phí được giả định0 cho riêng ca này. Mã A giảm15%, cap50.000 cho D50.000/tổng350.000. Thay bằng mã B giảm30.000 cho tổng370.000. Hai mã A+B không thành320.000 trong core. Tại minimum300.000, giảm15% cho45.000/tổng255.000;299.999 chưa đạt. Đây không là mức minimum/cap mặc định của shop.

Nếu phần giảm sau cap còn lẻ, ví dụ333.333×15%=49.999,95 VND với cap50.000, và chưa có rounding thì chưa chốt số giảm/tổng; không tự chọn làm tròn lên/xuống. Nếu cap đã đưa phần giảm về giá trị nguyên thì không tự thêm một bước rounding khác. Nếu phí chưa rõ nhưng phần giảm đã đủ rule, có thể giải thích tiền hàng sau giảm cùng nhãn “Phí/tổng chưa xác định”, không coi đó là tổng khách đã đồng ý.

<a id="core-compatibility"></a>
## Một mã core và tương thích giảm sản phẩm

| Trường hợp | Hành vi |
|---|---|
| Một mã, không có giảm sản phẩm | Xét đủ rule/hiệu lực/minimum/cap/eligibility/quota; không mặc định đã hợp lệ vì mã tồn tại |
| Một mã + giảm sản phẩm, rule cho phép | Chỉ tính khi cơ sở/thứ tự/cap được chỉ rõ. Ví dụ giá hàng sau giảm sản phẩm có nguồn320.000, mã30.000 được phép áp lên cơ sở đó cho290.000 trước phí |
| Một mã + giảm sản phẩm, rule cấm | Từ chối mã cho tổ hợp đó với lý do; khách có thể chọn phương án hợp lệ và đồng ý lại, không tự bỏ giảm sản phẩm hoặc chọn giá thay khách |
| Chưa có rule tương thích/cơ sở | Giữ kết quả chưa đủ căn cứ, không tự cộng hoặc khẳng định mọi hàng sale đều được/không được áp |
| Hai mã cấp đơn | Từ chối tổ hợp trong core, đề nghị chọn/thay một mã. Không đổi tên một mã thành “giảm sản phẩm” để lách giới hạn |

Ví dụ290.000 là một giảm sản phẩm đã có nguồn cộng một mã được cho phép, khác hai mã A/B của ví dụ400.000. FR-041 đầy đủ sau core phải có bảng tổ hợp/nhóm/basis/thứ tự/cap/phân bổ hoàn/quota từng thành phần trước khi bật; field cấu hình không tự chứng minh đã đủ workflow đó.

<a id="validity-and-quota"></a>
## Hiệu lực và quota tại lúc chốt

Hiệu lực cần mốc bắt đầu/kết thúc, timezone/cut-off và quy ước biên đã quyết định. Fixture biên trong tài liệu kiểm riêng khoảng giả định `[start,end)`: tại start được xét, tại end hết hiệu lực; không tự áp quy ước hoặc timestamp này cho mọi campaign chưa chốt. Client clock/quote cũ không thay nguồn thời điểm và rule tại commit.

Quota tổng và theo khách phải cùng thỏa theo đơn vị sử dụng được định nghĩa. Fixture dùng một lượt cho một đơn cam kết, không mặc định đơn vị đó cho mọi loại ưu đãi. Nhận diện khách theo policy/proof có thật; không dùng số điện thoại đơn thuần để gộp hoặc tạo account Guest giả nhằm né giới hạn. Mã cần quota theo khách mà chưa đủ identity thì chờ/xét phương án không mã có consent, không âm thầm bỏ điều kiện.

Xem giá/nhập mã chưa chiếm lượt hoặc SKU. Khi tạo cam kết đơn, tái kiểm rule/version/hiệu lực/minimum/cap/tương thích, quota tổng/theo khách và SKU/snapshot tại cùng điểm ghi nhất quán. Một điều kiện đổi thì nêu thay đổi để khách chọn/đồng ý lại; không chốt theo quote cũ. Hai đơn tranh lượt cuối chỉ một được cam kết hợp lệ; không ưu tiên kênh và không giữ nửa quota khi phần SKU/đơn rollback.

<a id="usage-restoration"></a>
## Khôi phục lượt có nguồn, một lần

| Sự kiện | Tác động quota |
|---|---|
| Quote/thay mã trước chốt | Không usage để khôi phục |
| Gửi hủy/ACK chặn/chưa rõ kết quả | Chưa đủ căn cứ khôi phục |
| Hủy đã đủ kết quả và policy cho khôi phục | promotion.restore_assess theo authority xét usage gốc/phần chưa restore; handler promotion.commit_usage ghi đúng tác động một lần |
| Hoàn một phần/trả một phần | Không tự trả toàn bộ lượt. Phải xét policy/phân bổ của đúng đơn/usage; chưa đủ thì giữ chờ hoặc không khôi phục theo quyết định có nguồn |
| Replay/same intent | Tra kết quả gốc, không trừ used/tăng quota thêm. Cùng key khác nội dung giữ xung đột để xử lý |
| Campaign hết hạn/ngừng | Khôi phục được policy cho phép vẫn giữ lịch sử và hiệu lực hiện hành; không tự bật lại campaign hoặc reset mọi counter |

Giữ usage gốc, nguồn quyết định và bản ghi restoration liên kết; không xóa usage để làm đẹp báo cáo. promotion.configure/restore_assess có điều kiện authority; Admin kỹ thuật không tự quyền kinh doanh, Sales không sửa counter. Thiếu policy/reviewer/nguồn thì chờ/từ chối, không gọi handler vì số học còn chỗ.

<a id="promotion-trace"></a>
## Trace và đầu vào giao diện

| Story / UC | AC đã có | Điểm được làm rõ, chưa là kết quả test |
|---|---|---|
| [US-009](../04-requirements-specification/user-stories/US-009.md) / UC-009 | [AC-025](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-025), [026](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-026), [027](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-027) | Căn cứ/cap, một mã, quote chưa giữ lượt và tái kiểm khi chốt |
| [US-036](../04-requirements-specification/user-stories/US-036.md) / UC-022 | [AC-106](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-106), [107](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-107), [108](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-108) | Cấu hình/công bố đúng quyền, version/snapshot, quota và khôi phục |
| [US-029](../04-requirements-specification/user-stories/US-029.md) / UC-017 | [AC-085](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-085), [087](../04-requirements-specification/ACCEPTANCE_CRITERIA.md#ac-087) | Hủy có kết quả khác request/ACK; kho/tiền/quota theo rule riêng |

UI chỉ một ô mã/mã đang chọn, nút thay/xóa rõ; tách tiền hàng, giảm theo mã, cap, phí và tổng. Lý do sát ô mã: chưa đạt ngưỡng, hết hiệu lực/lượt, không tương thích hoặc đang xác minh. Khi thay đổi tại commit, giữ giỏ và xin lựa chọn lại, không báo đặt thành công giả. Dùng [UI direction core](../04-requirements-specification/REQUIREMENT_VALIDATION.md#web-design-handoff); chưa Screen ID/prototype hoặc kiểm UX.

[Bảng chốt quota](PROMOTION_RETURN_DECISION_TABLES.md#pr-dt01), [khôi phục usage](PROMOTION_RETURN_DECISION_TABLES.md#pr-dt02) và [fixture số học](PROMOTION_RETURN_DECISION_TABLES.md#promotion-return-fixtures) là ca kỳ vọng để review, không TC/product tests đã chạy.
