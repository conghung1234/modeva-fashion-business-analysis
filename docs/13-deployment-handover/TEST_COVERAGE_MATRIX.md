# Ma trận coverage và RTM thực thi

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-275 |
| Giai đoạn | Phase13 — Deployment & Handover verification |
| Loại bằng chứng | Simulated; AI-assisted self-review, không reviewer nghiệp vụ độc lập |

Nguồn quan hệ thiết kế gốc: [RTM](../04-requirements-specification/RTM.md),80 requirement,40 story/120AC. Đây là **runtime overlay**, không join blanket mọi TC cùng FR vào103 đường FR×UC×US hoặc biến toàn bộ112 API thành Implemented. Case có nhiều related IDs không chứng minh mọi tổ hợp; mỗi dòng dưới cho biết supporting cases thật và kết quả cùng batch.

Nguồn thực thi: commit/base `30e225d8b19ee568bb03577b36fc2e797f74330f`; [runtime](evidence/execution.json), [assertions chuẩn hóa](evidence/assertions.json), [receipt đầy đủ](../09-development/evidence/phase13/validation.json).

## Requirement → TC thực thi

| Requirement | TC | Trạng thái supporting examples | Giới hạn |
|---|---|---|---|
| BR-001 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| BR-002 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| BR-003 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| BR-004 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| BR-005 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| BR-006 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| BR-007 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| BR-008 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| BR-009 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| BR-010 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| SHR-001 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| SHR-002 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| SHR-003 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| SHR-004 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| SHR-005 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| SHR-006 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| SHR-007 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| SHR-008 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| SHR-009 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| FR-001 | [TC-QA-014](TEST_CASES.md#tc-qa-014), [TC-QA-015](TEST_CASES.md#tc-qa-015), [TC-QA-016](TEST_CASES.md#tc-qa-016), [TC-QA-017](TEST_CASES.md#tc-qa-017), [TC-QA-111](TEST_CASES.md#tc-qa-111) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-002 | [TC-QA-011](TEST_CASES.md#tc-qa-011), [TC-QA-012](TEST_CASES.md#tc-qa-012), [TC-QA-013](TEST_CASES.md#tc-qa-013), [TC-QA-014](TEST_CASES.md#tc-qa-014), [TC-QA-018](TEST_CASES.md#tc-qa-018), [TC-QA-110](TEST_CASES.md#tc-qa-110), [TC-QA-111](TEST_CASES.md#tc-qa-111) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-003 | [TC-QA-013](TEST_CASES.md#tc-qa-013), [TC-QA-049](TEST_CASES.md#tc-qa-049), [TC-QA-094](TEST_CASES.md#tc-qa-094), [TC-QA-097](TEST_CASES.md#tc-qa-097), [TC-QA-098](TEST_CASES.md#tc-qa-098), [TC-QA-127](TEST_CASES.md#tc-qa-127) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-004 | [TC-QA-106](TEST_CASES.md#tc-qa-106) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-005 | [TC-QA-003](TEST_CASES.md#tc-qa-003), [TC-QA-005](TEST_CASES.md#tc-qa-005), [TC-QA-006](TEST_CASES.md#tc-qa-006), [TC-QA-138](TEST_CASES.md#tc-qa-138), [TC-QA-140](TEST_CASES.md#tc-qa-140), [TC-QA-141](TEST_CASES.md#tc-qa-141), [TC-QA-143](TEST_CASES.md#tc-qa-143) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-006 | [TC-QA-057](TEST_CASES.md#tc-qa-057), [TC-QA-058](TEST_CASES.md#tc-qa-058), [TC-QA-061](TEST_CASES.md#tc-qa-061), [TC-QA-063](TEST_CASES.md#tc-qa-063), [TC-QA-113](TEST_CASES.md#tc-qa-113), [TC-QA-114](TEST_CASES.md#tc-qa-114), [TC-QA-124](TEST_CASES.md#tc-qa-124), [TC-QA-143](TEST_CASES.md#tc-qa-143) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-007 | [TC-QA-006](TEST_CASES.md#tc-qa-006), [TC-QA-044](TEST_CASES.md#tc-qa-044), [TC-QA-106](TEST_CASES.md#tc-qa-106), [TC-QA-109](TEST_CASES.md#tc-qa-109) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-008 | [TC-QA-045](TEST_CASES.md#tc-qa-045), [TC-QA-046](TEST_CASES.md#tc-qa-046), [TC-QA-047](TEST_CASES.md#tc-qa-047), [TC-QA-048](TEST_CASES.md#tc-qa-048), [TC-QA-049](TEST_CASES.md#tc-qa-049), [TC-QA-050](TEST_CASES.md#tc-qa-050), [TC-QA-051](TEST_CASES.md#tc-qa-051), [TC-QA-052](TEST_CASES.md#tc-qa-052), [TC-QA-053](TEST_CASES.md#tc-qa-053), [TC-QA-054](TEST_CASES.md#tc-qa-054), [TC-QA-055](TEST_CASES.md#tc-qa-055), [TC-QA-056](TEST_CASES.md#tc-qa-056), [TC-QA-127](TEST_CASES.md#tc-qa-127) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-009 | [TC-QA-050](TEST_CASES.md#tc-qa-050), [TC-QA-054](TEST_CASES.md#tc-qa-054), [TC-QA-057](TEST_CASES.md#tc-qa-057), [TC-QA-058](TEST_CASES.md#tc-qa-058), [TC-QA-059](TEST_CASES.md#tc-qa-059), [TC-QA-060](TEST_CASES.md#tc-qa-060), [TC-QA-061](TEST_CASES.md#tc-qa-061), [TC-QA-063](TEST_CASES.md#tc-qa-063), [TC-QA-064](TEST_CASES.md#tc-qa-064), [TC-QA-065](TEST_CASES.md#tc-qa-065), [TC-QA-066](TEST_CASES.md#tc-qa-066), [TC-QA-070](TEST_CASES.md#tc-qa-070), [TC-QA-138](TEST_CASES.md#tc-qa-138), [TC-QA-139](TEST_CASES.md#tc-qa-139), [TC-QA-140](TEST_CASES.md#tc-qa-140), [TC-QA-141](TEST_CASES.md#tc-qa-141), [TC-QA-142](TEST_CASES.md#tc-qa-142), [TC-QA-143](TEST_CASES.md#tc-qa-143) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-010 | [TC-QA-036](TEST_CASES.md#tc-qa-036), [TC-QA-038](TEST_CASES.md#tc-qa-038), [TC-QA-058](TEST_CASES.md#tc-qa-058), [TC-QA-060](TEST_CASES.md#tc-qa-060), [TC-QA-062](TEST_CASES.md#tc-qa-062), [TC-QA-069](TEST_CASES.md#tc-qa-069), [TC-QA-124](TEST_CASES.md#tc-qa-124), [TC-QA-127](TEST_CASES.md#tc-qa-127) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-011 | [TC-QA-129](TEST_CASES.md#tc-qa-129) | Blocked | Partial: supporting examples, không full-requirement acceptance |
| FR-012 | [TC-QA-083](TEST_CASES.md#tc-qa-083), [TC-QA-101](TEST_CASES.md#tc-qa-101), [TC-QA-102](TEST_CASES.md#tc-qa-102), [TC-QA-103](TEST_CASES.md#tc-qa-103) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-013 | [TC-QA-041](TEST_CASES.md#tc-qa-041), [TC-QA-079](TEST_CASES.md#tc-qa-079), [TC-QA-080](TEST_CASES.md#tc-qa-080), [TC-QA-081](TEST_CASES.md#tc-qa-081), [TC-QA-082](TEST_CASES.md#tc-qa-082), [TC-QA-083](TEST_CASES.md#tc-qa-083), [TC-QA-084](TEST_CASES.md#tc-qa-084), [TC-QA-085](TEST_CASES.md#tc-qa-085), [TC-QA-086](TEST_CASES.md#tc-qa-086), [TC-QA-087](TEST_CASES.md#tc-qa-087), [TC-QA-088](TEST_CASES.md#tc-qa-088), [TC-QA-089](TEST_CASES.md#tc-qa-089), [TC-QA-090](TEST_CASES.md#tc-qa-090), [TC-QA-091](TEST_CASES.md#tc-qa-091), [TC-QA-092](TEST_CASES.md#tc-qa-092), [TC-QA-108](TEST_CASES.md#tc-qa-108) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-014 | [TC-QA-033](TEST_CASES.md#tc-qa-033), [TC-QA-069](TEST_CASES.md#tc-qa-069), [TC-QA-080](TEST_CASES.md#tc-qa-080), [TC-QA-102](TEST_CASES.md#tc-qa-102), [TC-QA-103](TEST_CASES.md#tc-qa-103), [TC-QA-105](TEST_CASES.md#tc-qa-105), [TC-QA-107](TEST_CASES.md#tc-qa-107), [TC-QA-108](TEST_CASES.md#tc-qa-108), [TC-QA-109](TEST_CASES.md#tc-qa-109) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-015 | [TC-QA-035](TEST_CASES.md#tc-qa-035), [TC-QA-036](TEST_CASES.md#tc-qa-036), [TC-QA-037](TEST_CASES.md#tc-qa-037), [TC-QA-038](TEST_CASES.md#tc-qa-038), [TC-QA-039](TEST_CASES.md#tc-qa-039), [TC-QA-040](TEST_CASES.md#tc-qa-040), [TC-QA-041](TEST_CASES.md#tc-qa-041), [TC-QA-042](TEST_CASES.md#tc-qa-042), [TC-QA-043](TEST_CASES.md#tc-qa-043), [TC-QA-044](TEST_CASES.md#tc-qa-044), [TC-QA-086](TEST_CASES.md#tc-qa-086) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-016 | [TC-QA-130](TEST_CASES.md#tc-qa-130) | Blocked | Partial: supporting examples, không full-requirement acceptance |
| FR-017 | [TC-QA-048](TEST_CASES.md#tc-qa-048), [TC-QA-050](TEST_CASES.md#tc-qa-050), [TC-QA-051](TEST_CASES.md#tc-qa-051), [TC-QA-113](TEST_CASES.md#tc-qa-113), [TC-QA-114](TEST_CASES.md#tc-qa-114), [TC-QA-115](TEST_CASES.md#tc-qa-115), [TC-QA-117](TEST_CASES.md#tc-qa-117), [TC-QA-118](TEST_CASES.md#tc-qa-118), [TC-QA-119](TEST_CASES.md#tc-qa-119) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-018 | [TC-QA-035](TEST_CASES.md#tc-qa-035), [TC-QA-042](TEST_CASES.md#tc-qa-042), [TC-QA-048](TEST_CASES.md#tc-qa-048), [TC-QA-113](TEST_CASES.md#tc-qa-113), [TC-QA-116](TEST_CASES.md#tc-qa-116), [TC-QA-117](TEST_CASES.md#tc-qa-117), [TC-QA-124](TEST_CASES.md#tc-qa-124) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-019 | [TC-QA-136](TEST_CASES.md#tc-qa-136) | Blocked | Partial: supporting examples, không full-requirement acceptance |
| FR-020 | [TC-QA-023](TEST_CASES.md#tc-qa-023), [TC-QA-024](TEST_CASES.md#tc-qa-024), [TC-QA-025](TEST_CASES.md#tc-qa-025), [TC-QA-027](TEST_CASES.md#tc-qa-027), [TC-QA-028](TEST_CASES.md#tc-qa-028), [TC-QA-030](TEST_CASES.md#tc-qa-030), [TC-QA-033](TEST_CASES.md#tc-qa-033), [TC-QA-034](TEST_CASES.md#tc-qa-034), [TC-QA-120](TEST_CASES.md#tc-qa-120) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-021 | [TC-QA-128](TEST_CASES.md#tc-qa-128) | Blocked | Partial: supporting examples, không full-requirement acceptance |
| FR-022 | [TC-QA-023](TEST_CASES.md#tc-qa-023), [TC-QA-025](TEST_CASES.md#tc-qa-025), [TC-QA-026](TEST_CASES.md#tc-qa-026), [TC-QA-029](TEST_CASES.md#tc-qa-029), [TC-QA-031](TEST_CASES.md#tc-qa-031), [TC-QA-032](TEST_CASES.md#tc-qa-032), [TC-QA-034](TEST_CASES.md#tc-qa-034), [TC-QA-041](TEST_CASES.md#tc-qa-041), [TC-QA-125](TEST_CASES.md#tc-qa-125) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-023 | [TC-QA-025](TEST_CASES.md#tc-qa-025), [TC-QA-028](TEST_CASES.md#tc-qa-028), [TC-QA-093](TEST_CASES.md#tc-qa-093), [TC-QA-095](TEST_CASES.md#tc-qa-095), [TC-QA-096](TEST_CASES.md#tc-qa-096), [TC-QA-097](TEST_CASES.md#tc-qa-097), [TC-QA-099](TEST_CASES.md#tc-qa-099) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-024 | [TC-QA-071](TEST_CASES.md#tc-qa-071), [TC-QA-072](TEST_CASES.md#tc-qa-072), [TC-QA-073](TEST_CASES.md#tc-qa-073), [TC-QA-074](TEST_CASES.md#tc-qa-074), [TC-QA-075](TEST_CASES.md#tc-qa-075), [TC-QA-076](TEST_CASES.md#tc-qa-076), [TC-QA-077](TEST_CASES.md#tc-qa-077), [TC-QA-078](TEST_CASES.md#tc-qa-078) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-025 | [TC-QA-043](TEST_CASES.md#tc-qa-043), [TC-QA-074](TEST_CASES.md#tc-qa-074), [TC-QA-075](TEST_CASES.md#tc-qa-075), [TC-QA-093](TEST_CASES.md#tc-qa-093), [TC-QA-094](TEST_CASES.md#tc-qa-094), [TC-QA-096](TEST_CASES.md#tc-qa-096), [TC-QA-100](TEST_CASES.md#tc-qa-100), [TC-QA-105](TEST_CASES.md#tc-qa-105) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-026 | [TC-QA-101](TEST_CASES.md#tc-qa-101), [TC-QA-102](TEST_CASES.md#tc-qa-102), [TC-QA-121](TEST_CASES.md#tc-qa-121) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-027 | [TC-QA-019](TEST_CASES.md#tc-qa-019), [TC-QA-020](TEST_CASES.md#tc-qa-020), [TC-QA-021](TEST_CASES.md#tc-qa-021), [TC-QA-022](TEST_CASES.md#tc-qa-022), [TC-QA-112](TEST_CASES.md#tc-qa-112), [TC-QA-121](TEST_CASES.md#tc-qa-121), [TC-QA-122](TEST_CASES.md#tc-qa-122), [TC-QA-123](TEST_CASES.md#tc-qa-123), [TC-QA-126](TEST_CASES.md#tc-qa-126), [TC-QA-137](TEST_CASES.md#tc-qa-137) | Blocked | Partial: supporting examples, không full-requirement acceptance |
| FR-028 | [TC-QA-021](TEST_CASES.md#tc-qa-021), [TC-QA-040](TEST_CASES.md#tc-qa-040), [TC-QA-072](TEST_CASES.md#tc-qa-072), [TC-QA-077](TEST_CASES.md#tc-qa-077), [TC-QA-099](TEST_CASES.md#tc-qa-099), [TC-QA-101](TEST_CASES.md#tc-qa-101), [TC-QA-103](TEST_CASES.md#tc-qa-103), [TC-QA-104](TEST_CASES.md#tc-qa-104), [TC-QA-105](TEST_CASES.md#tc-qa-105), [TC-QA-120](TEST_CASES.md#tc-qa-120), [TC-QA-123](TEST_CASES.md#tc-qa-123), [TC-QA-126](TEST_CASES.md#tc-qa-126) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-029 | [TC-QA-001](TEST_CASES.md#tc-qa-001), [TC-QA-002](TEST_CASES.md#tc-qa-002), [TC-QA-003](TEST_CASES.md#tc-qa-003), [TC-QA-004](TEST_CASES.md#tc-qa-004), [TC-QA-005](TEST_CASES.md#tc-qa-005), [TC-QA-009](TEST_CASES.md#tc-qa-009), [TC-QA-010](TEST_CASES.md#tc-qa-010), [TC-QA-024](TEST_CASES.md#tc-qa-024), [TC-QA-052](TEST_CASES.md#tc-qa-052), [TC-QA-059](TEST_CASES.md#tc-qa-059), [TC-QA-066](TEST_CASES.md#tc-qa-066), [TC-QA-067](TEST_CASES.md#tc-qa-067), [TC-QA-068](TEST_CASES.md#tc-qa-068), [TC-QA-081](TEST_CASES.md#tc-qa-081), [TC-QA-112](TEST_CASES.md#tc-qa-112), [TC-QA-141](TEST_CASES.md#tc-qa-141) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-030 | [TC-QA-004](TEST_CASES.md#tc-qa-004), [TC-QA-007](TEST_CASES.md#tc-qa-007), [TC-QA-008](TEST_CASES.md#tc-qa-008), [TC-QA-112](TEST_CASES.md#tc-qa-112) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-031 | [TC-QA-017](TEST_CASES.md#tc-qa-017) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-032 | [TC-QA-104](TEST_CASES.md#tc-qa-104) | Passed | Partial: supporting examples, không full-requirement acceptance |
| FR-033 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| FR-034 | [TC-QA-135](TEST_CASES.md#tc-qa-135) | Blocked | Partial: supporting examples, không full-requirement acceptance |
| FR-035 | [TC-QA-132](TEST_CASES.md#tc-qa-132) | Blocked | Partial: supporting examples, không full-requirement acceptance |
| FR-036 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| FR-037 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| FR-038 | [TC-QA-131](TEST_CASES.md#tc-qa-131) | Blocked | Partial: supporting examples, không full-requirement acceptance |
| FR-039 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| FR-040 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| FR-041 | [TC-QA-118](TEST_CASES.md#tc-qa-118) | Passed | Partial: supporting examples, không full-requirement acceptance |
| NFR-001 | [TC-QA-004](TEST_CASES.md#tc-qa-004), [TC-QA-006](TEST_CASES.md#tc-qa-006), [TC-QA-008](TEST_CASES.md#tc-qa-008), [TC-QA-014](TEST_CASES.md#tc-qa-014), [TC-QA-019](TEST_CASES.md#tc-qa-019), [TC-QA-023](TEST_CASES.md#tc-qa-023), [TC-QA-031](TEST_CASES.md#tc-qa-031), [TC-QA-032](TEST_CASES.md#tc-qa-032), [TC-QA-035](TEST_CASES.md#tc-qa-035), [TC-QA-042](TEST_CASES.md#tc-qa-042), [TC-QA-044](TEST_CASES.md#tc-qa-044), [TC-QA-046](TEST_CASES.md#tc-qa-046), [TC-QA-053](TEST_CASES.md#tc-qa-053), [TC-QA-067](TEST_CASES.md#tc-qa-067), [TC-QA-071](TEST_CASES.md#tc-qa-071), [TC-QA-073](TEST_CASES.md#tc-qa-073), [TC-QA-076](TEST_CASES.md#tc-qa-076), [TC-QA-081](TEST_CASES.md#tc-qa-081), [TC-QA-085](TEST_CASES.md#tc-qa-085), [TC-QA-093](TEST_CASES.md#tc-qa-093), [TC-QA-098](TEST_CASES.md#tc-qa-098) | Passed | Partial: supporting examples, không full-requirement acceptance |
| NFR-002 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| NFR-003 | [TC-QA-026](TEST_CASES.md#tc-qa-026), [TC-QA-095](TEST_CASES.md#tc-qa-095), [TC-QA-124](TEST_CASES.md#tc-qa-124) | Passed | Partial: supporting examples, không full-requirement acceptance |
| NFR-004 | [TC-QA-005](TEST_CASES.md#tc-qa-005), [TC-QA-015](TEST_CASES.md#tc-qa-015), [TC-QA-026](TEST_CASES.md#tc-qa-026), [TC-QA-027](TEST_CASES.md#tc-qa-027), [TC-QA-028](TEST_CASES.md#tc-qa-028), [TC-QA-029](TEST_CASES.md#tc-qa-029), [TC-QA-037](TEST_CASES.md#tc-qa-037), [TC-QA-038](TEST_CASES.md#tc-qa-038), [TC-QA-047](TEST_CASES.md#tc-qa-047), [TC-QA-055](TEST_CASES.md#tc-qa-055), [TC-QA-061](TEST_CASES.md#tc-qa-061), [TC-QA-064](TEST_CASES.md#tc-qa-064), [TC-QA-074](TEST_CASES.md#tc-qa-074), [TC-QA-080](TEST_CASES.md#tc-qa-080), [TC-QA-088](TEST_CASES.md#tc-qa-088), [TC-QA-091](TEST_CASES.md#tc-qa-091), [TC-QA-095](TEST_CASES.md#tc-qa-095), [TC-QA-107](TEST_CASES.md#tc-qa-107) | Passed | Partial: supporting examples, không full-requirement acceptance |
| NFR-005 | [TC-QA-062](TEST_CASES.md#tc-qa-062), [TC-QA-082](TEST_CASES.md#tc-qa-082), [TC-QA-107](TEST_CASES.md#tc-qa-107), [TC-QA-125](TEST_CASES.md#tc-qa-125) | Passed | Partial: supporting examples, không full-requirement acceptance |
| NFR-006 | [TC-QA-011](TEST_CASES.md#tc-qa-011), [TC-QA-045](TEST_CASES.md#tc-qa-045), [TC-QA-059](TEST_CASES.md#tc-qa-059), [TC-QA-068](TEST_CASES.md#tc-qa-068), [TC-QA-087](TEST_CASES.md#tc-qa-087), [TC-QA-144](TEST_CASES.md#tc-qa-144), [TC-QA-145](TEST_CASES.md#tc-qa-145), [TC-QA-146](TEST_CASES.md#tc-qa-146), [TC-QA-147](TEST_CASES.md#tc-qa-147) | Passed | Partial: supporting examples, không full-requirement acceptance |
| NFR-007 | [TC-QA-001](TEST_CASES.md#tc-qa-001), [TC-QA-009](TEST_CASES.md#tc-qa-009), [TC-QA-015](TEST_CASES.md#tc-qa-015), [TC-QA-020](TEST_CASES.md#tc-qa-020), [TC-QA-045](TEST_CASES.md#tc-qa-045), [TC-QA-057](TEST_CASES.md#tc-qa-057), [TC-QA-079](TEST_CASES.md#tc-qa-079), [TC-QA-119](TEST_CASES.md#tc-qa-119) | Passed | Partial: supporting examples, không full-requirement acceptance |
| NFR-008 | [TC-QA-010](TEST_CASES.md#tc-qa-010), [TC-QA-018](TEST_CASES.md#tc-qa-018), [TC-QA-022](TEST_CASES.md#tc-qa-022), [TC-QA-034](TEST_CASES.md#tc-qa-034), [TC-QA-056](TEST_CASES.md#tc-qa-056), [TC-QA-070](TEST_CASES.md#tc-qa-070), [TC-QA-078](TEST_CASES.md#tc-qa-078), [TC-QA-087](TEST_CASES.md#tc-qa-087), [TC-QA-100](TEST_CASES.md#tc-qa-100), [TC-QA-110](TEST_CASES.md#tc-qa-110) | Passed | Partial: supporting examples, không full-requirement acceptance |
| NFR-009 | [TC-QA-027](TEST_CASES.md#tc-qa-027), [TC-QA-030](TEST_CASES.md#tc-qa-030), [TC-QA-037](TEST_CASES.md#tc-qa-037), [TC-QA-039](TEST_CASES.md#tc-qa-039), [TC-QA-054](TEST_CASES.md#tc-qa-054), [TC-QA-055](TEST_CASES.md#tc-qa-055), [TC-QA-064](TEST_CASES.md#tc-qa-064), [TC-QA-065](TEST_CASES.md#tc-qa-065), [TC-QA-069](TEST_CASES.md#tc-qa-069), [TC-QA-084](TEST_CASES.md#tc-qa-084), [TC-QA-088](TEST_CASES.md#tc-qa-088), [TC-QA-089](TEST_CASES.md#tc-qa-089), [TC-QA-090](TEST_CASES.md#tc-qa-090), [TC-QA-092](TEST_CASES.md#tc-qa-092) | Passed | Partial: supporting examples, không full-requirement acceptance |
| NFR-010 | [TC-QA-133](TEST_CASES.md#tc-qa-133) | Blocked | Partial: supporting examples, không full-requirement acceptance |
| NFR-011 | [TC-QA-134](TEST_CASES.md#tc-qa-134), [TC-QA-148](TEST_CASES.md#tc-qa-148), [TC-QA-149](TEST_CASES.md#tc-qa-149), [TC-QA-150](TEST_CASES.md#tc-qa-150) | Passed | Partial: supporting examples, không full-requirement acceptance |
| NFR-012 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| NFR-013 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| NFR-014 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| NFR-015 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| TR-001 | [TC-QA-126](TEST_CASES.md#tc-qa-126) | Passed | Partial: supporting examples, không full-requirement acceptance |
| TR-002 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| TR-003 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| TR-004 | Chưa có direct testcase | Not Run | Không suy coverage từ dependency/role/API cùng UC |
| TR-005 | [TC-QA-144](TEST_CASES.md#tc-qa-144), [TC-QA-145](TEST_CASES.md#tc-qa-145), [TC-QA-146](TEST_CASES.md#tc-qa-146), [TC-QA-147](TEST_CASES.md#tc-qa-147) | Passed | Partial: supporting examples, không full-requirement acceptance |

## AC → supporting examples đã review

| AC | US | FR nguồn | TC hỗ trợ | Kết quả test liên quan | Assurance |
|---|---|---|---|---|---|
| AC-001 | US-001 | FR-029 | [TC-QA-002](TEST_CASES.md#tc-qa-002) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-002 | US-001 | FR-029 | [TC-QA-001](TEST_CASES.md#tc-qa-001) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-003 | US-001 | FR-029 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-004 | US-002 | FR-029 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-005 | US-002 | FR-029 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-006 | US-002 | FR-029 | [TC-QA-052](TEST_CASES.md#tc-qa-052) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-007 | US-003 | FR-029 | [TC-QA-003](TEST_CASES.md#tc-qa-003) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-008 | US-003 | FR-029 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-009 | US-003 | FR-029 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-010 | US-004 | FR-005, FR-029 | [TC-QA-143](TEST_CASES.md#tc-qa-143) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-011 | US-004 | FR-005, FR-029 | [TC-QA-005](TEST_CASES.md#tc-qa-005) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-012 | US-004 | FR-005, FR-029 | [TC-QA-005](TEST_CASES.md#tc-qa-005) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-013 | US-005 | FR-002 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-014 | US-005 | FR-002 | [TC-QA-011](TEST_CASES.md#tc-qa-011) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-015 | US-005 | FR-002 | [TC-QA-012](TEST_CASES.md#tc-qa-012) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-016 | US-006 | FR-002 | [TC-QA-012](TEST_CASES.md#tc-qa-012), [TC-QA-110](TEST_CASES.md#tc-qa-110) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-017 | US-006 | FR-002 | [TC-QA-011](TEST_CASES.md#tc-qa-011) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-018 | US-006 | FR-002 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-019 | US-007 | FR-002, FR-003 | [TC-QA-094](TEST_CASES.md#tc-qa-094), [TC-QA-111](TEST_CASES.md#tc-qa-111) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-020 | US-007 | FR-002, FR-003 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-021 | US-007 | FR-002, FR-003 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-022 | US-008 | FR-008 | [TC-QA-050](TEST_CASES.md#tc-qa-050) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-023 | US-008 | FR-008 | [TC-QA-045](TEST_CASES.md#tc-qa-045), [TC-QA-046](TEST_CASES.md#tc-qa-046), [TC-QA-047](TEST_CASES.md#tc-qa-047), [TC-QA-053](TEST_CASES.md#tc-qa-053) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-024 | US-008 | FR-008 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-025 | US-009 | FR-017, FR-018 | [TC-QA-048](TEST_CASES.md#tc-qa-048) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-026 | US-009 | FR-017, FR-018 | [TC-QA-051](TEST_CASES.md#tc-qa-051) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-027 | US-009 | FR-017, FR-018 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-028 | US-010 | FR-009, FR-006 | [TC-QA-063](TEST_CASES.md#tc-qa-063), [TC-QA-138](TEST_CASES.md#tc-qa-138), [TC-QA-143](TEST_CASES.md#tc-qa-143) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-029 | US-010 | FR-009, FR-006 | [TC-QA-059](TEST_CASES.md#tc-qa-059), [TC-QA-141](TEST_CASES.md#tc-qa-141) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-030 | US-010 | FR-009, FR-006 | [TC-QA-065](TEST_CASES.md#tc-qa-065), [TC-QA-139](TEST_CASES.md#tc-qa-139) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-031 | US-011 | FR-006, FR-009, FR-010, FR-018 | [TC-QA-058](TEST_CASES.md#tc-qa-058) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-032 | US-011 | FR-006, FR-009, FR-010, FR-018 | [TC-QA-057](TEST_CASES.md#tc-qa-057), [TC-QA-060](TEST_CASES.md#tc-qa-060) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-033 | US-011 | FR-006, FR-009, FR-010, FR-018 | [TC-QA-061](TEST_CASES.md#tc-qa-061), [TC-QA-062](TEST_CASES.md#tc-qa-062), [TC-QA-064](TEST_CASES.md#tc-qa-064) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-034 | US-012 | FR-009, FR-012 | [TC-QA-058](TEST_CASES.md#tc-qa-058) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-035 | US-012 | FR-009, FR-012 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-036 | US-012 | FR-009, FR-012 | [TC-QA-102](TEST_CASES.md#tc-qa-102) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-037 | US-013 | FR-013 | [TC-QA-080](TEST_CASES.md#tc-qa-080), [TC-QA-082](TEST_CASES.md#tc-qa-082), [TC-QA-088](TEST_CASES.md#tc-qa-088) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-038 | US-013 | FR-013 | [TC-QA-083](TEST_CASES.md#tc-qa-083), [TC-QA-084](TEST_CASES.md#tc-qa-084), [TC-QA-085](TEST_CASES.md#tc-qa-085), [TC-QA-090](TEST_CASES.md#tc-qa-090), [TC-QA-092](TEST_CASES.md#tc-qa-092) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-039 | US-013 | FR-013 | [TC-QA-086](TEST_CASES.md#tc-qa-086), [TC-QA-089](TEST_CASES.md#tc-qa-089), [TC-QA-091](TEST_CASES.md#tc-qa-091) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-040 | US-014 | FR-031 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-041 | US-014 | FR-031 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-042 | US-014 | FR-031 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-043 | US-015 | FR-029, FR-014 | [TC-QA-066](TEST_CASES.md#tc-qa-066) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-044 | US-015 | FR-029, FR-014 | [TC-QA-068](TEST_CASES.md#tc-qa-068) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-045 | US-015 | FR-029, FR-014 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-046 | US-016 | FR-014, FR-029, FR-028 | [TC-QA-103](TEST_CASES.md#tc-qa-103) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-047 | US-016 | FR-014, FR-029, FR-028 | [TC-QA-059](TEST_CASES.md#tc-qa-059), [TC-QA-067](TEST_CASES.md#tc-qa-067), [TC-QA-081](TEST_CASES.md#tc-qa-081) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-048 | US-016 | FR-014, FR-029, FR-028 | [TC-QA-069](TEST_CASES.md#tc-qa-069), [TC-QA-103](TEST_CASES.md#tc-qa-103) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-049 | US-017 | FR-015, FR-010, FR-018 | [TC-QA-036](TEST_CASES.md#tc-qa-036), [TC-QA-037](TEST_CASES.md#tc-qa-037) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-050 | US-017 | FR-015, FR-010, FR-018 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-051 | US-017 | FR-015, FR-010, FR-018 | [TC-QA-040](TEST_CASES.md#tc-qa-040), [TC-QA-041](TEST_CASES.md#tc-qa-041) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-052 | US-018 | FR-020 | [TC-QA-024](TEST_CASES.md#tc-qa-024), [TC-QA-027](TEST_CASES.md#tc-qa-027) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-053 | US-018 | FR-020 | [TC-QA-023](TEST_CASES.md#tc-qa-023) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-054 | US-018 | FR-020 | [TC-QA-024](TEST_CASES.md#tc-qa-024), [TC-QA-030](TEST_CASES.md#tc-qa-030) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-055 | US-019 | FR-022 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-056 | US-019 | FR-022 | [TC-QA-023](TEST_CASES.md#tc-qa-023) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-057 | US-019 | FR-022 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-058 | US-020 | FR-032, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-059 | US-020 | FR-032, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-060 | US-020 | FR-032, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-061 | US-021 | FR-001, FR-031 | [TC-QA-017](TEST_CASES.md#tc-qa-017) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-062 | US-021 | FR-001, FR-031 | [TC-QA-015](TEST_CASES.md#tc-qa-015), [TC-QA-016](TEST_CASES.md#tc-qa-016) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-063 | US-021 | FR-001, FR-031 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-064 | US-022 | FR-032, FR-028 | [TC-QA-104](TEST_CASES.md#tc-qa-104) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-065 | US-022 | FR-032, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-066 | US-022 | FR-032, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-067 | US-023 | FR-004, FR-005 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-068 | US-023 | FR-004, FR-005 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-069 | US-023 | FR-004, FR-005 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-070 | US-024 | FR-007, FR-004, FR-016 | [TC-QA-106](TEST_CASES.md#tc-qa-106) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-071 | US-024 | FR-007, FR-004, FR-016 | [TC-QA-044](TEST_CASES.md#tc-qa-044) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-072 | US-024 | FR-007, FR-004, FR-016 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-073 | US-025 | FR-006, FR-014 | [TC-QA-107](TEST_CASES.md#tc-qa-107), [TC-QA-109](TEST_CASES.md#tc-qa-109) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-074 | US-025 | FR-006, FR-014 | [TC-QA-108](TEST_CASES.md#tc-qa-108) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-075 | US-025 | FR-006, FR-014 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-076 | US-026 | FR-016 | [TC-QA-130](TEST_CASES.md#tc-qa-130) | Blocked | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-077 | US-026 | FR-016 | [TC-QA-130](TEST_CASES.md#tc-qa-130) | Blocked | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-078 | US-026 | FR-016 | [TC-QA-130](TEST_CASES.md#tc-qa-130) | Blocked | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-079 | US-027 | FR-014, FR-028 | [TC-QA-105](TEST_CASES.md#tc-qa-105) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-080 | US-027 | FR-014, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-081 | US-027 | FR-014, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-082 | US-028 | FR-014, FR-025, FR-028 | [TC-QA-105](TEST_CASES.md#tc-qa-105) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-083 | US-028 | FR-014, FR-025, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-084 | US-028 | FR-014, FR-025, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-085 | US-029 | FR-015, FR-010, FR-018 | [TC-QA-036](TEST_CASES.md#tc-qa-036), [TC-QA-038](TEST_CASES.md#tc-qa-038) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-086 | US-029 | FR-015, FR-010, FR-018 | [TC-QA-035](TEST_CASES.md#tc-qa-035) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-087 | US-029 | FR-015, FR-010, FR-018 | [TC-QA-040](TEST_CASES.md#tc-qa-040), [TC-QA-043](TEST_CASES.md#tc-qa-043) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-088 | US-030 | FR-020, FR-023 | [TC-QA-025](TEST_CASES.md#tc-qa-025) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-089 | US-030 | FR-020, FR-023 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-090 | US-030 | FR-020, FR-023 | [TC-QA-028](TEST_CASES.md#tc-qa-028), [TC-QA-097](TEST_CASES.md#tc-qa-097) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-091 | US-031 | FR-022 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-092 | US-031 | FR-022 | [TC-QA-032](TEST_CASES.md#tc-qa-032) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-093 | US-031 | FR-022 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-094 | US-032 | FR-022 | [TC-QA-026](TEST_CASES.md#tc-qa-026) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-095 | US-032 | FR-022 | [TC-QA-031](TEST_CASES.md#tc-qa-031) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-096 | US-032 | FR-022 | [TC-QA-026](TEST_CASES.md#tc-qa-026), [TC-QA-029](TEST_CASES.md#tc-qa-029) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-097 | US-033 | FR-023, FR-025, FR-028 | [TC-QA-096](TEST_CASES.md#tc-qa-096) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-098 | US-033 | FR-023, FR-025, FR-028 | [TC-QA-093](TEST_CASES.md#tc-qa-093), [TC-QA-099](TEST_CASES.md#tc-qa-099) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-099 | US-033 | FR-023, FR-025, FR-028 | [TC-QA-095](TEST_CASES.md#tc-qa-095) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-100 | US-034 | FR-024, FR-025 | [TC-QA-072](TEST_CASES.md#tc-qa-072) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-101 | US-034 | FR-024, FR-025 | [TC-QA-071](TEST_CASES.md#tc-qa-071) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-102 | US-034 | FR-024, FR-025 | [TC-QA-072](TEST_CASES.md#tc-qa-072), [TC-QA-077](TEST_CASES.md#tc-qa-077) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-103 | US-035 | FR-024, FR-025 | [TC-QA-075](TEST_CASES.md#tc-qa-075) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-104 | US-035 | FR-024, FR-025 | [TC-QA-073](TEST_CASES.md#tc-qa-073), [TC-QA-076](TEST_CASES.md#tc-qa-076) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-105 | US-035 | FR-024, FR-025 | [TC-QA-074](TEST_CASES.md#tc-qa-074) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-106 | US-036 | FR-019, FR-017, FR-018 | [TC-QA-136](TEST_CASES.md#tc-qa-136) | Blocked | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-107 | US-036 | FR-019, FR-017, FR-018 | [TC-QA-136](TEST_CASES.md#tc-qa-136) | Blocked | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-108 | US-036 | FR-019, FR-017, FR-018 | [TC-QA-042](TEST_CASES.md#tc-qa-042), [TC-QA-136](TEST_CASES.md#tc-qa-136) | Blocked | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-109 | US-037 | FR-012, FR-026, FR-028 | [TC-QA-101](TEST_CASES.md#tc-qa-101) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-110 | US-037 | FR-012, FR-026, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-111 | US-037 | FR-012, FR-026, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-112 | US-038 | FR-011, FR-012, FR-006, FR-010, FR-017, FR-018, FR-028 | [TC-QA-129](TEST_CASES.md#tc-qa-129) | Blocked | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-113 | US-038 | FR-011, FR-012, FR-006, FR-010, FR-017, FR-018, FR-028 | [TC-QA-129](TEST_CASES.md#tc-qa-129) | Blocked | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-114 | US-038 | FR-011, FR-012, FR-006, FR-010, FR-017, FR-018, FR-028 | [TC-QA-129](TEST_CASES.md#tc-qa-129) | Blocked | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-115 | US-039 | FR-027, FR-028 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-116 | US-039 | FR-027, FR-028 | [TC-QA-019](TEST_CASES.md#tc-qa-019), [TC-QA-112](TEST_CASES.md#tc-qa-112) | Passed | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-117 | US-039 | FR-027, FR-028 | [TC-QA-021](TEST_CASES.md#tc-qa-021), [TC-QA-137](TEST_CASES.md#tc-qa-137) | Blocked | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-118 | US-040 | FR-030 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-119 | US-040 | FR-030 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |
| AC-120 | US-040 | FR-030 | Chưa gán exact supporting example | Not Run | Partial / chưa business acceptance đầy đủ Given-When-Then |


Không có mapping được giữ Not Run. AC có số fixture/biến thể hoặc branch chưa đủ không được tuyên bố full Passed chỉ vì test liên quan đã Passed. Snapshot Excel cũ không tự refresh; CSV/JSON runtime ở đây là nguồn execution overlay hiện hành.
