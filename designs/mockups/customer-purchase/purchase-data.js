/* Generated from customer-purchase.json. Simulated fixtures, no server authority. */
globalThis.MODEVA_PURCHASE = Object.freeze({
  "fixtures": {
    "id": "SIM-PURCHASE-UI-01",
    "notice": "Mọi sản phẩm, giá, đơn, nguồn tiền, timeline và chính sách dưới đây đều mô phỏng; không là seed database hoặc giao dịch thật.",
    "shipping": "25000",
    "coupon": {
      "code": "MODEVA15",
      "minimum": "300000",
      "percent": "15",
      "cap": "50000",
      "version": "SIM-PROMO-v1"
    },
    "products": [
      {
        "id": "linen",
        "sku": "SIM-LIN-IV-M",
        "name": "Sơ mi linen relaxed",
        "color": "Trắng ngà",
        "size": "M",
        "unit": "459000",
        "panel": 1
      },
      {
        "id": "tee",
        "sku": "SIM-TEE-BK-M",
        "name": "Áo thun cotton everyday",
        "color": "Đen",
        "size": "M",
        "unit": "249000",
        "panel": 2
      }
    ],
    "orders": [
      {
        "id": "SIM-ORDER-A",
        "version": "SIM-ORDER-A-v1",
        "product": "linen",
        "quantity": 1,
        "unit": "425000",
        "shipping": "25000",
        "total": "450000",
        "status": "Delivered",
        "statusVi": "Đã giao theo nguồn",
        "delivery": "Nguồn báo đã giao",
        "money": "Nguồn MOCK xác nhận thu",
        "method": "MOCK online",
        "captured": "450000",
        "occurred": null,
        "recorded": "18/12/2026 · 09:10 (giờ minh họa)",
        "source": "SIM-MOCK-CAP-A / SIM-CARRIER-A"
      },
      {
        "id": "SIM-ORDER-B",
        "version": "SIM-ORDER-B-v1",
        "product": "tee",
        "quantity": 1,
        "unit": "249000",
        "shipping": "25000",
        "total": "274000",
        "status": "Pending",
        "statusVi": "Chờ xác nhận",
        "delivery": "Chưa bàn giao",
        "money": "Chưa xác nhận thu",
        "method": "COD",
        "captured": null,
        "occurred": null,
        "recorded": "19/12/2026 · 10:20 (giờ minh họa)",
        "source": "SIM-ORDER-SOURCE-B"
      },
      {
        "id": "SIM-ORDER-COD",
        "version": "SIM-ORDER-COD-v1",
        "product": "tee",
        "quantity": 1,
        "unit": "325000",
        "shipping": "25000",
        "total": "350000",
        "status": "Delivered",
        "statusVi": "Đã giao theo nguồn",
        "delivery": "Nguồn báo đã giao",
        "money": "Chưa có xác nhận COD về",
        "method": "COD",
        "captured": null,
        "occurred": null,
        "recorded": "19/12/2026 · 16:40 (giờ minh họa)",
        "source": "SIM-CARRIER-COD"
      }
    ],
    "case": {
      "id": "SIM-RETURN-A",
      "order": "SIM-ORDER-A",
      "quantity": 1,
      "status": "Chờ kiểm nhận",
      "source": "SIM-CARRIER-RETURN-A",
      "received_by_warehouse": false,
      "checked": false,
      "refunded": "0",
      "refund_pending": "100000",
      "refund_source": "SIM-MOCK-CAP-A"
    },
    "intent": "SIM-PURCHASE-INTENT-01",
    "policy": "SIM-POLICY-UI-v1"
  },
  "screens": [
    {
      "id": "SCR-004",
      "label": "Giỏ hàng",
      "kind": "page",
      "scenarios": {
        "stock": "SKU vừa hết",
        "price": "Giá vừa thay đổi",
        "coupon-race": "Mã vừa hết lượt",
        "fees": "Phí chưa có nguồn"
      }
    },
    {
      "id": "SCR-005",
      "label": "Thông tin & xác nhận",
      "kind": "page",
      "scenarios": {
        "price": "Tổng vừa thay đổi",
        "coupon-race": "Mã vừa hết lượt",
        "stock": "SKU vừa hết",
        "fees": "Phí chưa có nguồn",
        "proof": "Guest chưa đủ căn cứ"
      }
    },
    {
      "id": "SCR-006",
      "label": "Thanh toán MOCK",
      "kind": "page",
      "scenarios": {
        "failed": "Nguồn mock xác nhận thất bại",
        "verified": "Nguồn mock đã đối chiếu",
        "return-success": "Trang quay về tự báo thành công",
        "late": "Nguồn thu đến sau hủy",
        "posting": "Nguồn thu rõ / ghi nhận chưa rõ"
      }
    },
    {
      "id": "SCR-007",
      "label": "Kết quả & tra yêu cầu",
      "kind": "page",
      "scenarios": {
        "verified": "Đã có kết quả nguồn mock",
        "cod": "COD350k đã giao / tiền chưa rõ",
        "failed": "Nguồn mock xác nhận thất bại",
        "return-success": "Chỉ có query success",
        "late": "Đã hủy / nguồn thu tới muộn"
      }
    },
    {
      "id": "SCR-011",
      "label": "Đơn mua của tôi",
      "kind": "page",
      "scenarios": {}
    },
    {
      "id": "SCR-012",
      "label": "Chi tiết đơn",
      "kind": "page",
      "scenarios": {
        "cod": "Đơn COD350k đã giao",
        "disputed": "Khách phản ánh chưa nhận",
        "late": "Đơn hủy / thu tới muộn"
      }
    },
    {
      "id": "SCR-013",
      "label": "Yêu cầu hủy",
      "kind": "dialog",
      "scenarios": {
        "handoff": "Hàng có thể đã bàn giao"
      }
    },
    {
      "id": "SCR-014",
      "label": "Yêu cầu trả hàng",
      "kind": "page",
      "scenarios": {
        "over": "Vượt lượng có thể xét",
        "policy": "Chưa đủ căn cứ policy"
      }
    },
    {
      "id": "SCR-015",
      "label": "Theo dõi hồ sơ trả",
      "kind": "page",
      "scenarios": {
        "rejected": "Đề nghị chưa đáp ứng điều kiện",
        "source": "Ảnh/carrier báo về / kho chưa nhận"
      }
    },
    {
      "id": "SCR-016",
      "label": "Đề nghị hoàn tiền",
      "kind": "dialog",
      "scenarios": {
        "source-unknown": "Nguồn tiền chưa rõ",
        "posting": "Nguồn hoàn rõ / ghi nhận chưa rõ"
      }
    },
    {
      "id": "SCR-017",
      "label": "Phản ánh giao nhận",
      "kind": "page",
      "scenarios": {
        "duplicate": "Nguồn giao gửi lặp / trễ"
      }
    },
    {
      "id": "SCR-042",
      "label": "Phiên & quyền truy cập",
      "kind": "state_page",
      "scenarios": {
        "expired": "Phiên không còn hiệu lực",
        "denied": "Thiếu quyền hiện hành"
      }
    },
    {
      "id": "SCR-043",
      "label": "Chính sách & MODEVA",
      "kind": "page",
      "scenarios": {}
    },
    {
      "id": "SCR-044",
      "label": "Thoát phiên hiện tại",
      "kind": "dialog",
      "scenarios": {}
    }
  ]
});
