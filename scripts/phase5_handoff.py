"""Shared current trace note for historical P04 requirement document views."""
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]


def append_handoff(text):
    if not (ROOT/'docs/05-business-rules/BUSINESS_RULES_REVIEW.md').is_file():return text
    return text.rstrip()+'''

## Refinement P05-04 — nguồn hiện có và điểm bàn giao

Các đoạn Planned/chưa thực hiện trong phạm vi P04-01/02 phía trên là **snapshot khi lập tài liệu**, không phủ nhận những phần được bổ sung sau đó. Đã có [catalogue BRL](BUSINESS_RULES_CATALOGUE.md), [27 UC](use-cases/README.md), [stories/AC](user-stories/README.md), [RTM/Excel](RTM.md) và [refinement/reporting Phase5](../05-business-rules/REPORTING_METRICS.md).

[Business Rules Review P05-04](../05-business-rules/BUSINESS_RULES_REVIEW.md) đối chiếu các tầng và ghi cách xử lý gap/policy còn mở. Định nghĩa số là Proposed có grain/kỳ/as-of/coverage, không tự chọn Delivered thành doanh thu hoặc đổi requirement/release. Đây là snapshot đầu vào thiết kế P05-04. Hiện đã có [SIM-FND-1](../06-system-design/FOUNDATION_DECISIONS.md), [SIM-COM-1](../06-system-design/COMMERCE_DECISIONS.md), [OpenAPI](../06-system-design/api/openapi.yaml) và [gate review hiện hành](REQUIREMENTS_REVIEW.md). Quyết định mới chốt demo recognition/targets có version, không hồi tính fixture lịch sử; trạng thái triển khai/gate theo báo cáo mới. Không coi tài liệu hay fixture là sản phẩm đã chạy.
'''
