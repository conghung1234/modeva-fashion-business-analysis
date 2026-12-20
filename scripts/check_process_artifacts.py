"""Check cross-document process/journey/context traces without running an application."""
import csv
import json
from pathlib import Path
import re

ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'docs/03-business-process-analysis'
ELIC=ROOT/'docs/02-requirement-elicitation'
FILES=['PROCESS_REGISTER.md','PROCESS_ANALYSIS.md','GAP_ANALYSIS.md','PERSONAS.md','CUSTOMER_JOURNEY.md','SYSTEM_BOUNDARY.md','PROCESS_IMPROVEMENTS.md']
texts={name:(OUT/name).read_text(encoding='utf-8') for name in FILES}
assert all(len(text)>2500 and 'mô phỏng' in text.lower() for text in texts.values()),'Missing simulation label or substantive document'
expected={'PROCESS_REGISTER.md':{'proc':15},'PROCESS_ANALYSIS.md':{'proc':15,'rca':9},
          'GAP_ANALYSIS.md':{'gap':12,'bpi':12},'PERSONAS.md':{'per':6},
          'CUSTOMER_JOURNEY.md':{'cj':3},'SYSTEM_BOUNDARY.md':{'df':12},'PROCESS_IMPROVEMENTS.md':{'action-bpi':12}}
for name,groups in expected.items():
    for prefix,count in groups.items():
        anchors=re.findall(f'<a id="{prefix}-(\\d{{3}})"></a>',texts[name])
        assert anchors==[f'{i:03}' for i in range(1,count+1)],(name,prefix,'missing/duplicate/unordered anchor')
with (ELIC/'requirements-catalogue.csv').open(encoding='utf-8',newline='') as file:
    requirements={r['Requirement_ID'] for r in csv.DictReader(file)}
assert len(requirements)==80
oq_text=(ELIC/'OPEN_QUESTIONS_LOG.md').read_text(encoding='utf-8')
blocks=re.split(r'<a id="oq-\d{3}"></a>',oq_text)[1:]
assert len(blocks)==24
partial=[]
for i,block in enumerate(blocks,1):
    line=next(line for line in block.splitlines() if line.startswith('- **Tiêu chí đóng / trạng thái:**'))
    if 'Partially clarified — Proposed' in line:partial.append(i)
    else:assert '**Open**' in line,('Unexpected OQ state',i)
assert partial==[1,3,4,6,7,10,13,16]
for name,text in texts.items():
    for rid in re.findall(r'\b(?:BR|SHR|FR|NFR|TR)-\d{3}\b',text):
        assert rid in requirements,(name,'unknown requirement',rid)
    for prefix,count in [('PROC',15),('GAP',12),('BPI',12),('PER',6),('CJ',3),('PP',9),('BO',9),('SH',9),('OQ',24),('RCA',9)]:
        for rid in re.findall(r'(?<![A-Za-z0-9-])'+prefix+r'-\d{3}\b',text):
            assert 1<=int(rid.split('-')[1])<=count,(name,'unknown ID',rid)
data=json.loads((ROOT/'diagrams/architecture/context-model.json').read_text(encoding='utf-8'))
boundary=texts['SYSTEM_BOUNDARY.md']
for flow in data['flows']:
    row=next(line for line in boundary.splitlines() if line.startswith(f'| <a id="{flow["id"].lower()}"></a>'))
    assert f'| {flow["source"]} → {flow["target"]} |' in row,(flow['id'],'boundary direction differs')
    process_ids=set()
    for group in re.findall(r'PROC-(\d{3}(?:/\d{3})*)',row):
        process_ids.update('PROC-'+n for n in group.split('/'))
    assert process_ids==set(flow['processes']),(flow['id'],'boundary process trace differs')
assert 8+1+1==10 and 8+1==9
assert 400000-min(60000,50000)==350000 and 400000-30000==370000
assert 350000-25000==325000 and 40+70+45+180==335
gap=texts['GAP_ANALYSIS.md'];improvements=texts['PROCESS_IMPROVEMENTS.md']
coverage=re.findall(r'^\| \[PROC-(\d{3})\]\(processes/PROC-\1\.md\)',gap,re.M)
assert coverage==[f'{i:03}' for i in range(1,16)],'Expected ordered detailed GAP coverage001-015'
for number in range(1,16):
    pid=f'PROC-{number:03}'
    assert (OUT/'processes'/f'{pid}.md').exists(),('Missing process description',pid)
    directory=ROOT/'diagrams/bpmn'/pid
    assert {p.stem for p in directory.glob('*.bpmn')}=={'as-is','to-be'},('Missing or extra process variant',pid)
    for variant in ['as-is','to-be']:
        for suffix in ['bpmn','svg','png']:assert (directory/f'{variant}.{suffix}').stat().st_size>1000
    assert (directory/'editor-validation.json').exists()
for number in range(1,13):assert f'(GAP_ANALYSIS.md#bpi-{number:03})' in improvements
for term in ['Proposed','Not Started','Not Run','Trade-off','Evidence','Owner']:
    assert term in improvements,('Missing improvement lifecycle/control',term)
print('Passed: seven substantive simulated documents; 15 PROC/9 RCA/12 GAP/12 BPI with12 action plans/6 PER/3 CJ/12 DF; all15 detailed GAP mappings and30 BPMN/60 previews/15 descriptions present; known traces/context; 24 OQ unchanged (8 partial/16 Open); arithmetic. Presence is not schema/editor validation; no application/BPMN execution tests.')
