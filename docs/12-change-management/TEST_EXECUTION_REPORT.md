# Báo cáo thực thi kiểm thử

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-234 |
| Giai đoạn | Phase12 — Change Management regression |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

Nguồn thực thi: commit/base `b6f47323ce9446e35b7947730d4b3bae0efe0916`; [runtime](evidence/execution.json), [assertions chuẩn hóa](evidence/assertions.json), [receipt đầy đủ](../09-development/evidence/phase12/validation.json).

| TC thiết kế | Có binding | Passed | Failed | Blocked | Not Run |
|---|---|---|---|---|---|
| 143 | 133 | 133 | 0 | 10 | 0 |

| Full runtime suite | Số test thực thi Passed theo receipt |
|---|---|
| unit | 88 |
| integration | 280 |
| playwright | 170 |


| TC | Actual Result | Status | Evidence |
|---|---|---|---|
| [TC-QA-001](TEST_CASES.md#tc-qa-001) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 614ms · [normalized](evidence/assertions.json) |
| [TC-QA-002](TEST_CASES.md#tc-qa-002) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 584ms · [normalized](evidence/assertions.json) |
| [TC-QA-003](TEST_CASES.md#tc-qa-003) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 1133ms · [normalized](evidence/assertions.json) |
| [TC-QA-004](TEST_CASES.md#tc-qa-004) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 464ms · [normalized](evidence/assertions.json) |
| [TC-QA-005](TEST_CASES.md#tc-qa-005) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 131ms · [normalized](evidence/assertions.json) |
| [TC-QA-006](TEST_CASES.md#tc-qa-006) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 1887ms · [normalized](evidence/assertions.json) |
| [TC-QA-007](TEST_CASES.md#tc-qa-007) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 1358ms · [normalized](evidence/assertions.json) |
| [TC-QA-008](TEST_CASES.md#tc-qa-008) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 1393ms · [normalized](evidence/assertions.json) |
| [TC-QA-009](TEST_CASES.md#tc-qa-009) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 616ms · [normalized](evidence/assertions.json) |
| [TC-QA-010](TEST_CASES.md#tc-qa-010) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 2572ms · [normalized](evidence/assertions.json) |
| [TC-QA-011](TEST_CASES.md#tc-qa-011) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 50ms · [normalized](evidence/assertions.json) |
| [TC-QA-012](TEST_CASES.md#tc-qa-012) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 399ms · [normalized](evidence/assertions.json) |
| [TC-QA-013](TEST_CASES.md#tc-qa-013) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 566ms · [normalized](evidence/assertions.json) |
| [TC-QA-014](TEST_CASES.md#tc-qa-014) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 458ms · [normalized](evidence/assertions.json) |
| [TC-QA-015](TEST_CASES.md#tc-qa-015) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 174ms · [normalized](evidence/assertions.json) |
| [TC-QA-016](TEST_CASES.md#tc-qa-016) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 2036ms · [normalized](evidence/assertions.json) |
| [TC-QA-017](TEST_CASES.md#tc-qa-017) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 3490ms · [normalized](evidence/assertions.json) |
| [TC-QA-018](TEST_CASES.md#tc-qa-018) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 2101ms · [normalized](evidence/assertions.json) |
| [TC-QA-019](TEST_CASES.md#tc-qa-019) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 436ms · [normalized](evidence/assertions.json) |
| [TC-QA-020](TEST_CASES.md#tc-qa-020) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 95ms · [normalized](evidence/assertions.json) |
| [TC-QA-021](TEST_CASES.md#tc-qa-021) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 234ms · [normalized](evidence/assertions.json) |
| [TC-QA-022](TEST_CASES.md#tc-qa-022) | Single expected passing Playwright attempt | Passed | test-results/accounts-e2e.json · 1786ms · [normalized](evidence/assertions.json) |
| [TC-QA-023](TEST_CASES.md#tc-qa-023) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 556ms · [normalized](evidence/assertions.json) |
| [TC-QA-024](TEST_CASES.md#tc-qa-024) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 2732ms · [normalized](evidence/assertions.json) |
| [TC-QA-025](TEST_CASES.md#tc-qa-025) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 5546ms · [normalized](evidence/assertions.json) |
| [TC-QA-026](TEST_CASES.md#tc-qa-026) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 4755ms · [normalized](evidence/assertions.json) |
| [TC-QA-027](TEST_CASES.md#tc-qa-027) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 2307ms · [normalized](evidence/assertions.json) |
| [TC-QA-028](TEST_CASES.md#tc-qa-028) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 3571ms · [normalized](evidence/assertions.json) |
| [TC-QA-029](TEST_CASES.md#tc-qa-029) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 1824ms · [normalized](evidence/assertions.json) |
| [TC-QA-030](TEST_CASES.md#tc-qa-030) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 1702ms · [normalized](evidence/assertions.json) |
| [TC-QA-031](TEST_CASES.md#tc-qa-031) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 1091ms · [normalized](evidence/assertions.json) |
| [TC-QA-032](TEST_CASES.md#tc-qa-032) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 600ms · [normalized](evidence/assertions.json) |
| [TC-QA-033](TEST_CASES.md#tc-qa-033) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 410ms · [normalized](evidence/assertions.json) |
| [TC-QA-034](TEST_CASES.md#tc-qa-034) | Single expected passing Playwright attempt | Passed | test-results/aftersales-e2e.json · 1280ms · [normalized](evidence/assertions.json) |
| [TC-QA-035](TEST_CASES.md#tc-qa-035) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 272ms · [normalized](evidence/assertions.json) |
| [TC-QA-036](TEST_CASES.md#tc-qa-036) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 3128ms · [normalized](evidence/assertions.json) |
| [TC-QA-037](TEST_CASES.md#tc-qa-037) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 1262ms · [normalized](evidence/assertions.json) |
| [TC-QA-038](TEST_CASES.md#tc-qa-038) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 1361ms · [normalized](evidence/assertions.json) |
| [TC-QA-039](TEST_CASES.md#tc-qa-039) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 662ms · [normalized](evidence/assertions.json) |
| [TC-QA-040](TEST_CASES.md#tc-qa-040) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 1061ms · [normalized](evidence/assertions.json) |
| [TC-QA-041](TEST_CASES.md#tc-qa-041) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 860ms · [normalized](evidence/assertions.json) |
| [TC-QA-042](TEST_CASES.md#tc-qa-042) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 1936ms · [normalized](evidence/assertions.json) |
| [TC-QA-043](TEST_CASES.md#tc-qa-043) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 410ms · [normalized](evidence/assertions.json) |
| [TC-QA-044](TEST_CASES.md#tc-qa-044) | Single expected passing Playwright attempt | Passed | test-results/cancellations-e2e.json · 1214ms · [normalized](evidence/assertions.json) |
| [TC-QA-045](TEST_CASES.md#tc-qa-045) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 54ms · [normalized](evidence/assertions.json) |
| [TC-QA-046](TEST_CASES.md#tc-qa-046) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 205ms · [normalized](evidence/assertions.json) |
| [TC-QA-047](TEST_CASES.md#tc-qa-047) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 100ms · [normalized](evidence/assertions.json) |
| [TC-QA-048](TEST_CASES.md#tc-qa-048) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 103ms · [normalized](evidence/assertions.json) |
| [TC-QA-049](TEST_CASES.md#tc-qa-049) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 82ms · [normalized](evidence/assertions.json) |
| [TC-QA-050](TEST_CASES.md#tc-qa-050) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 2241ms · [normalized](evidence/assertions.json) |
| [TC-QA-051](TEST_CASES.md#tc-qa-051) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 2238ms · [normalized](evidence/assertions.json) |
| [TC-QA-052](TEST_CASES.md#tc-qa-052) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1601ms · [normalized](evidence/assertions.json) |
| [TC-QA-053](TEST_CASES.md#tc-qa-053) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 59ms · [normalized](evidence/assertions.json) |
| [TC-QA-054](TEST_CASES.md#tc-qa-054) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1228ms · [normalized](evidence/assertions.json) |
| [TC-QA-055](TEST_CASES.md#tc-qa-055) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1399ms · [normalized](evidence/assertions.json) |
| [TC-QA-056](TEST_CASES.md#tc-qa-056) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1449ms · [normalized](evidence/assertions.json) |
| [TC-QA-057](TEST_CASES.md#tc-qa-057) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 136ms · [normalized](evidence/assertions.json) |
| [TC-QA-058](TEST_CASES.md#tc-qa-058) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 155ms · [normalized](evidence/assertions.json) |
| [TC-QA-059](TEST_CASES.md#tc-qa-059) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 368ms · [normalized](evidence/assertions.json) |
| [TC-QA-060](TEST_CASES.md#tc-qa-060) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 180ms · [normalized](evidence/assertions.json) |
| [TC-QA-061](TEST_CASES.md#tc-qa-061) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 237ms · [normalized](evidence/assertions.json) |
| [TC-QA-062](TEST_CASES.md#tc-qa-062) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 193ms · [normalized](evidence/assertions.json) |
| [TC-QA-063](TEST_CASES.md#tc-qa-063) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 2056ms · [normalized](evidence/assertions.json) |
| [TC-QA-064](TEST_CASES.md#tc-qa-064) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 732ms · [normalized](evidence/assertions.json) |
| [TC-QA-065](TEST_CASES.md#tc-qa-065) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 616ms · [normalized](evidence/assertions.json) |
| [TC-QA-066](TEST_CASES.md#tc-qa-066) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 915ms · [normalized](evidence/assertions.json) |
| [TC-QA-067](TEST_CASES.md#tc-qa-067) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 143ms · [normalized](evidence/assertions.json) |
| [TC-QA-068](TEST_CASES.md#tc-qa-068) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 379ms · [normalized](evidence/assertions.json) |
| [TC-QA-069](TEST_CASES.md#tc-qa-069) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 623ms · [normalized](evidence/assertions.json) |
| [TC-QA-070](TEST_CASES.md#tc-qa-070) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 1096ms · [normalized](evidence/assertions.json) |
| [TC-QA-071](TEST_CASES.md#tc-qa-071) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 676ms · [normalized](evidence/assertions.json) |
| [TC-QA-072](TEST_CASES.md#tc-qa-072) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 217ms · [normalized](evidence/assertions.json) |
| [TC-QA-073](TEST_CASES.md#tc-qa-073) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 124ms · [normalized](evidence/assertions.json) |
| [TC-QA-074](TEST_CASES.md#tc-qa-074) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 195ms · [normalized](evidence/assertions.json) |
| [TC-QA-075](TEST_CASES.md#tc-qa-075) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 4702ms · [normalized](evidence/assertions.json) |
| [TC-QA-076](TEST_CASES.md#tc-qa-076) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 175ms · [normalized](evidence/assertions.json) |
| [TC-QA-077](TEST_CASES.md#tc-qa-077) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 150ms · [normalized](evidence/assertions.json) |
| [TC-QA-078](TEST_CASES.md#tc-qa-078) | Single expected passing Playwright attempt | Passed | test-results/inventory-e2e.json · 2249ms · [normalized](evidence/assertions.json) |
| [TC-QA-079](TEST_CASES.md#tc-qa-079) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 208ms · [normalized](evidence/assertions.json) |
| [TC-QA-080](TEST_CASES.md#tc-qa-080) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 210ms · [normalized](evidence/assertions.json) |
| [TC-QA-081](TEST_CASES.md#tc-qa-081) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 481ms · [normalized](evidence/assertions.json) |
| [TC-QA-082](TEST_CASES.md#tc-qa-082) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 157ms · [normalized](evidence/assertions.json) |
| [TC-QA-083](TEST_CASES.md#tc-qa-083) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 324ms · [normalized](evidence/assertions.json) |
| [TC-QA-084](TEST_CASES.md#tc-qa-084) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 183ms · [normalized](evidence/assertions.json) |
| [TC-QA-085](TEST_CASES.md#tc-qa-085) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 221ms · [normalized](evidence/assertions.json) |
| [TC-QA-086](TEST_CASES.md#tc-qa-086) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 200ms · [normalized](evidence/assertions.json) |
| [TC-QA-087](TEST_CASES.md#tc-qa-087) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 1537ms · [normalized](evidence/assertions.json) |
| [TC-QA-088](TEST_CASES.md#tc-qa-088) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 886ms · [normalized](evidence/assertions.json) |
| [TC-QA-089](TEST_CASES.md#tc-qa-089) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 903ms · [normalized](evidence/assertions.json) |
| [TC-QA-090](TEST_CASES.md#tc-qa-090) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 1726ms · [normalized](evidence/assertions.json) |
| [TC-QA-091](TEST_CASES.md#tc-qa-091) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 1170ms · [normalized](evidence/assertions.json) |
| [TC-QA-092](TEST_CASES.md#tc-qa-092) | Single expected passing Playwright attempt | Passed | test-results/payments-e2e.json · 1705ms · [normalized](evidence/assertions.json) |
| [TC-QA-093](TEST_CASES.md#tc-qa-093) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 151ms · [normalized](evidence/assertions.json) |
| [TC-QA-094](TEST_CASES.md#tc-qa-094) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 38ms · [normalized](evidence/assertions.json) |
| [TC-QA-095](TEST_CASES.md#tc-qa-095) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 153ms · [normalized](evidence/assertions.json) |
| [TC-QA-096](TEST_CASES.md#tc-qa-096) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 2024ms · [normalized](evidence/assertions.json) |
| [TC-QA-097](TEST_CASES.md#tc-qa-097) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 67ms · [normalized](evidence/assertions.json) |
| [TC-QA-098](TEST_CASES.md#tc-qa-098) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 476ms · [normalized](evidence/assertions.json) |
| [TC-QA-099](TEST_CASES.md#tc-qa-099) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 48ms · [normalized](evidence/assertions.json) |
| [TC-QA-100](TEST_CASES.md#tc-qa-100) | Single expected passing Playwright attempt | Passed | test-results/stock-e2e.json · 2503ms · [normalized](evidence/assertions.json) |
| [TC-QA-101](TEST_CASES.md#tc-qa-101) | Single expected passing Playwright attempt | Passed | test-results/cod-e2e.json · 5283ms · [normalized](evidence/assertions.json) |
| [TC-QA-102](TEST_CASES.md#tc-qa-102) | Single expected passing Playwright attempt | Passed | test-results/completion-e2e.json · 3105ms · [normalized](evidence/assertions.json) |
| [TC-QA-103](TEST_CASES.md#tc-qa-103) | Single expected passing Playwright attempt | Passed | test-results/delivery-e2e.json · 1331ms · [normalized](evidence/assertions.json) |
| [TC-QA-104](TEST_CASES.md#tc-qa-104) | Single expected passing Playwright attempt | Passed | test-results/disputes-e2e.json · 3421ms · [normalized](evidence/assertions.json) |
| [TC-QA-105](TEST_CASES.md#tc-qa-105) | Single expected passing Playwright attempt | Passed | test-results/fulfillment-e2e.json · 2693ms · [normalized](evidence/assertions.json) |
| [TC-QA-106](TEST_CASES.md#tc-qa-106) | Single expected passing Playwright attempt | Passed | test-results/orders-e2e.json · 210ms · [normalized](evidence/assertions.json) |
| [TC-QA-107](TEST_CASES.md#tc-qa-107) | Single expected passing Playwright attempt | Passed | test-results/orders-e2e.json · 280ms · [normalized](evidence/assertions.json) |
| [TC-QA-108](TEST_CASES.md#tc-qa-108) | Single expected passing Playwright attempt | Passed | test-results/orders-e2e.json · 277ms · [normalized](evidence/assertions.json) |
| [TC-QA-109](TEST_CASES.md#tc-qa-109) | Single expected passing Playwright attempt | Passed | test-results/orders-e2e.json · 3838ms · [normalized](evidence/assertions.json) |
| [TC-QA-110](TEST_CASES.md#tc-qa-110) | Single expected passing Playwright attempt | Passed | test-results/showcase-e2e.json · 14833ms · [normalized](evidence/assertions.json) |
| [TC-QA-111](TEST_CASES.md#tc-qa-111) | Single expected passing Playwright attempt | Passed | test-results/showcase-e2e.json · 3737ms · [normalized](evidence/assertions.json) |
| [TC-QA-112](TEST_CASES.md#tc-qa-112) | Single expected passing Playwright attempt | Passed | test-results/showcase-e2e.json · 480ms · [normalized](evidence/assertions.json) |
| [TC-QA-113](TEST_CASES.md#tc-qa-113) | Assertions executed and passed | Passed | test-results/qa-integration.json · 62.04609100000016ms · [normalized](evidence/assertions.json) |
| [TC-QA-114](TEST_CASES.md#tc-qa-114) | Assertions executed and passed | Passed | test-results/qa-integration.json · 77.79960200000005ms · [normalized](evidence/assertions.json) |
| [TC-QA-115](TEST_CASES.md#tc-qa-115) | Assertions executed and passed | Passed | test-results/qa-integration.json · 80.90046699999994ms · [normalized](evidence/assertions.json) |
| [TC-QA-116](TEST_CASES.md#tc-qa-116) | Assertions executed and passed | Passed | test-results/qa-integration.json · 72.09732200000008ms · [normalized](evidence/assertions.json) |
| [TC-QA-117](TEST_CASES.md#tc-qa-117) | Assertions executed and passed | Passed | test-results/qa-integration.json · 65.678361ms · [normalized](evidence/assertions.json) |
| [TC-QA-118](TEST_CASES.md#tc-qa-118) | Assertions executed and passed | Passed | test-results/qa-integration.json · 41.205656999999746ms · [normalized](evidence/assertions.json) |
| [TC-QA-119](TEST_CASES.md#tc-qa-119) | Assertions executed and passed | Passed | test-results/qa-unit.json · 1.7367020000000366ms · [normalized](evidence/assertions.json) |
| [TC-QA-120](TEST_CASES.md#tc-qa-120) | Assertions executed and passed | Passed | test-results/qa-integration.json · 359.03630200000043ms · [normalized](evidence/assertions.json) |
| [TC-QA-121](TEST_CASES.md#tc-qa-121) | Assertions executed and passed | Passed | test-results/qa-unit.json · 3.170309999999972ms · [normalized](evidence/assertions.json) |
| [TC-QA-122](TEST_CASES.md#tc-qa-122) | Assertions executed and passed | Passed | test-results/qa-unit.json · 1.412636999999961ms · [normalized](evidence/assertions.json) |
| [TC-QA-123](TEST_CASES.md#tc-qa-123) | Assertions executed and passed | Passed | test-results/qa-unit.json · 0.5055770000000166ms · [normalized](evidence/assertions.json) |
| [TC-QA-124](TEST_CASES.md#tc-qa-124) | Assertions executed and passed | Passed | test-results/qa-integration.json · 69.10755700000027ms · [normalized](evidence/assertions.json) |
| [TC-QA-125](TEST_CASES.md#tc-qa-125) | Assertions executed and passed | Passed | test-results/qa-integration.json · 509.26518300000316ms · [normalized](evidence/assertions.json) |
| [TC-QA-126](TEST_CASES.md#tc-qa-126) | Assertions executed and passed | Passed | test-results/qa-integration.json · 3889.6172509999888ms · [normalized](evidence/assertions.json) |
| [TC-QA-127](TEST_CASES.md#tc-qa-127) | Assertions executed and passed | Passed | test-results/qa-integration.json · 66.1722319999999ms · [normalized](evidence/assertions.json) |
| [TC-QA-128](TEST_CASES.md#tc-qa-128) | Core chưa có native exchange reserve/replacement/delta flow; ví dụ Phase10 là return/refund và mua riêng. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-129](TEST_CASES.md#tc-qa-129) | POS workflow/endpoints chưa triển khai; không dùng web-vs-web race thay cho POS-vs-web. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-130](TEST_CASES.md#tc-qa-130) | Amendments nhiều phiên bản chưa có producer đầy đủ; handoff không chứng minh amendment. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-131](TEST_CASES.md#tc-qa-131) | Phase10 chỉ review fixture có purchase proof; core review API/moderation chưa triển khai. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-132](TEST_CASES.md#tc-qa-132) | Supplier/purchase order đầy đủ và lịch sử incoming chưa có. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-133](TEST_CASES.md#tc-qa-133) | Chưa có benchmark workload/config/targets được thực thi; test phân trang và render không là load test. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-134](TEST_CASES.md#tc-qa-134) | Chưa có thử khôi phục có số đo/RPO/RTO; seed lại không phải restore. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-135](TEST_CASES.md#tc-qa-135) | Chưa có chức năng wishlist và hợp đồng đầy đủ trong scope hiện hành. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-136](TEST_CASES.md#tc-qa-136) | 10 promotion seed không chứng minh chức năng CRUD/approval promotion UI đầy đủ. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-137](TEST_CASES.md#tc-qa-137) | RPT05/08/09 giữ incomplete do native exchange/identity/incoming history thiếu; không gọi null đúng là KPI full đã đạt. | Blocked | Scope blocker / chưa chạy |
| [TC-QA-138](TEST_CASES.md#tc-qa-138) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1108ms · [normalized](evidence/assertions.json) |
| [TC-QA-139](TEST_CASES.md#tc-qa-139) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 720ms · [normalized](evidence/assertions.json) |
| [TC-QA-140](TEST_CASES.md#tc-qa-140) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 1034ms · [normalized](evidence/assertions.json) |
| [TC-QA-141](TEST_CASES.md#tc-qa-141) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 535ms · [normalized](evidence/assertions.json) |
| [TC-QA-142](TEST_CASES.md#tc-qa-142) | Single expected passing Playwright attempt | Passed | test-results/cart-e2e.json · 2149ms · [normalized](evidence/assertions.json) |
| [TC-QA-143](TEST_CASES.md#tc-qa-143) | Single expected passing Playwright attempt | Passed | test-results/checkout-e2e.json · 996ms · [normalized](evidence/assertions.json) |


Số TC catalogue và số bài runtime là hai tập khác nhau: không cộng để báo tổng coverage. Integration có dataset report UI nhưng không cộng lại vào tổng Playwright. Command thất bại làm hard gate Failed kể cả một số assertions trước đó Passed. Skip/todo/thiếu report là Not Run; retry/flaky hoặc expected-failure không thành Passed.
