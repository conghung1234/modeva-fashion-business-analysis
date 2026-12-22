from change_overlay import append_change
"""Canonical business-rule source/view and reverse UC/story trace; no product execution."""
import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SPEC = ROOT / 'docs/04-requirements-specification'


def load_validate():
    model = json.loads((SPEC/'business-rules.json').read_text(encoding='utf-8'))
    uc = {u['id']: u for u in json.loads((SPEC/'use-cases.json').read_text(encoding='utf-8'))['use_cases']}
    rules = model['rules']
    assert model['evidence_type'] == 'Simulated' and model['status'] == 'Draft/Proposed'
    assert len(rules) >= 30
    assert [r['id'] for r in rules] == [f'BRL-{i:03}' for i in range(1, len(rules)+1)]
    assert len({r['text'] for r in rules}) == len(rules)
    covered = set()
    for r in rules:
        assert r['title'] and r['text'] and r['refs']
        assert len(set(r['refs'])) == len(r['refs'])
        for ref in r['refs']:
            uid, rn = ref.split('/R'); n = int(rn)
            assert uid in uc and 1 <= n <= len(uc[uid]['rules']), ref
            covered.add(ref)
        details=r.get('refinements',[])
        assert len(set(details))==len(details)
        for detail in details:
            file,sep,anchor=detail.partition('#'); target=(SPEC/file).resolve()
            assert target.is_relative_to(ROOT) and target.is_file(),detail
            assert not sep or f'id="{anchor}"' in target.read_text(encoding='utf-8'),detail
    assert covered == {f'{uid}/R{i}' for uid,u in uc.items() for i in range(1,len(u['rules'])+1)}
    return model, uc


def matching(refs):
    model, _ = load_validate()
    return [r for r in model['rules'] if set(r['refs']) & set(refs)]


def links_for_refs(refs, prefix=''):
    return ', '.join(f'[{r["id"]}]({prefix}BUSINESS_RULES_CATALOGUE.md#{r["id"].lower()})' for r in matching(refs))


def rule_frs(rule, uc):
    return sorted({fr for ref in rule['refs'] for uid,n in [ref.split('/R')] for fr in uc[uid]['rules'][int(n)-1]['fr']})


def render(model, uc):
    text = f'''# MODEVA — Business Rules Catalogue

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-081 |
| Phần / phiên bản | P04-07; refinement Phase5 / {model['version']} |
| Trạng thái | Draft/Proposed; mô phỏng phục vụ học tập |

Quy tắc canonical cô đọng từ81 mệnh đề UC/Rn đã có. Mỗi nhóm có một trách nhiệm nghiệp vụ; cùng rule dùng lại giữa nhiều UC. Nguồn chi tiết vẫn giữ nguyên tại UC, không coi việc cấp ID là xác nhận policy hoặc đóng OQ. Các quyết định về proof/TTL/thời hạn/authority/phí còn mở phải chờ hoặc từ chối an toàn theo phạm vi liên quan.

Nguồn sửa: [business-rules.json](business-rules.json), [27 UC](use-cases/README.md), [quyền](ROLE_PERMISSION_MATRIX.md), [OQ](../02-requirement-elicitation/OPEN_QUESTIONS_LOG.md). Sinh/kiểm và trace ngược bằng [rules_pipeline.py](../../scripts/rules_pipeline.py). FR dưới đây lấy đúng mệnh đề nguồn, không suy mọi FR của UC là rule áp dụng. Rule liên quan full scope giữ để không mất nguồn; chưa mở stories ngoài core.

'''
    for r in model['rules']:
        frs = rule_frs(r, uc)
        text += f'<a id="{r["id"].lower()}"></a>\n## {r["id"]} — {r["title"]}\n\n{r["text"]}\n\n'
        text += '**FR:** '+', '.join(f'[{fr}](../02-requirement-elicitation/REQUIREMENTS_CATALOGUE.md#{fr.lower()})' for fr in frs)+'. **Nguồn:** '
        text += ', '.join(f'[{ref}](use-cases/{ref.split("/")[0]}.md)' for ref in r['refs'])+'.\n\n'
        if r.get('refinements'):
            text+='**Refinement thiết kế:** '+', '.join(f'[Chi tiết {i}]({detail})' for i,detail in enumerate(r['refinements'],1))+'. Giữ nguyên ID và quan hệ UC/Rn; không tự đóng OQ.\n\n'
    return text.rstrip()+'\n'


def main():
    parser=argparse.ArgumentParser(); parser.add_argument('--write',action='store_true'); parser.add_argument('--check',action='store_true')
    args=parser.parse_args(); assert args.write != args.check
    model,uc=load_validate(); path=SPEC/'BUSINESS_RULES_CATALOGUE.md'; output=append_change(render(model,uc),path,normalize=True)
    if args.write: path.write_text(output,encoding='utf-8')
    else: assert path.read_text(encoding='utf-8') == output
    print(f'Passed: {len(model["rules"])} canonical BRL; {sum(len(u['rules']) for u in uc.values())}/{sum(len(u['rules']) for u in uc.values())} local source clauses mapped; documentation only.')


if __name__=='__main__': main()
