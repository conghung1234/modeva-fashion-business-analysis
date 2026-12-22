"""Check handover/config artifacts. No hosting deployment or product test claim."""
from pathlib import Path
import json
import subprocess
import os
import sys

ROOT=Path(__file__).resolve().parents[1]
BASE=ROOT/'docs/13-deployment-handover'
source=json.loads((BASE/'handover-map.json').read_text(encoding='utf-8'))
assert len(source['documents'])==20 and len({d['file'] for d in source['documents']})==20
for n,d in enumerate(source['documents'],242):
    path=BASE/d['file']
    assert path.is_file() and len(path.read_text(encoding='utf-8'))>500
    assert f'| Document ID | DOC-SPEC-{n} |' in path.read_text(encoding='utf-8')
assert source['onlineDeployment']['status']=='Blocked' and source['onlineDeployment']['url'] is None
assert source['onlineDeployment']['ownerConfirmedNoAccounts'] is True
assert (ROOT/'Dockerfile').is_file() and (ROOT/'render.yaml').is_file()
for name in ['runtime-config.mjs','start.mjs','infrastructure.mjs','smoke.mjs']:
    subprocess.run(['node','--check',str(ROOT/'deploy'/name)],check=True,cwd=ROOT)
subprocess.run(['node','--check',str(ROOT/'scripts/release-validation.mjs')],check=True,cwd=ROOT)
env={**os.environ,'MODEVA_DEPLOY_ENV_FILE':'deploy/.env.deploy.example'}
subprocess.run(['docker','compose','-f','docker-compose.deploy.yml','config','--quiet'],check=True,cwd=ROOT,env=env)
print('Passed: 20 handover deliverables/unique IDs, explicit no-account online blocker, deployment JavaScript syntax and Docker Compose configuration. Render provider validation remains Not Run until an authorized account exists. Documentation/config checks only.')
