"""Check local Markdown links, explicit anchors, document IDs and text hygiene."""

from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
files = sorted(p for p in ROOT.rglob("*") if p.is_file() and ".git" not in p.parts
               and p.suffix in {".md", ".csv", ".json", ".py", ".bpmn", ".cjs", ".ps1", ".svg", ".mmd"})
errors = []
doc_ids = {}
link_count = 0
for path in files:
    content = path.read_text(encoding="utf-8")
    if "\ufffd" in content:
        errors.append(f"{path.relative_to(ROOT)}: replacement character")
    if re.search(r"gh[pousr]_" + r"[A-Za-z0-9]{30,}|github_pat_" + r"[A-Za-z0-9_]{30,}|-----BEGIN " + r"(?:RSA |EC |OPENSSH )?PRIVATE KEY-----", content):
        errors.append(f"{path.relative_to(ROOT)}: possible secret")
    if path.suffix != ".md":
        continue
    anchors = re.findall(r'<a id="([^"]+)"></a>', content)
    if len(anchors) != len(set(anchors)):
        errors.append(f"{path.relative_to(ROOT)}: duplicate explicit anchor")
    for doc_id in re.findall(r"\| Document ID \| (DOC-[A-Z]+-\d+) \|", content):
        if doc_id in doc_ids:
            errors.append(f"Duplicate Document ID: {doc_id}")
        doc_ids[doc_id] = path
    for target in re.findall(r"\]\(([^)]+)\)", content):
        if "://" in target or target.startswith("mailto:"):
            continue
        target = target.strip("<>")
        base, separator, anchor = target.partition("#")
        destination = (path.parent / base).resolve() if base else path
        link_count += 1
        if not destination.exists():
            errors.append(f"{path.relative_to(ROOT)}: missing {target}")
        elif separator and f'id="{anchor}"' not in destination.read_text(encoding="utf-8"):
            errors.append(f"{path.relative_to(ROOT)}: missing explicit anchor {target}")
if errors:
    raise SystemExit("\n".join(errors))
print(f"Passed: {sum(p.suffix == '.md' for p in files)} Markdown files, "
      f"{len(doc_ids)} unique business Document IDs, {link_count} local links/anchors; "
      "UTF-8/replacement-character and limited secret-pattern checks. No external URL or product tests.")
