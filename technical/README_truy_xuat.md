# DỮ LIỆU TRUY XUẤT V4 — MSF

**DEMO_ONLY / EXAMPLE.** Bộ dữ liệu phục vụ kiểm tra thiết kế và diễn tập trong FINAL ASSIGNMENT. Không có lô hàng thật, danh tính cá nhân, chứng từ đã ký, số xác nhận nộp thật hoặc thông tin đăng nhập. Đây **không phải biểu mẫu được FDA chứng nhận** và không thay thế hồ sơ tuân thủ đầy đủ cho một giao dịch thực.

## Tệp và cách dùng

| Tệp | Nội dung |
|---|---|
| `Du_lieu_truy_xuat_V4.xlsx` | 5 trang tính có dữ liệu dạng bảng để lọc/sắp xếp và công thức kiểm tra |
| `trace_events.csv` | 24 dòng sự kiện, thuộc 12 `event_id` riêng biệt |
| `lot_genealogy.csv` | 6 cạnh đầu vào–mẻ–đầu ra, gồm phụ phẩm và hao hụt |
| `document_registry.csv` | 21 bản ghi danh mục loại chứng từ, không phải 21 chứng từ thật |

CSV dùng UTF-8 có BOM, dấu phẩy phân cột và dấu ngoặc kép bao trường. Mỗi timestamp là ISO 8601 UTC có hậu tố `Z`. Trong Excel, các cột thời gian là giá trị ngày/giờ có thể sắp xếp; hậu tố `Z` thể hiện quy ước toàn bộ thời gian đã đưa về UTC, không tự động chuyển theo múi giờ máy.

Mở trang **Checks_KPI** để xem cân bằng, tính đầy đủ và kết quả diễn tập. Mở **Recall**, thay ô **C7** giữa `SIM-UP-A` và `SIM-UP-B` để kiểm tra khoanh vùng. Các bảng **Events**, **Genealogy**, **Documents** là dữ liệu nền có bộ lọc. Những dòng/cột kiểm tra phía phải Events là công thức, không nằm trong CSV nguồn.

## Kịch bản và cơ sở khối lượng

Hai lô nguồn đã được đóng gói ban đầu tại hai nhà cung cấp mô phỏng ngày **02/02/2027**:

| Lô / mã TLC | Khối lượng | Nơi gán TLC nguồn |
|---|---:|---|
| `SIM-UP-A` | 12.000 kg | `SIM-VN-PACK-A` |
| `SIM-UP-B` | 13.000 kg | `SIM-VN-PACK-B` |

MSF nhận cả hai lô ngày 02/02/2027, sau đó trộn và chế biến trong **SIM-BATCH-001**. Kết quả:

**25.000 kg đầu vào = 12.000 kg SIM-FG-001 + 8.000 kg SIM-FG-002 + 4.500 kg phụ phẩm + 500 kg hao hụt.**

Tất cả dùng cùng cơ sở **khối lượng tôm net không gồm glaze và bao bì**. Yield thành phẩm = 20.000/25.000 = **80%**, là giả định minh họa. Không cộng glaze vào đầu ra hoặc thay sang khối lượng carton gross để tính yield. Phụ phẩm và hao hụt có ID nội bộ riêng; chúng không được gán giả thành TLC thực phẩm.

Mã lô nội bộ và TLC trong ví dụ trùng nhau nhưng **có cột mapping tách biệt**. TLC nguồn `SIM-UP-A/B` được giữ khi vận chuyển và nhận nguyên liệu. Sau transformation, MSF gán TLC thành phẩm `SIM-FG-001/002`, với TLC source location là `SIM-VN-MSF`. `SIM-BATCH-001` là mã mẻ, không được dùng thay cho mọi TLC của các đầu ra.

## Hành trình và phân phối

- **05/02/2027:** xuất **SIM-SHIP-001**, container **CONT001**, tổng 20.000 kg = **2.000 carton × 10 kg net**.
- **02/03/2027:** kho `SIM-US-3PL` nhận FG-001 12.000 kg và FG-002 8.000 kg.
- **05/03/2027:** phân phối và ghi nhận POD cấp lô:

| Khách hàng mô phỏng | FG-001 | FG-002 | Tổng |
|---|---:|---:|---:|
| `SIM-US-CUSTOMER-A` | 10.000 kg | 5.000 kg | **15.000 kg** |
| `SIM-US-CUSTOMER-B` | 2.000 kg | 3.000 kg | **5.000 kg** |
| **Tổng** | **12.000 kg** | **8.000 kg** | **20.000 kg** |

Các sự kiện shipping, receiving, distribution và customer receipt mô tả nhiều lần ghi nhận **cùng lượng hàng**. Không cộng toàn bộ `quantity_kg` của nhật ký rồi gọi là tổng sản lượng. Phải lọc đúng loại sự kiện và chặng khi tính KPI.

**CONT001 là mã container mô phỏng để đối chiếu ID/barcode trong bài, không phải mã container ISO/BIC hợp lệ đã được xác minh.** Khi triển khai thật phải kiểm tra cấu trúc mã, chủ sở hữu, check digit và đối chiếu biển container/seal với chứng từ. Ví dụ API và các bảng dùng cùng mã CONT001.

## Ý nghĩa khóa và các trường chính

| Trường | Ý nghĩa |
|---|---|
| `event_line_id` | Khóa duy nhất của một dòng; dùng idempotency/khử trùng ở mức dòng |
| `event_id` | Khóa một sự kiện nghiệp vụ; transformation có 6 dòng nhưng chỉ 1 event |
| `event_type` | Loại sự kiện như INITIAL_PACKING, RECEIVING, TRANSFORMATION, SHIPPING |
| `flow_role` | INPUT, OUTPUT, BYPRODUCT, LOSS, SHIP hoặc RECEIPT |
| `event_time_utc` | Thời điểm nghiệp vụ xảy ra, theo UTC |
| `received_at_utc` | Thời điểm hệ thống nhận bản ghi; không được đứng trước event time |
| `lot_id` / `tlc` | Hai trường riêng dù mã trong ví dụ trùng nhau |
| `tlc_source_location_id` | Nơi gán TLC; không tự đổi theo vị trí hàng hiện tại |
| `quantity_kg` | Khối lượng theo cùng cơ sở; đơn vị kg |
| `location_id` | Nơi ghi nhận sự kiện |
| `source_location_id` / `destination_location_id` | Điểm nguồn và điểm đích của dòng vận chuyển/nhận |
| `transformation_id` | Mã mẻ nối các đầu vào và đầu ra |
| `shipment_id` / `container_id` | Khóa lô vận chuyển và container; có thể trống với sự kiện không thuộc vận tải xuất khẩu |
| `reference_doc_id` | Khớp duy nhất với một dòng trong document registry |
| `status` | Luôn DEMO_ONLY hoặc EXAMPLE; không thể hiện cơ quan quản lý đã chấp thuận |

Trong vận hành thật cần bổ sung danh mục location có địa chỉ, danh mục sản phẩm và đơn vị, các KDE áp dụng theo từng CTE, dữ liệu nguồn nuôi/thu hoạch thích hợp, phiên bản, quyền truy cập, lưu giữ và quy trình cung cấp dữ liệu. Mẫu này tập trung vào quan hệ, cân bằng và khả năng kiểm tra logic; không khẳng định mọi trường pháp lý đều đã có trong ba CSV.

## COA phải phân biệt đúng loại

- **COA_ANALYSIS:** Certificate of Analysis — loại hồ sơ phân tích/chất lượng. Bản ghi mẫu không chứa kết quả kiểm nghiệm thật hay chữ ký phòng thử nghiệm.
- **COA_ADMISSIBILITY_NOAA:** Certification of Admissibility — loại hồ sơ riêng trong kiểm tra nhập khẩu NOAA khi được yêu cầu theo tình huống áp dụng. Không được dùng COA_ANALYSIS thay thế, cũng không suy ra mọi lô đều cần cùng một loại hồ sơ.

Các loại FDA_PRIOR_NOTICE, DS2031_DECLARATION, BILL_OF_LADING và các hồ sơ khác trong registry chỉ là **EXAMPLE về phân loại và liên kết**, không phải tờ khai đã nộp hay giấy phép nhập khẩu. Cột `is_actual_document` là `false` cho toàn bộ 21 bản ghi. Không bịa chữ ký, con dấu, mã xác nhận hoặc hash của một tệp chứng từ không tồn tại. Mẫu DS2031 được chuẩn bị ngày **04/02/2027**, trước shipment ngày 05/02/2027.

Registry có **SIM-DOC-TEMP-001**, loại **TEMPERATURE_LOG**, liên kết shipment **SIM-SHIP-001**. Có thể đối chiếu shipment này với `telemetry_event_sample.json`; mẫu telemetry không chứa trường tham chiếu trực tiếp tới tệp registry. Bản ghi là bằng chứng **mô phỏng** về mẫu đo nhiệt độ khí −17,2°C ngày 01/03/2027 00:15Z, không phải chứng thư hiệu chuẩn hoặc dữ liệu cảm biến thật. Nhật ký 24 dòng trong CSV tập trung sự kiện hàng hóa; event nhiệt độ của API là một ví dụ riêng, không cộng thêm vào sản lượng hay số sự kiện hàng hóa của bảng.

**SIM-CAL-2027-001**, loại **CALIBRATION_RECORD**, liên kết cảm biến **SIM-SENSOR-TIVE-001**, khớp `calibration_id` của API. Ngày tạo 20/01/2027 và valid-until 31/12/2027 đều là dữ liệu EXAMPLE để kiểm tra liên kết; không chứng minh cảm biến thật đã được hiệu chuẩn. Entity của các POD dùng thống nhất **SIM-US-CUSTOMER-A/B**, cùng mã location khách hàng trong nhật ký.

## Mock recall và kết quả kỳ vọng

Khi điều tra **SIM-UP-A**, cả hai lô thành phẩm phải thuộc phạm vi vì hai đầu vào đã trộn chung và không có bằng chứng tách phần nguyên liệu theo đầu ra. Điều tra **SIM-UP-B** cho cùng phạm vi.

| Kết quả cần truy ra | Kỳ vọng |
|---|---:|
| Mẻ liên quan | SIM-BATCH-001 |
| FG-001 liên quan | 12.000 kg |
| FG-002 liên quan | 8.000 kg |
| Shipment/container liên quan | SIM-SHIP-001 / CONT001 |
| Khách A cần liên hệ | 15.000 kg |
| Khách B cần liên hệ | 5.000 kg |
| Tồn 3PL theo nhật ký sau phân phối | 0 kg |
| Tổng phạm vi cần liên hệ/xác minh | 20.000 kg |

Không lấy tỷ trọng 12/25 của UP-A rồi chỉ recall 9.600 kg thành phẩm; không thể xác định phần đã trộn nằm ở carton nào. Bảng xác định **phạm vi cần liên hệ và xác minh**, không chứng minh 20.000 kg đã được thu hồi. Danh sách thông báo diễn tập gồm importer, 3PL và cả hai khách hàng.

Thời gian diễn tập giả định: bắt đầu 06/03/2027 09:00Z, kết thúc 10:15Z, tương đương **75 phút**. Đây là dữ liệu giả lập để kiểm tra công thức so với mục tiêu ≤120 phút, không phải thành tích đã đo.

## Kiểm tra và KPI có công thức

1. Cân bằng mẻ: input − thành phẩm − phụ phẩm − hao hụt = **0 kg**.
2. Xuất MSF − nhận 3PL = **0 kg**; phân phối − POD = **0 kg**.
3. Khóa dòng duy nhất: **24 dòng**, **12 sự kiện**; số dòng trùng bằng 0.
4. Mỗi reference_doc_id khớp đúng một registry record; số tham chiếu lỗi bằng 0.
5. TLC và nơi gán TLC khớp mapping nguồn/thành phẩm; byproduct/loss là N/A.
6. Độ đầy đủ các trường đã định nghĩa trong mẫu = **100%**; không diễn giải thành 100% tuân thủ FDA.
7. Độ trễ ingest = received_at − event_time. Độ trễ tối đa **8 phút**. Đây là event ledger, không phải KPI độ phủ IoT ngoài biển.
8. Khối lượng xuất / 10 kg net mỗi carton = **2.000 carton**, khớp kiểm soát độc lập.

Các phép kiểm có khả năng phát hiện lỗi: thay reference_doc_id bằng mã không tồn tại làm số lỗi tăng; giảm thành phẩm 100 kg làm cân bằng lệch 100 kg; đổi lô nguồn giữa UP-A và UP-B vẫn khoanh đủ hai đầu ra và hai khách hàng. Khôi phục bộ dữ liệu gốc sau mỗi lần thử.
