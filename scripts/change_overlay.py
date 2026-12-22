"""Append a source-controlled change addendum without rewriting design baselines."""
import json
import os
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / 'docs/12-change-management/impact-overlay.json'
MARKER = '<!-- change-management-overlay -->'


def append_change(text, path, *, normalize=False):
    # Keep the user's public display labels used since the brand refresh.
    if normalize:
        text = re.sub(r'(?<![A-Za-z0-9_])(?<!SIM-)P(0[3-9])(?:[-.](\d{2}))?', lambda m: 'bước '+m[1]+('.'+m[2] if m[2] else ''), text)
    key = Path(path).resolve().relative_to(ROOT).as_posix()
    source = json.loads(SOURCE.read_text(encoding='utf-8'))
    item = source['documents'].get(key)
    if not item:
        return text
    # Idempotent even for documents with generated sections inside editable text.
    text = text.split(MARKER)[0].rstrip()
    spec = os.path.relpath(ROOT / 'docs/12-change-management/CR-001.md', Path(path).parent).replace('\\', '/')
    trace = os.path.relpath(ROOT / 'docs/12-change-management/IMPACT_AND_TRACE.md', Path(path).parent).replace('\\', '/')
    return text + '\n\n' + MARKER + '\n\n## Change addendum — CR-001 / Phase12\n\n' + item + '\n\n' + f'Đặc tả/acceptance riêng: [CR-001]({spec}); [impact và bằng chứng hiện hành]({trace}). Baseline phía trên được giữ để so trước/sau; trạng thái execution mới không tự sửa toàn bộ acceptance lịch sử. Quyết định triển khai mô phỏng theo DEC-155, chưa business sign-off.\n'
