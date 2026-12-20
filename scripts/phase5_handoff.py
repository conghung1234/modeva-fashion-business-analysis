"""Shared current trace note for historical P04 requirement document views."""
from pathlib import Path

ROOT=Path(__file__).resolve().parents[1]


def append_handoff(text):
    if not (ROOT/'docs/05-business-rules/BUSINESS_RULES_REVIEW.md').is_file():return text
    return text.rstrip()+'''

## Refinement P05-04 — nguồn hiện có và điểm bàn giao

Các đoạn Planned/chưa thực hiện trong phạm vi P04-01/02 phía trên là **snapshot khi lập tài liệu**, không phủ nhận những phần được bổ sung sau đó. Đã có [catalogue BRL](BUSINESS_RULES_CATALOGUE.md), [27 UC](use-cases/README.md), [stories/AC](user-stories/README.md), [RTM/Excel](RTM.md) và [refinement/reporting Phase5](../05-business-rules/REPORTING_METRICS.md).

[Business Rules Review P05-04](../05-business-rules/BUSINESS_RULES_REVIEW.md) đối chiếu các tầng và ghi cách xử lý gap/policy còn mở. Định nghĩa số là Proposed có grain/kỳ/as-of/coverage, không tự chọn Delivered thành doanh thu hoặc đổi requirement/release. Đây là đầu vào thiết kế có điều kiện; Screen/API/TC/implementation, baseline và gate8 vẫn chưa hoàn thành. Không coi tài liệu hay fixture là sản phẩm đã chạy.
'''
