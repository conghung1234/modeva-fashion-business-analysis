# MODEVA — Quyết định giao dịch cho web core

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-163 |
| Phần / phiên bản | bước 06.06 / SIM-COM-1 |
| Trạng thái | Quyết định thiết kế MÔ PHỎNG cho contract; không khách hàng phê duyệt hoặc kết quả sản phẩm |

Bổ sung [SIM-FND-1](FOUNDATION_DECISIONS.md), giữ Next.js/Node.js/MongoDB,6role/8orderstates/24collections. Source [commerce-decisions.json](api/commerce-decisions.json) giữ tham số để review/gate; không dựng app hoặc thực hiện giao dịch.

## SIM-COM-01 — Request, cart và Guest context

Request là một ý định mua do staff ghi có kênh, nguồn, phần thiếu và assignee; hỏi giá chung chưa có nhu cầu cụ thể không được tự tính valid request. Nhiều tin nhắn/retry của cùng ý định tra reference cũ, không auto-merge theo contact. Request không thành đơn vẫn giữ outcome/lý do. Guest cart dùng cookie context riêng24h, không user giả; Guest order-proof chỉ phát tại checkout hợp lệ, không lấy cartcookie làm quyền đọc đơn. Login không auto-merge cart/profile. Mỗi cart/order tối đa20SKU, mỗi dòng1…99; quote5phút chỉ là bản xem, không giữ SKU/quota.

FR: FR-004, FR-005, FR-007, FR-008, FR-009, FR-029. OQ liên quan: OQ-002, OQ-018. Storage: purchaseRequests,carts,operations,orders.

## SIM-COM-02 — Giá, phí, làm tròn và một mã core

Delivery fee25.000đ/đơn, pickup0 trong demo; không invoice/tax engine hoặc policy thật. Core một order_coupon; không áp coupon cùng product_discount: bảng tương thích có/không rõ, khách chọn lại. Basis là tiền các dòng eligible trước ship; minimum theo cùng basis. RateBps0…10000; half-up tới1VNĐ bằng số nguyên, áp cap rồi clamp không vượt basis. Coupon phân bổ theo tỷ trọng eligible line net bằng largest remainder, tie-break lineId; tổng phân bổ phải khớp, không float. Quote/version/policy đổi phải consent lại; snapshot cũ bất biến.

FR: FR-006, FR-017, FR-018, FR-019. OQ liên quan: OQ-004. Storage: promotions,policies,orders.revisions,couponUsages.

## SIM-COM-03 — Cam kết, quota và hết hạn giữ

Chốt một transaction: request-order link, order Pending/revision, mọi R, coupon usage/counter, operation/audit và storeConfig fence. Không đủ một SKU thì không giữ dở hoặc dùng quota. Per-customer quota dựa Customer account/profile đã có ownership trong demo, không GuestID/contact hoặc chứng nhận một người chỉ có một account. Online chưa thu: hạn giữ15phút; COD Pending2giờ. Expiry là mốc cần xét, không TTL-delete/GET mutate: operatorC thực hiện cancel có nguồn trước handoff, kiểm không capture/pending/unknown trước nhả. Confirmed/Processing hoặc tiền chưa rõ không tự nhả; queue nhắc rà sau24h. Đã thu/chưa đối chiếu không bị tự mất giữ bởi đồng hồ. Restore quota chỉ hủy được xác nhận trước handoff và chưa capture; trả/hoàn không restore. Usage unknown vẫn holdsQuota.

FR: FR-006, FR-009, FR-010, FR-015, FR-018. OQ liên quan: OQ-001, OQ-014, OQ-019. Storage: orders,stockReservations,inventory,promotions,couponUsages,operations.

## SIM-COM-04 — 8 trạng thái và mốc hoàn tất

Giữ đúng8states/12edges T01…T12. Tạo Pending; Confirmed là consent/nguồn/R hợp lệ, online cần thu+posting đã rõ; Processing nhận soạn đúng scope. T03 là physicalhandoff giao xa, T12 physicalpickup, cùng fence hủy/xuất Q/R một lần. Label/ACK/may-have-left không Shipping hoặc đủ nhả. T04 chỉ nguồn giao hợp lệ, claim trái nguồn giữ song song. T05 do Sales được giao/Manager đủC thực hiện khi Delivered, capture/posting đủ due, không money/dispute/return task chưa rõ; không tự sau số ngày. T09/T10: mọi lượng đã giao được nhận trả thật và eligibility đủ, không bắt tất cả đạt bán lại; tiền có thể còn nghĩa vụ riêng. T11 giao thất bại quay về: có sourcecarrier + nhận kho + xétcase, không callback đơn lẻ. Partialreturn không đổi cả đơnReturned; Completed vẫn cho return theo window.

FR: FR-014, FR-015, FR-020, FR-028, FR-032. OQ liên quan: OQ-003, OQ-013, OQ-020. Storage: orders,shipments,returnCases,operations.

## SIM-COM-05 — Sửa đơn và bàn giao ca

Sales assigned chỉ sửa note/căn cứ liên hệ thường lệ trước handoff, có reason/version; không sửa ledger, unitprice/discount. Đổi SKU/qty/address trước handoff chỉ ManagerC với consent của bản đề nghị; kiểm lại giá/R/quota và append revision, giữ snapshot cũ. Nếu đã ghi nhận bán hoặc handoff/may-left thì từ chối sửa nội dung thương mại, chuyển hậu mãi. Assignee đổi qua request.update_assigned với người nhận active/grant phù hợp, giữ creator/người cũ/bước thiếu; không có người nhận thì không đóng việc hoặc mượn account. Tối đa50revisions để chặn array vô hạn, vượt giới hạn giữreview thay overwrite.

FR: FR-004, FR-006, FR-007, FR-016. OQ liên quan: OQ-003, OQ-006. Storage: purchaseRequests.assignedTo,orders.assignedTo/revisions,operations,auditLogs.

## SIM-COM-06 — Mock source, unknown và COD

Chỉ mock adapters nội bộ có credential/purpose riêng được gửi source events; Customer không setconfirmed/amount/economicKey. Intent bền vững trước gọi adapter ngoài transaction, lookup cùngintent sau timeout. Server resolve amount/currency/đối tượng từ intent, event/source conflicts409. EventID khác nhưng cùng economic effect không post lại; hai khoản thật ID khác cùng tiền không gộp theo amount. Sourceconfirmed/postingunknown giữ nghĩa vụ và reconcile, không tựfailed/retrynew. COD Delivered khác carriercollected khác shopsettled; gross350−fee25=net325, không675. Latecapture sau hủy giữ liability/việc tra, không hồi đơn/R hoặc autorefund.

FR: FR-012, FR-013, FR-026, FR-028. OQ liên quan: OQ-005, OQ-019. Storage: payments,moneyEvents,operations,shipments.

## SIM-COM-07 — POS dùng nguồn chung

POS quote dùng cùng giá/SKU/quota. Staff có đồng thời order.create/cash.record_mock và assignment; intent tạo đơn/R và ghi cashmock tender/change một lần, T01/T02 chỉ khi đủguard. Pickup physicalhandoff T12 là bước riêng sau kết quả reserve/thu đã rõ, không giao khi request trước cònunknown. Sale250k,tender300k,change50k,applied250k; không tender+change. Quầy không ưu tiên online, không buộc account, không guarantee offline. Biết ID đơn hoặc đã thu chưa tự là đã xuất.

FR: FR-006, FR-010, FR-011, FR-012, FR-017, FR-018. OQ liên quan: OQ-001, OQ-014. Storage: purchaseRequests,orders,payments,inventory,operations.

## SIM-COM-08 — Hủy và trả core

Trước handoff và nguồn rõ: ManagerC hoặc Sales có delegationC hủy theo version/fence, chỉ nhảR cònheld/Qgiữ nguyên. Sau handoff hoặc may-left giữstop/reconcile/case, không épCancelled/cộngQ; stopACK không đủ. Customer đổi ý trả trong7×24h từ deliveredAt có nguồn, hàng đúng dòng/qty, conditionphùhợp; lỗi được ghi case kể cả ngoài window để Manager xét căn cứ, không tựpromise refund. Phí trả thay đổi ý khách chịu ngoài khoản hàng, demo không tự thu thêm bằng API; refund ship chỉ lỗi được Manager đủC chấp nhận và tối đa fee đã thu, một lần. Không rõ mốc/policy giữpending. Ghi mong muốn đổi, không giữ SKU mới hoặc thu bù/full exchange.

FR: FR-015, FR-020, FR-022. OQ liên quan: OQ-007, OQ-010, OQ-013. Storage: orders,returnCases,stockDocuments,operations.

## SIM-COM-09 — Duyệt và thực hiện hoàn

Yêu cầu Customer/Guest chỉ tạo requestoperation, không P hoặc refundpaid. Sales/Manager staff lập đề nghị chính thức dựa request/source; Approval.requestedBy là maker nội bộ, requesterContextRef giữ nguồn gốc. Approver ManagerC phải khác personKey có evidence của maker; hai accountowner không đủ, thiếu người giữchờ. Approve theo budget tại mốc xét không giữ tiền; execute phải recheck decision/auth/version/coverage và C−Rf−P, reserveP và refundintent cùng transaction trước dispatch. Không cap giả cho phép splitbypass: số tiền tối đa phần còn đủ nguồn/entitlement theo snapshot. C450−Rf100−P150=200; hai execute150 không cùng thắng. Sourceconfirmed/postingunknown vẫn P, chỉ chuyển P→Rf khi postingknown; chỉ proof no-effect mới releaseP. Hàng/eligibility/money tách.

FR: FR-020, FR-022. OQ liên quan: OQ-006, OQ-007, OQ-019. Storage: refunds,payments,moneyEvents,operations,returnCases.

## SIM-COM-10 — Báo cáo, recognition và dispute

10metrics giữ định nghĩa bước 05.04: grain/period/asof/coverage và economicmoney khác sales recognition. Chọn recognition khi firstDelivered hợp lệ, dùng revisionđó/line snapshot; không đổi currentrevision hồi kỳ. Delivered không capture/cash. Commercial return adjustment chỉ sau eligiblecase có source và linebudget, không đợi goodsresale; refund thuộc cashperiod riêng. TimezoneAsia/Ho_Chi_Minh, ngày[00:00,next00:00), UTC persistence, ghi muộn cập nhật snapshotasof mới chứ không sửa bản cũ. Thiếu source/queryfail không0. SalesC chỉ assigned POS cohort, ManagerW scope shop; view khôngexport. Dispute giữ carrierclaim và customerclaim; SalesinvestigateW, conclude chỉ delegatedC với evidence, không tự sửa tiền/kho/giờ gốc.

FR: FR-026, FR-027, FR-028, FR-032. OQ liên quan: OQ-005, OQ-011, OQ-012, OQ-020. Storage: orders.recognition*,commercialAdjustments,payments,operations,auditLogs.

## SIM-COM-11 — QuyềnC giao dịch, publication và retention

SIM authority cho ManagerC: confirm/fieldamend/handoff/cancel/cash/COD/reconcile/promo/returneligibility/refundapprove-execute/disputeconclude; luôn cần activegrant/scope/action/purpose và maker-checker khi yêu cầu. SalesC chỉ delegatedcancel/COD/reconcile/disputeconclude/reportPOS, không refundapprove. Warehouse không money/eligibility. AdminT chỉ securityaudit, không defaultbusinessC. Publicationcreate chỉ reference SIM-COM-1 content/price/window đã version, không clienttạopolicyengine. Auditnghiệpvụ và ledger demo giữ90ngày, không tự xóa nghĩa vụ cònpending; dữ liệu seed reset chỉqua runbookdemo cóbackup. Authaudit7ngày riêng; consent/proof không lograw.

FR: FR-019, FR-022, FR-026, FR-027, FR-030. OQ liên quan: OQ-006, OQ-018. Storage: users.grants,policies,storeConfig,operations,auditLogs.

## SIM-COM-12 — Targets NFR và acceptance đo được

Targets mô phỏng cho core mộtshop, không SLA/benchmark đã đạt: dataset240SKU/300orders/50profiles/5staff; Node/Mongo replicaSet trênprofile4vCPU/8GB,10clients,1000requests, warmup60s rồi measurement5phút (ghi thực tổngrequests/throughput). p95 successful reads≤800ms, checkout≤1500ms, reports≤2000ms;5xx≤1% trong từng nhóm, expected4xx tách và không dùng rejectnhanh để làm đẹp latency; không có success thìN/A/Blocked. Recordhardware/versions/network/data/config mỗi run. Backupdemo daily và trướcseed/migration, RPO24h/RTO60phút/retention7daily copies; restore vào isolatedreplicaSet rồi so counts/references/Q≥R/budgets/ledger/source/policies/assets/config, ghi thời gian thật. Chọn backupquiesceddemo mongodump/mongorestore; nếu giữwrites thì fullreplicaSet oplog/replay cóscope antoàn, không ghép--db/filter sai. Bí mật khôngGit, backup secret cóquyền riêng. Chưa chạy load/backup/restore/UAT.

FR: FR-002, FR-009, FR-027. OQ liên quan: OQ-015, OQ-016, OQ-021, OQ-022. Storage: NFR-008/010/011/013; demo tooling planned.

## Conditional authorities cho contract

Eligibility dưới đây không là grant active có sẵn. Staff vẫn cần action/scope/purpose/evidence trong grants; GuestC chỉ điều kiện context/consent tương ứng, không user/grant giả. Admin business C mặc định trống. Hợp với SIM-FND-1, không mở rộng ma trận canonical.

- Admin: không cấp mặc định.
- Store Manager: request.update_assigned, checkout.submit, order.create, order.change_fields, order.confirm_process, fulfillment.pack, fulfillment.handoff, cancel.assess_decide, cash.record_mock, cod.record_evidence, payment.start_online_mock, money.reconcile, promotion.configure, promotion.restore_assess, return.inspect_goods, return.assess_eligibility, exchange.record_choice, refund.approve, refund.execute_mock, event.record_fact, dispute.investigate, dispute.conclude, audit.read_scope.
- Sales Staff: cancel.assess_decide, cod.record_evidence, money.reconcile, dispute.conclude, report.view_drilldown.
- Guest: checkout.submit, order.create, order.read_scope, cancel.request, payment.start_online_mock, price.preview, return.request, return.read_scope, exchange.record_choice, refund.request, dispute.request.
## Cách áp dụng với hồ sơ cũ

Đây là overlay quyết định cho contract demo, không sửa lịch sử Proposed/conditional của bước 04/bước 05/bước 06.01…04. T05/T09/T10/T11/T12 nay có guard cụ thể trong SIM-COM-04; vẫn đúng12cạnh nguồn, không thêmstate. Không tự gọi đã qua gateP08.

SIM-COM-10 chọn recognition tại Delivered có nguồn cho phiên bản demo mới. REP-S1/S2 của bước 05.04 có recognition events riêng để minh họa công thức/as-of, giữ nguyên như fixture định nghĩa lịch sử; không lấy timestamp của fixture đó làm sự kiện Delivered thật hoặc trộn hai definition versions. Cùng công thức nhưng khác phiên bản/mốc phải ghi nhãn, không hồi tính snapshot.

Targets NFR010/011 ở SIM-COM-12 là lựa chọn kiểm cho demo, có lý do giới hạn dataset/tài nguyên; không là SLA hoặc số đã đo. Chạy load/restore/SimulatedUAT chỉ sau implementation.24OQ vẫn chưa tự Closed: quyết định nội bộ mô phỏng là đầu vào gate mới, không xác nhận dữ liệu/merchant/provider thật. Các vấn đề scope/full/adoption/cost thật vẫn theo log.

Nguồn kỹ thuật cho backup (đã đọc2026-12-21):

- [MongoDB consistent dump/restore](https://www.mongodb.com/docs/database-tools/mongodump/mongodump-examples/)
- [MongoDB restore restrictions](https://www.mongodb.com/docs/database-tools/mongorestore/)

Trong demo quiesce writes cho backup/restore đơn giản; full replica-set oplog/replay là lựa chọn khi cần giữ writes và phải tôn trọng giới hạn công cụ. Không chạy backup hoặc giả file đã restore ở phần thiết kế.
