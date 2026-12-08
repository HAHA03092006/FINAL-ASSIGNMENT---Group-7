# PHỤ LỤC KỸ THUẬT V4

Mekong Shrimp Foods là doanh nghiệp giả định. Đây là thiết kế học thuật, dữ liệu mô phỏng và kế hoạch nghiệm thu, chưa phải hệ thống đã triển khai.

## Cấu hình thống nhất

Odoo 19 Enterprise Custom quản lý đơn hàng, khách hàng, tồn kho, lô và chứng từ. Cargoo phụ trách vận tải biển. FastAPI/PostgreSQL và adapter trao đổi dữ liệu. Mỗi container dự kiến có một Tive Solo 5G và hai TempTale Ultra 16K. Power BI đọc data mart. Các module tùy chỉnh, quyền API và tích hợp đối tác phải được báo giá, phát triển và nghiệm thu riêng.

## Nội dung

| Tệp | Cách sử dụng |
|---|---|
| architecture.svg/png | Sơ đồ tổng thể; SVG có thể chỉnh sửa |
| msf_export_process.bpmn | Quy trình xuất khẩu, mô hình không thực thi |
| bpmn_export.svg/png; bpmn_receiving.svg/png | Hai phần của quy trình xuất và nhận hàng |
| coldchain_incident.bpmn; bpmn_coldchain.svg/png/pdf | Quy trình xử lý ngoại lệ, QA HOLD và quyết định chất lượng |
| openapi_msf_v3.yaml | Tám endpoint dự kiến của MSF; không phải API của hãng hay cơ quan quản lý |
| telemetry_event_sample.json | Ví dụ dữ liệu Tive gửi bù; schema_version 1.0 khác phiên bản hồ sơ |
| transformation_sample.json | Hai đầu vào, hai đầu ra và cân bằng khối lượng |
| data_dictionary.csv | Từ điển trường tích hợp |
| trace_events.csv; lot_genealogy.csv; document_registry.csv | Nhật ký hàng hóa, quan hệ nguồn–đích và danh mục hồ sơ giả lập |
| uat_plan_v3.csv | 14 tình huống nghiệm thu; trạng thái NOT_RUN_DESIGN_ONLY |
| README_truy_xuat.md | Cách đọc dữ liệu và diễn tập thu hồi |
| SOP_chuoi_lanh_V3.md | Quy tắc cảnh báo và thẩm quyền xử lý |
| data/financial_model.json; data/carbon_model.json | Mô hình toàn diện giữ nguyên từ V3; tài chính V4 bổ sung ngân sách thử nghiệm |
| data/traceability.json | Dữ liệu dùng chung cho minh họa truy xuất trên website |

## Quy ước quan trọng

- Mã dùng chung trong ví dụ: SIM-SHIP-001, CONT001, SIM-SENSOR-TIVE-001, SIM-CAL-2027-001. CONT001 chỉ là mã minh họa, không phải số container ISO/BIC được xác minh.
- Ngày tháng trong dữ liệu năm 2027 là lịch giả lập. Không thể hiện giao dịch đã xảy ra, chứng từ đã nộp hay hiệu chuẩn đã hoàn thành.
- Tất cả quantity_kg theo cùng cơ sở tôm thuần, không bao bì, không nước mạ băng. Đầu vào 25.000 = thành phẩm 20.000 + phụ phẩm 4.500 + hao hụt 500 kg.
- Một mẻ trộn hai lô nguồn sinh hai lô thành phẩm. Recall từ một trong hai lô nguồn cần xác minh toàn bộ 20.000 kg thành phẩm liên quan; không chia theo tỷ trọng nguyên liệu. Đây là phạm vi cần liên hệ, không phải lượng hàng đã thu hồi.
- HTTP 202 là đã tiếp nhận bền vững. VALIDATED_SCHEMA là hợp lệ về dữ liệu. Hai trạng thái này không đồng nghĩa sản phẩm đạt chất lượng hoặc được phép giao hàng.
- QA RELEASE chỉ áp dụng quyền chất lượng; các HOLD pháp lý và thẩm quyền giao hàng của importer/3PL được kiểm tra độc lập.
- Kiểm tra tĩnh tệp và phép tính không thay UAT hoặc tích hợp với hệ thống thật. Không tuyên bố API đạt chuẩn EPCIS chỉ vì dùng một số khái niệm tương tự.

## Tài chính và quyết định

Phương án toàn diện dùng đầu tư 2.200 triệu VND, OPEX 1.012,8 triệu/năm, hệ số quy kết giảm tổn thất 60%, không có lợi ích trong 6 tháng đầu. NPV 3 năm âm 1.270,064 triệu; NPV 5 năm âm 419,823 triệu tại chiết khấu 12%. Kết luận là xem xét thí điểm trong phạm vi và ngân sách được phê duyệt riêng, rồi cập nhật dữ liệu trước quyết định mở rộng. Không coi kết quả kỹ thuật đạt là đủ điều kiện đầu tư toàn bộ.

Nguồn tính chính thức: mô hình Excel V4 và data/financial_model.json. Mọi giá, tỷ lệ tổn thất và lợi ích đều là giả định học thuật. Nguồn pháp lý và học thuật chi tiết nằm trong báo cáo V4.

## Thử nghiệm trước khi mở rộng

Ngân sách đề nghị 198 triệu đồng cho 12 tuần, 5 container (100 tấn), gồm 180 triệu dự toán và 18 triệu dự phòng. Đơn giá là giả định, cần xác nhận bằng báo giá. Mục tiêu là kiểm tra dữ liệu và quy trình; không ghi nhận mẫu 5 container là bằng chứng giảm tổn thất cả năm. Chi tiết ở `data/pilot_model.json` và mục 6.7 báo cáo.

V4 giữ nguyên hợp đồng OpenAPI và kế hoạch UAT kế thừa từ V3. Vì thế `openapi_msf_v3.yaml`, `uat_plan_v3.csv` và `SOP_chuoi_lanh_V3.md` giữ tên để truy vết phiên bản kỹ thuật. UAT vẫn là kế hoạch chưa thực hiện tại doanh nghiệp. Số phiên bản hồ sơ không làm thay đổi `schema_version` của dữ liệu.
