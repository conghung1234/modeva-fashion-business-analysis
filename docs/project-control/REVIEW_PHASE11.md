# Review thực thi và hồ sơ QA

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-CTRL-REVIEW-061 |
| Nguồn | MASTER_PROMPT Phase11, AI_REVIEW_PROTOCOL, srs-template phần Verification |

Đây là tự review có hỗ trợ AI, không phải reviewer độc lập hoặc business sign-off. Giữ giao diện MODEVA và DB demo người dùng; các bài phá dữ liệu chỉ chạy trên namespace test sinh mới đã xác nhận rỗng và cleanup đúng ownership.

| Finding / counterexample | Consumer và test/assertion | Disposition |
|---|---|---|
| Có nhiều test nhưng thiếu hồ sơ QA có Actual/Status/Evidence theo TC | Catalogue137, một binding/file/title/report cho mỗi127 executable TC; testcase schema/source body hash kiểm qua unit | Tạo13 đầu ra vàCSV; không nhân count theo role/viewport/assertion |
| Report test cũ có thể bị dùng nhầm cho batch mới | insideRun so start/end report với command envelope; runner xóa output cũ trước batch | Unit stale/future report phải reject, không trộn pass từ Phase10 |
| Test skip/retry/expected failure bị nhận Passed | Adapter Vitest/Playwright đọc actual attempts và expectedStatus | Unit giữ Failed/Not Run; không dùng retry che failure |
| FR/AC được gán không đúng quan hệ | Guard kiểm AC thuộc story có FR giao với case;3 annotation ban đầu bị từ chối | Bỏ3 link sai; không thêm FR chỉ để vượt gate, không blanket join103paths |
| RTM generator không tái tạo file hiện hành | Trước sửa, traceability_pipeline.py --check AssertionError; diff chỉ nhãn hiển thị | Đồng bộ nhãn và thêm runtime overlay, giữ103paths/80requirements; --write/--check Passed |
| Coupon có thể hết hạn giữa preview và commit dù quote còn hạn | Checkout integration mới: coupon effectiveTo qua hạn, quote validUntil còn tương lai; reject COUPON_CHANGED và snapshot không effects | Test Passed; giữ guard nghiệp vụ, không nới policy |
| Master price thay sau đặt hàng có thể bị phản ánh ngược vào đơn | Checkout integration mới: tăng price100000, đọc own/raw revision và quote buyer mới | Snapshot/tổng cũ giữ nguyên, quote mới tăng100000; test Passed |
| Đổi size hết hàng được “chứng minh” bằng trả/hoàn rồi mua mới | TC Blocked native exchange và UAT-SIM-013 | Giữ Blocked; không dùng Phase10 replacement mapping thay native reserve/delta/consent flow |
| CI xanh bị hiểu là full scope/UAT production | Hard gate web mô phỏng và decision No-Go production công bố riêng; coverage ghi supporting examples | Test/UAT thật chưa có vẫn Not Run; load/restore/POS/review/native gaps giữ Blocked |
| Đợt chạy bị ngắt nhưng receipt pass cũ còn | running/interrupted/failure markers; qa:check từ chối latest incomplete run | Không công bố Passed nếu batch hoặc publication chưa xong |

Kết quả full/CI và source chính xác ghi tại [PROGRESS](../../PROGRESS.md), [Execution](../11-testing/TEST_EXECUTION_REPORT.md) và [Summary](../11-testing/TEST_SUMMARY_REPORT.md). Không lấy kiểm tài liệu hoặc unit kiểm adapter làm bằng chứng đạt các chức năng core chưa triển khai.


Chốt runtime: CI source `db40b70` [Success](https://github.com/conghung1234/modeva-fashion-commerce/actions/runs/51047314349),88unit/280integration/164Playwright;127TC Passed/10Blocked,12SimulatedUAT Passed/1Blocked.367hashes/103ảnh, archiveSHA256 và `verify:qa-evidence` Passed sau lấy artifact. Localfull dừng khiCIđãđủxanh, không nhận localfullPassed. Commit chốt chỉ docs/evidence, nguồn QA/application/case definitions giữ nguyên.
