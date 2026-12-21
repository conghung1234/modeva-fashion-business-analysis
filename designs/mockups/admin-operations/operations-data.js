/* Generated SIM design data; public source, never server authority. */
globalThis.MODEVA_OPERATIONS = {
  "screens": [
    {
      "id": "SCR-015",
      "label": "Hồ sơ trả & việc còn",
      "kind": "page",
      "default_role": "Warehouse Staff",
      "scenarios": {
        "received": "Chứng cứ nhận thực tế đã có",
        "carrier-only": "Chỉ carrier báo trả, shop chưa nhận"
      },
      "roles": [
        "Sales Staff",
        "Warehouse Staff",
        "Store Manager"
      ],
      "actions": [
        "return.read_scope"
      ],
      "next": [
        "SCR-012",
        "SCR-016",
        "SCR-020",
        "SCR-028",
        "SCR-031"
      ]
    },
    {
      "id": "SCR-016",
      "label": "Đề nghị hoàn / nhân viên",
      "kind": "dialog",
      "default_role": "Sales Staff",
      "scenarios": {
        "budget": "Có nguồn mẫu để đề nghị",
        "uncollected": "COD xác minh chưa thu",
        "unknown": "Chưa rõ nguồn thu"
      },
      "roles": [
        "Sales Staff",
        "Store Manager"
      ],
      "actions": [
        "refund.request"
      ],
      "next": [
        "SCR-015",
        "SCR-012",
        "SCR-032"
      ]
    },
    {
      "id": "SCR-017",
      "label": "Xử lý phản ánh giao nhận",
      "kind": "page",
      "default_role": "Sales Staff",
      "scenarios": {
        "contradiction": "Hãng báo Delivered, khách nói chưa nhận",
        "authorized": "Given đủ authority kết luận",
        "duplicate": "Sự kiện giao lặp hoặc muộn"
      },
      "roles": [
        "Sales Staff",
        "Store Manager"
      ],
      "actions": [
        "dispute.request",
        "dispute.investigate",
        "dispute.conclude"
      ],
      "next": [
        "SCR-012",
        "SCR-020"
      ]
    },
    {
      "id": "SCR-018",
      "label": "Hàng đợi công việc",
      "kind": "page",
      "default_role": "Sales Staff",
      "scenarios": {
        "assigned": "A tạo, B đang xử lý",
        "no-receiver": "Chưa có người nhận ca hợp lệ"
      },
      "roles": [
        "Sales Staff",
        "Warehouse Staff",
        "Store Manager"
      ],
      "actions": [
        "work.read_handoff",
        "request.intake",
        "order.read_scope",
        "purchase.read_receipts"
      ],
      "next": [
        "SCR-019",
        "SCR-020",
        "SCR-022",
        "SCR-024",
        "SCR-026",
        "SCR-028",
        "SCR-030",
        "SCR-031",
        "SCR-032",
        "SCR-034",
        "SCR-035"
      ]
    },
    {
      "id": "SCR-019",
      "label": "Tiếp nhận yêu cầu mua",
      "kind": "page",
      "default_role": "Sales Staff",
      "scenarios": {
        "incomplete": "Yêu cầu còn thiếu địa chỉ",
        "shared-contact": "Hai người dùng cùng liên hệ",
        "retry": "Tra lại cùng ý định",
        "no-receiver": "Chưa đủ người nhận ca"
      },
      "roles": [
        "Sales Staff",
        "Store Manager"
      ],
      "actions": [
        "request.intake",
        "request.update_assigned",
        "profile.confirm_link"
      ],
      "next": [
        "SCR-018",
        "SCR-020",
        "SCR-025"
      ]
    },
    {
      "id": "SCR-020",
      "label": "Chi tiết đơn vận hành",
      "kind": "page",
      "default_role": "Sales Staff",
      "scenarios": {
        "ready": "Given đủ điều kiện xử lý thường lệ",
        "may-left": "Có thể hàng đã rời shop, ACK chưa rõ",
        "revoked": "Quyền vừa bị thu"
      },
      "roles": [
        "Sales Staff",
        "Warehouse Staff",
        "Store Manager"
      ],
      "actions": [
        "order.read_scope",
        "work.read_handoff",
        "order.confirm_process"
      ],
      "next": [
        "SCR-018",
        "SCR-021",
        "SCR-022",
        "SCR-024",
        "SCR-015",
        "SCR-017"
      ]
    },
    {
      "id": "SCR-021",
      "label": "Sửa đơn có kiểm soát",
      "kind": "drawer",
      "default_role": "Sales Staff",
      "scenarios": {
        "routine": "Sửa ghi chú thường lệ ở bản v2",
        "sensitive": "Đổi giá hoặc địa chỉ cần authority/consent",
        "stale": "Bản nguồn đã đổi"
      },
      "roles": [
        "Sales Staff",
        "Store Manager"
      ],
      "actions": [
        "order.change_fields"
      ],
      "next": [
        "SCR-020",
        "SCR-025"
      ]
    },
    {
      "id": "SCR-022",
      "label": "Soạn & bàn giao",
      "kind": "page",
      "default_role": "Warehouse Staff",
      "scenarios": {
        "pack": "Đối chiếu SKU đen-M1",
        "handoff": "Given chứng cứ bàn giao vật lý",
        "shortage": "Thiếu hoặc sai biến thể",
        "may-left": "ACK mất, có thể đã rời shop"
      },
      "roles": [
        "Warehouse Staff",
        "Sales Staff",
        "Store Manager"
      ],
      "actions": [
        "fulfillment.pack",
        "fulfillment.handoff",
        "order.read_scope"
      ],
      "next": [
        "SCR-020",
        "SCR-025",
        "SCR-024"
      ]
    },
    {
      "id": "SCR-023",
      "label": "Bán tại quầy",
      "kind": "page",
      "default_role": "Sales Staff",
      "scenarios": {
        "cash": "Bán 250.000đ / khách đưa 300.000đ",
        "last-unit": "Online và POS cùng tranh món cuối",
        "unknown": "ACK chưa rõ, tra cùng intent"
      },
      "roles": [
        "Sales Staff",
        "Store Manager"
      ],
      "actions": [
        "order.create",
        "cash.record_mock",
        "fulfillment.handoff",
        "stock.read_operational",
        "price.preview"
      ],
      "next": [
        "SCR-018",
        "SCR-020",
        "SCR-025",
        "SCR-034"
      ]
    },
    {
      "id": "SCR-024",
      "label": "Xét yêu cầu hủy",
      "kind": "page",
      "default_role": "Sales Staff",
      "scenarios": {
        "authorized": "Given đủ authority, trước bàn giao",
        "after": "Đã bàn giao vật lý",
        "may-left": "Có thể đã rời shop, ACK dừng chưa đủ"
      },
      "roles": [
        "Sales Staff",
        "Store Manager"
      ],
      "actions": [
        "cancel.assess_decide",
        "cancel.request"
      ],
      "next": [
        "SCR-020",
        "SCR-022",
        "SCR-015",
        "SCR-034"
      ]
    },
    {
      "id": "SCR-031",
      "label": "Xét điều kiện trả",
      "kind": "page",
      "default_role": "Store Manager",
      "scenarios": {
        "authorized": "Given đủ authority và snapshot policy",
        "policy-missing": "Chưa rõ window/phí/căn cứ policy",
        "damaged": "Hàng lỗi: có thể eligible nhưng không resell"
      },
      "roles": [
        "Store Manager"
      ],
      "actions": [
        "return.assess_eligibility",
        "return.read_scope",
        "exchange.record_choice"
      ],
      "next": [
        "SCR-015",
        "SCR-016",
        "SCR-032"
      ]
    },
    {
      "id": "SCR-032",
      "label": "Xét đề nghị hoàn",
      "kind": "page",
      "default_role": "Store Manager",
      "scenarios": {
        "authorized": "Given đủ authority/reviewer độc lập",
        "over-budget": "Hai đề nghị cùng dùng trần 200.000đ",
        "same-person": "Hai account cùng owner",
        "uncollected": "COD đã xác minh chưa thu",
        "unknown": "Nguồn thu chưa rõ"
      },
      "roles": [
        "Store Manager"
      ],
      "actions": [
        "refund.approve"
      ],
      "next": [
        "SCR-033",
        "SCR-034",
        "SCR-015"
      ]
    },
    {
      "id": "SCR-033",
      "label": "Thực hiện & tra hoàn MOCK",
      "kind": "page",
      "default_role": "Store Manager",
      "scenarios": {
        "authorized": "Given quyết định còn hiệu lực",
        "source-confirmed": "Given đủ authority: nguồn confirmed, posting chưa rõ",
        "revoked": "Quyền thay đổi trước dispatch"
      },
      "roles": [
        "Store Manager"
      ],
      "actions": [
        "refund.execute_mock"
      ],
      "next": [
        "SCR-032",
        "SCR-034",
        "SCR-015"
      ]
    },
    {
      "id": "SCR-034",
      "label": "Đối soát tiền & COD",
      "kind": "page",
      "default_role": "Store Manager",
      "scenarios": {
        "authorized": "Given có quyền đối soát COD",
        "duplicate": "Lặp cùng settlement",
        "distinct": "Hai nguồn thu thật cùng số tiền",
        "unknown": "Chưa rõ shop đã nhận tiền"
      },
      "roles": [
        "Store Manager",
        "Sales Staff"
      ],
      "actions": [
        "cod.record_evidence",
        "money.reconcile"
      ],
      "next": [
        "SCR-020",
        "SCR-033",
        "SCR-035",
        "SCR-036"
      ]
    },
    {
      "id": "SCR-035",
      "label": "Thống kê core",
      "kind": "page",
      "default_role": "Store Manager",
      "scenarios": {
        "complete": "REP-S2: đủ coverage trong mô phỏng",
        "partial": "REP-S1: chưa đủ điều chỉnh/trả",
        "authorized": "Given Sales có scope báo cáo",
        "query-error": "QueryError khác0"
      },
      "roles": [
        "Store Manager",
        "Sales Staff"
      ],
      "actions": [
        "report.view_drilldown"
      ],
      "next": [
        "SCR-036",
        "SCR-034"
      ]
    },
    {
      "id": "SCR-036",
      "label": "Dòng nguồn báo cáo",
      "kind": "page",
      "default_role": "Store Manager",
      "scenarios": {
        "complete": "Nguồn đã biết ở REP-S2",
        "partial": "Thiếu coverage ở REP-S1",
        "authorized": "Given Sales chỉ POS",
        "duplicate": "Một receipt và hai dòng hàng"
      },
      "roles": [
        "Store Manager",
        "Sales Staff"
      ],
      "actions": [
        "report.view_drilldown",
        "money.reconcile"
      ],
      "next": [
        "SCR-035",
        "SCR-034",
        "SCR-020"
      ]
    },
    {
      "id": "SCR-037",
      "label": "Khuyến mãi & mã core",
      "kind": "page",
      "default_role": "Store Manager",
      "scenarios": {
        "authorized": "Given đủ authority cấu hình",
        "last-quota": "Hai phiên cùng quota cuối",
        "restore": "Đề nghị khôi phục lượt cần nguồn hủy",
        "retired": "Phiên bản ngừng bán mới"
      },
      "roles": [
        "Store Manager"
      ],
      "actions": [
        "promotion.configure",
        "promotion.restore_assess",
        "price.preview"
      ],
      "next": [
        "SCR-018",
        "SCR-038",
        "SCR-035"
      ]
    }
  ],
  "fixtures": {
    "order": {
      "id": "SIM-OPS-O1",
      "revision": 2,
      "sku": "SIM-BASIC-TEE-BLK-M",
      "qty": 1,
      "amountVnd": 250000,
      "creator": "SIM-SALES-A",
      "assignee": "SIM-SALES-B",
      "state": "Pending",
      "payment": "Chưa xác minh thu",
      "shipment": "Chưa bàn giao"
    },
    "refund": {
      "capturedVnd": 450000,
      "refundedVnd": 100000,
      "pendingVnd": 150000,
      "requestedVnd": 200000,
      "intent": "SIM-OPS-RF-01"
    },
    "report": {
      "evidence_type": "Simulated",
      "status": "Draft/Proposed",
      "version": "0.1",
      "time_note": "D1…D5 là mốc số trừu tượng, không ngày/timezone/cut-off thật; kỳ fixture[start,end).",
      "recognition_note": "Nguồn ghi nhận bán giả định đã đủ điều kiện của fixture,không suy từ Delivered/cash.",
      "data": {
        "orders": [
          {
            "id": "SIM-REP-O1",
            "customer": "SIM-REP-C1",
            "channel": "Web",
            "created_at": 1,
            "known_at": 1
          },
          {
            "id": "SIM-REP-O2",
            "customer": "SIM-REP-C2",
            "channel": "Social",
            "created_at": 1,
            "known_at": 1
          },
          {
            "id": "SIM-REP-O3",
            "customer": "SIM-REP-C1",
            "channel": "POS",
            "created_at": 2,
            "known_at": 2
          },
          {
            "id": "SIM-REP-O4",
            "customer": "SIM-REP-C2",
            "channel": "Web",
            "created_at": 2,
            "known_at": 2
          }
        ],
        "lines": [
          {
            "id": "SIM-REP-L11",
            "order": "SIM-REP-O1",
            "sku": "SIM-REP-SKU-A",
            "qty": 1,
            "unit_gross": 200000,
            "discount": 25000
          },
          {
            "id": "SIM-REP-L12",
            "order": "SIM-REP-O1",
            "sku": "SIM-REP-SKU-B",
            "qty": 1,
            "unit_gross": 200000,
            "discount": 25000
          },
          {
            "id": "SIM-REP-L3",
            "order": "SIM-REP-O3",
            "sku": "SIM-REP-SKU-A",
            "qty": 1,
            "unit_gross": 250000,
            "discount": 0
          },
          {
            "id": "SIM-REP-L4",
            "order": "SIM-REP-O4",
            "sku": "SIM-REP-SKU-A",
            "qty": 1,
            "unit_gross": 200000,
            "discount": 20000
          }
        ],
        "recognitions": [
          {
            "id": "SIM-REP-S1",
            "order": "SIM-REP-O1",
            "at": 1,
            "known_at": 1
          },
          {
            "id": "SIM-REP-S3",
            "order": "SIM-REP-O3",
            "at": 2,
            "known_at": 2
          },
          {
            "id": "SIM-REP-S4",
            "order": "SIM-REP-O4",
            "at": 2,
            "known_at": 2
          }
        ],
        "deliveries": [
          {
            "id": "SIM-REP-D1",
            "order": "SIM-REP-O1",
            "at": 1,
            "known_at": 1
          },
          {
            "id": "SIM-REP-D3",
            "order": "SIM-REP-O3",
            "at": 2,
            "known_at": 2
          },
          {
            "id": "SIM-REP-D4",
            "order": "SIM-REP-O4",
            "at": 3,
            "known_at": 3
          }
        ],
        "cancellations": [
          {
            "id": "SIM-REP-X2",
            "order": "SIM-REP-O2",
            "at": 2,
            "known_at": 2
          }
        ],
        "adjustments": [
          {
            "id": "SIM-REP-A1",
            "order": "SIM-REP-O1",
            "line": "SIM-REP-L12",
            "sku": "SIM-REP-SKU-B",
            "net_reduction": 175000,
            "qty_reduction": 1,
            "at": 3,
            "known_at": 4,
            "case": "SIM-REP-R1"
          }
        ],
        "returns": [
          {
            "id": "SIM-REP-R1",
            "order": "SIM-REP-O1",
            "status": "Accepted",
            "at": 3,
            "known_at": 4,
            "physical_received": false
          },
          {
            "id": "SIM-REP-R2",
            "order": "SIM-REP-O4",
            "status": "Rejected",
            "at": 3,
            "known_at": 3,
            "physical_received": false
          }
        ],
        "cash": [
          {
            "id": "SIM-REP-COD1",
            "order": "SIM-REP-O1",
            "kind": "Receipt",
            "net_shop": 325000,
            "gross": 350000,
            "fee": 25000,
            "at": 3,
            "known_at": 3
          },
          {
            "id": "SIM-REP-CASH3",
            "order": "SIM-REP-O3",
            "kind": "Receipt",
            "net_shop": 250000,
            "gross": 250000,
            "fee": 0,
            "at": 2,
            "known_at": 2
          },
          {
            "id": "SIM-REP-ONLINE4",
            "order": "SIM-REP-O4",
            "kind": "Receipt",
            "net_shop": 180000,
            "gross": 180000,
            "fee": 0,
            "at": 2,
            "known_at": 2
          },
          {
            "id": "SIM-REP-REF1",
            "order": "SIM-REP-O1",
            "kind": "Refund",
            "net_shop": 175000,
            "gross": 175000,
            "fee": 0,
            "at": 4,
            "known_at": 5
          }
        ],
        "stock": [
          {
            "id": "SIM-REP-ST-A",
            "sku": "SIM-REP-SKU-A",
            "at": 3,
            "known_at": 3,
            "Q": 3,
            "R": 1,
            "H": 1,
            "I": 2
          },
          {
            "id": "SIM-REP-ST-B",
            "sku": "SIM-REP-SKU-B",
            "at": 3,
            "known_at": 3,
            "Q": 1,
            "R": 1,
            "H": 0,
            "I": 0
          }
        ],
        "usages": [
          {
            "id": "SIM-REP-U1",
            "order": "SIM-REP-O1",
            "campaign": "SIM-REP-PROMO-A",
            "discount": 50000,
            "at": 1,
            "known_at": 1
          },
          {
            "id": "SIM-REP-U4",
            "order": "SIM-REP-O4",
            "campaign": "SIM-REP-PROMO-B",
            "discount": 20000,
            "at": 2,
            "known_at": 2
          }
        ]
      },
      "cases": [
        {
          "id": "REP-S1",
          "start": 1,
          "end": 4,
          "as_of": 3,
          "stock_at": 3,
          "channels": [
            "Web",
            "POS",
            "Social"
          ],
          "definition_complete": true,
          "query_ok": true,
          "adjustments_complete": false,
          "returns_complete": false,
          "history_complete": true,
          "expected": {
            "gross": 850000,
            "discount": 70000,
            "known_net": 780000,
            "net": null,
            "orders": 4,
            "cancelled": 1,
            "cancel_ratio": [
              1,
              4
            ],
            "delivered": 3,
            "accepted_returns_known": 0,
            "return_ratio": null,
            "aov": [
              780000,
              3
            ],
            "net_units": null,
            "stock": {
              "SIM-REP-SKU-A": {
                "Q": 3,
                "R": 1,
                "A": 2,
                "H": 1,
                "I": 2
              },
              "SIM-REP-SKU-B": {
                "Q": 1,
                "R": 1,
                "A": 0,
                "H": 0,
                "I": 0
              }
            },
            "returning_customers": 1,
            "identified_customers": 2,
            "anonymous_orders": 0,
            "repeat_ratio": [
              1,
              2
            ],
            "promo_orders": 2,
            "promo_discount": 70000,
            "promo_before_returns": 530000,
            "promo_after_returns": null,
            "promo_share": [
              2,
              3
            ],
            "shop_receipts": 755000,
            "shop_refunds": 0,
            "shop_net": 755000
          }
        },
        {
          "id": "REP-S2",
          "start": 1,
          "end": 4,
          "as_of": 5,
          "stock_at": 3,
          "channels": [
            "Web",
            "POS",
            "Social"
          ],
          "definition_complete": true,
          "query_ok": true,
          "adjustments_complete": true,
          "returns_complete": true,
          "history_complete": true,
          "expected": {
            "gross": 850000,
            "discount": 70000,
            "known_net": 605000,
            "net": 605000,
            "orders": 4,
            "cancelled": 1,
            "cancel_ratio": [
              1,
              4
            ],
            "delivered": 3,
            "accepted_returns_known": 1,
            "return_ratio": [
              1,
              3
            ],
            "aov": [
              780000,
              3
            ],
            "net_units": {
              "SIM-REP-SKU-A": 3,
              "SIM-REP-SKU-B": 0
            },
            "stock": {
              "SIM-REP-SKU-A": {
                "Q": 3,
                "R": 1,
                "A": 2,
                "H": 1,
                "I": 2
              },
              "SIM-REP-SKU-B": {
                "Q": 1,
                "R": 1,
                "A": 0,
                "H": 0,
                "I": 0
              }
            },
            "returning_customers": 1,
            "identified_customers": 2,
            "anonymous_orders": 0,
            "repeat_ratio": [
              1,
              2
            ],
            "promo_orders": 2,
            "promo_discount": 70000,
            "promo_before_returns": 530000,
            "promo_after_returns": 355000,
            "promo_share": [
              2,
              3
            ],
            "shop_receipts": 755000,
            "shop_refunds": 0,
            "shop_net": 755000
          }
        }
      ]
    }
  },
  "reportProjections": {
    "REP-S1/all": {
      "gross": 850000,
      "discount": 70000,
      "known_net": 780000,
      "net": null,
      "orders": 4,
      "cancelled": 1,
      "cancel_ratio": [
        1,
        4
      ],
      "delivered": 3,
      "accepted_returns_known": 0,
      "return_ratio": null,
      "aov": [
        780000,
        3
      ],
      "net_units": null,
      "stock": {
        "SIM-REP-SKU-A": {
          "Q": 3,
          "R": 1,
          "H": 1,
          "I": 2,
          "A": 2
        },
        "SIM-REP-SKU-B": {
          "Q": 1,
          "R": 1,
          "H": 0,
          "I": 0,
          "A": 0
        }
      },
      "returning_customers": 1,
      "identified_customers": 2,
      "anonymous_orders": 0,
      "repeat_ratio": [
        1,
        2
      ],
      "promo_orders": 2,
      "promo_discount": 70000,
      "promo_before_returns": 530000,
      "promo_after_returns": null,
      "promo_share": [
        2,
        3
      ],
      "shop_receipts": 755000,
      "shop_refunds": 0,
      "shop_net": 755000
    },
    "REP-S1/Web": {
      "gross": 600000,
      "discount": 70000,
      "known_net": 530000,
      "net": null,
      "orders": 2,
      "cancelled": 0,
      "cancel_ratio": [
        0,
        2
      ],
      "delivered": 2,
      "accepted_returns_known": 0,
      "return_ratio": null,
      "aov": [
        530000,
        2
      ],
      "net_units": null,
      "stock": {
        "SIM-REP-SKU-A": {
          "Q": 3,
          "R": 1,
          "H": 1,
          "I": 2,
          "A": 2
        },
        "SIM-REP-SKU-B": {
          "Q": 1,
          "R": 1,
          "H": 0,
          "I": 0,
          "A": 0
        }
      },
      "returning_customers": 0,
      "identified_customers": 2,
      "anonymous_orders": 0,
      "repeat_ratio": [
        0,
        2
      ],
      "promo_orders": 2,
      "promo_discount": 70000,
      "promo_before_returns": 530000,
      "promo_after_returns": null,
      "promo_share": [
        2,
        2
      ],
      "shop_receipts": 505000,
      "shop_refunds": 0,
      "shop_net": 505000
    },
    "REP-S1/POS": {
      "gross": 250000,
      "discount": 0,
      "known_net": 250000,
      "net": null,
      "orders": 1,
      "cancelled": 0,
      "cancel_ratio": [
        0,
        1
      ],
      "delivered": 1,
      "accepted_returns_known": 0,
      "return_ratio": null,
      "aov": [
        250000,
        1
      ],
      "net_units": null,
      "stock": {
        "SIM-REP-SKU-A": {
          "Q": 3,
          "R": 1,
          "H": 1,
          "I": 2,
          "A": 2
        },
        "SIM-REP-SKU-B": {
          "Q": 1,
          "R": 1,
          "H": 0,
          "I": 0,
          "A": 0
        }
      },
      "returning_customers": 0,
      "identified_customers": 1,
      "anonymous_orders": 0,
      "repeat_ratio": [
        0,
        1
      ],
      "promo_orders": 0,
      "promo_discount": 0,
      "promo_before_returns": 0,
      "promo_after_returns": null,
      "promo_share": [
        0,
        1
      ],
      "shop_receipts": 250000,
      "shop_refunds": 0,
      "shop_net": 250000
    },
    "REP-S1/Social": {
      "gross": 0,
      "discount": 0,
      "known_net": 0,
      "net": null,
      "orders": 1,
      "cancelled": 1,
      "cancel_ratio": [
        1,
        1
      ],
      "delivered": 0,
      "accepted_returns_known": 0,
      "return_ratio": null,
      "aov": null,
      "net_units": null,
      "stock": {
        "SIM-REP-SKU-A": {
          "Q": 3,
          "R": 1,
          "H": 1,
          "I": 2,
          "A": 2
        },
        "SIM-REP-SKU-B": {
          "Q": 1,
          "R": 1,
          "H": 0,
          "I": 0,
          "A": 0
        }
      },
      "returning_customers": 0,
      "identified_customers": 0,
      "anonymous_orders": 0,
      "repeat_ratio": null,
      "promo_orders": 0,
      "promo_discount": 0,
      "promo_before_returns": 0,
      "promo_after_returns": null,
      "promo_share": null,
      "shop_receipts": 0,
      "shop_refunds": 0,
      "shop_net": 0
    },
    "REP-S2/all": {
      "gross": 850000,
      "discount": 70000,
      "known_net": 605000,
      "net": 605000,
      "orders": 4,
      "cancelled": 1,
      "cancel_ratio": [
        1,
        4
      ],
      "delivered": 3,
      "accepted_returns_known": 1,
      "return_ratio": [
        1,
        3
      ],
      "aov": [
        780000,
        3
      ],
      "net_units": {
        "SIM-REP-SKU-A": 3,
        "SIM-REP-SKU-B": 0
      },
      "stock": {
        "SIM-REP-SKU-A": {
          "Q": 3,
          "R": 1,
          "H": 1,
          "I": 2,
          "A": 2
        },
        "SIM-REP-SKU-B": {
          "Q": 1,
          "R": 1,
          "H": 0,
          "I": 0,
          "A": 0
        }
      },
      "returning_customers": 1,
      "identified_customers": 2,
      "anonymous_orders": 0,
      "repeat_ratio": [
        1,
        2
      ],
      "promo_orders": 2,
      "promo_discount": 70000,
      "promo_before_returns": 530000,
      "promo_after_returns": 355000,
      "promo_share": [
        2,
        3
      ],
      "shop_receipts": 755000,
      "shop_refunds": 0,
      "shop_net": 755000
    },
    "REP-S2/Web": {
      "gross": 600000,
      "discount": 70000,
      "known_net": 355000,
      "net": 355000,
      "orders": 2,
      "cancelled": 0,
      "cancel_ratio": [
        0,
        2
      ],
      "delivered": 2,
      "accepted_returns_known": 1,
      "return_ratio": [
        1,
        2
      ],
      "aov": [
        530000,
        2
      ],
      "net_units": {
        "SIM-REP-SKU-A": 2,
        "SIM-REP-SKU-B": 0
      },
      "stock": {
        "SIM-REP-SKU-A": {
          "Q": 3,
          "R": 1,
          "H": 1,
          "I": 2,
          "A": 2
        },
        "SIM-REP-SKU-B": {
          "Q": 1,
          "R": 1,
          "H": 0,
          "I": 0,
          "A": 0
        }
      },
      "returning_customers": 0,
      "identified_customers": 2,
      "anonymous_orders": 0,
      "repeat_ratio": [
        0,
        2
      ],
      "promo_orders": 2,
      "promo_discount": 70000,
      "promo_before_returns": 530000,
      "promo_after_returns": 355000,
      "promo_share": [
        2,
        2
      ],
      "shop_receipts": 505000,
      "shop_refunds": 0,
      "shop_net": 505000
    },
    "REP-S2/POS": {
      "gross": 250000,
      "discount": 0,
      "known_net": 250000,
      "net": 250000,
      "orders": 1,
      "cancelled": 0,
      "cancel_ratio": [
        0,
        1
      ],
      "delivered": 1,
      "accepted_returns_known": 0,
      "return_ratio": [
        0,
        1
      ],
      "aov": [
        250000,
        1
      ],
      "net_units": {
        "SIM-REP-SKU-A": 1
      },
      "stock": {
        "SIM-REP-SKU-A": {
          "Q": 3,
          "R": 1,
          "H": 1,
          "I": 2,
          "A": 2
        },
        "SIM-REP-SKU-B": {
          "Q": 1,
          "R": 1,
          "H": 0,
          "I": 0,
          "A": 0
        }
      },
      "returning_customers": 0,
      "identified_customers": 1,
      "anonymous_orders": 0,
      "repeat_ratio": [
        0,
        1
      ],
      "promo_orders": 0,
      "promo_discount": 0,
      "promo_before_returns": 0,
      "promo_after_returns": 0,
      "promo_share": [
        0,
        1
      ],
      "shop_receipts": 250000,
      "shop_refunds": 0,
      "shop_net": 250000
    },
    "REP-S2/Social": {
      "gross": 0,
      "discount": 0,
      "known_net": 0,
      "net": 0,
      "orders": 1,
      "cancelled": 1,
      "cancel_ratio": [
        1,
        1
      ],
      "delivered": 0,
      "accepted_returns_known": 0,
      "return_ratio": null,
      "aov": null,
      "net_units": {},
      "stock": {
        "SIM-REP-SKU-A": {
          "Q": 3,
          "R": 1,
          "H": 1,
          "I": 2,
          "A": 2
        },
        "SIM-REP-SKU-B": {
          "Q": 1,
          "R": 1,
          "H": 0,
          "I": 0,
          "A": 0
        }
      },
      "returning_customers": 0,
      "identified_customers": 0,
      "anonymous_orders": 0,
      "repeat_ratio": null,
      "promo_orders": 0,
      "promo_discount": 0,
      "promo_before_returns": 0,
      "promo_after_returns": 0,
      "promo_share": null,
      "shop_receipts": 0,
      "shop_refunds": 0,
      "shop_net": 0
    }
  },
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
      "profile.confirm_link": {
        "code": "profile.confirm_link",
        "fr": [
          "FR-005"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "C",
          "Sales Staff": "W",
          "Warehouse Staff": "D",
          "Customer": "O",
          "Guest": "D"
        },
        "resources": [
          "CustomerProfile",
          "Order",
          "Audit"
        ],
        "scope": "Liên kết có bằng chứng giữa chủ thể và đơn; Customer chỉ xác nhận dữ liệu own, không merge hồ sơ staff.",
        "condition": "Tên/số chung chưa đủ; kết quả link cuối qua handler có quyền, uncertain giữ riêng/ẩn danh thay bịaID."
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
      "work.read_handoff": {
        "code": "work.read_handoff",
        "fr": [
          "FR-007"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "W",
          "Sales Staff": "W",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "WorkItem",
          "PurchaseRequest",
          "Order",
          "Shipment"
        ],
        "scope": "Chỉ công việc/đối tượng và field cần thiết cho người được giao/được quyền giao nhận.",
        "condition": "Người tạo khác người đang xử lý; không tự giao để nâng quyền, queue không biến thành quyền approve tiền/kho."
      },
      "order.create": {
        "code": "order.create",
        "fr": [
          "FR-006"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "W",
          "Warehouse Staff": "D",
          "Customer": "O",
          "Guest": "C"
        },
        "resources": [
          "Order",
          "OrderLine",
          "AddressSnapshot",
          "PriceDecision",
          "PurchaseRequest"
        ],
        "scope": "Đúng ý định/request và phạm vi người tạo, Guest conditional theo thiết kế; khách quầy ẩn danh do staff đủ quyền ghi.",
        "condition": "Chốt chung SKU/quota/snapshot bằng handler; số đơn không cấp quyền tra; retry/mất ACK tra gốc."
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
      "order.confirm_process": {
        "code": "order.confirm_process",
        "fr": [
          "FR-006",
          "FR-014"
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
          "Order",
          "WorkItem",
          "Audit"
        ],
        "scope": "Sales/ORD chỉ action/mốc được giao; Manager theo authority, không tất cả chuyểnstate.",
        "condition": "Tám state gốc/điều kiện tiền-kho/bản đủ; không tự Completed hoặc thông báo đã thu từ Delivered."
      },
      "fulfillment.pack": {
        "code": "fulfillment.pack",
        "fr": [
          "FR-014",
          "FR-028"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "W",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Order",
          "Shipment",
          "WorkItem",
          "Audit"
        ],
        "scope": "Kho/ORD đúng đơn/kiện/bản/SKU/lượng, chỉ soạn/đóng gói, không quyết định tiền.",
        "condition": "Soạn chưa giao/xuất, version/nguồn phải đúng; Sales chỉ subset nhiệm vụ, không mở hết quyền warehouse cho role."
      },
      "fulfillment.handoff": {
        "code": "fulfillment.handoff",
        "fr": [
          "FR-011",
          "FR-014",
          "FR-028"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "W",
          "Warehouse Staff": "W",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Order",
          "Shipment",
          "StockMovement",
          "Audit"
        ],
        "scope": "Người phụ trách quầy/kiện theo bản/cam kết/tiền, source xác nhận giao thực.",
        "condition": "Quyền giao và hủy loại trừ tác động trái nhau tại mốc ghi; unknown có thể đã ra shop, không giao/nhả mù; journal do handler."
      },
      "cancel.request": {
        "code": "cancel.request",
        "fr": [
          "FR-015"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "W",
          "Sales Staff": "W",
          "Warehouse Staff": "D",
          "Customer": "O",
          "Guest": "C"
        },
        "resources": [
          "Cancellation",
          "Order",
          "WorkItem"
        ],
        "scope": "Khách own/Guest cóproof conditional, staff đúng đơn được giao, giữ cả từ chối/rút/lý do.",
        "condition": "Chỉ request không tự Cancelled/nhả/refund; Guest chưa ownership thì deny, rút không xóa tác động."
      },
      "cancel.assess_decide": {
        "code": "cancel.assess_decide",
        "fr": [
          "FR-015"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "C",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Cancellation",
          "Order",
          "Shipment",
          "WorkItem"
        ],
        "scope": "Manager/ORD subset có authority mốc/đối tượng và nguồn bàn giao/chặn.",
        "condition": "Không phải mọi Sales được approve; trước/sau/bất định tách, thiếu rule/quyền giữC deny/chờ, không suy từ ACK."
      },
      "cash.record_mock": {
        "code": "cash.record_mock",
        "fr": [
          "FR-012"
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
          "Payment",
          "MoneyEvent",
          "Audit"
        ],
        "scope": "Nhân viên đủ quyền nhận tiền mặt mock theo đơn/phương thức, số nhận-trả-áp có căn cứ.",
        "condition": "300k nhận-50k trả=250k áp, không tự ghi source thành công bằng input client; journal handler ghi sau kiểm."
      },
      "cod.record_evidence": {
        "code": "cod.record_evidence",
        "fr": [
          "FR-012",
          "FR-026"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "C",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Payment",
          "MoneyEvent",
          "Reconciliation",
          "Audit"
        ],
        "scope": "ORD subset/Manager được giao đối chiếu nguồn gross/phí/net/settlement; không mọi Sales.",
        "condition": "Không giao=shop nhận COD; chỉ có chứng từ đủ tin mới xác nhận; replay không tạo khoản mới, nguồn chưa rõ giữ pending."
      },
      "money.reconcile": {
        "code": "money.reconcile",
        "fr": [
          "FR-026"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "C",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Reconciliation",
          "Payment",
          "MoneyEvent",
          "Refund",
          "Order",
          "Shipment",
          "Audit"
        ],
        "scope": "Manager/ORD subset đúng khoản/đơn/nguồn và field được giao, không quyền toàn bộ tiền theo tên role.",
        "condition": "Không sửa source/fee/giao/paid để số khớp, không0 hóa pending; action xác nhận lệch nhạy cảm cần authorityC."
      },
      "price.preview": {
        "code": "price.preview",
        "fr": [
          "FR-017"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "W",
          "Sales Staff": "W",
          "Warehouse Staff": "D",
          "Customer": "O",
          "Guest": "C"
        },
        "resources": [
          "PriceDecision",
          "Cart",
          "SKU",
          "Promotion",
          "Coupon"
        ],
        "scope": "Báo giá/giỏ/request own hoặc phần việc được giao, không quyền sửa rule/cam kết.",
        "condition": "Rule đủ/eligibility/nguồn rõ, Guest per-customer quota phải có căn cứ; quote không dùng lượt hoặc giữ SKU, chưa policy không tự cộng."
      },
      "promotion.configure": {
        "code": "promotion.configure",
        "fr": [
          "FR-019"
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
          "Promotion",
          "Coupon",
          "Audit"
        ],
        "scope": "Bộ rule/hiệu lực/version được ủy quyền, không price snapshot đơn cũ.",
        "condition": "Admin technical không tự kinh doanh; thiếu tương thích/quyền/bản giữ C deny/chờ, không bù tiền tay."
      },
      "promotion.restore_assess": {
        "code": "promotion.restore_assess",
        "fr": [
          "FR-018"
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
          "VoucherUsage",
          "Promotion",
          "Coupon",
          "Order",
          "Cancellation",
          "Refund",
          "Audit"
        ],
        "scope": "Xét căn cứ hủy/hoàn và policy khôi phục, không chỉnh counter trực tiếp.",
        "condition": "ACK/request/hoàn phần chưa tự đủ lượt; authority/policy/bản và nguồn tác động gốc phải rõ."
      },
      "return.read_scope": {
        "code": "return.read_scope",
        "fr": [
          "FR-020",
          "FR-021"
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
          "ReturnCase",
          "ReturnLine",
          "ReceiptLine",
          "Order",
          "Exchange"
        ],
        "scope": "Kho chỉ field kiểm vật lý, khách chỉ case own; Sales assigned, Admin authority hỗ trợ riêng.",
        "condition": "Không lộ amount/phê duyệt/PII của case khác, Guest chưa có proof thìC deny; không đọc refund ledger toànstore."
      },
      "return.assess_eligibility": {
        "code": "return.assess_eligibility",
        "fr": [
          "FR-020",
          "FR-021",
          "FR-022"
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
          "ReturnCase",
          "ReturnLine",
          "Exchange",
          "Refund",
          "Audit"
        ],
        "scope": "Chỉ người đủ authority xét policy/lựa chọn/thẩm quyền, không account giả độc lập.",
        "condition": "Lỗi không đồng nghĩa mất quyền hoàn hoặc bán lại; consent không thay eligibility/quyền, thiếu rule giữchờ."
      },
      "exchange.record_choice": {
        "code": "exchange.record_choice",
        "fr": [
          "FR-021"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "W",
          "Warehouse Staff": "D",
          "Customer": "O",
          "Guest": "C"
        },
        "resources": [
          "Exchange",
          "ReturnCase",
          "ReturnLine",
          "PriceDecision",
          "Order"
        ],
        "scope": "Khách xác nhận lựa chọn own, Sales ghi consent/phương án theo scope, Manager authority; chưa tự áp kho/tiền.",
        "condition": "Fullscope021, không core button giả. Hết size không tự đổi; giá/chênh/nguồn/phiên bản rõ, cam kết thay phải qua handler."
      },
      "refund.request": {
        "code": "refund.request",
        "fr": [
          "FR-022"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "W",
          "Sales Staff": "W",
          "Warehouse Staff": "D",
          "Customer": "O",
          "Guest": "C"
        },
        "resources": [
          "Refund",
          "Payment",
          "ReturnCase",
          "Cancellation",
          "WorkItem",
          "Audit"
        ],
        "scope": "Chỉ đề nghị/ghi lý do và nguồn khoản own/được giao, không kết luận đã hoàn.",
        "condition": "Request/approve/execute riêng; Guest chưa có proof thìdeny, Sales/ORD không duyệt/thực hiện refund từ quyền ghi case."
      },
      "refund.approve": {
        "code": "refund.approve",
        "fr": [
          "FR-022"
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
          "Refund",
          "Payment",
          "MoneyEvent",
          "Audit"
        ],
        "scope": "Người có authority/hạn mức/policy đúng đối tượng, independent reviewer nếu được yêu cầu.",
        "condition": "Trần thu confirmed−refund confirmed−nghĩa vụ pending, kiểm tại nhận thực hiện; thiếu reviewer/ủy quyền giữC deny/chờ."
      },
      "refund.execute_mock": {
        "code": "refund.execute_mock",
        "fr": [
          "FR-022"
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
          "Refund",
          "Payment",
          "Audit"
        ],
        "scope": "Khởi tạo/tra thực hiện mock theo quyết định hợp lệ, không tự ghi event hoàn thành công.",
        "condition": "Tái kiểm quyền/bản/trần/intent, pending giữ nghĩa vụ, nguồn success/ghi nội bộunknown reconcile gốc; không app role sửa ledger."
      },
      "dispute.request": {
        "code": "dispute.request",
        "fr": [
          "FR-032"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "W",
          "Sales Staff": "W",
          "Warehouse Staff": "D",
          "Customer": "O",
          "Guest": "C"
        },
        "resources": [
          "DeliveryDispute",
          "WorkItem",
          "Shipment",
          "Order",
          "Audit"
        ],
        "scope": "Khách own/Guest proof conditional hoặc staff được giao nhận phản ánh.",
        "condition": "Giữ cả carrier báo giao và khách chưa nhận, không tự refund/hủy/kho hoặc tiết lộ địa chỉ người khác."
      },
      "dispute.investigate": {
        "code": "dispute.investigate",
        "fr": [
          "FR-032"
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
          "DeliveryDispute",
          "Shipment",
          "Order",
          "WorkItem",
          "Audit"
        ],
        "scope": "ORD/Manager theo case được giao/field cần thiết; không tự kết luận bởi quyền đọc.",
        "condition": "Chứng cứ/mốc/nguồn giữ hai phía, có người/bước tiếp; kết luận nhạy cảm cần authority riêng."
      },
      "dispute.conclude": {
        "code": "dispute.conclude",
        "fr": [
          "FR-032"
        ],
        "execution": "human",
        "grants": {
          "Admin": "D",
          "Store Manager": "C",
          "Sales Staff": "C",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "DeliveryDispute",
          "WorkItem",
          "Audit"
        ],
        "scope": "Manager/ORD subset khi có authority policyđã chốt, không mọi Sales.",
        "condition": "Kết luận đủ quyền/nguồn không tự thực hiện refund/stock/change history, action khác xét riêng."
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
      "report.view_drilldown": {
        "code": "report.view_drilldown",
        "fr": [
          "FR-027"
        ],
        "execution": "human",
        "grants": {
          "Admin": "C",
          "Store Manager": "W",
          "Sales Staff": "C",
          "Warehouse Staff": "D",
          "Customer": "D",
          "Guest": "D"
        },
        "resources": [
          "Report",
          "Order",
          "OrderLine",
          "MoneyEvent",
          "Refund",
          "Reconciliation"
        ],
        "scope": "Manager domain, ORD subset khi được cấp report scope từng nguồn; Admin cần business authority, không raw PII export.",
        "condition": "Công thức/filter/grain/as-of/coverage rõ, thiếu vẫn nhãn nháp/giới hạn nếu được phép; view không grant export."
      }
    }
  }
};
