"""Validate Phase14 navigation and visual provenance; no product acceptance claim."""
from pathlib import Path
import hashlib
import json
import re
import subprocess

root = Path(__file__).resolve().parents[1]
manifest = json.loads((root / 'docs/14-github-portfolio/portfolio-map.json').read_text(encoding='utf-8'))
assert manifest['version'] == 'PORTFOLIO-1'
assert len(manifest['sections']) == len(set(manifest['sections'])) == 26
assert len(manifest['navigation']) == 12
for filename in manifest['readmes']:
    body = (root / filename).read_text(encoding='utf-8')
    for section in manifest['sections']:
        assert body.count(f'<a id="{section}"></a>') == 1, (filename, section)
    for target in manifest['navigation'].values():
        assert f']({target})' in body and (root / target).is_file(), (filename, target)
    assert 'https://modeva-demo.onrender.com' in body
    assert len(body.split()) < 1800, 'Keep the README skimmable; details belong in linked documents'

evidence = root / 'docs/09-development/evidence/phase13'
runtime = json.loads((evidence / 'validation.json').read_text(encoding='utf-8'))
deployment = json.loads((evidence / 'deployment.json').read_text(encoding='utf-8'))
receipt_hashes = {**runtime['screenshotSha256'], **deployment['screenshotSha256']}
for visual in manifest['visuals']:
    path = root / visual['path']
    assert path.is_file() and path.stat().st_size > 100
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    assert digest == visual['sha256'], visual['path']
    if '/evidence/' in visual['path']:
        assert receipt_hashes.get(visual['path']) == digest, 'Runtime image lacks matching receipt'
    if path.suffix == '.png':
        assert path.read_bytes().startswith(b'\x89PNG\r\n\x1a\n')
    if path.suffix == '.svg':
        assert '<svg' in path.read_text(encoding='utf-8')

tracked = subprocess.run(['git', 'ls-files', '-z'], cwd=root, capture_output=True, check=True).stdout.decode().split('\0')
assert not any(re.match(r'(?:\.credentials|\.backups|\.demo-data)/|\.env\.local$', p) for p in tracked)
print(f"Passed: 2 bilingual entry points, 26 sections each, 12 document shortcuts, {len(manifest['visuals'])} verified visual hashes; private paths untracked. Documentation checks only.")
