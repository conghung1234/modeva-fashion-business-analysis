"""One offline index for44 core Screen IDs, with explicit customer/staff view routes."""
import argparse,json
from pathlib import Path
ROOT=Path(__file__).resolve().parents[1]
def data():
    ux=json.loads((ROOT/'docs/07-ui-ux-design/ux-model.json').read_text(encoding='utf-8'))
    groups={}
    for group in ['customer-discovery','customer-purchase','admin-data','admin-operations']:
        m=json.loads((ROOT/f'docs/07-ui-ux-design/{group}.json').read_text(encoding='utf-8'))
        for s in m['screens']:
            if s['id'] not in groups:groups[s['id']]=[]
            groups[s['id']].append(dict(group=group,default_role=s.get('default_role','Guest'),scenarios=s.get('scenarios',{})))
    assert len(groups)==44
    payload=dict(screens=[dict(id=s['id'],name=s['name'],area=s['area'],roles=s['roles'],views=groups[s['id']]) for s in ux['screens']],flows=ux['flows'])
    return ('/* Generated design routes, not app routes or authority. */\nglobalThis.MODEVA_HUB = '+json.dumps(payload,ensure_ascii=False,indent=2)+';\n').encode('utf-8')
def main():
    p=argparse.ArgumentParser();g=p.add_mutually_exclusive_group(required=True);g.add_argument('--write',action='store_true');g.add_argument('--check',action='store_true');a=p.parse_args();path=ROOT/'designs/prototypes/hub-data.js';b=data()
    if a.write:path.parent.mkdir(parents=True,exist_ok=True);path.write_bytes(b)
    else:assert path.read_bytes()==b
    print('Passed44 prototype routes /3 shared staff views; not deployed app.')
if __name__=='__main__':main()
