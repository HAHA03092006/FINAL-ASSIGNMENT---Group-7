# MSF — Chuỗi lạnh kết nối

**Final Assignment E-logistics · Nhóm 7 · V4 · 08/12/2026**

Phụ lục học thuật cho đề tài thiết kế E-logistics tích hợp của doanh nghiệp chế biến tôm IQF xuất khẩu từ Việt Nam sang Hoa Kỳ. Mekong Shrimp Foods (MSF) là doanh nghiệp giả định; dữ liệu SIM, giá và mức cải thiện là giả định nghiên cứu. Đây là nguyên mẫu website và mô hình phân tích, chưa phải hệ thống vận hành doanh nghiệp.

**Website:** https://haha03092006.github.io/FINAL-ASSIGNMENT---Group-7/

## Có gì trong dự án?

- Mô hình tài chính: so sánh ba kịch bản, điều chỉnh hệ số quy kết giảm tổn thất, xem NPV và dòng tiền.
- Truy xuất lô: đi từ SIM-UP-A hoặc SIM-UP-B qua mẻ chung, hai lô thành phẩm và hai khách nhận.
- Chuỗi lạnh: bốn tình huống minh họa để phân biệt cảnh báo, đánh giá chất lượng, thiếu dữ liệu và ngoại tuyến dự kiến.
- Thử nghiệm có giới hạn: 12 tuần, 5 container, 100 tấn; ngân sách đề xuất 198 triệu đồng gồm 10% dự phòng.
- Báo cáo toàn văn, 36 chú thích nguồn, 5 công thức MathML, sơ đồ, bảng tính, OpenAPI và BPMN.
- Tìm kiếm tiếng Việt có/không dấu, điều hướng bàn phím, bố cục đáp ứng và tài nguyên cục bộ.

## Kết quả cần hiểu đúng

| Chỉ tiêu phương án đầy đủ | Giả định cơ sở |
| --- | ---: |
| Đầu tư ban đầu | 2.200 triệu đồng |
| OPEX tăng thêm | 1.012,8 triệu đồng/năm |
| Quy kết giảm tổn thất cho giải pháp | 60% |
| Dòng tiền ròng ổn định | 706,8 triệu đồng/năm |
| NPV 3 năm tại 12% | −1.270,06 triệu đồng |
| NPV 5 năm tại 12% | −419,82 triệu đồng |
| Hoàn vốn đơn giản từ t0 | 51,95 tháng |

Tháng 1–6 chưa ghi nhận lợi ích nhưng vẫn trả OPEX. Kết luận cơ sở là **chưa phê duyệt mở rộng toàn bộ**. Chi phí thử nghiệm 198 triệu đồng được đánh giá riêng; không dùng kết quả giả lập từ 5 lô để chứng minh ROI hoặc giảm tổn thất cả năm. Nếu triển khai tiếp, cần đối chiếu phần có thể tái sử dụng và chi phí còn lại để tránh tính trùng.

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
| `index.html` | Trang tổng quan và các mô hình tương tác |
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

API `/v1` mô tả một hợp đồng thiết kế. Không có backend thực thi hoặc kết nối trực tiếp Odoo, Cargoo hay thiết bị trong website. Các tệp kỹ thuật có `v3` trong tên được giữ nguyên khi hợp đồng và schema chưa thay đổi; phiên bản bộ hồ sơ là V4.

## Kiểm tra

Với Node.js:

```sh
node tests/model.test.cjs
node tests/ui-events.test.cjs
node tests/navigation.test.cjs
node tests/static.test.cjs
```

Kiểm tra mô hình đối chiếu với dữ liệu nguồn đầy đủ; kiểm tra giao diện dùng DOM mô phỏng để xác nhận sự kiện, tìm kiếm, menu và phân nhánh. Kiểm tra tĩnh rà liên kết, ID, công thức, chú thích và chín cặp màu chữ/nền. Các kiểm tra này không tự chứng minh tuân thủ toàn bộ WCAG hoặc thay việc mở trang trên trình duyệt thật.

Trang phát triển [`tests/responsive-preview.html`](tests/responsive-preview.html) đặt website thật trong iframe cố định 360/768/1280 px, cho phép chuyển giữa tổng quan và báo cáo, đồng thời hiển thị viewport và scrollWidth để kiểm tra cuộn ngang. Mở cùng website qua HTTP hoặc GitHub Pages. Đây là kiểm tra viewport bằng trình duyệt, chưa thay cho thử trên thiết bị cảm ứng thật.

Đối chiếu trên trình duyệt: mở ở 360 px, 768 px và 1440 px; thử Tab/Shift+Tab/Enter/Esc, menu di động, tra cứu không dấu, ba kịch bản, bốn nhánh chuỗi lạnh và tải tài liệu. Xác nhận không cuộn ngang toàn trang; bảng lớn được phép cuộn trong khung riêng. Trạng thái kiểm tra thực tế cần ghi theo lần chạy, không suy từ mã nguồn.

## Triển khai GitHub Pages

Đưa các tệp này vào gốc nhánh `main`; giữ `.nojekyll`. Trong **Settings → Pages**, dùng **Deploy from a branch → main → /(root)**. QR trỏ tới URL website phía trên và không cần đổi khi cập nhật nội dung cùng địa chỉ.

Chỉ công khai mã nguồn website cùng tài liệu trong `technical`. Bảng đóng góp, MSSV, chữ ký và toàn bộ ZIP bài nộp riêng không nằm trong phạm vi công khai.

## Thiết kế và quyền sử dụng

Tham khảo cấu trúc của [Logis — BootstrapMade](https://bootstrapmade.com/logis-bootstrap-logistics-website-template/) và [Logistics — Colorlib](https://colorlib.com/wp/template/logistics/). Mã giao diện và minh họa tuyến trong dự án được viết riêng; không sao chép mã thương mại, ảnh demo hoặc tài nguyên trả phí của các template. Các nguồn nghiên cứu giữ quyền của tác giả gốc và được dẫn trong báo cáo. Kho mã chưa kèm giấy phép mở; việc đặt công khai không tự cấp quyền tái phân phối toàn bộ tài liệu bên thứ ba.

Khi dùng dự án trong CV, có thể mô tả phần công việc thực tế đã thực hiện, quyết định thiết kế và các phép kiểm tra đã chạy. Không mô tả nguyên mẫu này là hệ thống đã triển khai tại doanh nghiệp hoặc bằng chứng về hiệu quả vận hành thực tế.
