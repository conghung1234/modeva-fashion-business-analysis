# Báo cáo thực thi kiểm thử

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-268 |
| Giai đoạn | Phase13 — Deployment & Handover verification |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

Nguồn thực thi: commit/base `30e225d8b19ee568bb03577b36fc2e797f74330f`; [runtime](evidence/execution.json), [assertions chuẩn hóa](evidence/assertions.json), [receipt đầy đủ](../09-development/evidence/phase13/validation.json).

| TC thiết kế | Có binding | Passed | Failed | Blocked | Not Run |
|---|---|---|---|---|---|
| 150 | 141 | 141 | 0 | 9 | 0 |

| Full runtime suite | Số test thực thi Passed theo receipt |
|---|---|
| unit | 92 |
| integration | 284 |
| playwright | 170 |


| TC | Actual Result | Status | Evidence |
|---|---|---|---|
| [TC-QA-001](TEST_CASES.md#tc-qa-001) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 611ms · [normalized](evidence/assertions.json) |
| [TC-QA-002](TEST_CASES.md#tc-qa-002) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 580ms · [normalized](evidence/assertions.json) |
| [TC-QA-003](TEST_CASES.md#tc-qa-003) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 1148ms · [normalized](evidence/assertions.json) |
| [TC-QA-004](TEST_CASES.md#tc-qa-004) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 525ms · [normalized](evidence/assertions.json) |
| [TC-QA-005](TEST_CASES.md#tc-qa-005) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 148ms · [normalized](evidence/assertions.json) |
| [TC-QA-006](TEST_CASES.md#tc-qa-006) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 1490ms · [normalized](evidence/assertions.json) |
| [TC-QA-007](TEST_CASES.md#tc-qa-007) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 1312ms · [normalized](evidence/assertions.json) |
| [TC-QA-008](TEST_CASES.md#tc-qa-008) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 1453ms · [normalized](evidence/assertions.json) |
| [TC-QA-009](TEST_CASES.md#tc-qa-009) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 642ms · [normalized](evidence/assertions.json) |
| [TC-QA-010](TEST_CASES.md#tc-qa-010) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 2677ms · [normalized](evidence/assertions.json) |
| [TC-QA-011](TEST_CASES.md#tc-qa-011) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 76ms · [normalized](evidence/assertions.json) |
| [TC-QA-012](TEST_CASES.md#tc-qa-012) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 411ms · [normalized](evidence/assertions.json) |
| [TC-QA-013](TEST_CASES.md#tc-qa-013) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 333ms · [normalized](evidence/assertions.json) |
| [TC-QA-014](TEST_CASES.md#tc-qa-014) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 410ms · [normalized](evidence/assertions.json) |
| [TC-QA-015](TEST_CASES.md#tc-qa-015) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 164ms · [normalized](evidence/assertions.json) |
| [TC-QA-016](TEST_CASES.md#tc-qa-016) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 2097ms · [normalized](evidence/assertions.json) |
| [TC-QA-017](TEST_CASES.md#tc-qa-017) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 3659ms · [normalized](evidence/assertions.json) |
| [TC-QA-018](TEST_CASES.md#tc-qa-018) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 2154ms · [normalized](evidence/assertions.json) |
| [TC-QA-019](TEST_CASES.md#tc-qa-019) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 509ms · [normalized](evidence/assertions.json) |
| [TC-QA-020](TEST_CASES.md#tc-qa-020) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 109ms · [normalized](evidence/assertions.json) |
| [TC-QA-021](TEST_CASES.md#tc-qa-021) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 224ms · [normalized](evidence/assertions.json) |
| [TC-QA-022](TEST_CASES.md#tc-qa-022) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 1867ms · [normalized](evidence/assertions.json) |
| [TC-QA-023](TEST_CASES.md#tc-qa-023) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 545ms · [normalized](evidence/assertions.json) |
| [TC-QA-024](TEST_CASES.md#tc-qa-024) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 2556ms · [normalized](evidence/assertions.json) |
| [TC-QA-025](TEST_CASES.md#tc-qa-025) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 5548ms · [normalized](evidence/assertions.json) |
| [TC-QA-026](TEST_CASES.md#tc-qa-026) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 4834ms · [normalized](evidence/assertions.json) |
| [TC-QA-027](TEST_CASES.md#tc-qa-027) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 2358ms · [normalized](evidence/assertions.json) |
| [TC-QA-028](TEST_CASES.md#tc-qa-028) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 3374ms · [normalized](evidence/assertions.json) |
| [TC-QA-029](TEST_CASES.md#tc-qa-029) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 1670ms · [normalized](evidence/assertions.json) |
| [TC-QA-030](TEST_CASES.md#tc-qa-030) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 2210ms · [normalized](evidence/assertions.json) |
| [TC-QA-031](TEST_CASES.md#tc-qa-031) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 645ms · [normalized](evidence/assertions.json) |
| [TC-QA-032](TEST_CASES.md#tc-qa-032) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 569ms · [normalized](evidence/assertions.json) |
| [TC-QA-033](TEST_CASES.md#tc-qa-033) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 364ms · [normalized](evidence/assertions.json) |
| [TC-QA-034](TEST_CASES.md#tc-qa-034) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 1197ms · [normalized](evidence/assertions.json) |
| [TC-QA-035](TEST_CASES.md#tc-qa-035) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 224ms · [normalized](evidence/assertions.json) |
| [TC-QA-036](TEST_CASES.md#tc-qa-036) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 3557ms · [normalized](evidence/assertions.json) |
| [TC-QA-037](TEST_CASES.md#tc-qa-037) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 1222ms · [normalized](evidence/assertions.json) |
| [TC-QA-038](TEST_CASES.md#tc-qa-038) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 1396ms · [normalized](evidence/assertions.json) |
| [TC-QA-039](TEST_CASES.md#tc-qa-039) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 643ms · [normalized](evidence/assertions.json) |
| [TC-QA-040](TEST_CASES.md#tc-qa-040) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 1053ms · [normalized](evidence/assertions.json) |
| [TC-QA-041](TEST_CASES.md#tc-qa-041) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 898ms · [normalized](evidence/assertions.json) |
| [TC-QA-042](TEST_CASES.md#tc-qa-042) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 1900ms · [normalized](evidence/assertions.json) |
| [TC-QA-043](TEST_CASES.md#tc-qa-043) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 393ms · [normalized](evidence/assertions.json) |
| [TC-QA-044](TEST_CASES.md#tc-qa-044) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 1242ms · [normalized](evidence/assertions.json) |
| [TC-QA-045](TEST_CASES.md#tc-qa-045) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 64ms · [normalized](evidence/assertions.json) |
| [TC-QA-046](TEST_CASES.md#tc-qa-046) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 205ms · [normalized](evidence/assertions.json) |
| [TC-QA-047](TEST_CASES.md#tc-qa-047) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 116ms · [normalized](evidence/assertions.json) |
| [TC-QA-048](TEST_CASES.md#tc-qa-048) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 102ms · [normalized](evidence/assertions.json) |
| [TC-QA-049](TEST_CASES.md#tc-qa-049) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 86ms · [normalized](evidence/assertions.json) |
| [TC-QA-050](TEST_CASES.md#tc-qa-050) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1861ms · [normalized](evidence/assertions.json) |
| [TC-QA-051](TEST_CASES.md#tc-qa-051) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 2322ms · [normalized](evidence/assertions.json) |
| [TC-QA-052](TEST_CASES.md#tc-qa-052) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1622ms · [normalized](evidence/assertions.json) |
| [TC-QA-053](TEST_CASES.md#tc-qa-053) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 48ms · [normalized](evidence/assertions.json) |
| [TC-QA-054](TEST_CASES.md#tc-qa-054) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1231ms · [normalized](evidence/assertions.json) |
| [TC-QA-055](TEST_CASES.md#tc-qa-055) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1324ms · [normalized](evidence/assertions.json) |
| [TC-QA-056](TEST_CASES.md#tc-qa-056) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1432ms · [normalized](evidence/assertions.json) |
| [TC-QA-057](TEST_CASES.md#tc-qa-057) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 137ms · [normalized](evidence/assertions.json) |
| [TC-QA-058](TEST_CASES.md#tc-qa-058) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 162ms · [normalized](evidence/assertions.json) |
| [TC-QA-059](TEST_CASES.md#tc-qa-059) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 396ms · [normalized](evidence/assertions.json) |
| [TC-QA-060](TEST_CASES.md#tc-qa-060) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 181ms · [normalized](evidence/assertions.json) |
| [TC-QA-061](TEST_CASES.md#tc-qa-061) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 246ms · [normalized](evidence/assertions.json) |
| [TC-QA-062](TEST_CASES.md#tc-qa-062) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 168ms · [normalized](evidence/assertions.json) |
| [TC-QA-063](TEST_CASES.md#tc-qa-063) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 1936ms · [normalized](evidence/assertions.json) |
| [TC-QA-064](TEST_CASES.md#tc-qa-064) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 906ms · [normalized](evidence/assertions.json) |
| [TC-QA-065](TEST_CASES.md#tc-qa-065) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 562ms · [normalized](evidence/assertions.json) |
| [TC-QA-066](TEST_CASES.md#tc-qa-066) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 841ms · [normalized](evidence/assertions.json) |
| [TC-QA-067](TEST_CASES.md#tc-qa-067) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 153ms · [normalized](evidence/assertions.json) |
| [TC-QA-068](TEST_CASES.md#tc-qa-068) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 353ms · [normalized](evidence/assertions.json) |
| [TC-QA-069](TEST_CASES.md#tc-qa-069) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 654ms · [normalized](evidence/assertions.json) |
| [TC-QA-070](TEST_CASES.md#tc-qa-070) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 1066ms · [normalized](evidence/assertions.json) |
| [TC-QA-071](TEST_CASES.md#tc-qa-071) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 585ms · [normalized](evidence/assertions.json) |
| [TC-QA-072](TEST_CASES.md#tc-qa-072) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 269ms · [normalized](evidence/assertions.json) |
| [TC-QA-073](TEST_CASES.md#tc-qa-073) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 138ms · [normalized](evidence/assertions.json) |
| [TC-QA-074](TEST_CASES.md#tc-qa-074) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 220ms · [normalized](evidence/assertions.json) |
| [TC-QA-075](TEST_CASES.md#tc-qa-075) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 4793ms · [normalized](evidence/assertions.json) |
| [TC-QA-076](TEST_CASES.md#tc-qa-076) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 222ms · [normalized](evidence/assertions.json) |
| [TC-QA-077](TEST_CASES.md#tc-qa-077) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 206ms · [normalized](evidence/assertions.json) |
| [TC-QA-078](TEST_CASES.md#tc-qa-078) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 1786ms · [normalized](evidence/assertions.json) |
| [TC-QA-079](TEST_CASES.md#tc-qa-079) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 204ms · [normalized](evidence/assertions.json) |
| [TC-QA-080](TEST_CASES.md#tc-qa-080) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 217ms · [normalized](evidence/assertions.json) |
| [TC-QA-081](TEST_CASES.md#tc-qa-081) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 540ms · [normalized](evidence/assertions.json) |
| [TC-QA-082](TEST_CASES.md#tc-qa-082) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 147ms · [normalized](evidence/assertions.json) |
| [TC-QA-083](TEST_CASES.md#tc-qa-083) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 337ms · [normalized](evidence/assertions.json) |
| [TC-QA-084](TEST_CASES.md#tc-qa-084) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 163ms · [normalized](evidence/assertions.json) |
| [TC-QA-085](TEST_CASES.md#tc-qa-085) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 195ms · [normalized](evidence/assertions.json) |
| [TC-QA-086](TEST_CASES.md#tc-qa-086) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 172ms · [normalized](evidence/assertions.json) |
| [TC-QA-087](TEST_CASES.md#tc-qa-087) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 1385ms · [normalized](evidence/assertions.json) |
| [TC-QA-088](TEST_CASES.md#tc-qa-088) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 1130ms · [normalized](evidence/assertions.json) |
| [TC-QA-089](TEST_CASES.md#tc-qa-089) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 1179ms · [normalized](evidence/assertions.json) |
| [TC-QA-090](TEST_CASES.md#tc-qa-090) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 1756ms · [normalized](evidence/assertions.json) |
| [TC-QA-091](TEST_CASES.md#tc-qa-091) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 1202ms · [normalized](evidence/assertions.json) |
| [TC-QA-092](TEST_CASES.md#tc-qa-092) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 1719ms · [normalized](evidence/assertions.json) |
| [TC-QA-093](TEST_CASES.md#tc-qa-093) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 194ms · [normalized](evidence/assertions.json) |
| [TC-QA-094](TEST_CASES.md#tc-qa-094) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 52ms · [normalized](evidence/assertions.json) |
| [TC-QA-095](TEST_CASES.md#tc-qa-095) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 200ms · [normalized](evidence/assertions.json) |
| [TC-QA-096](TEST_CASES.md#tc-qa-096) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 2085ms · [normalized](evidence/assertions.json) |
| [TC-QA-097](TEST_CASES.md#tc-qa-097) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 115ms · [normalized](evidence/assertions.json) |
| [TC-QA-098](TEST_CASES.md#tc-qa-098) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 548ms · [normalized](evidence/assertions.json) |
| [TC-QA-099](TEST_CASES.md#tc-qa-099) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 53ms · [normalized](evidence/assertions.json) |
| [TC-QA-100](TEST_CASES.md#tc-qa-100) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 2569ms · [normalized](evidence/assertions.json) |
| [TC-QA-101](TEST_CASES.md#tc-qa-101) | Single expected passing Playwright attempt | Passed | test-results/cod-e2e.json · 5265ms · [normalized](evidence/assertions.json) |
| [TC-QA-102](TEST_CASES.md#tc-qa-102) | Single expected passing Playwright attempt | Passed | test-results/completion-e2e.json · 3147ms · [normalized](evidence/assertions.json) |
| [TC-QA-103](TEST_CASES.md#tc-qa-103) | Single expected passing Playwright attempt | Passed | test-results/delivery-e2e.json · 1209ms · [normalized](evidence/assertions.json) |
| [TC-QA-104](TEST_CASES.md#tc-qa-104) | Single expected passing Playwright attempt | Passed | test-results/disputes-e2e.json · 3473ms · [normalized](evidence/assertions.json) |
| [TC-QA-105](TEST_CASES.md#tc-qa-105) | Single expected passing Playwright attempt | Passed | test-results/fulfillment-e2e.json · 3113ms · [normalized](evidence/assertions.json) |
| [TC-QA-106](TEST_CASES.md#tc-qa-106) | Single expected passing Playwright attempt | Passed | test-results/orders-e2e.json · 215ms · [normalized](evidence/assertions.json) |
| [TC-QA-107](TEST_CASES.md#tc-qa-107) | Single expected passing Playwright attempt | Passed | test-results/orders-e2e.json · 273ms · [normalized](evidence/assertions.json) |
| [TC-QA-108](TEST_CASES.md#tc-qa-108) | Single expected passing Playwright attempt | Passed | test-results/orders-e2e.json · 266ms · [normalized](evidence/assertions.json) |
| [TC-QA-109](TEST_CASES.md#tc-qa-109) | Single expected passing Playwright attempt | Passed | test-results/orders-e2e.json · 3678ms · [normalized](evidence/assertions.json) |
| [TC-QA-110](TEST_CASES.md#tc-qa-110) | Single expected passing Playwright attempt | Passed | test-results/showcase-e2e.json · 14314ms · [normalized](evidence/assertions.json) |
| [TC-QA-111](TEST_CASES.md#tc-qa-111) | Single expected passing Playwright attempt | Passed | test-results/showcase-e2e.json · 3619ms · [normalized](evidence/assertions.json) |
| [TC-QA-112](TEST_CASES.md#tc-qa-112) | Single expected passing Playwright attempt | Passed | test-results/showcase-e2e.json · 491ms · [normalized](evidence/assertions.json) |
| [TC-QA-113](TEST_CASES.md#tc-qa-113) | Assertions executed and passed | Passed | test-results/qa-integration.json · 60.010085999999774ms · [normalized](evidence/assertions.json) |
| [TC-QA-114](TEST_CASES.md#tc-qa-114) | Assertions executed and passed | Passed | test-results/qa-integration.json · 74.75399600000037ms · [normalized](evidence/assertions.json) |
| [TC-QA-115](TEST_CASES.md#tc-qa-115) | Assertions executed and passed | Passed | test-results/qa-integration.json · 70.86776800000007ms · [normalized](evidence/assertions.json) |
| [TC-QA-116](TEST_CASES.md#tc-qa-116) | Assertions executed and passed | Passed | test-results/qa-integration.json · 65.99246900000003ms · [normalized](evidence/assertions.json) |
| [TC-QA-117](TEST_CASES.md#tc-qa-117) | Assertions executed and passed | Passed | test-results/qa-integration.json · 57.71759300000008ms · [normalized](evidence/assertions.json) |
| [TC-QA-118](TEST_CASES.md#tc-qa-118) | Assertions executed and passed | Passed | test-results/qa-integration.json · 32.807583999999906ms · [normalized](evidence/assertions.json) |
| [TC-QA-119](TEST_CASES.md#tc-qa-119) | Assertions executed and passed | Passed | test-results/qa-unit.json · 1.6051879999999983ms · [normalized](evidence/assertions.json) |
| [TC-QA-120](TEST_CASES.md#tc-qa-120) | Assertions executed and passed | Passed | test-results/qa-integration.json · 381.3890210000027ms · [normalized](evidence/assertions.json) |
| [TC-QA-121](TEST_CASES.md#tc-qa-121) | Assertions executed and passed | Passed | test-results/qa-unit.json · 2.021618999999987ms · [normalized](evidence/assertions.json) |
| [TC-QA-122](TEST_CASES.md#tc-qa-122) | Assertions executed and passed | Passed | test-results/qa-unit.json · 0.8380580000000464ms · [normalized](evidence/assertions.json) |
| [TC-QA-123](TEST_CASES.md#tc-qa-123) | Assertions executed and passed | Passed | test-results/qa-unit.json · 0.1991710000000353ms · [normalized](evidence/assertions.json) |
| [TC-QA-124](TEST_CASES.md#tc-qa-124) | Assertions executed and passed | Passed | test-results/qa-integration.json · 51.20232299999998ms · [normalized](evidence/assertions.json) |
| [TC-QA-125](TEST_CASES.md#tc-qa-125) | Assertions executed and passed | Passed | test-results/qa-integration.json · 444.95799500000066ms · [normalized](evidence/assertions.json) |
| [TC-QA-126](TEST_CASES.md#tc-qa-126) | Assertions executed and passed | Passed | test-results/qa-integration.json · 3201.2233270000143ms · [normalized](evidence/assertions.json) |
| [TC-QA-127](TEST_CASES.md#tc-qa-127) | Assertions executed and passed | Passed | test-results/qa-integration.json · 54.21044900000015ms · [normalized](evidence/assertions.json) |
| [TC-QA-128](TEST_CASES.md#tc-qa-128) | Core chưa có native exchange reserve/replacement/delta flow; ví dụ Phase10 là return/refund và mua riêng. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-129](TEST_CASES.md#tc-qa-129) | POS workflow/endpoints chưa triển khai; không dùng web-vs-web race thay cho POS-vs-web. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-130](TEST_CASES.md#tc-qa-130) | Amendments nhiều phiên bản chưa có producer đầy đủ; handoff không chứng minh amendment. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-131](TEST_CASES.md#tc-qa-131) | Phase10 chỉ review fixture có purchase proof; core review API/moderation chưa triển khai. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-132](TEST_CASES.md#tc-qa-132) | Supplier/purchase order đầy đủ và lịch sử incoming chưa có. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-133](TEST_CASES.md#tc-qa-133) | Chưa có benchmark workload/config/targets được thực thi; test phân trang và render không là load test. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-134](TEST_CASES.md#tc-qa-134) | Assertions executed and passed | Passed | test-results/qa-integration.json · 5819.4619539999985ms · [normalized](evidence/assertions.json) |
| [TC-QA-135](TEST_CASES.md#tc-qa-135) | Chưa có chức năng wishlist và hợp đồng đầy đủ trong scope hiện hành. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-136](TEST_CASES.md#tc-qa-136) | 10 promotion seed không chứng minh chức năng CRUD/approval promotion UI đầy đủ. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-137](TEST_CASES.md#tc-qa-137) | RPT05/08/09 giữ incomplete do native exchange/identity/incoming history thiếu; không gọi null đúng là KPI full đã đạt. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-138](TEST_CASES.md#tc-qa-138) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 972ms · [normalized](evidence/assertions.json) |
| [TC-QA-139](TEST_CASES.md#tc-qa-139) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 700ms · [normalized](evidence/assertions.json) |
| [TC-QA-140](TEST_CASES.md#tc-qa-140) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 755ms · [normalized](evidence/assertions.json) |
| [TC-QA-141](TEST_CASES.md#tc-qa-141) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 484ms · [normalized](evidence/assertions.json) |
| [TC-QA-142](TEST_CASES.md#tc-qa-142) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 2109ms · [normalized](evidence/assertions.json) |
| [TC-QA-143](TEST_CASES.md#tc-qa-143) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 860ms · [normalized](evidence/assertions.json) |
| [TC-QA-144](TEST_CASES.md#tc-qa-144) | Assertions executed and passed | Passed | test-results/qa-unit.json · 2.52731399999999ms · [normalized](evidence/assertions.json) |
| [TC-QA-145](TEST_CASES.md#tc-qa-145) | Assertions executed and passed | Passed | test-results/qa-unit.json · 0.6087309999999917ms · [normalized](evidence/assertions.json) |
| [TC-QA-146](TEST_CASES.md#tc-qa-146) | Assertions executed and passed | Passed | test-results/qa-unit.json · 0.44767800000001046ms · [normalized](evidence/assertions.json) |
| [TC-QA-147](TEST_CASES.md#tc-qa-147) | Assertions executed and passed | Passed | test-results/qa-unit.json · 0.44271999999999423ms · [normalized](evidence/assertions.json) |
| [TC-QA-148](TEST_CASES.md#tc-qa-148) | Assertions executed and passed | Passed | test-results/qa-integration.json · 1083.901338ms · [normalized](evidence/assertions.json) |
| [TC-QA-149](TEST_CASES.md#tc-qa-149) | Assertions executed and passed | Passed | test-results/qa-integration.json · 35.28302299999996ms · [normalized](evidence/assertions.json) |
| [TC-QA-150](TEST_CASES.md#tc-qa-150) | Assertions executed and passed | Passed | test-results/qa-integration.json · 895.1229830000002ms · [normalized](evidence/assertions.json) |


Số TC catalogue và số bài runtime là hai tập khác nhau: không cộng để báo tổng coverage. Integration có dataset report UI nhưng không cộng lại vào tổng Playwright. Command thất bại làm hard gate Failed kể cả một số assertions trước đó Passed. Skip/todo/thiếu report là Not Run; retry/flaky hoặc expected-failure không thành Passed.
