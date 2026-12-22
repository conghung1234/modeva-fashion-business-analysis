# Sổ lỗi và triage

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-269 |
| Giai đoạn | Phase13 — Deployment & Handover verification |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

| ID | Surface / counterexample | Severity | Disposition | Evidence |
|---|---|---|---|---|
| DEF-QA-001 | Generator RTM còn nhãn cũ; --check khác file đã đổi cách hiển thị | S3 — documentation tooling | Fixed: đồng bộ nhãn, thêm runtime overlay; generator --write/--check được xác minh, không đổi103 quan hệ gốc | scripts/traceability_pipeline.py; RTM.md; CI step |
| HIST-DATA-001 | CI Phase10 de3f05d test đạt nhưng gom ảnh trỏ thư mục footer cũ | S3 — validation tooling | Closed trước Phase11: c7b85e5 nhận env output path; giữ failed run lịch sử | ../project-control/REVIEW_PHASE10.md |

Không phát hiện bug sản phẩm mới không đồng nghĩa full scope không có lỗi.9 blocker là gap triển khai/đo đã biết, không ghi là defect đã sửa hoặc test Passed. Không tạo lỗi giả chỉ để có Defect Log. Lỗi mới giữ ID, requirement, điều kiện tái hiện, expected/actual, owner, severity và bằng chứng trước/sau khi triage.
