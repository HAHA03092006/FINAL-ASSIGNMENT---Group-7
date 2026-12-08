# PHỤ LỤC KỸ THUẬT – NHÓM 7

Các tệp này mô tả thiết kế đề xuất cho doanh nghiệp giả định Mekong Shrimp Foods. Chúng không phải hệ thống đã triển khai và không chứng minh kết quả vận hành thực tế.

| Tệp | Mục đích |
|---|---|
| openapi_msf.yaml | Hợp đồng API OpenAPI 3.0.3, gồm 8 đường dẫn nghiệp vụ do nhóm đề xuất |
| data_dictionary.csv | Từ điển 37 trường: kiểu dữ liệu, đơn vị, hệ thống giữ bản ghi chủ và quy tắc kiểm tra |
| telemetry_event_sample.json | Sự kiện nhiệt độ minh họa; dữ liệu được truyền bù sau khi mất kết nối |
| msf_export_process.bpmn | Mô hình BPMN 2.0 collaboration có thông tin bố cục DI, có thể mở trong công cụ đọc BPMN phù hợp |
| bpmn_process.svg / bpmn_process.pdf | Sơ đồ đầy đủ để phóng lớn hoặc in |
| bpmn_export.svg / bpmn_receiving.svg | Hai phần sơ đồ cho trình bày ở khổ A4; ký hiệu A nối thông điệp ASN |
| architecture.svg | Kiến trúc ba lớp bằng hình vector |
| carbon_model.json | Đầu vào, công thức và kết quả phép tính phát thải minh họa theo hoạt động |

Miền api.msf.example và identity.msf.example chỉ là miền minh họa được dành riêng, không có dịch vụ thật. Endpoint trong OpenAPI thuộc thiết kế MSF, không phải đường dẫn chính thức của Odoo, Cargoo, Tive, FDA, CBP hay NOAA. Khi triển khai, adapter phải dùng tài liệu và quyền truy cập do từng nhà cung cấp cấp cho doanh nghiệp.

Kiểm tra đã thực hiện: YAML đọc được, đủ 8 paths, các tham chiếu schema nội bộ tìm thấy; JSON mẫu khớp schema telemetry được soạn; các ID/tham chiếu và sequence flow của BPMN được kiểm tra, không có sequence flow vượt ranh giới pool; hình vector đã render và xem trực quan. Chưa chạy API thật, chưa nhập kiểm thử trong mọi BPMN editor và chưa nghiệm thu workflow engine.

Sự kiện mẫu dùng measurement_type=container_air và quality_flag=VALIDATED_SCHEMA. Hai giá trị này không xác nhận nhiệt độ tâm sản phẩm hoặc an toàn thực phẩm. Quyết định giữ/giải phóng lô phải do QA có thẩm quyền dựa trên hồ sơ và phép đo phù hợp. Các đầu vào carbon và số liệu vận hành/tài chính trong bài là giả định được nêu rõ, cần thay bằng dữ liệu đo và báo giá khi triển khai thực tế.

Lưu ý phiên bản web: một số bản vẽ SVG được trình bày dạng lược đồ; OpenAPI và BPMN gốc có trong repository. Bản PDF, Excel và ảnh gốc nằm trong gói mã nguồn của nhóm.
