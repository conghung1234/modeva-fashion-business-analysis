"""Generate and validate explicitly simulated elicitation data; standard library only."""

from __future__ import annotations

import argparse
import csv
import io
import json
import random
from collections import Counter
from pathlib import Path
from statistics import median

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "docs" / "02-requirement-elicitation"
SEED = 20261219
VERSION = "1"
NA, SKIP = "NOT_APPLICABLE", "NOT_ASKED"
FIELDS = [
    "respondent_id", "evidence_type", "consent", "recent_shopping", "eligibility",
    "reference_channel", "receipt_state", "payment_method", "size_confidence",
    "stock_experience", "size_guide_importance", "price_clarity", "promotion_used",
    "promotion_understanding", "status_importance", "cancel_requested",
    "cancel_outcome", "return_requested", "return_difficulty",
    "payment_uncertainty", "top_priority", "improvement_note",
]
CHANNELS = ["STORE", "SOCIAL", "EXTERNAL_SITE"]
PRIORITIES = ["SIZE_INFO", "STOCK_RELIABILITY", "TOTAL_PRICE", "ORDER_STATUS", "RETURN_CLARITY", "QUICK_ENTRY"]
PROFILES = {
    "STORE": {
        "payment": (["CASH", "ONLINE"], [65, 35]),
        "size": (["1", "2", "3", "4", "5"], [1, 1, 3, 9, 10]),
        "stock": (["NONE", "UNAVAILABLE_BEFORE_CONFIRM", "UNAVAILABLE_AFTER_CONFIRM", "NO_RECALL"], [70, 23, 4, 3]),
        "price": (["1", "2", "3", "4", "5"], [1, 2, 3, 8, 10]),
        "status": (["1", "2", "3", "4", "5"], [2, 3, 7, 7, 5]),
        "priority": (PRIORITIES, [20, 20, 25, 8, 12, 15]),
    },
    "SOCIAL": {
        "payment": (["COD", "ONLINE"], [65, 35]),
        "size": (["1", "2", "3", "4", "5"], [3, 6, 8, 5, 2]),
        "stock": (["NONE", "UNAVAILABLE_BEFORE_CONFIRM", "UNAVAILABLE_AFTER_CONFIRM", "NO_RECALL"], [50, 25, 18, 7]),
        "price": (["1", "2", "3", "4", "5"], [2, 5, 7, 7, 3]),
        "status": (["1", "2", "3", "4", "5"], [1, 2, 3, 8, 10]),
        "priority": (PRIORITIES, [25, 24, 18, 15, 10, 8]),
    },
    "EXTERNAL_SITE": {
        "payment": (["COD", "ONLINE"], [40, 60]),
        "size": (["1", "2", "3", "4", "5"], [2, 4, 7, 8, 3]),
        "stock": (["NONE", "UNAVAILABLE_BEFORE_CONFIRM", "UNAVAILABLE_AFTER_CONFIRM", "NO_RECALL"], [65, 18, 10, 7]),
        "price": (["1", "2", "3", "4", "5"], [1, 3, 6, 9, 5]),
        "status": (["1", "2", "3", "4", "5"], [1, 2, 3, 8, 10]),
        "priority": (PRIORITIES, [25, 16, 18, 16, 14, 11]),
    },
}
NOTES = {
    "SIZE_INFO": ["SIM_NOTE: Muốn xem số đo đúng mẫu trước khi chọn size.", "SIM_NOTE: Cần cách đo rõ, vẫn muốn hỏi nếu chưa chắc."],
    "STOCK_RELIABILITY": ["SIM_NOTE: Muốn biết đúng màu/size còn mua được.", "SIM_NOTE: Chấp nhận xem lựa chọn khác nếu được báo hết hàng trước."],
    "TOTAL_PRICE": ["SIM_NOTE: Cần thấy tiền hàng, phần giảm và phí trước khi chốt.", "SIM_NOTE: Muốn lý do khi mã ưu đãi không áp dụng."],
    "ORDER_STATUS": ["SIM_NOTE: Muốn phân biệt nhận yêu cầu với đã gửi hàng.", "SIM_NOTE: Muốn có đầu mối kiểm khi kết quả chưa rõ."],
    "RETURN_CLARITY": ["SIM_NOTE: Cần biết lựa chọn nếu size muốn đổi đã hết.", "SIM_NOTE: Muốn thấy điều kiện và kết quả kiểm hàng trả."],
    "QUICK_ENTRY": ["SIM_NOTE: Muốn sửa thông tin mà không nhập lại toàn bộ.", "SIM_NOTE: Cần xác nhận địa chỉ của lần mua hiện tại."],
}


def choose(rng: random.Random, spec: tuple[list[str], list[int]]) -> str:
    return rng.choices(spec[0], weights=spec[1], k=1)[0]


def generate() -> list[dict[str, str]]:
    rng = random.Random(SEED)
    quota = [channel for channel in CHANNELS for _ in range(24)]
    rng.shuffle(quota)
    result = []
    for number in range(1, 81):
        row = dict.fromkeys(FIELDS, SKIP)
        row.update(respondent_id=f"SYN-{number:03}", evidence_type="Simulated")
        if number <= 4:
            row.update(consent="NO", eligibility="NO_CONSENT")
        elif number <= 8:
            row.update(consent="YES", recent_shopping="NO", eligibility="NO_RECENT_EXPERIENCE")
        else:
            channel = quota[number - 9]
            profile = PROFILES[channel]
            row.update(consent="YES", recent_shopping="YES", eligibility="ELIGIBLE", reference_channel=channel)
            row["payment_method"] = choose(rng, profile["payment"])
            row["size_confidence"] = choose(rng, profile["size"])
            if rng.random() < .06:
                row["size_confidence"] = rng.choice(["NO_RECALL", "NO_ANSWER"])
            row["stock_experience"] = choose(rng, profile["stock"])
            row["size_guide_importance"] = choose(rng, (["1", "2", "3", "4", "5"], [2, 4, 16, 38, 40]))
            if rng.random() < .04:
                row["size_guide_importance"] = "NO_ANSWER"
            row["price_clarity"] = choose(rng, profile["price"])
            if rng.random() < .06:
                row["price_clarity"] = rng.choice(["NO_RECALL", "NO_ANSWER"])
            row["promotion_used"] = "YES" if rng.random() < .55 else "NO"
            row["promotion_understanding"] = choose(rng, (["EASY", "UNCLEAR", "NO_RECALL"], [68, 25, 7])) if row["promotion_used"] == "YES" else NA
            row["status_importance"] = choose(rng, profile["status"])
            if rng.random() < .04:
                row["status_importance"] = "NO_ANSWER"
            if channel == "STORE":
                row.update(cancel_requested=NA, cancel_outcome=NA)
                row["receipt_state"] = choose(rng, (["RECEIVED", "NOT_RECEIVED"], [85, 15]))
            else:
                row["cancel_requested"] = "YES" if rng.random() < .28 else "NO"
                row["cancel_outcome"] = choose(rng, (["CANCELLED_CONFIRMED", "NOT_STOPPED", "PENDING_UNKNOWN", "NO_RECALL"], [45, 25, 25, 5])) if row["cancel_requested"] == "YES" else NA
                if row["cancel_outcome"] == "CANCELLED_CONFIRMED":
                    row["receipt_state"] = "CANCELLED"
                elif row["cancel_outcome"] == "PENDING_UNKNOWN":
                    row["receipt_state"] = "PENDING"
                else:
                    row["receipt_state"] = choose(rng, (["RECEIVED", "PENDING", "NOT_RECEIVED"], [84, 10, 6]))
            row["return_requested"] = ("YES" if rng.random() < .30 else "NO") if row["receipt_state"] == "RECEIVED" else NA
            row["return_difficulty"] = choose(rng, (["NONE", "SIZE_UNAVAILABLE", "POLICY_UNCLEAR", "WAITING_OUTCOME", "NO_RECALL"], [38, 25, 22, 10, 5])) if row["return_requested"] == "YES" else NA
            row["payment_uncertainty"] = choose(rng, (["YES", "NO", "NO_RECALL"], [20, 75, 5])) if row["payment_method"] == "ONLINE" else NA
            row["top_priority"] = choose(rng, profile["priority"])
            if rng.random() < .03:
                row["top_priority"] = "NO_ANSWER"
            row["improvement_note"] = rng.choice(NOTES[row["top_priority"]]) if row["top_priority"] in NOTES and rng.random() >= .12 else "NO_ANSWER"
        result.append(row)
    return result


def validate(rows: list[dict[str, str]]) -> None:
    assert len(rows) == 80, "Expected 80 synthetic screener rows"
    assert [r["respondent_id"] for r in rows] == [f"SYN-{n:03}" for n in range(1, 81)], "IDs must be unique/sequential"
    eligible = []
    for row in rows:
        assert list(row) == FIELDS and all(isinstance(v, str) and v for v in row.values()), "Schema/empty value"
        assert row["evidence_type"] == "Simulated"
        if row["consent"] == "NO":
            assert row["eligibility"] == "NO_CONSENT" and row["recent_shopping"] == SKIP
            assert all(row[k] == SKIP for k in FIELDS[5:]), "No data after refusal"
            continue
        assert row["consent"] == "YES"
        if row["recent_shopping"] == "NO":
            assert row["eligibility"] == "NO_RECENT_EXPERIENCE"
            assert all(row[k] == SKIP for k in FIELDS[5:])
            continue
        assert row["recent_shopping"] == "YES" and row["eligibility"] == "ELIGIBLE"
        eligible.append(row)
        assert row["reference_channel"] in CHANNELS
        assert row["payment_method"] in {"CASH", "COD", "ONLINE"}
        assert row["receipt_state"] in {"RECEIVED", "NOT_RECEIVED", "CANCELLED", "PENDING"}
        for key in ["size_confidence", "price_clarity"]:
            assert row[key] in {"1", "2", "3", "4", "5", "NO_RECALL", "NO_ANSWER"}
        for key in ["size_guide_importance", "status_importance"]:
            assert row[key] in {"1", "2", "3", "4", "5", "NO_ANSWER"}
        assert row["stock_experience"] in {"NONE", "UNAVAILABLE_BEFORE_CONFIRM", "UNAVAILABLE_AFTER_CONFIRM", "NO_RECALL"}
        assert row["promotion_used"] in {"YES", "NO"}
        assert row["promotion_understanding"] in ({"EASY", "UNCLEAR", "NO_RECALL"} if row["promotion_used"] == "YES" else {NA})
        if row["reference_channel"] == "STORE":
            assert row["cancel_requested"] == NA and row["cancel_outcome"] == NA
            assert row["receipt_state"] in {"RECEIVED", "NOT_RECEIVED"} and row["payment_method"] in {"CASH", "ONLINE"}
        else:
            assert row["payment_method"] in {"COD", "ONLINE"}
            assert row["cancel_requested"] in {"YES", "NO"}
            assert row["cancel_outcome"] in ({"CANCELLED_CONFIRMED", "NOT_STOPPED", "PENDING_UNKNOWN", "NO_RECALL"} if row["cancel_requested"] == "YES" else {NA})
        if row["cancel_outcome"] == "CANCELLED_CONFIRMED":
            assert row["receipt_state"] == "CANCELLED"
        if row["cancel_outcome"] == "PENDING_UNKNOWN":
            assert row["receipt_state"] == "PENDING"
        assert row["return_requested"] in ({"YES", "NO"} if row["receipt_state"] == "RECEIVED" else {NA})
        assert row["return_difficulty"] in ({"NONE", "SIZE_UNAVAILABLE", "POLICY_UNCLEAR", "WAITING_OUTCOME", "NO_RECALL"} if row["return_requested"] == "YES" else {NA})
        assert row["payment_uncertainty"] in ({"YES", "NO", "NO_RECALL"} if row["payment_method"] == "ONLINE" else {NA})
        assert row["top_priority"] in set(PRIORITIES + ["NO_ANSWER"])
        assert row["improvement_note"] == "NO_ANSWER" or row["improvement_note"].startswith("SIM_NOTE:")
    assert len(eligible) == 72
    assert Counter(r["reference_channel"] for r in eligible) == dict.fromkeys(CHANNELS, 24)


def summarize(rows: list[dict[str, str]]) -> dict:
    eligible = [r for r in rows if r["eligibility"] == "ELIGIBLE"]
    counts = {key: dict(sorted(Counter(r[key] for r in eligible).items())) for key in FIELDS[5:] if key != "improvement_note"}
    strata = {}
    for channel in CHANNELS:
        group = [r for r in eligible if r["reference_channel"] == channel]
        strata[channel] = {"n": len(group)}
        for key in ["size_confidence", "price_clarity"]:
            valid = [int(r[key]) for r in group if r[key].isdigit()]
            strata[channel][key] = {"valid_n": len(valid), "missing_n": len(group) - len(valid), "low_1_2_n": sum(x <= 2 for x in valid), "median": median(valid) if valid else None}
    conditional = {}
    for key, selector in [
        ("promotion_understanding", lambda r: r["promotion_used"] == "YES"),
        ("cancel_outcome", lambda r: r["cancel_requested"] == "YES"),
        ("return_difficulty", lambda r: r["return_requested"] == "YES"),
        ("payment_uncertainty", lambda r: r["payment_method"] == "ONLINE"),
    ]:
        group = [r for r in eligible if selector(r)]
        conditional[key] = {"eligible_n": len(group), "counts": dict(sorted(Counter(r[key] for r in group).items()))}
    return {"evidence_type": "Simulated", "survey_id": "SURVEY-001", "generator_version": VERSION, "seed": SEED,
            "raw_n": len(rows), "screeners": dict(sorted(Counter(r["eligibility"] for r in rows).items())),
            "analysis_n": len(eligible), "counts": counts, "strata": strata, "conditional": conditional,
            "note_answered_n": sum(r["improvement_note"] != "NO_ANSWER" for r in eligible)}


def pct(n: int, total: int) -> str:
    return f"{100 * n / total:.1f}%" if total else "N/A — không có mẫu"


def render(summary: dict) -> str:
    n = summary["analysis_n"]
    text = f'''# MODEVA — Simulated Survey Results

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-ELIC-007 |
| Version / ngày | 0.1 / 2026-12-19 |
| Phần | P02-04 |
| Trạng thái | Phân tích dữ liệu tổng hợp, không khảo sát người thật hoặc kiểm chứng KPI |
| Revision | 0.1: sinh từ CSV bằng pipeline v{VERSION}, seed {SEED} |

## Nguồn, mẫu và cách tính

Nguồn [CSV](survey-data.csv), [questionnaire/codebook](SURVEY_QUESTIONNAIRE.md), [summary JSON](survey-summary.json) và [script](../../scripts/survey_pipeline.py). Báo cáo được tính lại từ CSV, không ghi đè bằng số kỳ vọng. Có {summary['raw_n']} dòng giả lập, {summary['screeners'].get('NO_CONSENT', 0)} NO_CONSENT, {summary['screeners'].get('NO_RECENT_EXPERIENCE', 0)} NO_RECENT_EXPERIENCE, **{n} ELIGIBLE**.

Không có lời mời/phản hồi người thật; không tính response rate. Mẫu quota 24 dòng mỗi kênh là thiết kế bài tập, không đại diện thị trường hoặc kênh bán MODEVA. EXTERNAL_SITE là tình huống ở website/sàn bên ngoài, không tạo website MODEVA hiện tại. Tất cả số dưới đây chỉ mô tả fixture, không là kết quả khảo sát kinh doanh thật.

Tỷ lệ một chữ số thập phân, có thể không cộng đúng 100% do làm tròn. Bảng phân phối dùng mẫu số {n} trừ khi ghi khác; bảng có điều kiện giữ cả NO_RECALL trong mẫu số được hỏi, không đưa NOT_APPLICABLE vào. Với thang điểm chỉ tính median/nhóm thấp trên giá trị 1–5, báo rõ missing; không coi NO_ANSWER/NO_RECALL là điểm 0.

## Phân phối chính
'''
    titles = [
        ("SVF-001", "reference_channel", "Kênh tham chiếu — quota thiết kế"),
        ("SVF-002", "stock_experience", "Trải nghiệm còn đúng biến thể — hồi tưởng giả lập"),
        ("SVF-003", "top_priority", "Một ưu tiên chính — không phải MoSCoW"),
        ("SVF-004", "size_guide_importance", "Mức quan trọng của hướng dẫn size"),
        ("SVF-005", "status_importance", "Mức quan trọng của thông tin trạng thái"),
        ("SVF-006", "receipt_state", "Tình trạng nhận hàng tham chiếu"),
    ]
    for fid, key, title in titles:
        text += f'\n<a id="{fid.lower()}"></a>\n### {fid} — {title}\n\n| Giá trị | Số dòng | Tỷ lệ / {n} |\n|---|---:|---:|\n'
        for value, count in sorted(summary["counts"][key].items(), key=lambda item: (-item[1], item[0])):
            text += f"| {value} | {count} | {pct(count, n)} |\n"
    text += '\n<a id="svf-007"></a>\n## SVF-007 — Đối chiếu tự tin size và độ rõ tổng tiền theo kênh\n\n| Kênh | N nhóm | Chỉ số | N điểm 1–5 | Missing | Điểm 1–2 | Tỷ lệ thấp / N điểm | Median |\n|---|---:|---|---:|---:|---:|---:|---:|\n'
    for channel, stats in summary["strata"].items():
        for key in ["size_confidence", "price_clarity"]:
            v = stats[key]
            text += f"| {channel} | {stats['n']} | {key} | {v['valid_n']} | {v['missing_n']} | {v['low_1_2_n']} | {pct(v['low_1_2_n'], v['valid_n'])} | {v['median'] if v['median'] is not None else 'N/A'} |\n"
    text += '\nChênh lệch giữa nhóm chịu ảnh hưởng trực tiếp trọng số đã chọn trong generator; không chứng minh kênh gây lỗi hoặc có khác biệt thị trường có ý nghĩa thống kê. Không gộp các thang đo thành một điểm hài lòng chung.\n'
    remote_n = n - summary["counts"]["reference_channel"].get("STORE", 0)
    received_n = summary["counts"]["receipt_state"].get("RECEIVED", 0)
    text += '\n## Cơ sở lọc các bảng điều kiện\n\n| Điều kiện | N được hỏi câu lọc | Số dòng thỏa điều kiện vào bảng chi tiết |\n|---|---:|---:|\n'
    for label, base, key in [
        ("SQ-09 thử ưu đãi = YES", n, "promotion_understanding"),
        ("SQ-12 yêu cầu hủy từ xa = YES", remote_n, "cancel_outcome"),
        ("SQ-14 đã nhận và yêu cầu đổi/trả = YES", received_n, "return_difficulty"),
        ("SQ-04 chọn ONLINE", n, "payment_uncertainty"),
    ]:
        total = summary["conditional"][key]["eligible_n"]
        text += f'| {label} | {base} | {total} |\n'
    text += '\nN của bảng kết quả hủy là số đã yêu cầu hủy, không phải mọi người mua từ xa; tương tự, N khó khăn đổi/trả không phải mọi người đã nhận hàng. Không dùng tỷ lệ trong bảng chi tiết làm tỷ lệ phát sinh hủy/đổi của toàn mẫu.\n'
    conditional_titles = [("SVF-008", "promotion_understanding", "Điều kiện ưu đãi — chỉ người thử ưu đãi"),
                          ("SVF-009", "cancel_outcome", "Kết quả yêu cầu hủy — chỉ nhóm đã yêu cầu từ xa"),
                          ("SVF-010", "return_difficulty", "Khó khăn đổi/trả — chỉ nhóm đã nhận và yêu cầu đổi/trả"),
                          ("SVF-011", "payment_uncertainty", "Payment chưa rõ — chỉ nhóm chọn ONLINE")]
    for fid, key, title in conditional_titles:
        item = summary["conditional"][key]; total = item["eligible_n"]
        text += f'\n<a id="{fid.lower()}"></a>\n## {fid} — {title}\n\nMẫu số được hỏi: **{total}**; phần không áp dụng = {n-total}/{n}, không tính là không gặp lỗi.\n\n| Giá trị | Số dòng | Tỷ lệ / {total} |\n|---|---:|---:|\n'
        for value, count in item["counts"].items():
            text += f"| {value} | {count} | {pct(count, total)} |\n"
        if not total:
            text += '| N/A | 0 | Chưa có mẫu |\n'
    ranked = [(key, count) for key, count in summary["counts"]["top_priority"].items() if key != "NO_ANSWER"]
    ranked.sort(key=lambda item: (-item[1], item[0]))
    text += '\n## Diễn giải trong phạm vi bài tập\n\n'
    if ranked:
        text += f"- Chủ đề đứng đầu theo số dòng fixture là **{ranked[0][0]}: {ranked[0][1]}/{n} ({pct(ranked[0][1], n)})**. Đây là kết quả của mẫu được sinh, không tự biến thành Must Have hoặc chứng minh khách thị trường ưu tiên tương tự.\n"
    stock = summary["counts"]["stock_experience"]
    text += f"- Trong mẫu có {stock.get('UNAVAILABLE_AFTER_CONFIRM', 0)}/{n} chọn được nhận mua rồi báo thiếu và {stock.get('UNAVAILABLE_BEFORE_CONFIRM', 0)}/{n} biết thiếu trước xác nhận. Hai hiện tượng khác nhau; không cộng rồi gọi là tỷ lệ hủy hoặc KPI-001 của MODEVA.\n"
    text += f"- Có {summary['note_answered_n']}/{n} note tổng hợp từ mẫu câu; không trích như lời người thật, không coi việc lặp cùng note là nhiều chứng cứ độc lập.\n"
    text += '''- Các tình huống thuận lợi/NONE/EASY cũng được giữ lại; không xóa để mọi dòng đều ủng hộ pain point. Các phân phối không chứng minh CFX đã được đồng ý hoặc policy TTL/đổi-trả nên là giá trị cụ thể.
- Cần kiểm chéo nội bộ với [nguồn phỏng vấn](interviews/INT-006.md), ghi chú quan sát và phân tích pain point khi các tài liệu cùng phần hoàn tất. Tất cả cùng tác giả mô phỏng, không phải triangulation độc lập ngoài đời.

## Giới hạn và việc tiếp theo

Mẫu nhỏ, quota nhân tạo, trọng số có chủ ý, case tham chiếu gồm chưa mua thành công và có hồi tưởng/missing. Không có phân bố dân số, response rate, confidence interval, p-value hoặc quan hệ nhân quả. Dữ liệu không dùng để xác minh ASM về 400 yêu cầu, 4%/8% lỗi, 12 phút hay lợi ích tài chính; không đánh dấu BO đã đạt. Nhóm có điều kiện có thể rất ít dòng nên luôn đọc N trước tỷ lệ.

P02-05 sẽ dùng các chủ đề và giới hạn như một nguồn mô phỏng để phân loại catalogue có giá trị/lý do, không chỉ đếm phiếu cao nhất. P02-04 không tự làm MoSCoW cuối, BR/FR baseline hoặc kiểm thử phần mềm. Actual KPI kinh doanh vẫn Chưa đo; test/build/UAT/pilot sản phẩm Not Run.
'''
    return text


def csv_text(rows: list[dict[str, str]]) -> str:
    buffer = io.StringIO(newline="")
    writer = csv.DictWriter(buffer, fieldnames=FIELDS, lineterminator="\n")
    writer.writeheader()
    writer.writerows(rows)
    return buffer.getvalue()


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write", action="store_true", help="Regenerate explicitly simulated artifacts")
    parser.add_argument("--check", action="store_true", help="Validate CSV and compare published results")
    args = parser.parse_args()
    if args.write == args.check:
        parser.error("Choose exactly one of --write or --check")
    if args.write:
        rows = generate()
        validate(rows)
        OUT.mkdir(parents=True, exist_ok=True)
        (OUT / "survey-data.csv").write_text(csv_text(rows), encoding="utf-8", newline="\n")
    with (OUT / "survey-data.csv").open(encoding="utf-8", newline="") as stream:
        reader = csv.DictReader(stream)
        assert reader.fieldnames == FIELDS, "CSV schema differs from questionnaire"
        rows = list(reader)
    validate(rows)
    summary = summarize(rows)
    summary_json = json.dumps(summary, ensure_ascii=False, indent=2) + "\n"
    report = render(summary)
    if args.write:
        (OUT / "survey-summary.json").write_text(summary_json, encoding="utf-8", newline="\n")
        (OUT / "SURVEY_RESULTS.md").write_text(report, encoding="utf-8", newline="\n")
    else:
        assert (OUT / "survey-data.csv").read_text(encoding="utf-8") == csv_text(generate()), "Seed/version reproduction mismatch"
        assert (OUT / "survey-summary.json").read_text(encoding="utf-8") == summary_json, "Summary differs from CSV"
        assert (OUT / "SURVEY_RESULTS.md").read_text(encoding="utf-8") == report, "Report differs from CSV"
    print(json.dumps({"status": "Passed", "scope": "Simulated data/schema/skip logic/report consistency only", "raw_n": len(rows), "eligible_n": summary["analysis_n"], "seed": SEED, "mode": "write" if args.write else "check"}, ensure_ascii=False))


if __name__ == "__main__":
    main()
