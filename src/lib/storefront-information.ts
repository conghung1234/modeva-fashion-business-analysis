import { storeContact } from "./store-contact";

export type PublicationKey = "about" | "contact" | "shipping" | "returns";
export type InformationSection = { heading: string; paragraphs?: readonly string[]; bullets?: readonly string[]; steps?: readonly string[] };
export type InformationDefinition = {
  key: string; title: string; summary: string; publicationKey?: PublicationKey;
  sections: readonly InformationSection[]; actions: readonly { label: string; href: string }[];
};
export const informationUpdatedAt = "2026-12-23";
const contactAction = { label: "Liên hệ MODEVA", href: "/thong-tin/contact" };

// DEC-162: owner-approved website copy. These are not MongoDB policies or transaction rules.
export const informationPages: readonly InformationDefinition[] = [
  {
    key: "about", publicationKey: "about", title: "Về MODEVA",
    summary: "Những thiết kế dễ mặc, dễ phối và cảm hứng cho nhịp sống mỗi ngày.",
    sections: [
      { heading: "Đơn giản tinh tế, chuẩn gu mỗi ngày", paragraphs: ["MODEVA dành không gian cho những lựa chọn thoải mái và có cá tính: từ sơ mi, áo thun đến váy, quần và những bộ liền thân khác biệt. Bạn có thể khám phá bộ sưu tập Nam, Nữ hoặc bắt đầu từ một thiết kế mình yêu thích."] },
      { heading: "Chọn kỹ để thấy vừa vặn", paragraphs: ["Mỗi thiết kế có lựa chọn size, màu và thông tin riêng. Hãy xem bảng đo khi có, đọc mô tả và kiểm tra tình trạng hàng trước khi quyết định. Nếu chưa có bảng đo hoặc tồn kho chưa xác định, liên hệ MODEVA để được hỗ trợ; xem sản phẩm chưa giữ hàng."] },
      { heading: "Thông tin rõ ràng cho bạn", paragraphs: ["Ảnh AI dùng để minh họa kiểu dáng và màu sắc; một số màu chưa có ảnh riêng. Giá đang hiển thị là giá tham khảo. Website hiện thử nghiệm chức năng đặt hàng, chưa mở bán và không thu tiền thật."] },
    ],
    actions: [{ label: "Khám phá bộ sưu tập", href: "/san-pham" }, { label: "Xem hướng dẫn mua hàng", href: "/thong-tin/shopping" }],
  },
  {
    key: "contact", publicationKey: "contact", title: "Liên hệ & giờ mở cửa",
    summary: "Kết nối với MODEVA khi cần chọn size, hỏi về đơn hoặc gửi yêu cầu hỗ trợ.",
    sections: [
      { heading: "Ghé MODEVA hoặc liên hệ trực tiếp", paragraphs: [`Địa chỉ: ${storeContact.address.join(", ")}.`, `Điện thoại: ${storeContact.phone}. Email: ${storeContact.email}.`, ...storeContact.hours.map(h => `${h.days}: ${h.time}.`)] },
      { heading: "Chuẩn bị thông tin để được hỗ trợ", bullets: ["Hỏi sản phẩm: gửi tên mẫu, size và màu bạn quan tâm.", "Hỏi đơn hàng: chuẩn bị mã đơn và mô tả vấn đề; mã đơn giúp tham chiếu, không thay việc xác minh người đặt.", "Đổi size: liên hệ MODEVA trước khi gửi hàng để kiểm tra điều kiện và size còn có thể đổi.", "Không gửi mật khẩu, mã đăng nhập, mã xác thực hoặc thông tin thẻ qua điện thoại hay email."] },
      { heading: "Các kênh hỗ trợ hiện có", paragraphs: ["Bạn có thể gọi điện hoặc mở ứng dụng email từ liên kết bên dưới. Website chưa có chat trực tuyến, biểu mẫu gửi hỗ trợ hoặc email phản hồi tự động. MODEVA chưa công bố thời hạn phản hồi cố định."] },
    ],
    actions: [{ label: `Gọi ${storeContact.phone}`, href: storeContact.phoneHref }, { label: "Gửi email cho MODEVA", href: `mailto:${storeContact.email}` }],
  },
  {
    key: "shopping", title: "Hướng dẫn mua hàng",
    summary: "Từ chọn mẫu, chọn size đến kiểm tra giỏ và theo dõi lần đặt hàng của bạn.",
    sections: [
      { heading: "Bắt đầu từ thiết kế bạn thích", steps: ["Xem các gợi ý trên trang chủ hoặc chuyển giữa bộ sưu tập Nam và Nữ.", "Đăng nhập để mở danh sách sản phẩm, chi tiết và giỏ hàng. Nếu chưa có tài khoản, đăng ký rồi quay lại đăng nhập; website giữ đường dẫn bạn đang muốn xem.", "Dùng tìm kiếm và bộ lọc để chọn mẫu. Mở chi tiết, đọc mô tả, xem bảng đo khi có, chọn size, màu và số lượng."] },
      { heading: "Kiểm tra giỏ trước khi đặt", steps: ["Thêm lựa chọn vào giỏ. Bạn cần bấm thêm giỏ sau khi đăng nhập; đăng nhập không tự thêm hoặc đặt đơn.", "Lưu số lượng và mã ưu đãi nếu dùng. Chọn cách nhận, nhập thông tin người nhận và địa chỉ khi giao hàng.", "Xem báo giá để kiểm tra tiền hàng, khoản giảm và phí nhận hàng. Báo giá có hạn 5 phút; nếu hết hạn, tạo bản mới để kiểm tra lại.", "Đọc lại sản phẩm, số lượng, cách nhận, địa chỉ và tổng dự kiến, đánh dấu đồng ý rồi bấm đặt đơn thử nghiệm. Chỉ có hàng đủ điều kiện mới tiếp tục được."] },
      { heading: "Sau khi gửi lần đặt", paragraphs: ["Mở Đơn của bạn để xem đơn thuộc tài khoản đã đặt. Được tiếp nhận chưa có nghĩa là đơn đã được xác nhận, thanh toán hoặc giao hàng.", "Nếu kết quả chưa rõ hoặc mất kết nối, giữ trang và dùng nút kiểm tra cùng lần đặt. Đừng tạo thêm lần đặt hoặc thanh toán mới khi chưa biết kết quả cũ. Giỏ đã lưu thuộc tài khoản; một số thông tin nhập dở có thể cần nhập lại."] },
      { heading: "Trải nghiệm hiện tại", paragraphs: ["Giỏ và báo giá chưa giữ hàng. Website đang thử nghiệm, chưa mở bán và không thu tiền thật. Hướng dẫn này mô tả các bước đang có; chưa có gửi mã đơn tự động qua email hoặc tin nhắn."] },
    ],
    actions: [{ label: "Khám phá bộ sưu tập", href: "/san-pham" }, { label: "Xem đơn của bạn", href: "/don-hang" }],
  },
  {
    key: "shipping", publicationKey: "shipping", title: "Giao & nhận hàng",
    summary: "Chọn cách nhận phù hợp và kiểm tra thông tin, chi phí trước khi xác nhận.",
    sections: [
      { heading: "Chọn cách nhận trong giỏ", paragraphs: ["Luồng đặt hàng hiện có lựa chọn nhận tại cửa hàng hoặc giao đến địa chỉ bạn nhập. Khi chọn giao hàng, hãy điền đúng người nhận, số điện thoại và địa chỉ, rồi kiểm tra lại trên báo giá trước khi đồng ý đặt đơn.", "Các lựa chọn trong giỏ phục vụ thử nghiệm; website chưa mở bán và chưa xác nhận dịch vụ giao hàng thương mại."] },
      { heading: "Phí và thời gian", paragraphs: ["Phí nhận hàng được hiển thị trong báo giá cùng tiền hàng và khoản giảm. Kiểm tra tổng dự kiến của lần đặt hiện tại; không suy phí từ một lần xem trước đó.", "MODEVA chưa công bố thời gian giao cố định, giao nhanh, phạm vi giao thực tế hoặc ưu đãi miễn phí vận chuyển. Khi cần thông tin cụ thể, vui lòng liên hệ để được xác nhận trước."] },
      { heading: "Theo dõi và kiểm tra khi nhận", bullets: ["Xem tiến trình trong Đơn của bạn; thông tin tiếp nhận hoặc đóng gói chưa chứng minh hàng đã đến tay bạn.", "Kiểm tra mẫu, size, màu, số lượng và tình trạng sản phẩm khi nhận; giữ mã đơn để trao đổi nếu có vấn đề.", "Nếu đơn báo đã giao nhưng bạn chưa nhận được, liên hệ MODEVA và mô tả tình huống. Chưa có kết quả xác minh thì không tự coi vấn đề đã được giải quyết."] },
    ],
    actions: [{ label: "Xem đơn của bạn", href: "/don-hang" }, contactAction],
  },
  {
    key: "returns", publicationKey: "returns", title: "Chính sách đổi size",
    summary: "Điều kiện đổi size đã được MODEVA duyệt và cách liên hệ trước khi gửi hàng.",
    sections: [
      { heading: "Thời hạn và điều kiện", paragraphs: ["Bạn có thể yêu cầu đổi size trong vòng 30 ngày kể từ ngày nhận hàng."], bullets: ["Sản phẩm chưa mặc, chưa giặt và còn tem nhãn.", "Có mã đơn để MODEVA kiểm tra thông tin mua hàng.", "Việc đổi phụ thuộc tồn kho của size bạn muốn nhận; cần được MODEVA xác nhận trước khi gửi hàng."] },
      { heading: "Ai chịu phí?", bullets: ["MODEVA chịu phí đổi nếu giao sai hoặc sản phẩm bị lỗi.", "Khách hàng chịu phí khi tự đổi size."] },
      { heading: "Liên hệ trước khi gửi", steps: [`Gọi ${storeContact.phone}, cung cấp mã đơn, mẫu đang có, size muốn đổi và tình trạng sản phẩm.`, "Chờ MODEVA kiểm tra điều kiện, size còn hàng và hướng dẫn nơi gửi cùng cách thực hiện.", "Sau khi được hướng dẫn, giữ sản phẩm còn nguyên điều kiện đổi và gửi theo thông tin đã xác nhận. Không tự gửi khi chưa liên hệ."] },
      { heading: "Phạm vi hỗ trợ trên website", paragraphs: ["Website chưa có chức năng tự đổi size hoặc tự giữ sản phẩm thay thế. Việc đọc chính sách hay gửi mong muốn không có nghĩa là yêu cầu đã được duyệt.", "Đổi size không đồng nghĩa với trả hàng hoặc hoàn tiền. Nếu có yêu cầu khác, liên hệ MODEVA để xem xét riêng; chưa có thời hạn hoàn tiền được công bố. Website hiện chưa mở bán và không thu tiền thật."] },
    ],
    actions: [{ label: `Gọi ${storeContact.phone} trước khi gửi hàng`, href: storeContact.phoneHref }, contactAction],
  },
  {
    key: "payment", title: "Thông tin thanh toán",
    summary: "Hiểu rõ lựa chọn thanh toán và cách xử lý khi kết quả chưa được xác minh.",
    sections: [
      { heading: "QR MoMo cá nhân", paragraphs: ["Trang đơn hiển thị ảnh QR gốc do chủ cửa hàng cung cấp, mã đơn, số tiền theo đơn và nội dung chuyển khoản có thể sao chép. Chuyển khoản cần được cửa hàng xác nhận.", "Website hiện dùng đơn thử nghiệm: không chuyển tiền thật vào QR. Nút Tôi đã chuyển khoản chỉ gửi thông báo chờ kiểm tra; không tự xác nhận nhận tiền hoặc hoàn tất đơn. Tải lại đơn để xem thông báo trước khi thao tác lại."] },
      { heading: "Thanh toán đang ở chế độ thử nghiệm", paragraphs: ["Website chưa mở bán và không thu tiền thật. Chưa có cổng thanh toán thật hoặc kết nối xác nhận tự động từ ngân hàng, ví điện tử. Không chuyển tiền để thử các tình huống thanh toán trên website.", "Lựa chọn thanh toán trực tuyến hiện chỉ mô tả kết quả thử nghiệm. Trả khi nhận hàng có trong luồng giao hàng thử nghiệm; lựa chọn này chưa phải xác nhận đã thu tiền."] },
      { heading: "Kiểm tra đúng số tiền", paragraphs: ["Xem tiền hàng, khoản giảm, phí nhận hàng và tổng dự kiến trong báo giá trước khi đồng ý đặt đơn. Đơn đã tiếp nhận giữ nội dung bạn đã đồng ý; trạng thái thanh toán được theo dõi riêng với trạng thái đơn và giao hàng."] },
      { heading: "Khi kết quả chưa rõ", steps: ["Giữ nguyên lần thanh toán và cửa sổ đang dùng. Không đổi tình huống hoặc tạo lần thanh toán mới khi chưa rõ kết quả trước.", "Dùng chức năng tra lại cùng lần thu hoặc cập nhật trạng thái khoản thu đang có.", `Nếu vẫn chưa xác minh được, liên hệ ${storeContact.phone} và cung cấp mã đơn cùng mô tả tình trạng. Không gửi mật khẩu hoặc mã xác thực.`] },
      { heading: "Đổi, trả và hoàn tiền là các bước riêng", paragraphs: ["Yêu cầu đổi size, tiếp nhận hàng trả hoặc trạng thái đơn bị hủy không tự có nghĩa là tiền đã được hoàn. Kết quả thử nghiệm không phải biên nhận tiền thật; MODEVA chưa công bố thời hạn hoàn tiền thương mại."] },
    ],
    actions: [{ label: "Xem đơn của bạn", href: "/don-hang" }, contactAction],
  },
  {
    key: "privacy", title: "Bảo mật & thông tin cá nhân",
    summary: "Thông tin bạn cung cấp, cách sử dụng trong các chức năng hiện có và nơi liên hệ.",
    sections: [
      { heading: "Thông tin được ghi nhận", paragraphs: ["Tùy chức năng bạn sử dụng, hệ thống ghi nhận email đăng nhập, thông tin liên hệ bạn nhập, sổ địa chỉ, giỏ, đơn và lịch sử thao tác. Nhật ký đăng nhập và hoạt động hỗ trợ việc bảo vệ tài khoản, phân quyền và đối chiếu sự cố.", "Các thông tin này được dùng để duy trì tài khoản và thực hiện chức năng bạn chọn. Website hiện dành cho thử nghiệm; chỉ dùng thông tin thử nghiệm và không nhập thông tin thẻ ngân hàng."] },
      { heading: "Lưu trữ và truy cập", paragraphs: ["Website chạy trên Render và lưu dữ liệu ứng dụng trong MongoDB Atlas. Người vận hành chỉ được xem hoặc xử lý dữ liệu trong phần việc được cấp quyền. Các nhà cung cấp hạ tầng tham gia vận hành và lưu trữ hệ thống.", "Mật khẩu được lưu dưới dạng băm, không hiển thị lại trong trang tài khoản. Phiên đăng nhập dùng cookie để duy trì tài khoản trên trình duyệt; đăng xuất khi dùng xong trên thiết bị chung."] },
      { heading: "Lựa chọn được lưu trong trình duyệt", paragraphs: ["Trình duyệt có thể giữ bản nháp lựa chọn và tham chiếu của lần đặt, thanh toán đang cần kiểm tra, giúp bạn tiếp tục khi tải lại. Một số bản nháp chỉ được giữ tạm thời; nếu tắt lưu trữ, bạn có thể cần nhập lại hoặc kiểm tra kết quả trước khi tiếp tục.", "Không chia sẻ mật khẩu hoặc mã xác thực. Khi nghi ngờ có người khác truy cập tài khoản, ngừng thao tác và liên hệ MODEVA."] },
      { heading: "Xem, chỉnh sửa và yêu cầu hỗ trợ", paragraphs: ["Đăng nhập Tài khoản để xem, sửa thông tin liên hệ và sổ địa chỉ của bạn. Sửa email liên hệ không đổi email đăng nhập; sửa địa chỉ không thay nội dung đã chốt trên đơn cũ.", `Nếu muốn hỏi về dữ liệu hoặc đề nghị xử lý thông tin, liên hệ ${storeContact.phone} hoặc ${storeContact.email}. MODEVA cần kiểm tra người yêu cầu và phạm vi xử lý trước khi thực hiện. Website chưa có chức năng tự xóa tài khoản hoặc tự xuất toàn bộ dữ liệu.`, "Chưa công bố thời hạn lưu trữ hoặc thời hạn xử lý yêu cầu cố định. Việc gửi đề nghị không có nghĩa là dữ liệu đã được xóa; các hạn chế hiện tại cần được hoàn thiện trước khi mở bán."] },
    ],
    actions: [{ label: "Mở tài khoản của bạn", href: "/tai-khoan" }, contactAction],
  },
];

export type PublishedInformation = { title: string; contentText: string; version: string };
export type InformationView =
  | { state: "approved"; definition: InformationDefinition; title: string }
  | { state: "published"; definition: InformationDefinition; title: string; publication: PublishedInformation }
  | { state: "unavailable"; definition: InformationDefinition; title: string };

export function informationDefinition(key: string) { return informationPages.find(page => page.key === key); }

export async function resolveInformation(definition: InformationDefinition, readPublication: (key: PublicationKey) => Promise<PublishedInformation | null>): Promise<InformationView> {
  if (!definition.publicationKey) return { state: "approved", definition, title: definition.title };
  try {
    const publication = await readPublication(definition.publicationKey);
    return publication ? { state: "published", definition, title: publication.title, publication } : { state: "approved", definition, title: definition.title };
  } catch {
    // A confirmed missing publication can use approved copy. An unreadable current
    // publication cannot: that would risk showing superseded terms during an outage.
    return { state: "unavailable", definition, title: definition.title };
  }
}
