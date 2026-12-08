# Hồ sơ giao diện V4

Ngày đối chiếu: 08/12/2026.

## 1. Template tham khảo và lựa chọn

| Mẫu | Điểm phù hợp với đề tài | Cách vận dụng |
| --- | --- | --- |
| [Logis — BootstrapMade](https://bootstrapmade.com/logis-bootstrap-logistics-website-template/) | Hero dành cho logistics, điều hướng ngắn, CTA nổi bật và bố cục responsive | Tham khảo cách dẫn từ tổng quan tuyến sang nhóm thông tin; chọn làm hướng bố cục chính |
| [Logistics — Colorlib](https://colorlib.com/wp/template/logistics/) | Hệ thống khối nội dung logistics, hình minh họa và khả năng quét trang | Tham khảo sự tách bạch thông tin và nhịp khoảng trắng; bỏ carousel, parallax và form dịch vụ không phù hợp |

V4 dùng HTML/CSS/JavaScript được viết riêng để phù hợp hồ sơ học thuật và chạy trên GitHub Pages. Không nhập bộ mã, ảnh stock, nhận xét khách hàng hoặc thông tin doanh nghiệp mẫu. Minh họa tuyến SVG thể hiện thứ tự các điểm kiểm soát; không phải bản đồ tỷ lệ hay hành trình tàu thực tế.

## 2. Sáu nhóm tiêu chí

| Nhóm | Cách áp dụng trong V4 | Cách kiểm tra |
| --- | --- | --- |
| UX và điều hướng | Trang mở QR là danh mục 6 phụ lục; 3 mục Phụ lục / Báo cáo / Tổng quan dự án; breadcrumb, search có/không dấu và liên kết đến đúng phần | Mở một phụ lục trong 1 lần nhấp từ trang QR; các mô hình nằm ở trang tổng quan; tìm “thuat ngu”, “API”, “BPMN”, “198”; thông báo khi không có kết quả |
| Phân cấp thị giác | Nền ivory/trắng chủ đạo, navy/teal làm màu bổ trợ, amber làm điểm nhấn; một họ Arial/DejaVu Sans với MathML do trình duyệt hiển thị; thân bài 16 px, line-height 1,55 | Rà thứ tự tiêu đề, khoảng trắng, trạng thái CTA và các cặp màu |
| Đa thiết bị | Grid đổi từ nhiều cột thành một cột; menu thu gọn; ô tìm kiếm toàn chiều rộng trên mobile; bảng rộng cuộn trong vùng riêng | Mở ở 360/768/1440 px; điều khiển chính có vùng thao tác ít nhất 44 px |
| Tiếp cận | Skip link, focus nhìn rõ, nhãn input, alt cho hình, table header, nút thật; trạng thái qua chữ và màu, `aria-live`; Esc đóng menu/search | Kiểm tra bàn phím và contrast; không tuyên bố đạt toàn bộ WCAG chỉ từ kiểm tra mã |
| Hiệu năng và phản hồi | Không tải font/thư viện từ CDN; SVG tuyến nhẹ; WebP lossless cho sơ đồ; ảnh báo cáo lazy-load có kích thước; cập nhật mô hình tại chỗ; không giả loading khi thao tác tức thì | Đo kích thước tài nguyên, mở trực tiếp từ tệp; rà không phát sinh yêu cầu bên thứ ba khi tải trang |
| Nội dung dễ quét | Trang mở QR có tiêu đề ngắn và 6 thẻ cùng cấu trúc; trang tổng quan giữ hero theo hướng Z; báo cáo có mục lục bên trái theo cách đọc F | Nhận diện 6 phụ lục từ đầu trang; thông tin dự án và mô hình ở lối xem thêm riêng |

Tỷ lệ màu 60–30–10 được dùng làm định hướng bố cục, không phải phép kiểm kê số pixel. Từ trang QR, mỗi phụ lục cần 1 lần nhấp vào thẻ; báo cáo PDF cần 1 lần nhấp. Trên trang tổng quan, quy tắc 3 lần nhấp áp dụng với tác vụ chính: mở mô hình từ CTA (1), mở danh sách (2), chọn kịch bản (3); mở truy xuất từ CTA (1), mở danh sách (2), chọn nguồn (3); mở menu di động (1), đến tài liệu (2), mở tệp (3). Đây là mục tiêu thao tác, không phải định nghĩa chung về tính dễ dùng.

## 3. Cơ sở khả năng tiếp cận

- [W3C — Contrast Minimum](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html): chữ thông thường ít nhất 4,5:1; chữ lớn có ngoại lệ 3:1.
- [W3C — Keyboard](https://www.w3.org/WAI/WCAG22/Understanding/keyboard.html): chức năng phải có cách vận hành bằng bàn phím.
- [W3C — Target Size Enhanced](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced.html): 44 × 44 CSS px thuộc tiêu chí tăng cường; dự án áp dụng yêu cầu 44 px của người dùng. Liên kết nằm trong đoạn văn có ngoại lệ trong tiêu chí W3C.

## 4. Quyết định nội dung

Trang đầu tập trung vào các nội dung phụ lục cần tra cứu. Các thẻ liên kết đến A.1, A.2, mục 3.2, Phụ lục B, C và D của báo cáo, giữ một nguồn nội dung thống nhất. Tên hiển thị của website là **MSD - Chuỗi lạnh kết nối**; tình huống nghiên cứu tiếp tục dùng Mekong Shrimp Foods (MSF) theo báo cáo.

Trang tổng quan tách kết luận tài chính khỏi KPI mô phỏng. NPV âm được giữ; ngân sách 198 triệu là dự toán thử nghiệm, không ghi thành đầu tư đã thực hiện. Mô hình chuỗi lạnh phân biệt mất sóng ngoài khơi với vượt ngưỡng nhiệt. Truy xuất trả về phạm vi cần xác minh, không gọi khối lượng đó là đã thu hồi.

Hồ sơ công khai không có MSSV hoặc bảng đánh giá đóng góp. Có đường dẫn kho mã để người xem đọc phần kỹ thuật; không có CTA nhận đơn, đăng ký dịch vụ hoặc form liên hệ giả.

## 5. Giới hạn kiểm tra

Các test kèm mã nguồn kiểm tra tính toán, sự kiện bằng DOM mô phỏng, liên kết nội bộ, cấu trúc tài liệu và các cặp màu khai báo. Cần kiểm tra bố cục thực tế trên trình duyệt sau lần triển khai cuối. Bộ test không phải chứng nhận WCAG, không đo Core Web Vitals và không xác nhận quy trình doanh nghiệp đã chạy.
