"""Cache pinned public BPMN tool/schema assets locally; no application install."""
import argparse
import hashlib
import json
import os
import io
import tarfile
from pathlib import Path
import urllib.request
import urllib.error

ROOT=Path(__file__).resolve().parents[1]
manifest=json.loads((ROOT/'scripts/bpmn-toolchain.json').read_text(encoding='utf-8'))
parser=argparse.ArgumentParser();parser.add_argument('--cache',type=Path);args=parser.parse_args()
cache=args.cache or Path(os.environ.get('LOCALAPPDATA',Path.home()/'.cache'))/manifest['cache_directory_name']
records=[]
old_path=cache/'assets-manifest.json'
old={r['file']:r for r in json.loads(old_path.read_text(encoding='utf-8'))} if old_path.exists() else {}
schema_archive=None
for asset in manifest['assets']:
    path=cache/asset['file'];path.parent.mkdir(parents=True,exist_ok=True)
    provenance={'url':asset['url']}
    if not path.exists():
        try:
            with urllib.request.urlopen(asset['url'],timeout=45) as response:data=response.read()
        except urllib.error.HTTPError as error:
            if not asset['file'].startswith('schema/') or error.code!=403:raise
            if schema_archive is None:
                with urllib.request.urlopen(manifest['schema_fallback_archive'],timeout=45) as response:
                    schema_archive=tarfile.open(fileobj=io.BytesIO(response.read()),mode='r:gz')
            member='package/resources/bpmn/xsd/'+path.name
            data=schema_archive.extractfile(member).read()
            provenance={'url':manifest['schema_fallback_archive'],'member':member,'direct_source_status':'HTTP 403'}
        assert data and b'<html' not in data[:100].lower(),asset['url']
        path.write_bytes(data)
    elif asset['file'] in old:
        provenance={k:old[asset['file']][k] for k in ['url','member','direct_source_status'] if k in old[asset['file']]}
    data=path.read_bytes()
    records.append({'file':asset['file'],**provenance,'bytes':len(data),'sha256':hashlib.sha256(data).hexdigest()})
(cache/'assets-manifest.json').write_text(json.dumps(records,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
print(json.dumps({'status':'Passed','assets':len(records),'bpmn_js':manifest['bpmn_js_version'],'scope':'Local document tools/schema cache only'},ensure_ascii=False))
