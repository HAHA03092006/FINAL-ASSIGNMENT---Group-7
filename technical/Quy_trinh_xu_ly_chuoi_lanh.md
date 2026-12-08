# SOP chuỗi lạnh và xử lý ngoại lệ

Quy trình quy định các trạng thái, ngưỡng cảnh báo và thẩm quyền xử lý của QA.

## 1. Phạm vi

Áp dụng cho tình huống giả định tôm IQF chưa nấu chín đi từ nhà máy Việt Nam tới kho 3PL Hoa Kỳ. Setpoint −20°C; sản phẩm yêu cầu ≤−18°C sau cấp đông. Đây là thông số thiết kế cần QA, khách hàng và carrier thẩm định theo sản phẩm và hợp đồng. Nhiệt độ không khí không thay nhiệt độ tâm sản phẩm hoặc đánh giá mối nguy.

## 2. Trước đóng hàng

QA xác nhận lô RELEASED, còn hạn sử dụng phù hợp tại ETA, hồ sơ kiểm nghiệm và điều kiện giao nhận. Logistics kiểm tra container, nguồn điện, PTI, seal và phương án xếp tải; không chặn đường gió. Vị trí cảm biến do temperature mapping xác định: Tive gần cửa theo khuyến nghị hãng để tăng khả năng kết nối; hai logger thụ động ở vị trí đại diện trong tải. Ghi sensor ID, hiệu chuẩn, vị trí lắp, ảnh và mã shipment. Không dùng reefer để bù một lô chưa hoàn tất cấp đông.

## 3. Ba thời gian phải tách biệt

| Hoạt động | Cấu hình/mục tiêu thiết kế |
|---|---|
| Lấy mẫu | 5 phút |
| Truyền định kỳ | 30 phút ở đường bộ/cảng; 6 giờ ở chặng biển, khi có kết nối |
| Rule engine | Xử lý trong 2 phút sau khi server nhận đủ dữ liệu cần thiết |
| Con người xác nhận | Trong 15 phút từ lúc cảnh báo tới hệ thống/người trực |

Thiết bị có thể truyền sớm khi ngưỡng alert được kích hoạt nếu cấu hình và dịch vụ hỗ trợ, nhưng vẫn phụ thuộc mạng. Không cam kết phát hiện và can thiệp trong 15 phút kể từ lúc nhiệt độ vật lý bắt đầu lệch, đặc biệt ngoài khơi. Lưu bản gốc; dùng observed_at để dựng lịch sử và received_at để đo độ trễ. Đổi cấu hình chặng cần lệnh được thiết bị xác nhận; nếu chưa xác nhận thì giữ trạng thái cấu hình chưa chắc chắn.

45 ngày × 24 giờ × 12 mẫu/giờ = 12.960 mẫu mỗi kênh. TempTale 16K tương ứng danh nghĩa khoảng 55,56 ngày ở chu kỳ 5 phút. Tive công bố tối đa 25.000 bản ghi; dung lượng và pin thực tế phải nghiệm thu trên cấu hình và thiết bị mua. Chỉ tiêu 45 ngày là cửa sổ thiết kế, không phải bảo đảm thời lượng pin từ nhà cung cấp.

## 4. Quy tắc xử lý

| Tình huống | Hành động hệ thống | Chủ trì |
|---|---|---|
| Không khí >−18°C trong 15 phút | Cảnh báo vàng, tạo incident và lưu đồ thị/ngữ cảnh | Logistics, QA |
| >−15°C trong 15 phút hoặc >−18°C trong 30 phút | QUALITY_REVIEW; chặn cấp phát tại MSF; gửi yêu cầu HOLD tới bên đang giữ hàng | QA, carrier/3PL |
| Mất nguồn lạnh, seal bất thường hoặc thiếu bằng chứng nhiệt khi nhận | Đưa lô liên quan vào rà soát; yêu cầu bổ sung chứng cứ và xác nhận giữ hàng | QA, logistics |
| Không có dữ liệu >60 phút ở chặng dự kiến online | DATA_GAP; kiểm tra pin, mạng, mapping; không điền giá trị giả | IT, logistics |
| Offline ngoài khơi đã dự kiến | Hiển thị thời điểm dữ liệu gần nhất; tiếp tục lưu cục bộ; đối chiếu reefer theo SOP carrier | Carrier, logistics |
| Dữ liệu gửi bù | Khử trùng, giữ thời điểm đo, đánh giá cả excursion quá khứ | IT, QA |

Quy tắc “15 phút liên tiếp” cần ít nhất bốn mẫu tại t0, t5, t10 và t15 trên cùng kênh, không có khoảng thiếu vượt dung sai đã thẩm định. Mẫu thiếu giữ UNKNOWN. Sai số cảm biến, defrost, vị trí đo và dữ liệu lõi đã thẩm định phải được đưa vào đánh giá; ngưỡng trên không phải giới hạn HACCP pháp định dùng chung.

## 5. Quyết định chất lượng và giao hàng

QA xem xét tổng thời gian–nhiệt độ, hiệu chuẩn, nhiệt độ sản phẩm, tình trạng rã đông, hồ sơ reefer, yêu cầu khách hàng và kiểm nghiệm khi cần. Quyết định HOLD/RELEASE/REWORK/REJECT phải có người phê duyệt, lý do, bằng chứng, thời điểm và phiên bản. Nhiệt độ trở lại bình thường không tự động giải phóng lô.

MSF có thể phát hành quyết định chất lượng nội bộ nhưng không tự xóa HOLD của FDA/CBP/NOAA. Bên giữ hàng và importer xác nhận lệnh giao theo thẩm quyền. Nếu đồng bộ lỗi, duy trì HOLD và đối soát thủ công có kiểm soát; không bỏ cổng kiểm soát để phục hồi dịch vụ.

## 6. Nguồn và kiểm chứng

- Tive, Tracker Configuration: https://support.tive.com/en-us/tracker-configurations
- Tive, Real-Time Trackers: https://support.tive.com/en-us/tive-real-time-trackers
- Tive, local storage: https://www.tive.com/blog/how-to-stop-load-chasing-what-real-time-shipment-visibility-looks-like-in-practice
- Sensitech, TempTale Ultra datasheet: https://www.sensitech.com/en/media/TTUltra_LS_1117_Web_tcm878-132470.pdf
- Codex CXS 92-1981: https://workspace.fao.org/sites/codex/Standards/CXS%2092-1981/CXS_092e.pdf

Tham chiếu nguồn ngày 08/12/2026. Các ngưỡng, SLA, vị trí cảm biến và quyền xử lý là thiết kế của nhóm để thẩm định khi pilot. Không có kết quả UAT hay chứng nhận chất lượng thực tế được ghi nhận trong SOP này.
