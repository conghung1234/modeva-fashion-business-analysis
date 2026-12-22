"""Check CR documents/derived addenda and BPMN structure, not product execution."""
from pathlib import Path
import json
import re
import subprocess
import sys
import xml.etree.ElementTree as ET
from change_overlay import ROOT, SOURCE, append_change

folder = ROOT / 'docs/12-change-management'
for number in range(1, 4):
    text = (folder / f'CR-{number:03}.md').read_text(encoding='utf-8')
    assert [int(n) for n in re.findall(r'^\| (\d+)\. ', text, re.M)] == list(range(1, 17)), 'CR requires all 16 ordered impact/decision fields'
    assert 'Simulated' in text or 'mô phỏng' in text
for name in json.loads(SOURCE.read_text(encoding='utf-8'))['documents']:
    path = ROOT / name
    text = path.read_text(encoding='utf-8')
    assert text == append_change(text, path), f'Stale change addendum: {name}'

bpmn = ET.parse(ROOT / 'diagrams/bpmn/changes/CR-001.bpmn')
ns = {'b': 'http://www.omg.org/spec/BPMN/20100524/MODEL'}
process = bpmn.find('b:process', ns)
assert process is not None and process.attrib['isExecutable'] == 'false'
ids = [n.attrib['id'] for n in bpmn.iter() if 'id' in n.attrib]
assert len(ids) == len(set(ids)), 'Duplicate BPMN ID'
nodes = {n.attrib['id']: n for n in process if 'id' in n.attrib and not n.tag.endswith('sequenceFlow')}
flows = process.findall('b:sequenceFlow', ns)
for f in flows:
    assert f.attrib['sourceRef'] in nodes and f.attrib['targetRef'] in nodes
start = process.find('b:startEvent', ns).attrib['id']
reachable = {start}
while True:
    new = reachable | {f.attrib['targetRef'] for f in flows if f.attrib['sourceRef'] in reachable}
    if new == reachable:
        break
    reachable = new
assert set(nodes) == reachable, 'Unreachable BPMN node'
assert process.find('b:endEvent', ns).attrib['id'] in reachable

checks = [
    ['brd_pipeline.py', '--check'],
    ['specification_pipeline.py', '--document', 'srs', '--check'],
    ['rules_pipeline.py', '--check'],
    ['story_pipeline.py', '--check'],
    ['backlog_pipeline.py', '--check'],
    ['traceability_pipeline.py', '--check'],
    ['data_design_pipeline.py', '--check'],
]
for args in checks:
    subprocess.run([sys.executable, '-X', 'utf8', str(ROOT / 'scripts' / args[0]), *args[1:]], cwd=ROOT, check=True)
print('Passed: 3 simulated CRs / 16 fields each; current addenda; 7 source/view checks; BPMN XML IDs/references/reachability. Documentation checks only, no product tests or BPMN engine execution. Historical UX preview gate is not rerun as current UI acceptance.')
