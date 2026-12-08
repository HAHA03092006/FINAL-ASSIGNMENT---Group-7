## 6.7. PHƯƠNG ÁN THỬ NGHIỆM CÓ GIỚI HẠN NGÂN SÁCH

Nhóm đề xuất thử nghiệm 12 tuần trên 5 container lạnh, tương đương 100 tấn hàng, với trần ngân sách đề nghị 198 triệu đồng. Mục tiêu là kiểm tra khả năng ghi nhận lô, nối dữ liệu và xử lý sự cố trong một hành trình xuất khẩu. Kết quả thử nghiệm làm cơ sở đánh giá bước triển khai tiếp theo. Tác động đến tỷ lệ hao hụt từ 1,2% xuống 0,7% cần được theo dõi trên số lô lớn hơn và thời gian dài hơn. Đơn giá do nhóm giả định để lập kế hoạch; ngân sách đề nghị cần được xác nhận bằng báo giá và phê duyệt trước khi thực hiện.

### Phạm vi và cách tổ chức

Thử nghiệm giới hạn ở một kho, một SKU tôm đông lạnh, một tuyến Việt Nam–Hoa Kỳ và một đối tác 3PL. Nhóm chọn các chức năng cần kiểm chứng trước: mã lô và FEFO, liên kết lô nguyên liệu–thành phẩm, đơn hàng và bộ chứng từ, nhật ký nhiệt độ, xử lý cảnh báo, trạng thái QA và xuất danh sách thu hồi. Gói theo dõi gồm một cảm biến truyền dữ liệu và hai thiết bị lưu nhiệt độ độc lập cho mỗi container. Thiết bị phải có hồ sơ hiệu chuẩn phù hợp và được xác nhận khả năng lưu ít nhất 45 ngày theo cấu hình chọn. Khi mất kết nối ngoài biển, hệ thống ghi nhận độ trễ dữ liệu và nạp bù khi có mạng.

Hệ thống dùng môi trường Odoo giới hạn cùng giao diện nhập/xuất CSV và các kết nối API tối thiểu. Tích hợp toàn bộ Cargoo, triển khai WES, cổng khách hàng hoàn chỉnh và báo cáo Power BI cấp doanh nghiệp nằm ngoài phạm vi thử nghiệm; các hạng mục này được xem xét trong bước thẩm định đầu tư toàn diện.

### Ngân sách thử nghiệm

Đơn vị: triệu đồng. Các mức là dự toán chi tiền tăng thêm trọn gói theo giả định; khi lấy báo giá phải xác nhận phần thuế, phí và chi phí thiết bị nằm trong tổng đề nghị.

| Hạng mục | Cơ sở tính | Dự toán cơ sở |
|---|---:|---:|
| Khảo sát quy trình và chuẩn hóa dữ liệu | 1 gói × 10 | 10,00 |
| Cấu hình kho, mã lô, FEFO và đơn hàng tối thiểu | 1 gói × 35 | 35,00 |
| Trao đổi dữ liệu CSV/API và nhật ký cảnh báo | 1 gói × 20 | 20,00 |
| SOP, hướng dẫn sử dụng và kiểm thử cùng người dùng | 1 gói × 15 | 15,00 |
| Bộ quét mã, in nhãn và vật tư cho một kho | 1 bộ × 10 | 10,00 |
| Thuê phần mềm, hạ tầng và sao lưu | 3 tháng × 5 | 15,00 |
| Hỗ trợ kỹ thuật trong thời gian thử nghiệm | 3 tháng × 10 | 30,00 |
| Gói cảm biến truyền dữ liệu theo chuyến | 5 container × 4 | 20,00 |
| Thiết bị lưu nhiệt độ độc lập | 10 thiết bị × 0,5 | 5,00 |
| Công QA và đối soát bổ sung | 20 ngày công × 1 | 20,00 |
| **Tổng trước dự phòng** | | **180,00** |
| Dự phòng | 10% × 180 | 18,00 |
| **Tổng ngân sách đề nghị** | | **198,00** |

Chi phí thiết lập một lần là 90 triệu đồng. Dịch vụ và hỗ trợ ba tháng là 45 triệu đồng, thiết bị theo lô là 25 triệu đồng và công đối soát bổ sung là 20 triệu đồng. Ngân sách chưa tính giá trị hàng hóa và chi phí xuất khẩu thường xuyên của 5 container vì các lô này thuộc kế hoạch kinh doanh sẵn có. Chi phí nhân sự chỉ ghi nhận phần tăng thêm có thể chứng minh. Trường hợp thực hiện hoàn toàn trong giờ làm hiện có, khoản chi tăng thêm bằng 0; thời gian sử dụng được ghi trong nhật ký nhân sự.

Dự toán thiết bị thử nghiệm là 5 triệu đồng/container (4 triệu cho cảm biến truyền dữ liệu và 1 triệu cho hai thiết bị lưu độc lập), tách khỏi giả định gói vận hành dài hạn 2,5 triệu đồng/chuyến của mô hình toàn diện. Cả hai mức đều là đơn giá dự toán. Khi khảo sát nhà cung cấp phải đối chiếu cùng phạm vi thiết bị, kết nối, API, hiệu chuẩn và thu hồi, rồi cập nhật chi phí toàn diện nếu mức 2,5 triệu đồng không được xác nhận. Mô hình không giả định sẵn mức chiết khấu theo quy mô.

Phân tích ngân sách sử dụng đơn giá thấp–cơ sở–cao cho từng hạng mục. Tổng cộng sau dự phòng tương ứng 156,2–198,0–251,9 triệu đồng. Đây là khoảng để khảo sát báo giá, không phải khoảng tin cậy thống kê. Mức 198 triệu đồng là trần đề nghị tại quy mô cơ sở. Nếu báo giá vượt trần, doanh nghiệp phải giảm phạm vi hoặc phê duyệt ngân sách mới trước khi cam kết chi; dự phòng không phải khoản lợi ích.

### Tiến độ và điều kiện chuyển bước

| Thời gian | Việc thực hiện | Điều kiện hoàn thành |
|---|---|---|
| Tuần 1–2 | Chốt phạm vi, danh mục dữ liệu, SOP và báo giá | Xác định người chịu trách nhiệm. Tổng giá trọn gói không vượt trần được duyệt. Có kế hoạch truy cập, sao lưu và chia sẻ dữ liệu với 3PL. |
| Tuần 3–4 | Cấu hình, nhập dữ liệu và diễn tập lỗi | Kiểm thử các tình huống trọng yếu: mất mạng, nạp bù, trùng sự kiện, phân quyền QA, truy ngược và thu hồi. Lỗi chặn truy xuất hoặc làm sai quyết định QA phải được đóng trước khi đưa lô thật vào thử nghiệm. |
| Tuần 5 | Gắn thiết bị và đưa 5 container đi | Chốt cả 5 lần khởi hành chậm nhất ngày 32 của kế hoạch. Có kiểm tra mã thiết bị, hiệu chuẩn, đồng bộ giờ và mã lô. |
| Tuần 6–11 | Theo dõi vận chuyển và nhận hàng | Giả định thời gian từ khởi hành đến xác nhận nhận hàng không quá 45 ngày, để lô cuối về chậm nhất ngày 77. Nếu lịch vận chuyển không đáp ứng, phải điều chỉnh thời gian và kinh phí trước khi xuất lô. |
| Tuần 12 | Đối soát, diễn tập thu hồi và kết luận | Hoàn tất biên bản kiểm thử, bảng chi phí thực tế và đề xuất dừng, sửa rồi thử lại, hoặc nghiên cứu bước tiếp theo. |

Ba nhóm điều kiện đánh giá được xác định trước khi thử nghiệm. Về dữ liệu, 5/5 lô phải nối được từ nguyên liệu đến bên nhận; mọi trường bắt buộc phục vụ truy xuất phải có giá trị hợp lệ; cân bằng khối lượng phải khép kín sau khi ghi nhận thành phẩm, phụ phẩm và hao hụt. Về vận hành, hệ thống phải phục hồi được dữ liệu sau mất mạng, không nhân đôi sự kiện, và chặn giải phóng lô khi chưa có quyền QA. Diễn tập thu hồi cần xuất được phạm vi lô và danh sách bên nhận trong 120 phút theo mục tiêu thiết kế. Về kinh phí, tổng chi cam kết và đã trả phải nằm trong trần được duyệt. Các tiêu chí trên thuộc kế hoạch nghiệm thu; kết quả thực hiện được ghi cùng bằng chứng trong biên bản chạy thử.

Nếu các kiểm thử vận hành đạt, nhóm đề nghị tiếp tục thu thập dữ liệu nền và yêu cầu báo giá để xây dựng phương án triển khai từng phần. Khoản đầu tư 2.200 triệu đồng cần được thẩm định và phê duyệt riêng. Quyết định đầu tư tiếp theo cần một dòng tiền mới với chi phí còn phải chi, chi phí vận hành thực tế, lợi ích có căn cứ và phạm vi triển khai rõ ràng. Phần tài sản hoặc cấu hình có thể dùng lại chỉ được khấu trừ khi xác nhận được giá trị sử dụng; không cộng nguyên ngân sách thử nghiệm vào mô hình toàn diện rồi đồng thời tính lại các khoản đã thực hiện.

Trong phân tích giữ nguyên quy mô và chi phí vận hành toàn diện, giá trị hiện tại của dòng tiền ba năm chỉ hỗ trợ khoản đầu tư ban đầu khoảng 929,94 triệu đồng. Con số này là ngưỡng nhạy cảm của mô hình gốc, không phải báo giá cho hệ thống rút gọn. Phương án toàn diện cơ sở có NPV ba năm −1.270,06 triệu đồng và NPV năm năm −419,82 triệu đồng.
