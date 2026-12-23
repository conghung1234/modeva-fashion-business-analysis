# Đăng nhập online và thống kê tài khoản

| Thuộc tính | Giá trị |
|---|---|
| Document ID | DOC-SPEC-281 |
| Quyết định | DEC-158, yêu cầu người dùng 2026-12-23 |
| Phạm vi | Prompt 1 và bổ sung thống kê tài khoản; không mở các prompt khác |

## Lưu trữ và quyền xem

Ứng dụng trên Render ghi tài khoản vào database MongoDB Atlas hiện cấu hình
trên máy chủ. Các thiết bị truy cập cùng website dùng chung nguồn tài khoản;
không lưu tài khoản khách vào máy cá nhân của chủ cửa hàng. Mật khẩu được băm
bằng argon2 theo thư viện hiện có; không lưu rõ, gửi cho chủ cửa hàng hoặc
hiển thị trên trang quản trị. Email và danh tính tự khai vẫn chưa xác minh.

Trang `/van-hanh/tai-khoan` là SSR động, vào từ thẻ **Thống kê tài khoản**
trong `/van-hanh`. Chỉ phiên có `account.inspect_scope` trong technical scope
được xem. Guard tái đọc session/state/authVersion và policy hiện hành trước
khi đọc số liệu. Customer, Sales, Warehouse và Manager không tự được quyền
technical chỉ từ tên vai trò; truy cập URL trực tiếp cũng được kiểm tra.
Không thêm API, quyền, collection hoặc field dữ liệu. Nguồn quyền là
[ma trận](../04-requirements-specification/ROLE_PERMISSION_MATRIX.md) và
[access policy](../04-requirements-specification/access-policy.json).

| Số liệu | Nguồn và ý nghĩa |
|---|---|
| Tổng tài khoản khách hàng | Đếm users có grants.role=Customer, kể cả khóa và dữ liệu mẫu; không phải số người thật hoặc người mua |
| Tài khoản khách hàng mới trong 24 giờ | Cùng tập users, recordedAt nằm trong 24 giờ kết thúc tại asOf |
| Lượt đăng nhập thành công trong 24 giờ | auditLogs action=auth.login, result=applied, subjectType=session, actorId khác null; gồm khách và staff |
| Tài khoản đã đăng nhập trong 24 giờ | Số actorId khác nhau của tập đăng nhập trên; không phải người đang online |

Không tính attempt, đăng nhập sai, logout hoặc đăng ký trùng thành đăng nhập
thành công. Khoảng thời gian là 24 giờ liên tục, không phải ngày lịch; mốc
hiển thị GMT+7. Màn hình chỉ trả số tổng hợp và thời gian, không có danh sách
PII, password hash, token, session ref hoặc dữ liệu đơn/tiền. Tải lại để cập
nhật. Nhật ký auth hiện có retention thủ công 7 ngày; không tuyên bố thống
kê đăng nhập toàn thời gian. Giữ nguồn/nhật ký lịch sử, gồm nhãn mô phỏng cũ.

## Sửa origin tận gốc

Đã tái hiện bằng trình duyệt thật: gửi đăng nhập từ địa chỉ MODEVA online
bị thông báo origin; sau sửa riêng APP_ORIGIN và redeploy, cùng thao tác đi
đến kiểm tra thông tin đăng nhập. Không suy lỗi mật khẩu là lỗi origin.

`render.yaml` quản lý APP_ORIGIN bằng giá trị công khai
`https://modeva-demo.onrender.com` thay vì `sync: false` nhập thủ công.
Render service hiện có được cập nhật riêng key này bằng thao tác merge;
không thay collection biến môi trường hoặc các secret. Blueprint tiếp tục
quản lý cùng giá trị để lần sync sau không khôi phục placeholder.

`deploy/origin-config.mjs` dùng chung cho startup và `authConfiguration`:
origin phải khớp dạng chuẩn, không đường dẫn/query/credentials hoặc đuôi
`.invalid`; hosting bắt buộc HTTPS. Với origin onrender.com, khi có metadata
Render thì kiểm khớp RENDER_EXTERNAL_URL. Không chọn origin từ Host hoặc
forwarding header của request, không wildcard và không tự thêm origin tạm.
Cookie hosting vẫn Secure/HttpOnly/SameSite=Lax/path=/, tên __Host; session
tuyệt đối 8 giờ, kiểm trạng thái/quyền hiện hành và thu hồi khi logout.

Lỗi đăng nhập sai dùng thông báo chung tiếng Việt. Lỗi phiên ở API tài khoản
yêu cầu đăng nhập lại. Form auth dịch tên trường sang nhãn khách hàng.
Không thay quy tắc đăng ký email/mật khẩu của Prompt 2 trong đợt này.

## Giới hạn và kiểm chứng

Rate limit bền vững theo email và ingress vẫn giữ. HTTPS hiện dùng bucket
ingress dùng chung: tối đa 30 lần thử đăng nhập/15 phút, 10 đăng ký/giờ;
riêng email đăng nhập tối đa 10 lần thử/15 phút. Đây là giới hạn chung của
bản hiện tại, chưa phù hợp lượng lớn người truy cập. Không tăng/xóa limit
hoặc tin IP do client tự gửi để nhận đã hỗ trợ tải lớn. Cần xác minh ingress
tin cậy và kiểm tải riêng trước khi khẳng định năng lực nhiều người đồng thời.
Tài khoản riêng và phiên riêng đã có; không giới hạn một người dùng duy nhất.

Local lint, typecheck, 94 unit và production build đã Passed ở nguồn làm
việc trước commit; thay đổi tiếp theo phải kiểm lại phần chịu ảnh hưởng.
Integration local không chạy được: MongoDB 127.0.0.1:27018 từ chối kết nối,
Docker daemon chưa có pipe. Không chuyển test sang Atlas để vượt lỗi này.
Các test DB/browser bổ sung chạy trong CI trên namespace test riêng.
CI lần đầu của bản sửa: attempt 1 dừng ở release validation trước QA; attempt
2 đạt 94 unit, 285 integration và 171 browser, nhưng gate tổng hợp thất bại
vì vẫn đòi 22 bài accounts thay vì 23. Đã sửa số kỳ vọng và metadata subset;
giữ kiểm lỗi/skipped/flaky. Cần CI mới kiểm cả bước phát hành/Docker tiếp sau,
không nhận toàn release Passed từ các test ứng dụng đã đạt.
Kết quả CI và online chỉ công bố theo đúng SHA/deploy đã quan sát; không
gắn receipt Phase 13/14 cho thay đổi này.

## Nguồn tham khảo đã đọc ngày 2026-12-23

- [Render environment variables](https://render.com/docs/configure-environment-variables.md): merge/configuration, save và redeploy.
- [Render Blueprint YAML](https://render.com/docs/blueprint-spec.md): value và sync:false chỉ nhập lúc tạo ban đầu.
- [Render default variables](https://render.com/docs/environment-variables): RENDER_EXTERNAL_URL, RENDER_GIT_COMMIT.
- Hướng dẫn Next.js cài trong node_modules/next/dist/docs/app: cookies,
  environment-variables và route-handlers; đọc trước khi sửa.

[Tự review](../project-control/REVIEW_CUSTOMER_AUTH.md). Đây là tự kiểm kỹ
thuật, không phải nghiệm thu độc lập hoặc xác nhận sẵn sàng kinh doanh.
