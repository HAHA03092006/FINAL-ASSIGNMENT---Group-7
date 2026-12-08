# MSD - Chuỗi lạnh kết nối

**Final Assignment E-logistics · Nhóm 7 · V4 · 08/12/2026**

Trang mở từ QR là danh mục sáu phụ lục: chữ viết tắt, thuật ngữ, kiến trúc hệ thống, API, BPMN 2.0 và tài liệu tham khảo. Mỗi thẻ dẫn thẳng đến phần tương ứng trong toàn văn báo cáo. Mục **Tổng quan dự án** mở phần giới thiệu và các mô hình tương tác.

Website phụ lục cho đề tài E-logistics tích hợp trong chuỗi cung ứng tôm IQF Việt Nam – Hoa Kỳ. Dự án kết hợp báo cáo nghiên cứu, mô hình tài chính, truy xuất lô và quy trình xử lý chuỗi lạnh. Tình huống sử dụng doanh nghiệp giả định Mekong Shrimp Foods (MSF); cơ sở dữ liệu và giả định được trình bày trong báo cáo.

**Website:** https://haha03092006.github.io/FINAL-ASSIGNMENT---Group-7/

## Chức năng

- Danh mục phụ lục: truy cập trực tiếp sáu nội dung chính trong một lần nhấp sau khi mở QR.
- Mô hình tài chính: so sánh ba kịch bản, điều chỉnh hệ số quy kết giảm tổn thất, xem NPV và dòng tiền.
- Truy xuất lô: đi từ SIM-UP-A hoặc SIM-UP-B qua mẻ chung, hai lô thành phẩm và hai khách nhận.
- Chuỗi lạnh: bốn tình huống minh họa để phân biệt cảnh báo, đánh giá chất lượng, thiếu dữ liệu và ngoại tuyến dự kiến.
- Thử nghiệm có giới hạn: 12 tuần, 5 container, 100 tấn; ngân sách đề xuất 198 triệu đồng gồm 10% dự phòng.
- Báo cáo toàn văn, 36 chú thích nguồn, 5 công thức MathML, sơ đồ, bảng tính, OpenAPI và BPMN.
- Tìm kiếm tiếng Việt có/không dấu, điều hướng bàn phím, bố cục đáp ứng và tài nguyên cục bộ.

## Kết quả phân tích

| Chỉ tiêu phương án đầy đủ | Giả định cơ sở |
| --- | ---: |
| Đầu tư ban đầu | 2.200 triệu đồng |
| OPEX tăng thêm | 1.012,8 triệu đồng/năm |
| Quy kết giảm tổn thất cho giải pháp | 60% |
| Dòng tiền ròng ổn định | 706,8 triệu đồng/năm |
| NPV 3 năm tại 12% | −1.270,06 triệu đồng |
| NPV 5 năm tại 12% | −419,82 triệu đồng |
| Hoàn vốn đơn giản từ t0 | 51,95 tháng |

Dòng tiền tính đủ OPEX trong sáu tháng đầu và bắt đầu ghi nhận lợi ích từ tháng thứ bảy. Với NPV cơ sở âm, nhóm đề xuất thử nghiệm 5 container trước khi đánh giá mở rộng. Ngân sách thử nghiệm 198 triệu đồng được lập riêng để kiểm tra quy trình và chất lượng dữ liệu. Phương án mở rộng sử dụng báo giá, dữ liệu lợi ích và chi phí còn phải chi sau thử nghiệm.

## Chạy tại máy

Giải nén toàn bộ thư mục rồi mở `index.html`. Trang dùng HTML, CSS và JavaScript thuần; dữ liệu nhúng đi kèm nên hoạt động trực tiếp từ tệp, không cần API key, build framework hoặc dịch vụ máy chủ. Liên kết nguồn bên ngoài cần Internet.

Để phục vụ bằng HTTP:

```sh
python3 -m http.server 8000
```

Sau đó mở `http://localhost:8000`. Có thể thay Python bằng bất kỳ máy chủ tệp tĩnh nào.

## Cấu trúc

| Tệp hoặc thư mục | Vai trò |
| --- | --- |
| `index.html` | Trang mở từ QR: sáu nội dung phụ lục, báo cáo PDF và liên kết xem thêm |
| `overview.html` | Trang tổng quan và các mô hình tương tác |
| `research.html` | Toàn văn báo cáo V4, trích dẫn và mục lục |
| `assets/model.js` | Hàm tính tài chính và truy vết đồ thị lô hàng |
| `assets/app.js` | Giao diện mô hình tài chính và truy xuất |
| `assets/navigation.js` | Tìm kiếm, menu, nhánh chuỗi lạnh và trạng thái giao diện |
| `assets/data.js`, `assets/trace-data.js` | Tập dữ liệu tối thiểu dùng khi tải trang |
| `assets/search-index.js` | Chỉ mục tìm kiếm cục bộ cho tổng quan và toàn văn |
| `assets/style.css` | Hệ thống màu, kiểu chữ, bố cục và responsive |
| `assets/research` | Hình báo cáo WebP không mất dữ liệu |
| `technical` | PDF, PPTX, XLSX, dữ liệu đầy đủ và tài liệu thiết kế |
| `tests` | Kiểm tra số học, sự kiện giao diện và cấu trúc tĩnh |
| `DESIGN.md` | Tham khảo template, quyết định UX/UI và phạm vi đánh giá |

Website thực hiện tính toán và truy xuất bằng JavaScript với bộ dữ liệu kèm theo. Backend nghiệp vụ, kết nối Odoo/Cargoo và thiết bị được mô tả trong đặc tả OpenAPI `/v1` và BPMN. Các tệp kỹ thuật có `v3` trong tên giữ phiên bản hợp đồng/schema; phiên bản bộ hồ sơ là V4.

## Kiểm tra

Với Node.js:

```sh
node tests/model.test.cjs
node tests/ui-events.test.cjs
node tests/navigation.test.cjs
node tests/static.test.cjs
```

Bốn bộ kiểm tra bao quát phép tính với dữ liệu nguồn, sự kiện giao diện bằng DOM mô phỏng, điều hướng và liên kết nội bộ. Kiểm tra tĩnh đối chiếu ID, công thức, chú thích và chín cặp màu chữ/nền.

Trang kiểm tra [`tests/responsive-preview.html`](tests/responsive-preview.html) hiển thị website trong iframe 360/768/1280 CSS px, có lựa chọn danh mục phụ lục/trang tổng quan/báo cáo và số đo viewport/scrollWidth. Trang hoạt động qua HTTP hoặc GitHub Pages.

Các kiểm tra trình duyệt trước khi đổi trang mở từ QR gồm bố cục ở 360/768/1280 CSS px, menu di động, tìm kiếm không dấu, ba kịch bản tài chính, bốn nhánh chuỗi lạnh và mở báo cáo PDF. Bảng rộng cuộn trong vùng riêng và hỗ trợ phím mũi tên. Kiểm thử này sử dụng trình duyệt và iframe theo chiều rộng; đánh giá trên thiết bị cảm ứng thực và kiểm toán WCAG nằm ngoài phạm vi lần kiểm tra.

## Triển khai GitHub Pages

Đưa các tệp này vào gốc nhánh `main`; giữ `.nojekyll`. Trong **Settings → Pages**, dùng **Deploy from a branch → main → /(root)**. QR trỏ tới URL website phía trên và mở trực tiếp danh mục phụ lục. `overview.html` là trang giới thiệu và mô hình; `research.html` là toàn văn báo cáo. QR không cần đổi khi cập nhật nội dung tại cùng địa chỉ.

Chỉ công khai mã nguồn website cùng tài liệu trong `technical`. Bảng đóng góp, MSSV, chữ ký và toàn bộ ZIP bài nộp riêng không nằm trong phạm vi công khai.

## Thiết kế và quyền sử dụng

Tham khảo cấu trúc của [Logis — BootstrapMade](https://bootstrapmade.com/logis-bootstrap-logistics-website-template/) và [Logistics — Colorlib](https://colorlib.com/wp/template/logistics/). Mã giao diện và minh họa tuyến trong dự án được viết riêng; không sao chép mã thương mại, ảnh demo hoặc tài nguyên trả phí của các template. Các nguồn nghiên cứu giữ quyền của tác giả gốc và được dẫn trong báo cáo. Kho mã chưa kèm giấy phép mở; việc đặt công khai không tự cấp quyền tái phân phối toàn bộ tài liệu bên thứ ba.
