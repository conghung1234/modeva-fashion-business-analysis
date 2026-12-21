/* Generated: simulated fixtures and canonical capability reference, never server authority. */
globalThis.MODEVA_ADMIN_DATA = Object.freeze({
  "fixtures": {
    "id": "SIM-ADMIN-DATA-01",
    "as_of": "T1 · mốc mô phỏng",
    "version": 7,
    "products": [
      {
        "id": "linen",
        "name": "Sơ mi linen relaxed",
        "categoryId": "SIM-CAT-SHIRT",
        "categoryName": "Sơ mi",
        "slug": "so-mi-linen-relaxed",
        "state": "published",
        "priceVnd": "459000",
        "panel": 1
      },
      {
        "id": "tee",
        "name": "Áo thun cotton everyday",
        "categoryId": "SIM-CAT-TEE",
        "categoryName": "Áo thun",
        "slug": "ao-thun-cotton-everyday",
        "state": "published",
        "priceVnd": "249000",
        "panel": 2
      }
    ],
    "skus": [
      {
        "id": "SIM-LIN-IV-M",
        "productId": "linen",
        "sizeCode": "M",
        "colorCode": "IVORY",
        "q": 12,
        "r": 5,
        "h": 2,
        "incoming": 8,
        "coverage": "known",
        "assignedSales": true
      },
      {
        "id": "SIM-LIN-IV-L",
        "productId": "linen",
        "sizeCode": "L",
        "colorCode": "IVORY",
        "q": 0,
        "r": 0,
        "h": 1,
        "incoming": 3,
        "coverage": "known",
        "assignedSales": false
      },
      {
        "id": "SIM-TEE-BK-S",
        "productId": "tee",
        "sizeCode": "S",
        "colorCode": "BLACK",
        "q": 6,
        "r": 1,
        "h": 0,
        "incoming": 0,
        "coverage": "known",
        "assignedSales": false
      },
      {
        "id": "SIM-TEE-BK-M",
        "productId": "tee",
        "sizeCode": "M",
        "colorCode": "BLACK",
        "q": 8,
        "r": 2,
        "h": 1,
        "incoming": 4,
        "coverage": "known",
        "assignedSales": true
      },
      {
        "id": "SIM-TEE-BK-L",
        "productId": "tee",
        "sizeCode": "L",
        "colorCode": "BLACK",
        "q": null,
        "r": null,
        "h": null,
        "incoming": 2,
        "coverage": "unknown",
        "assignedSales": false
      }
    ],
    "movements": [
      {
        "id": "SIM-MOV-OPEN",
        "label": "Số gốc tại T0",
        "source": "SIM-OPEN-01",
        "q": 10,
        "r": 4,
        "h": 1,
        "incoming": 10,
        "actual": "T0 theo nguồn mẫu",
        "recorded": "Sau T0 · mô phỏng"
      },
      {
        "id": "SIM-MOV-RCV",
        "label": "Nhận đạt theo nguồn +2",
        "source": "SIM-PHYS-OLD-02",
        "q": 12,
        "r": 4,
        "h": 1,
        "incoming": 8,
        "actual": "Sau T0 theo nguồn mẫu",
        "recorded": "Sau lần nhận · mô phỏng"
      },
      {
        "id": "SIM-MOV-RES",
        "label": "Dành thêm1 từ cùng Q",
        "source": "SIM-RES-01",
        "q": 12,
        "r": 5,
        "h": 1,
        "incoming": 8,
        "actual": null,
        "recorded": "T1 · mô phỏng"
      },
      {
        "id": "SIM-MOV-RET",
        "label": "Nhận trả thực vào H +1",
        "source": "SIM-RETURN-OLD-01",
        "q": 12,
        "r": 5,
        "h": 2,
        "incoming": 8,
        "actual": null,
        "recorded": "T1 · mô phỏng"
      }
    ],
    "receipt": {
      "reference": "SIM-RCV-01",
      "sourceReceiptKey": "SIM-SOURCE-RCV:DELIVERY-01",
      "physicalReceiptRef": "SIM-PHYS-RCV-01",
      "supplierEvidenceRef": "SIM-PAPER-01",
      "skuId": "SIM-LIN-IV-M",
      "expectedQty": 10,
      "evidenceReceivedQty": 9,
      "sampleGoodQty": 8,
      "sampleQuarantineQty": 1,
      "before": {
        "q": 0,
        "r": 0,
        "h": 0,
        "incoming": 10
      },
      "operation": "SIM-RCV-OP-01"
    },
    "returnReceipt": {
      "reference": "SIM-RETURN-RCV-02",
      "returnCaseId": "SIM-RETURN-WH-02",
      "physicalReceiptRef": "SIM-PHYS-RETURN-02",
      "receivedQty": 2,
      "goodQty": 1,
      "quarantineQty": 1,
      "receiveEffect": "SIM-RETURN-RECEIVE-02",
      "qualifyEffect": "SIM-RETURN-QUALIFY-02"
    },
    "count": {
      "reference": "SIM-COUNT-01",
      "skuId": "SIM-LIN-IV-M",
      "qAtCount": 10,
      "rAtCount": 4,
      "sampleCountedQty": 9,
      "comparisonVersion": 5,
      "currentVersion": 7,
      "movementQ": 2,
      "evidence": "SIM-COUNT-EVIDENCE-01",
      "operation": "SIM-ADJ-OP-01"
    },
    "staff": [
      {
        "id": "SIM-ADMIN-01",
        "label": "Quản trị kỹ thuật mẫu",
        "role": "Admin",
        "personKey": "SIM-PERSON-OWNER",
        "identityEvidenceRef": "SIM-PROOF-OWNER",
        "state": "active",
        "authVersion": 3
      },
      {
        "id": "SIM-MGR-01",
        "label": "Quản lý cửa hàng mẫu",
        "role": "Store Manager",
        "personKey": "SIM-PERSON-OWNER",
        "identityEvidenceRef": "SIM-PROOF-OWNER",
        "state": "active",
        "authVersion": 4
      },
      {
        "id": "SIM-WH-02",
        "label": "Nhân viên kho mẫu",
        "role": "Warehouse Staff",
        "personKey": "SIM-PERSON-WH",
        "identityEvidenceRef": "SIM-PROOF-WH",
        "state": "active",
        "authVersion": 2
      },
      {
        "id": "SIM-SALES-03",
        "label": "Nhân viên bán hàng mẫu",
        "role": "Sales Staff",
        "personKey": "SIM-PERSON-SALES",
        "identityEvidenceRef": "SIM-PROOF-SALES",
        "state": "active",
        "authVersion": 5
      }
    ],
    "audit": [
      {
        "id": "SIM-AUD-01",
        "domain": "security",
        "action": "staff.manage_identity",
        "subject": "SIM-SALES-03",
        "result": "allowed",
        "before": "active / authVersion4",
        "after": "active / authVersion5",
        "reason": "Nguồn phân công mẫu",
        "correlationRef": "SIM-SEC-OP-01"
      },
      {
        "id": "SIM-AUD-02",
        "domain": "security",
        "action": "role.manage_grant",
        "subject": "SIM-SALES-03",
        "result": "denied",
        "before": "Sales Staff / tác vụ được giao",
        "after": "Giữ nguyên quyền",
        "reason": "Chưa đủ authority nghiệp vụ",
        "correlationRef": "SIM-SEC-OP-02"
      },
      {
        "id": "SIM-AUD-03",
        "domain": "stock",
        "action": "inventory.adjust_request",
        "subject": "SIM-COUNT-01",
        "result": "allowed",
        "before": "Q12 / R5",
        "after": "Đề nghị deltaQ−1, chưa áp",
        "reason": "Đếm T0, đã tách movement",
        "correlationRef": "SIM-ADJ-OP-01"
      },
      {
        "id": "SIM-AUD-04",
        "domain": "catalogue",
        "action": "catalogue.propose_identity",
        "subject": "SIM-LIN-IV-M",
        "result": "allowed",
        "before": "Thông tin SKU gốc",
        "after": "Đề xuất nhận diện chờ rà",
        "reason": "Nguồn nhận diện mẫu",
        "correlationRef": "SIM-CAT-OP-01"
      }
    ],
    "ordSubset": [
      "request.intake",
      "request.update_assigned",
      "order.read_scope",
      "order.change_fields"
    ],
    "assetRightsRef": "P07-02-AI-triptych · xem generation.json",
    "notice": "Tất cả dữ liệu/actor/chứng từ/quyền/nguồn/mốc và phép tính ở đây là ca mô phỏng độc lập, không database, headcount hoặc giao dịch thật."
  },
  "screens": [
    {
      "id": "SCR-025",
      "label": "Tồn kho & sổ nguồn",
      "kind": "page",
      "default_role": "Warehouse Staff",
      "scenarios": {
        "missing": "Nguồn lượng chưa đầy đủ",
        "revoked": "Quyền vừa bị thu"
      },
      "roles": [
        "Warehouse Staff",
        "Sales Staff",
        "Store Manager"
      ],
      "capabilities": [
        "stock.read_operational"
      ]
    },
    {
      "id": "SCR-026",
      "label": "Phiếu nhận hàng",
      "kind": "page",
      "default_role": "Warehouse Staff",
      "scenarios": {
        "duplicate": "Nguồn/lần nhận đã có kết quả",
        "new-delivery": "Đợt bổ sung là lần nhận khác"
      },
      "roles": [
        "Warehouse Staff",
        "Store Manager"
      ],
      "capabilities": [
        "purchase.read_receipts"
      ]
    },
    {
      "id": "SCR-027",
      "label": "Kiểm nhận & nhập hàng",
      "kind": "page",
      "default_role": "Warehouse Staff",
      "scenarios": {
        "counted": "Ca đã có số kiểm9/8/1",
        "authorized": "Căn cứ ủy quyền giả lập đủ",
        "unknown-sku": "Chưa định danh SKU",
        "applied-source": "Nguồn mẫu đã áp lần9",
        "new-delivery": "Đợt nhận mới1 đạt"
      },
      "roles": [
        "Warehouse Staff",
        "Store Manager"
      ],
      "capabilities": [
        "receipt.record_count",
        "receipt.accept_qualified",
        "event.record_fact"
      ]
    },
    {
      "id": "SCR-028",
      "label": "Nhận & kiểm hàng trả",
      "kind": "page",
      "default_role": "Warehouse Staff",
      "scenarios": {
        "carrier-only": "Chỉ carrier báo quay về",
        "received": "Nguồn mẫu đã nhận vàoH",
        "inspected": "Nhận/kiểm và ủy quyền giả lập đủ"
      },
      "roles": [
        "Warehouse Staff",
        "Store Manager"
      ],
      "capabilities": [
        "return.inspect_goods",
        "receipt.record_count",
        "receipt.accept_qualified"
      ]
    },
    {
      "id": "SCR-029",
      "label": "Kiểm kê theo mốc",
      "kind": "page",
      "default_role": "Warehouse Staff",
      "scenarios": {
        "movement-unknown": "Chưa đủ movement cùng mốc",
        "changed": "Sổ đã sang bản mới"
      },
      "roles": [
        "Warehouse Staff",
        "Store Manager"
      ],
      "capabilities": [
        "inventory.record_count",
        "inventory.adjust_request"
      ]
    },
    {
      "id": "SCR-030",
      "label": "Đề nghị điều chỉnh",
      "kind": "page",
      "default_role": "Warehouse Staff",
      "scenarios": {
        "authorized": "Căn cứ reviewer/authority giả lập đủ",
        "approved": "Nguồn quyết định mẫu đã duyệt",
        "same-person": "Hai account cùng owner",
        "floor": "GiảmQ sẽ nhỏ hơnR",
        "changed": "Bản đối chiếu đã đổi"
      },
      "roles": [
        "Warehouse Staff",
        "Store Manager"
      ],
      "capabilities": [
        "inventory.adjust_request",
        "inventory.adjust_approve",
        "inventory.adjust_apply"
      ]
    },
    {
      "id": "SCR-038",
      "label": "Danh mục & SKU",
      "kind": "page",
      "default_role": "Store Manager",
      "scenarios": {
        "authorized": "Căn cứ nghiệp vụ giả lập đủ",
        "duplicate": "Mã đề xuất trùng",
        "rights-missing": "Chưa có căn cứ quyền ảnh",
        "changed": "Có người vừa cập nhật"
      },
      "roles": [
        "Store Manager",
        "Warehouse Staff"
      ],
      "capabilities": [
        "catalogue.propose_identity",
        "catalogue.write_master",
        "catalogue.archive",
        "policy.edit_publication"
      ]
    },
    {
      "id": "SCR-039",
      "label": "Nhân viên & tài khoản",
      "kind": "page",
      "default_role": "Admin",
      "scenarios": {
        "authorized": "Manager được ủy quyền giới hạn mẫu",
        "same-person": "Owner có2 account",
        "changed": "Identity/bản quyền vừa đổi"
      },
      "roles": [
        "Admin",
        "Store Manager"
      ],
      "capabilities": [
        "staff.manage_identity",
        "account.inspect_scope"
      ]
    },
    {
      "id": "SCR-040",
      "label": "Tập quyền & phiên",
      "kind": "page",
      "default_role": "Admin",
      "scenarios": {
        "authorized": "Authority/reviewer giả lập đủ",
        "same-person": "Reviewer cùng người",
        "revoked": "Quyền vừa bị thu",
        "empty-scope": "Scope chưa có căn cứ"
      },
      "roles": [
        "Admin",
        "Store Manager"
      ],
      "capabilities": [
        "role.manage_grant",
        "account.inspect_scope"
      ]
    },
    {
      "id": "SCR-041",
      "label": "Audit theo phạm vi",
      "kind": "page",
      "default_role": "Admin",
      "scenarios": {
        "authorized": "Manager đủ scope nghiệp vụ mẫu",
        "redacted": "Field được che theo purpose",
        "revoked": "Quyền đọc vừa bị thu"
      },
      "roles": [
        "Admin",
        "Store Manager"
      ],
      "capabilities": [
        "audit.read_scope"
      ]
    }
  ],
  "policy": {
    "roles": [
      "Admin",
      "Store Manager",
      "Sales Staff",
      "Warehouse Staff",
      "Customer",
      "Guest"
    ],
    "actions": {
      "account.inspect_scope": {
        "code": "account.inspect_scope",
        "fr": [
          "FR-029",
          "FR-030"
        ],
        "execution": "human",
        "grants": {
          "Admin": "T",
          "Store Manager": "C",
          "Sales Staff": "O",
          "Warehouse Staff": "O",
          "Customer": "O",
          "Guest": "D"
        },
        "resources": [
          "UserAccount",
          "RoleGrant"
        ],
        "scope": "Admin technical/security scope; Manager staff thuộc quyền; staff/customer chỉ trường account mình được xem.",
        "condition": "Không expose verifier/token, không raw grant toàn hệ thống; quyền security không suy được duyệt tiền/kho."
      },
      "staff.manage_identity": {
        "code": "staff.manage_identity",
        "fr": [
          "FR-030"
        ],
        "execution": "human",
        "grants": {
          "Admin": "T",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "UserAccount",
          "Audit"
        ],
        "scope": "Danh tính/trạng thái staff trong phạm vi ủy quyền, không tự thêm người vận hành.",
        "condition": "Tạo/khóa/sửa có nguồn/version/audit và authority; không tự cấp business capability hoặc giả hai account là hai reviewer."
      },
      "role.manage_grant": {
        "code": "role.manage_grant",
        "fr": [
          "FR-030"
        ],
        "execution": "human",
        "grants": {
          "Admin": "T",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "RoleGrant",
          "UserAccount",
          "Audit"
        ],
        "scope": "Chỉ6 role gốc và capability/scope đã được quyết định, ORD là subset Sales.",
        "condition": "Không self-elevate/mặc định Admin được quyền kinh doanh; việc cấp/thu nhạy cảm cần authority/reviewer theo policy OQ-006."
      },
      "catalogue.propose_identity": {
        "code": "catalogue.propose_identity",
        "fr": [
          "FR-001"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "W",
          "Sales Staff": "D",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Product",
          "SKU",
          "SizeGuide"
        ],
        "scope": "Kho góp dữ liệu nhận diện/size có nguồn, không giá/công bố hoặc số tồn; Manager theo phần việc.",
        "condition": "Đề nghị/rà đúng SKU khác grant ghi master; thiếu chuẩn OQ-017 giữ kiểm, không gộp mã đã có lịch sử."
      },
      "catalogue.write_master": {
        "code": "catalogue.write_master",
        "fr": [
          "FR-001"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Category",
          "Product",
          "SKU",
          "MediaAsset",
          "SizeGuide",
          "Audit"
        ],
        "scope": "Danh mục/mẫu/SKU/giá/bảng đo/asset trong field được ủy quyền, không StockBalance.",
        "condition": "Tái kiểm bản/trùng/nguồn quyền; Admin chỉ khi có authority nghiệp vụ riêng, không mặc địnhT đủ."
      },
      "catalogue.archive": {
        "code": "catalogue.archive",
        "fr": [
          "FR-001"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Product",
          "SKU",
          "OrderLine",
          "StockReservation",
          "Audit"
        ],
        "scope": "Ngừng bán/hiển thị mới, vẫn nội bộ truy được SKU/đơn/ledger/hậu mãi.",
        "condition": "Không xóa/cascade lịch sử hoặc bỏ cam kết; rà nghĩa vụ hiện có và version, ẩn ảnh vi phạm không cần ảnh thay trước."
      },
      "stock.read_operational": {
        "code": "stock.read_operational",
        "fr": [
          "FR-003",
          "FR-025"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "W",
          "Sales Staff": "W",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "SKU",
          "StockBalance",
          "StockReservation",
          "StockMovement"
        ],
        "scope": "Kho/Manager đúng nhiệm vụ; Sales chỉ phần cần hứa/soạn đơn được giao, Admin có authority riêng.",
        "condition": "Không tự giữ/nhả/set balance hoặc đọc tiền/PII vì quyền xem lượng; lịch sử theo scope nguồn."
      },
      "request.intake": {
        "code": "request.intake",
        "fr": [
          "FR-004"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "W",
          "Sales Staff": "W",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "PurchaseRequest",
          "WorkItem",
          "Audit"
        ],
        "scope": "Nhận request quầy/social trong phạm vi công việc, ghi đủ/thiếu/người nhận và nguồn.",
        "condition": "Không mỗi tin nhắn là request, không gộp theo liên hệ; quyền nhận việc không quyền giảm/hoàn/duyệt."
      },
      "request.update_assigned": {
        "code": "request.update_assigned",
        "fr": [
          "FR-004",
          "FR-016"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "W",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "PurchaseRequest",
          "WorkItem",
          "Audit"
        ],
        "scope": "Nhân viên request được giao và field/mốc được phép, Manager authority tương ứng.",
        "condition": "Version/consent/điều kiện impact giữ, không sửa snapshot/giá nhạy cảm hoặc đóng việc chờ để làm đẹp KPI."
      },
      "order.read_scope": {
        "code": "order.read_scope",
        "fr": [
          "FR-014",
          "FR-029"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "W",
          "Sales Staff": "W",
          "Warehouse Staff": "W",
          "Customer": "O",
          "Guest": "C"
        },
        "resources": [
          "Order",
          "AddressSnapshot",
          "Shipment"
        ],
        "scope": "Customer own; Warehouse chỉ field soạn/giao cần thiết, Sales assigned, Manager domain; Guest proof riêng chưa chốt.",
        "condition": "Không raw profile/tiền/refund/đơn khác; địa chỉ giao chỉ theo mục đích, đổi objectID phải deny khi không quyền."
      },
      "order.change_fields": {
        "code": "order.change_fields",
        "fr": [
          "FR-016"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "C",
          "Sales Staff": "W",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Order",
          "OrderLine",
          "AddressSnapshot",
          "PriceDecision",
          "StockReservation",
          "VoucherUsage",
          "Audit"
        ],
        "scope": "Field×mốc×impact/bản có quyền; Sales chỉ sửa thường lệ được giao, không tự duyệt giá/tiền.",
        "condition": "Bản/handoff/cancel/consent kiểm tại ghi, nhạy cảm cầnC/authority/reviewer; thiếu người hợp lệ giữ chờ."
      },
      "return.inspect_goods": {
        "code": "return.inspect_goods",
        "fr": [
          "FR-020",
          "FR-023"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "ReturnLine",
          "Receipt",
          "ReceiptLine",
          "SKU",
          "Audit"
        ],
        "scope": "Kho ghi đếm/kiểm/đạt-lỗi-chờ theo source đã nhận, không eligibility hoàn hay giá.",
        "condition": "Cùng source011, nhận vật lý/kiểm tiếp khác retry; ảnh/callback quay về chưa nhận đủ, không tăng Q trực tiếp."
      },
      "receipt.record_count": {
        "code": "receipt.record_count",
        "fr": [
          "FR-023"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Receipt",
          "ReceiptLine",
          "SKU",
          "Audit"
        ],
        "scope": "Kho ghi lần nhận thực/đếm/phân loại/chứng từ, không approve thừa/điều chỉnh ngoài quyền.",
        "condition": "Chưađịnhdanh giữ cách ly, không gán gần giống/copy phiếu; trả hàng dùng sourcecase chung, không tựset balance."
      },
      "receipt.accept_qualified": {
        "code": "receipt.accept_qualified",
        "fr": [
          "FR-023"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "C",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Receipt",
          "ReceiptLine",
          "StockBalance",
          "StockMovement",
          "Audit"
        ],
        "scope": "Chỉ phần nhận/kiểm đủ quyền/policy, Warehouse C theo ủy quyền phần thông thường đã chốt, ngoại lệ không tựaccept.",
        "condition": "Phần đạt/cáchly/thiếu-thừa tách, handler ghi nguồn/movement; nhận đợt mới khác retry, H→Q kiểm sau không nhập lại."
      },
      "inventory.record_count": {
        "code": "inventory.record_count",
        "fr": [
          "FR-024"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "StockCount",
          "SKU",
          "StockBalance",
          "Audit"
        ],
        "scope": "Ghi số kiểm thực/loại lượng/mốc/phạm vi được giao; chỉ đọc sổ để so.",
        "condition": "Không ghi tổng mới để khớp, chênh tạo đề nghị riêng; nguồn thiếu không giả0."
      },
      "inventory.adjust_request": {
        "code": "inventory.adjust_request",
        "fr": [
          "FR-024"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "W",
          "Sales Staff": "D",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "StockCount",
          "Adjustment",
          "StockBalance",
          "Audit"
        ],
        "scope": "Manager/Kho đề nghị có chứng cứ/lý do theo SKU/loại tác động.",
        "condition": "Đề nghị không approve/apply, version/scope cần rõ; không lách bằng tạo phiếu nhận giả."
      },
      "inventory.adjust_approve": {
        "code": "inventory.adjust_approve",
        "fr": [
          "FR-024"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Adjustment",
          "StockCount",
          "StockBalance",
          "Audit"
        ],
        "scope": "Authority/hạn mức/reviewer phù hợp, owner hai account không độc lập.",
        "condition": "OQ-006/010 chưa baseline thì C deny/chờ, không Warehouse tự duyệt chỉ vì là người đếm."
      },
      "inventory.adjust_apply": {
        "code": "inventory.adjust_apply",
        "fr": [
          "FR-024"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "C",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Adjustment",
          "StockBalance",
          "StockMovement",
          "Audit"
        ],
        "scope": "Người được giao áp quyết định đã duyệt/bản còn hợp lệ, handler tạo journal/projection.",
        "condition": "Không tự chọn lượng/lý do khác hoặc self-approve; đã ghi chưa rõ tra operation gốc, không bù thêm mù."
      },
      "history.direct_edit": {
        "code": "history.direct_edit",
        "fr": [
          "FR-025",
          "FR-026",
          "FR-028"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "D",
          "Sales Staff": "D",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Audit",
          "StockMovement",
          "MoneyEvent"
        ],
        "scope": "Không sửa/xóa lịch sử audit/stock/money, kể cả Admin/Manager.",
        "condition": "Sai sót xử lý case/nguồn/đối ứng có quyền và trace, không overwrite để retry/cân tổng hoặc giả đã chốt."
      },
      "event.record_fact": {
        "code": "event.record_fact",
        "fr": [
          "FR-028"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "C",
          "Sales Staff": "W",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Audit",
          "Order",
          "Shipment",
          "PurchaseRequest",
          "WorkItem"
        ],
        "scope": "Chỉ mốc/nguồn sự kiện của phần việc đúng quyền, không cập nhật giá/tiền hoặc timeline người khác.",
        "condition": "Occurred khác recorded; thiếu occurred giữ missing, bổ sung có lý do/version/audit không đè nguồn quá khứ."
      },
      "policy.edit_publication": {
        "code": "policy.edit_publication",
        "fr": [
          "FR-031"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Policy",
          "MediaAsset",
          "Audit"
        ],
        "scope": "Nội dung policy/liên hệ/giới thiệu đã đủ authority/nguồn, không PII thật.",
        "condition": "Không tự7/30ngày/fees/SLA, bản mới không sửa snapshot nghĩa vụ cũ; Guest/staff chỉ đọc không publish."
      },
      "purchase.read_receipts": {
        "code": "purchase.read_receipts",
        "fr": [
          "FR-035"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "W",
          "Sales Staff": "D",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "PurchaseOrder",
          "Receipt",
          "ReceiptLine",
          "SKU"
        ],
        "scope": "Kho cần lượng/đợt/chứng từ nhận, không mặc định giá/contact NCC ngoài scope.",
        "condition": "Đợt mới khác replay, nguồn thiếu-thừa/lỗi giữ riêng; đọcPO không quyền approve/accept thừa."
      },
      "audit.read_scope": {
        "code": "audit.read_scope",
        "fr": [
          "FR-025",
          "FR-028",
          "FR-030"
        ],
        "execution": "human",
        "grants": {
          "Admin": "T",
          "Store Manager": "C",
          "Sales Staff": "D",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Audit",
          "StockMovement"
        ],
        "scope": "Admin chỉ security/identity field scope, Manager đúng domain thao tác nghiệp vụ có authority.",
        "condition": "Không secret/raw PII/toàn audit by role, đọc không U/D, staff xem lịch sử own qua action đơn/case chứ không log thô."
      }
    }
  }
});
