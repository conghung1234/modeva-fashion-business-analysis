# Review P08-01 — Requirement Review Gate core

| Thuộc tính | Kết quả |
|---|---|
| Control ID | CTRL-REVIEW-036 |
| Ngày / scope |2026-12-21 / Prompt37/P08-01, core theo steering hiện hành |
| Review / gate | Đã thực hiện review; **Blocked**, chưa Ready for Development |
| Bằng chứng | MÔ PHỎNG học tập; review nội bộ, không khách hàng/sign-off hoặc kinh nghiệm vận hành thật |
| Implementation / product tests | Not Started / Not Run |

Đầu ra: [REQUIREMENTS_REVIEW](../04-requirements-specification/REQUIREMENTS_REVIEW.md), DOC-SPEC-159; [nguồn review12mục/7findings](../04-requirements-specification/gate-review.json), [68MustHave](../04-requirements-specification/gate-must-have-review.json), [37checks thực và101input hashes](../04-requirements-specification/gate-check-evidence.json), [pipeline](../../scripts/requirements_gate_pipeline.py). Report chính99dòng; dữ liệu chi tiết giữ ởJSON, không viết thêm đặc tả/API trùng chỉ để qua gate.

## Kết luận và sửa nhỏ

5mục Passed chỉ ở mức hiện vật/nhất quán đã rà: BRD,AS-IS/TO-BE,database design,UI/UX,MVP scope.7mục Blocked do contract/policy/trace/acceptance chưa đủ; chưa code. Rà68Must =30FR/15NFR/10BR/9SHR/4TR, không bỏ yêu cầu không phảiFR. SHR009 cóNFR/TR con, không ép thànhscreen hoặc dùng số lượng120AC để nghiệm thu mọiFR.

7nhóm cần bổ sung: OpenAPI/corecontracts; decisionpack policy; identity/Guestproof/quyền/retention; exacttrace vàBRL004; targethiệunăng/restore; acceptance roll-up; reviewtíchhợp API–data–UI. Mỗi nhóm cópriority/owner mô phỏng/điều kiện đóng.15BRLgap paths gồm10core/6FR và5noncore;13coreScreen-gap paths gồm10nhánh chưaUS và3nhánh chưaexactmatch giữ rõ.24OQ khôngđóng,8partial/16Open.

SửaFIX-GATE01: functional-details.json/FRD020 “H→Q qua011” thành kiểm đạt có nguồn, tách nhận vật lý/hoàn tiền. FIX-GATE02: validation P04-07 có nhãn snapshot/link gate/44screens/12edges/DesignSystem mới. Chỉ làm rõ diễn đạt/trạng thái tài liệu, không đổi semantics, policy hoặc sourcepriority. Giữ mọi tài liệu lịch sử, nội dung phỏng vấn mô phỏng theo yêu cầu trước đây.

## Kiểm đã chạy

- 37checks thực exit0: catalogue/BRD/MVP/SRS/FRD/data/CRUD/quyền; process/BPMNstructural; UC/BRL/stories/backlog; rules/fixtures; architecture/DFD/Mongo;37BCESequences/27Activities qua các nguồn tương ứng; state/navigation; DesignSystem/UI/RTM/evidence/links. Không gọi structural là XSD/editor đã chạy lại.
- Gatepipeline `--check` kiểm12checklist/68Must/24OQ/gaps/knownsource/freshness/report.101input hashes được đối chiếu Gitindex, chuẩnLF cho text vàbytesraw cho binary; tái clone không phụ thuộcCRLF của máy hiện tại.
- UI không thay,4design manifests/54source refs/316ảnh khớpworktree/Gitindex. Không rerun browser suite khi source không đổi; không gọi đây là serverRBAC/transaction/race/UAT test.
- CSV yêu cầu,38BRL/27UC/40US/120AC,quyền,Mongo,UML,RTM vàworkbook so với a8db6b5 giữ nguyên. ChỉFRDverification vàvalidation note được sửa, cósource-viewcheck. Không giả định nghiệp vụ mới cần thêmASM.

Các kiểm UI–API–MongoDB,load,restore,clean setup/migration/seed,usability vàSimulatedUAT chỉ chạy sau implementation ở phần được giao. Thiếu acceptance target/contract hiện là blocker; thiếu kết quả test chưa cóapp không được dùng để bắt code trướcgate. Mọi productTestNotRun, không tạoBUG/TC/CR hoặcAPIID giả.

## Git / bước tiếp

NhómA [5a55f8d](https://github.com/conghung1234/modeva-fashion-commerce/commit/5a55f8dcae36c761ce8477ce220f6840f1a22341): gate report/68Must/evidence/pipeline/sửa nhỏ đãpush riêng`main`, xác minhHEAD/remote khớp. NhómB README/tracking/review saukiểm tiếp tụcpush riêng, hashcuối theoGitlog; khôngforce/rewrite.

Đề nghị lượt kế tiếp: P06-05 API nền tảngcore cùngdecisions cần cho contract →P06-06 APIgiao dịch/review →chạy lạiP08-01. Không tự chuyểnP09-01. TiếpDOC-SPEC-160/DEC-109/CTRL-REVIEW-037 khi cónội dung thật, SCR-045 chưacầncấp.
