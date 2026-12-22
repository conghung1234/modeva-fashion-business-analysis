# Điểm tiếp tục

Đang thực hiện Phase11: [bộ13 tài liệu](docs/11-testing/TEST_PLAN.md),137TC/127binding/10blocker và13SimulatedUAT. Lệnh hiện hành `pnpm verify:qa`/`verify:qa-evidence`; chưa chốt batch mới thì giữ Not Run, không lấy CI Phase10 thay Passed. Sau khi hoàn tất evidence/CI mới chuyển Phase12 Change Management.

Bước tiếp theo trong prompt chính là **Phase11 — Testing & Quality Assurance** (WP-11A/11B). Phase10 đã dựng bộ demo giao dịch: 160 sản phẩm/11 danh mục/638 SKU,50 khách/5 staff,300 đơn trong6 tháng,10 khuyến mãi, nhập/xuất/hủy/trả/hoàn có nguồn,56 review fixture và6 ví dụ trả/hoàn rồi mua thay thế. [Đặc tả, giới hạn và cách chạy](docs/10-demo-data/TRANSACTION_DATA_SPEC.md). Kết quả local/CI mới nhất ở [PROGRESS](PROGRESS.md); không lấy receipt lịch sử thay kết quả mới.

Mở demo đầy đủ ở <http://127.0.0.1:4800> bằng `pnpm demo:dev` sau build. Credential private `.credentials/phase10.json`; showcase cũ4700 và `.credentials/showcase.json` vẫn giữ. Seed/verify/export có ownership/checkpoint/fingerprint; không drop/reset DB, sửa checkpoint hoặc force đè khi người dùng đã đổi dữ liệu. Review nằm trong JSON fixture có purchase proof, không phải core review API; ví dụ đổi là trả/hoàn + mua độc lập, không native exchange.

Phase11 cần rà13 đầu ra của MASTER_PROMPT: Strategy, Plan, Scenarios, Cases, Test Data, Execution Report, Defect Log, Regression Checklist, UAT Plan/Scenarios/Checklist, Summary và Coverage Matrix. Tái sử dụng tài liệu tốt đã có; nối ít nhất100 TC có ý nghĩa tới requirement/actual runtime assertion và evidence. Phân biệt Passed/Failed/Blocked/Not Run, không nhân số case khi một test được dẫn hai nơi. Ưu tiên cạnh tranh sản phẩm cuối, quota/giá, payment replay, hủy/kho, đổi hết size, trả quá hạn, truy cập chéo đơn/vượt quyền và doanh thu sau điều chỉnh. Ghi Simulated UAT, không tự ký nghiệm thu nghiệp vụ.

Không mở lại lõi trả/hoàn đã xong nếu không có lỗi thực tế. Giữ giao diện trắng/xanh, haihero, Gợi ý nổi bật, Nam/Nữ/onesie và footer liên hệ. Chỉ commit mốc quan trọng kèm tests/docs/evidence; mốc xong thì push; không rewrite lịch sử.

Backlog chức năng còn: core review API, full exchange/history/incoming coverage, amendments nhiều phiên bản, POS/social và adapters thật.99business+2health so với112API/120AC vẫn partial; Phase10 data không biến scope core thành đầy đủ. Phase12 Change Management rồi các bước tài liệu/portfolio/deployment theo đúng prompt; chưa công bố URL production hoặc full UAT/load/restore/deploy Passed.
