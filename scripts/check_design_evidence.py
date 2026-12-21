"""Verify design evidence against worktree or raw Git-index bytes (including LF/binary fidelity)."""
import argparse
import hashlib
import json
from pathlib import Path, PurePosixPath
import subprocess

ROOT=Path(__file__).resolve().parents[1]


def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--index',action='store_true');g.add_argument('--worktree',action='store_true');a=p.parse_args()
    if a.index:
        names=subprocess.check_output(['git','ls-files','designs/mockups/*/qa-evidence.json'],cwd=ROOT,text=True).splitlines()
    else:names=[f.relative_to(ROOT).as_posix() for f in sorted((ROOT/'designs/mockups').glob('*/qa-evidence.json'))]
    if not names:raise SystemExit('No design evidence manifests')
    cache={}
    def raw(name):
        path=PurePosixPath(name)
        if path.is_absolute() or '..' in path.parts or ':' in name:raise SystemExit('Evidence path outside repository')
        if name not in cache:cache[name]=subprocess.check_output(['git','show',':'+name],cwd=ROOT) if a.index else (ROOT/name).read_bytes()
        return cache[name]
    source_count=shot_count=0
    for name in names:
        e=json.loads(raw(name))
        if e.get('result')!='Passed' or e.get('product_test')!='Not Run':raise SystemExit('Wrong evidence scope/result: '+name)
        for file,digest in e['source_sha256'].items():
            if hashlib.sha256(raw(file)).hexdigest()!=digest:raise SystemExit('Source byte/hash mismatch: '+file)
            source_count+=1
        for shot in e['screenshots']:
            if hashlib.sha256(raw(shot['path'])).hexdigest()!=shot['sha256']:raise SystemExit('Screenshot byte/hash mismatch: '+shot['path'])
            shot_count+=1
    print(f'Passed {len(names)} design manifests/{source_count} source references/{shot_count} screenshots against '+('raw Git index' if a.index else 'worktree')+' bytes. This checks evidence integrity, not product/security acceptance.')


if __name__=='__main__':main()
