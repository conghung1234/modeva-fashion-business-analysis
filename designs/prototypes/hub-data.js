/* Generated design routes, not app routes or authority. */
globalThis.MODEVA_HUB = {
  "screens": [
    {
      "id": "SCR-001",
      "name": "Trang chủ",
      "area": "public",
      "roles": [
        "Guest",
        "Customer",
        "Admin",
        "Store Manager",
        "Sales Staff",
        "Warehouse Staff"
      ],
      "views": [
        {
          "group": "customer-discovery",
          "default_role": "Guest",
          "scenarios": {}
        }
      ]
    },
    {
      "id": "SCR-002",
      "name": "Danh sách và tìm sản phẩm",
      "area": "public",
      "roles": [
        "Guest",
        "Customer",
        "Admin",
        "Store Manager",
        "Sales Staff",
        "Warehouse Staff"
      ],
      "views": [
        {
          "group": "customer-discovery",
          "default_role": "Guest",
          "scenarios": {}
        }
      ]
    },
    {
      "id": "SCR-003",
      "name": "Chi tiết sản phẩm và SKU",
      "area": "public",
      "roles": [
        "Guest",
        "Customer",
        "Admin",
        "Store Manager",
        "Sales Staff",
        "Warehouse Staff"
      ],
      "views": [
        {
          "group": "customer-discovery",
          "default_role": "Guest",
          "scenarios": {}
        }
      ]
    },
    {
      "id": "SCR-004",
      "name": "Giỏ và báo giá core",
      "area": "account",
      "roles": [
        "Guest",
        "Customer"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "stock": "SKU vừa hết",
            "price": "Giá vừa thay đổi",
            "coupon-race": "Mã vừa hết lượt",
            "fees": "Phí chưa có nguồn"
          }
        }
      ]
    },
    {
      "id": "SCR-005",
      "name": "Checkout và consent",
      "area": "account",
      "roles": [
        "Guest",
        "Customer"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "price": "Tổng vừa thay đổi",
            "coupon-race": "Mã vừa hết lượt",
            "stock": "SKU vừa hết",
            "fees": "Phí chưa có nguồn",
            "proof": "Guest chưa đủ căn cứ"
          }
        }
      ]
    },
    {
      "id": "SCR-006",
      "name": "Thanh toán online MOCK",
      "area": "account",
      "roles": [
        "Guest",
        "Customer"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "failed": "Nguồn mock xác nhận thất bại",
            "verified": "Nguồn mock đã đối chiếu",
            "return-success": "Trang quay về tự báo thành công",
            "late": "Nguồn thu đến sau hủy",
            "posting": "Nguồn thu rõ / ghi nhận chưa rõ"
          }
        }
      ]
    },
    {
      "id": "SCR-007",
      "name": "Kết quả mua và tra ý định gốc",
      "area": "account",
      "roles": [
        "Guest",
        "Customer"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "verified": "Đã có kết quả nguồn mock",
            "cod": "COD350k đã giao / tiền chưa rõ",
            "failed": "Nguồn mock xác nhận thất bại",
            "return-success": "Chỉ có query success",
            "late": "Đã hủy / nguồn thu tới muộn"
          }
        }
      ]
    },
    {
      "id": "SCR-008",
      "name": "Đăng ký Customer",
      "area": "public",
      "roles": [
        "Guest"
      ],
      "views": [
        {
          "group": "customer-discovery",
          "default_role": "Guest",
          "scenarios": {}
        }
      ]
    },
    {
      "id": "SCR-009",
      "name": "Đăng nhập đúng phạm vi",
      "area": "public",
      "roles": [
        "Guest",
        "Customer",
        "Admin",
        "Store Manager",
        "Sales Staff",
        "Warehouse Staff"
      ],
      "views": [
        {
          "group": "customer-discovery",
          "default_role": "Guest",
          "scenarios": {}
        }
      ]
    },
    {
      "id": "SCR-010",
      "name": "Hồ sơ và địa chỉ hiện hành",
      "area": "account",
      "roles": [
        "Customer"
      ],
      "views": [
        {
          "group": "customer-discovery",
          "default_role": "Guest",
          "scenarios": {}
        }
      ]
    },
    {
      "id": "SCR-011",
      "name": "Lịch sử đơn own",
      "area": "account",
      "roles": [
        "Customer"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {}
        }
      ]
    },
    {
      "id": "SCR-012",
      "name": "Chi tiết và timeline đơn",
      "area": "account",
      "roles": [
        "Guest",
        "Customer"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "cod": "Đơn COD350k đã giao",
            "disputed": "Khách phản ánh chưa nhận",
            "late": "Đơn hủy / thu tới muộn"
          }
        }
      ]
    },
    {
      "id": "SCR-013",
      "name": "Gửi yêu cầu hủy",
      "area": "account",
      "roles": [
        "Guest",
        "Customer"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "handoff": "Hàng có thể đã bàn giao"
          }
        }
      ]
    },
    {
      "id": "SCR-014",
      "name": "Gửi yêu cầu trả core",
      "area": "account",
      "roles": [
        "Guest",
        "Customer"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "over": "Vượt lượng có thể xét",
            "policy": "Chưa đủ căn cứ policy"
          }
        }
      ]
    },
    {
      "id": "SCR-015",
      "name": "Hồ sơ trả và việc còn",
      "area": "account",
      "roles": [
        "Guest",
        "Customer",
        "Sales Staff",
        "Warehouse Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "rejected": "Đề nghị chưa đáp ứng điều kiện",
            "source": "Ảnh/carrier báo về / kho chưa nhận"
          }
        },
        {
          "group": "admin-operations",
          "default_role": "Warehouse Staff",
          "scenarios": {
            "received": "Chứng cứ nhận thực tế đã có",
            "carrier-only": "Chỉ carrier báo trả, shop chưa nhận"
          }
        }
      ]
    },
    {
      "id": "SCR-016",
      "name": "Gửi đề nghị hoàn",
      "area": "account",
      "roles": [
        "Guest",
        "Customer",
        "Sales Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "source-unknown": "Nguồn tiền chưa rõ",
            "posting": "Nguồn hoàn rõ / ghi nhận chưa rõ"
          }
        },
        {
          "group": "admin-operations",
          "default_role": "Sales Staff",
          "scenarios": {
            "budget": "Có nguồn mẫu để đề nghị",
            "uncollected": "COD xác minh chưa thu",
            "unknown": "Chưa rõ nguồn thu"
          }
        }
      ]
    },
    {
      "id": "SCR-017",
      "name": "Phản ánh giao nhận",
      "area": "account",
      "roles": [
        "Guest",
        "Customer",
        "Sales Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "duplicate": "Nguồn giao gửi lặp / trễ"
          }
        },
        {
          "group": "admin-operations",
          "default_role": "Sales Staff",
          "scenarios": {
            "contradiction": "Hãng báo Delivered, khách nói chưa nhận",
            "authorized": "Given đủ authority kết luận",
            "duplicate": "Sự kiện giao lặp hoặc muộn"
          }
        }
      ]
    },
    {
      "id": "SCR-018",
      "name": "Hàng đợi theo nhiệm vụ",
      "area": "operations",
      "roles": [
        "Sales Staff",
        "Warehouse Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Sales Staff",
          "scenarios": {
            "assigned": "A tạo, B đang xử lý",
            "no-receiver": "Chưa có người nhận ca hợp lệ"
          }
        }
      ]
    },
    {
      "id": "SCR-019",
      "name": "Tiếp nhận yêu cầu mua",
      "area": "operations",
      "roles": [
        "Sales Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Sales Staff",
          "scenarios": {
            "incomplete": "Yêu cầu còn thiếu địa chỉ",
            "shared-contact": "Hai người dùng cùng liên hệ",
            "retry": "Tra lại cùng ý định",
            "no-receiver": "Chưa đủ người nhận ca"
          }
        }
      ]
    },
    {
      "id": "SCR-020",
      "name": "Chi tiết đơn vận hành",
      "area": "operations",
      "roles": [
        "Sales Staff",
        "Warehouse Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Sales Staff",
          "scenarios": {
            "ready": "Given đủ điều kiện xử lý thường lệ",
            "may-left": "Có thể hàng đã rời shop, ACK chưa rõ",
            "revoked": "Quyền vừa bị thu"
          }
        }
      ]
    },
    {
      "id": "SCR-021",
      "name": "Sửa đơn theo field và mốc",
      "area": "operations",
      "roles": [
        "Sales Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Sales Staff",
          "scenarios": {
            "routine": "Sửa ghi chú thường lệ ở bản v2",
            "sensitive": "Đổi giá hoặc địa chỉ cần authority/consent",
            "stale": "Bản nguồn đã đổi"
          }
        }
      ]
    },
    {
      "id": "SCR-022",
      "name": "Soạn và bàn giao",
      "area": "operations",
      "roles": [
        "Warehouse Staff",
        "Sales Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Warehouse Staff",
          "scenarios": {
            "pack": "Đối chiếu SKU đen-M1",
            "handoff": "Given chứng cứ bàn giao vật lý",
            "shortage": "Thiếu hoặc sai biến thể",
            "may-left": "ACK mất, có thể đã rời shop"
          }
        }
      ]
    },
    {
      "id": "SCR-023",
      "name": "Bán tại quầy",
      "area": "operations",
      "roles": [
        "Sales Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Sales Staff",
          "scenarios": {
            "cash": "Bán 250.000đ / khách đưa 300.000đ",
            "last-unit": "Online và POS cùng tranh món cuối",
            "unknown": "ACK chưa rõ, tra cùng intent"
          }
        }
      ]
    },
    {
      "id": "SCR-024",
      "name": "Xét hủy và handoff",
      "area": "operations",
      "roles": [
        "Sales Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Sales Staff",
          "scenarios": {
            "authorized": "Given đủ authority, trước bàn giao",
            "after": "Đã bàn giao vật lý",
            "may-left": "Có thể đã rời shop, ACK dừng chưa đủ"
          }
        }
      ]
    },
    {
      "id": "SCR-025",
      "name": "Tra tồn và lịch sử SKU",
      "area": "operations",
      "roles": [
        "Warehouse Staff",
        "Sales Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-data",
          "default_role": "Warehouse Staff",
          "scenarios": {
            "missing": "Nguồn lượng chưa đầy đủ",
            "revoked": "Quyền vừa bị thu"
          }
        }
      ]
    },
    {
      "id": "SCR-026",
      "name": "Danh sách phiếu nhận",
      "area": "operations",
      "roles": [
        "Warehouse Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-data",
          "default_role": "Warehouse Staff",
          "scenarios": {
            "duplicate": "Nguồn/lần nhận đã có kết quả",
            "new-delivery": "Đợt bổ sung là lần nhận khác"
          }
        }
      ]
    },
    {
      "id": "SCR-027",
      "name": "Kiểm nhận và nhập hàng",
      "area": "operations",
      "roles": [
        "Warehouse Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-data",
          "default_role": "Warehouse Staff",
          "scenarios": {
            "counted": "Ca đã có số kiểm9/8/1",
            "authorized": "Căn cứ ủy quyền giả lập đủ",
            "unknown-sku": "Chưa định danh SKU",
            "applied-source": "Nguồn mẫu đã áp lần9",
            "new-delivery": "Đợt nhận mới1 đạt"
          }
        }
      ]
    },
    {
      "id": "SCR-028",
      "name": "Nhận kiểm hàng trả",
      "area": "operations",
      "roles": [
        "Warehouse Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-data",
          "default_role": "Warehouse Staff",
          "scenarios": {
            "carrier-only": "Chỉ carrier báo quay về",
            "received": "Nguồn mẫu đã nhận vàoH",
            "inspected": "Nhận/kiểm và ủy quyền giả lập đủ"
          }
        }
      ]
    },
    {
      "id": "SCR-029",
      "name": "Kiểm kê theo mốc",
      "area": "operations",
      "roles": [
        "Warehouse Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-data",
          "default_role": "Warehouse Staff",
          "scenarios": {
            "movement-unknown": "Chưa đủ movement cùng mốc",
            "changed": "Sổ đã sang bản mới"
          }
        }
      ]
    },
    {
      "id": "SCR-030",
      "name": "Hồ sơ điều chỉnh tồn",
      "area": "operations",
      "roles": [
        "Warehouse Staff",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-data",
          "default_role": "Warehouse Staff",
          "scenarios": {
            "authorized": "Căn cứ reviewer/authority giả lập đủ",
            "approved": "Nguồn quyết định mẫu đã duyệt",
            "same-person": "Hai account cùng owner",
            "floor": "GiảmQ sẽ nhỏ hơnR",
            "changed": "Bản đối chiếu đã đổi"
          }
        }
      ]
    },
    {
      "id": "SCR-031",
      "name": "Xét điều kiện trả",
      "area": "operations",
      "roles": [
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Store Manager",
          "scenarios": {
            "authorized": "Given đủ authority và snapshot policy",
            "policy-missing": "Chưa rõ window/phí/căn cứ policy",
            "damaged": "Hàng lỗi: có thể eligible nhưng không resell"
          }
        }
      ]
    },
    {
      "id": "SCR-032",
      "name": "Xét duyệt đề nghị hoàn",
      "area": "operations",
      "roles": [
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Store Manager",
          "scenarios": {
            "authorized": "Given đủ authority/reviewer độc lập",
            "over-budget": "Hai đề nghị cùng dùng trần 200.000đ",
            "same-person": "Hai account cùng owner",
            "uncollected": "COD đã xác minh chưa thu",
            "unknown": "Nguồn thu chưa rõ"
          }
        }
      ]
    },
    {
      "id": "SCR-033",
      "name": "Thực hiện và tra hoàn MOCK",
      "area": "operations",
      "roles": [
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Store Manager",
          "scenarios": {
            "authorized": "Given quyết định còn hiệu lực",
            "source-confirmed": "Given đủ authority: nguồn confirmed, posting chưa rõ",
            "revoked": "Quyền thay đổi trước dispatch"
          }
        }
      ]
    },
    {
      "id": "SCR-034",
      "name": "Đối soát tiền và COD",
      "area": "operations",
      "roles": [
        "Store Manager",
        "Sales Staff"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Store Manager",
          "scenarios": {
            "authorized": "Given có quyền đối soát COD",
            "duplicate": "Lặp cùng settlement",
            "distinct": "Hai nguồn thu thật cùng số tiền",
            "unknown": "Chưa rõ shop đã nhận tiền"
          }
        }
      ]
    },
    {
      "id": "SCR-035",
      "name": "Thống kê và báo cáo core",
      "area": "operations",
      "roles": [
        "Store Manager",
        "Sales Staff"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Store Manager",
          "scenarios": {
            "complete": "REP-S2: đủ coverage trong mô phỏng",
            "partial": "REP-S1: chưa đủ điều chỉnh/trả",
            "authorized": "Given Sales có scope báo cáo",
            "query-error": "QueryError khác0"
          }
        }
      ]
    },
    {
      "id": "SCR-036",
      "name": "Dòng nguồn của chỉ số",
      "area": "operations",
      "roles": [
        "Store Manager",
        "Sales Staff"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Store Manager",
          "scenarios": {
            "complete": "Nguồn đã biết ở REP-S2",
            "partial": "Thiếu coverage ở REP-S1",
            "authorized": "Given Sales chỉ POS",
            "duplicate": "Một receipt và hai dòng hàng"
          }
        }
      ]
    },
    {
      "id": "SCR-037",
      "name": "Chương trình và mã core",
      "area": "operations",
      "roles": [
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-operations",
          "default_role": "Store Manager",
          "scenarios": {
            "authorized": "Given đủ authority cấu hình",
            "last-quota": "Hai phiên cùng quota cuối",
            "restore": "Đề nghị khôi phục lượt cần nguồn hủy",
            "retired": "Phiên bản ngừng bán mới"
          }
        }
      ]
    },
    {
      "id": "SCR-038",
      "name": "Catalogue và SKU",
      "area": "operations",
      "roles": [
        "Store Manager",
        "Warehouse Staff"
      ],
      "views": [
        {
          "group": "admin-data",
          "default_role": "Store Manager",
          "scenarios": {
            "authorized": "Căn cứ nghiệp vụ giả lập đủ",
            "duplicate": "Mã đề xuất trùng",
            "rights-missing": "Chưa có căn cứ quyền ảnh",
            "changed": "Có người vừa cập nhật"
          }
        }
      ]
    },
    {
      "id": "SCR-039",
      "name": "Nhân viên và tài khoản",
      "area": "technical",
      "roles": [
        "Admin",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-data",
          "default_role": "Admin",
          "scenarios": {
            "authorized": "Manager được ủy quyền giới hạn mẫu",
            "same-person": "Owner có2 account",
            "changed": "Identity/bản quyền vừa đổi"
          }
        }
      ]
    },
    {
      "id": "SCR-040",
      "name": "Tập quyền và phiên bản grant",
      "area": "technical",
      "roles": [
        "Admin",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-data",
          "default_role": "Admin",
          "scenarios": {
            "authorized": "Authority/reviewer giả lập đủ",
            "same-person": "Reviewer cùng người",
            "revoked": "Quyền vừa bị thu",
            "empty-scope": "Scope chưa có căn cứ"
          }
        }
      ]
    },
    {
      "id": "SCR-041",
      "name": "Audit theo phạm vi",
      "area": "technical",
      "roles": [
        "Admin",
        "Store Manager"
      ],
      "views": [
        {
          "group": "admin-data",
          "default_role": "Admin",
          "scenarios": {
            "authorized": "Manager đủ scope nghiệp vụ mẫu",
            "redacted": "Field được che theo purpose",
            "revoked": "Quyền đọc vừa bị thu"
          }
        }
      ]
    },
    {
      "id": "SCR-042",
      "name": "Không đủ quyền hoặc phiên hết hiệu lực",
      "area": "shared",
      "roles": [
        "Guest",
        "Customer",
        "Admin",
        "Store Manager",
        "Sales Staff",
        "Warehouse Staff"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {
            "expired": "Phiên không còn hiệu lực",
            "denied": "Thiếu quyền hiện hành"
          }
        }
      ]
    },
    {
      "id": "SCR-043",
      "name": "Chính sách, giới thiệu và liên hệ",
      "area": "public",
      "roles": [
        "Guest",
        "Customer",
        "Admin",
        "Store Manager",
        "Sales Staff",
        "Warehouse Staff"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {}
        }
      ]
    },
    {
      "id": "SCR-044",
      "name": "Thoát phiên hiện tại",
      "area": "shared",
      "roles": [
        "Customer",
        "Admin",
        "Store Manager",
        "Sales Staff",
        "Warehouse Staff"
      ],
      "views": [
        {
          "group": "customer-purchase",
          "default_role": "Guest",
          "scenarios": {}
        }
      ]
    }
  ],
  "flows": [
    {
      "id": "buy",
      "title": "Khách mua lần đầu",
      "screens": [
        "SCR-002",
        "SCR-003",
        "SCR-004",
        "SCR-005",
        "SCR-006",
        "SCR-007"
      ]
    },
    {
      "id": "after",
      "title": "Khách theo dõi / trả core",
      "screens": [
        "SCR-011",
        "SCR-012",
        "SCR-014",
        "SCR-015",
        "SCR-016"
      ]
    },
    {
      "id": "sales",
      "title": "Bán hàng / xử lý đơn",
      "screens": [
        "SCR-018",
        "SCR-019",
        "SCR-020",
        "SCR-021",
        "SCR-020",
        "SCR-022"
      ]
    },
    {
      "id": "warehouse",
      "title": "Kho / kiểm nhận / tồn",
      "screens": [
        "SCR-018",
        "SCR-026",
        "SCR-027",
        "SCR-025",
        "SCR-029",
        "SCR-030"
      ]
    },
    {
      "id": "manager",
      "title": "Quản lý / tiền / báo cáo",
      "screens": [
        "SCR-031",
        "SCR-032",
        "SCR-033",
        "SCR-034",
        "SCR-035",
        "SCR-036"
      ]
    },
    {
      "id": "technical",
      "title": "Kỹ thuật / phiên / audit",
      "screens": [
        "SCR-039",
        "SCR-040",
        "SCR-041",
        "SCR-044",
        "SCR-009"
      ]
    }
  ]
};
