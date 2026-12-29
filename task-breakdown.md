# task-breakdown.md — Từ spec LAB-4 đến issue

## 1. Nguyên tắc chia

**Khi nào dừng chia.** Dừng khi một người làm xong hạng mục trong tối đa 4 ngày và có thể kiểm tra độc lập. Con số cụ thể: mỗi hạng mục không quá **8 SWP (24 giờ)**. Vượt thì tách, không hạ điểm.

**Khi nào tạo sub-issue.** Khi một issue có từ hai phần giao riêng được và thường do người khác nhau làm: DB / API / giao diện / kiểm thử, hoặc nhiều luật độc lập. Chỉ có một phần thì để nguyên issue, không tạo sub-issue cho có.

**Thế nào là xong (áp dụng cho mọi hạng mục).**
1. Đạt mọi tiêu chí ghi trong issue.
2. Có test cho nhánh đúng và nhánh bị chặn; toàn bộ test cũ vẫn đạt.
3. Có người khác xem code. Hạng mục về giờ lái phải có thêm QA đối chiếu số tính tay.
4. Thay đổi DB chạy được trên dữ liệu mẫu hiện có.

**Epic → issue → sub-issue trên Project.**

| Cấp | Dùng để | Trường điền |
|---|---|---|
| Epic (label `epic`) | Một màn hình hoặc một nền tảng dùng chung, kéo dài qua nhiều sprint | Mục tiêu, danh sách issue con. Không điền SWP và giờ |
| Issue (label `issue`) | Một kết quả người dùng hoặc đội nhìn thấy được | Có sub-issue thì để trống SWP và giờ. Không có thì điền đủ |
| Sub-issue (label `sub-issue`) | Phần việc giao cho một người | Điền đủ SWP, giờ, trạng thái, Iteration, người làm giả định |

SWP và giờ chỉ nằm ở **hạng mục nhỏ nhất**, để tổng trên Project không bị cộng hai lần. Tổng của issue cha được ghi trong phần mô tả của nó.

Kết quả: 11 epic, 58 issue, 74 hạng mục có điểm, 348 SWP, 973 giờ.

| Sprint | Thời gian (mô phỏng) | Số hạng mục | SWP | Giờ |
|---|---|---|---|---|
| Sprint 1 | 2027-01-04 → 2027-01-15 | 15 | 60 | 155 |
| Sprint 2 | 2027-01-18 → 2027-01-29 | 12 | 57 | 160 |
| Sprint 3 | 2027-02-01 → 2027-02-12 | 15 | 69 | 207 |
| Sprint 4 | 2027-02-15 → 2027-02-26 | 14 | 70 | 199 |
| Sprint 5 | 2027-03-01 → 2027-03-12 | 12 | 60 | 172 |
| Sprint 6 | 2027-03-15 → 2027-03-26 | 6 | 32 | 80 |

## 2. Spec → issue

| Spec | Epic | Issue/sub-issue | Phần spec chưa thành issue và vì sao |
|---|---|---|---|
| SCR003 入荷検品 + FLOW-01 | #4 | #26, #27, #28, #29, #74, #75, #31 | Phần xử lý hàng treo của QA: spec chưa có màn hình. Phương án đã soạn ở #65, khách chọn xong mới tạo issue |
| SCR004 在庫照会・隔離 | #5 | #32, #33, #34, #35 | Truy vết xuôi/ngược và xuất CSV thu hồi: thuộc màn SC-W-27..30, chưa có thiết kế chi tiết |
| SCR007 引当・出荷 + FLOW-02 | #6 | #76, #77, #78, #37, #38, #79, #80, #40, #81, #82 | Kiểm tra theo định dạng mã riêng của khách: chưa có mẫu mã (A-19) |
| SCR008 アラート | #7 | #42, #43, #44, #45, #46 | Hồ sơ sự cố lệch nhiệt (SC-W-25): chưa có thiết kế chi tiết |
| SCR009 配車計画 | #8 | #47, #48, #49, #83, #84, #85, #86, #52 | App tài xế nhận tuyến: chưa có thiết kế chi tiết |
| SCR009 phần giờ lái + FLOW-03 + SC-W-42 | #9 | #53, #87, #88, #89, #90, #91, #92, #93, #94, #56, #57, #58, #59, #60 | Ghi sự cố bất khả kháng: mức P1, chưa có màn hình. Màn sửa bộ tham số: xem PREMISE § 3 |
| SCR010 納品期限マスタ | #3 | #23, #24, #72, #73 | Nhập hàng loạt bằng CSV: LAB-4 ghi rõ ngoài phạm vi |
| ADR-0001 kiến trúc một khối | – | – | Prototype đã theo kiến trúc này, không có việc phải làm |
| ADR-0002 + `permissions.md` | #1 | #15, #16, #18 | Đăng nhập SSO và xác thực nhiều lớp (D18): chờ thông tin hệ thống tài khoản của khách |
| ADR-0003 khóa dòng khi ghi | #6, #4 | #26, #76, #79 | – |
| ADR-0004 luật có phiên bản | #3, #9 | #22, #23, #53 | Lập và duyệt thay đổi ngưỡng nhiệt (SC-W-36), tham số giờ lái: chưa có thiết kế màn hình, bản đầu nạp sẵn phiên bản 1 |
| ADR-0005 log chỉ ghi thêm | #1 | #12, #13, #17 | Xuất gói bằng chứng và lưu trữ 3 năm: chưa có thiết kế chi tiết |
| ADR-0006 tự dựng tuyến | #8, #9 | #49, #52, #56 | – |
| ADR-0007 nhập CSV logger | #10 | #61, #95, #96, #63 | Biểu đồ nhiệt độ (SC-W-23): chưa có thiết kế chi tiết |
| ADR-0008 POD ngoại tuyến | #6 | #40 (chỉ bản tối thiểu trên web) | PWA và hàng đợi ngoại tuyến: chưa có thiết kế màn hình, chưa có câu trả lời về thiết bị |
| Duyệt chéo § 2.3 (D10) | #2 | #19, #70, #71, #21 | – |
| Index (D09) và chỉ tiêu hiệu năng | #1, #11 | #14, #69 | Diễn tập khôi phục dữ liệu: việc vận hành, làm khi có môi trường thật |
| IF-ERP-01, IF-MAIL-01 (`architecture.md`) | – | – | Kết nối ERP: chưa có mẫu file của khách, tạm dùng dữ liệu mẫu. Gửi email cảnh báo: chưa có thông tin máy chủ mail |
| D19 khách thứ 5 | – | – | Thuộc chuyển đổi dữ liệu, cần danh sách mã khách từ phía khách |

LAB-4 còn 44 màn hình chưa có trong prototype. SC-W-22, SC-W-37 và SC-W-42 đã có issue ở trên, phần còn lại **không chia ở đợt này** vì LAB-4 mới có tên màn hình, chưa có luồng và trạng thái. Chia lúc này chỉ ra các task mơ hồ.

### Danh sách đầy đủ

**#1 Nền tảng dữ liệu, audit và phân quyền**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #12 Chặn sửa/xóa log tồn kho và ràng buộc loại event | DB | D08, ADR-0005 | 4 | 10 | 1 |
| #13 Bảng audit_events và hàm ghi audit dùng chung | DB | D08, ADR-0005 | 4 | 10 | 1 |
| #14 Bổ sung index cho các truy vấn tồn, giao hàng, truy vết | DB | D09, NFR-PERF | 2 | 5 | 1 |
| #15 Bỏ quyền đi tắt của ADMIN trong kiểm tra vai trò ở API | BE | ADR-0002, permissions.md | 4 | 12 | 1 |
| #16 Ẩn nút ghi theo vai trò và dùng ngày nghiệp vụ JST | FE | D17 | 4 | 12 | 1 |
| #17 Job đối soát hằng ngày giữa tồn và tổng event | BE | ADR-0005 | 4 | 12 | 5 |
| #18 Giới hạn quyền đọc theo vai trò cho ảnh, chứng từ và giờ làm tài xế | DB | ADR-0002, permissions.md #7 | 4 | 10 | 5 |

**#2 Duyệt chéo dùng chung (maker-checker)**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #19 Bảng change_requests với ràng buộc người duyệt khác người đề nghị | DB | D10, PREMISE S-01 | 4 | 10 | 1 |
| #20 API lập, duyệt, từ chối, hủy yêu cầu | gồm sub-issue | D10, permissions.md |  |  |  |
| ↳ #70 API lập và hủy yêu cầu theo vai trò maker | BE | database-diagram § 2.3 | 4 | 12 | 1 |
| ↳ #71 Khung duyệt/từ chối dùng chung, chạy trong một transaction | BE | database-diagram § 2.3 | 6 | 18 | 1 |
| #21 Hộp thư chờ duyệt cho người có quyền duyệt | FE | SC-W-37, permissions.md | 6 | 18 | 2 |

**#3 Chính sách nhiệt và thời hạn giao có phiên bản**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #22 Bảng temperature_policies và đánh giá nhiệt theo phiên bản | BE | D01, BR-TEMP-01, ADR-0004 | 6 | 18 | 2 |
| #23 Chính sách giao theo phiên bản và ngày hiệu lực | DB | D02, BR-DELWIN-01 | 6 | 15 | 2 |
| #24 API đổi chính sách giao: lần đầu có hiệu lực ngay, lần sau phải duyệt | BE | SCR010, D15, A-03 | 6 | 18 | 2 |
| #25 Màn hình 納品期限マスタ (SCR010) | gồm sub-issue | SCR010, WF-SCR010 |  |  |  |
| ↳ #72 Ma trận khách × SKU: lọc, đếm ô chưa thiết lập, chế độ chỉ đọc | FE | SCR010 R2–R4 | 4 | 12 | 2 |
| ↳ #73 Hộp thoại đổi chính sách và khung lịch sử phiên bản | FE | SCR010 R5–R6 | 6 | 18 | 3 |

**#4 Kiểm nhập (SCR003 入荷検品)**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #26 Chuyển kiểm nhập vào RPC inspect_line | BE | ADR-0003, luồng 1 architecture.md | 6 | 18 | 2 |
| #27 Sửa lỗi hàng 常温 lệch nhiệt không nhận được | BE | D12, A-09 | 1 | 3 | 2 |
| #28 Số lượng từ chối, số lượng treo và mã lý do | BE | D05, A-17 | 4 | 12 | 3 |
| #29 Tự cách ly hàng 消費期限 đã hết hạn khi nhận | BE | A-20, BR-EXP-02 | 2 | 6 | 3 |
| #30 Ảnh kiểm nhập bắt buộc cho mọi dòng | gồm sub-issue | D05, A-16 |  |  |  |
| ↳ #74 Kho ảnh riêng tư, link tải lên có hạn, kiểm loại và cỡ file | BE | SCR003 § Security | 4 | 12 | 3 |
| ↳ #75 Chọn/chụp, xem trước và gỡ ảnh trên form | FE | SCR003, WF-SCR003 | 4 | 12 | 3 |
| #31 Form kiểm nhập đầy đủ trường và trạng thái mới | FE | SCR003, WF-SCR003 | 6 | 18 | 3 |

**#5 Tồn kho và cách ly (SCR004 在庫照会・隔離)**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #32 Siết chuyển trạng thái lô: không hủy trực tiếp từ hàng khả dụng | BE | BR-QUAR-01 | 4 | 12 | 3 |
| #33 Giải phóng và hủy lô qua duyệt chéo | BE | D10, BR-QUAR-01 | 4 | 12 | 3 |
| #34 Hộp thoại cách ly/giải phóng/hủy và nhãn chờ duyệt | FE | SCR004, WF-SCR004 | 6 | 18 | 3 |
| #35 Lọc tồn bằng SQL có phân trang | BE | SCR004 § Server-side | 2 | 6 | 4 |

**#6 Phân bổ và xuất kho (SCR007 引当・出荷)**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #36 Commit phân bổ trong một transaction có khóa dòng | gồm sub-issue | D07, ADR-0003 |  |  |  |
| ↳ #76 RPC allocate_order khóa lô và kiểm lại số khả dụng | DB | ADR-0003 | 6 | 15 | 1 |
| ↳ #77 API phân bổ gọi RPC và trả lý do khi xung đột | BE | SCR007 § 引当を確定 | 4 | 12 | 1 |
| ↳ #78 Test đồng thời: hai đơn cùng giành một lô | QA | ADR-0003, FR-OUT-02 | 6 | 12 | 1 |
| #37 Lưu phiên bản chính sách giao khi phân bổ | BE | D07, ADR-0004 | 2 | 6 | 3 |
| #38 Gỡ phân bổ có lý do | BE | D13, SCR007 § 引当解除 | 6 | 18 | 4 |
| #39 Xuất kho trong một transaction, gắn với tuyến đã công bố | gồm sub-issue | D07, A-19 |  |  |  |
| ↳ #79 RPC ship_order trừ tồn, ghi giao hàng, kiểm lại hạn dùng | DB | ADR-0003, BR-EXP-02 | 6 | 15 | 4 |
| ↳ #80 Chặn xuất khi còn dải nhiệt chưa nằm trong tuyến đã công bố | BE | A-19, PREMISE S-03 | 4 | 12 | 5 |
| #40 Xác nhận giao tối thiểu trên web để có mốc 日付逆転 | BE | D06, PREMISE S-04 | 6 | 18 | 5 |
| #41 Màn hình SCR007: phân bổ, gỡ và xuất | gồm sub-issue | SCR007, WF-SCR007 |  |  |  |
| ↳ #81 Nút phân bổ, gỡ, xuất và thông báo trên SCR007 | FE | D16, SCR007, WF-SCR007 | 6 | 18 | 5 |
| ↳ #82 Nhập nhiệt độ từng xe và quét mã đối chiếu trước khi xuất | FE | SCR007 § 出荷確定, A-19, PREMISE S-03 | 4 | 12 | 5 |

**#7 Cảnh báo và thời hạn xử lý 15 phút (SCR008 アラート)**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #42 Mức độ, người nhận, hạn xử lý và mã xử lý cho cảnh báo | DB | D14, BR-ALERT-01 | 4 | 10 | 4 |
| #43 Đóng cảnh báo theo loại, mức cao phải duyệt chéo | BE | SCR008, ALERT_CLOSE_HIGH | 6 | 18 | 4 |
| #44 API nhận xử lý cảnh báo | BE | SCR008 § acknowledge | 2 | 6 | 4 |
| #45 Job tạo cảnh báo sắp hết hạn 賞味期限 (≤7 ngày) | BE | BR-EXP-01, A-04, PREMISE A5-03 | 4 | 12 | 5 |
| #46 Danh sách cảnh báo: đồng hồ hạn, sắp theo hạn, nhận việc, chờ duyệt | FE | SCR008, WF-SCR008 | 6 | 18 | 5 |

**#8 Dựng và công bố tuyến (SCR009 配車計画)**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #47 Bảng xe, tài xế và liên kết tuyến | DB | D03 | 4 | 10 | 1 |
| #48 Điểm dừng theo dải nhiệt và bảng điểm nghỉ | DB | D04, A-18, PREMISE S-02, S-05 | 4 | 10 | 2 |
| #49 API lưu nháp và sửa tuyến | BE | SCR009 § Lưu nháp | 6 | 18 | 3 |
| #50 Thời gian lái giữa các điểm từ dịch vụ bản đồ | gồm sub-issue | D04, IF-MAP-01 |  |  |  |
| ↳ #83 Thử nghiệm dịch vụ bản đồ: hạn mức, lưu cache, tuyến xe tải | BA | IF-MAP-01, Q20 | 4 | 8 | 2 |
| ↳ #84 Adapter bản đồ có cache 24 giờ, hết thời gian chờ và báo lỗi | BE | IF-MAP-01 | 6 | 18 | 4 |
| #51 Màn hình dựng tuyến | gồm sub-issue | SCR009, WF-SCR009 |  |  |  |
| ↳ #85 Khung chọn xe, tài xế, giờ ca và lọc danh sách tuyến | FE | SCR009 R2, R5 | 4 | 12 | 4 |
| ↳ #86 Danh sách điểm dừng: thêm đơn, sắp thứ tự, thêm điểm nghỉ | FE | SCR009 R5 | 6 | 18 | 4 |
| #52 Công bố có phiên bản, bắt buộc lý do khi công bố lại | BE | D03, ADR-0006 | 6 | 18 | 4 |

**#9 Giới hạn giờ lái xe tải 2024 (改善基準告示)**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #53 Trần pháp lý trong code và bộ tham số có phiên bản | BE | D03, ADR-0004, PREMISE S-06 | 6 | 18 | 2 |
| #54 Nhập giờ làm thực tế của tài xế | gồm sub-issue | D11, A-11, SC-W-42 |  |  |  |
| ↳ #87 Bảng giờ làm thực tế và lần nhập file | DB | D11 | 2 | 5 | 1 |
| ↳ #88 Đọc CSV: kiểm từng dòng, nạp dòng đúng, trả danh sách lỗi | BE | SC-W-42 | 6 | 18 | 3 |
| ↳ #89 Màn hình 勤務実績取込 | FE | SC-W-42 | 4 | 12 | 4 |
| #55 Bộ kiểm tra 8 giới hạn (hàm thuần) | gồm sub-issue | BR-SCH-01..04 |  |  |  |
| ↳ #90 Thời gian ràng buộc trong ngày và số ngày vượt 13h | BE | BR-SCH-01, A-21, PREMISE A5-01 | 6 | 18 | 2 |
| ↳ #91 Thời gian nghỉ giữa hai ca | BE | BR-SCH-01, PREMISE S-07 | 3 | 9 | 3 |
| ↳ #92 Lái liên tục 4 giờ, tính từ điểm dừng và điểm nghỉ | BE | BR-SCH-02, PREMISE S-05 | 6 | 18 | 3 |
| ↳ #93 Trung bình lái 2 ngày và 2 tuần | BE | BR-SCH-03 | 6 | 18 | 3 |
| ↳ #94 Lũy kế tháng, năm và giờ làm thêm | BE | BR-SCH-04, PREMISE A5-02 | 6 | 18 | 4 |
| #56 Cổng chặn công bố: thiếu dữ liệu hoặc vi phạm đều dừng | BE | A-11, A-12, PREMISE S-07 | 6 | 18 | 4 |
| #57 Kiểm tra lại tuyến khi giờ thực tế về muộn hoặc khác kế hoạch | BE | PREMISE S-07 | 6 | 18 | 5 |
| #58 Gợi ý vị trí chèn điểm nghỉ trước mốc 4 giờ | BE | BR-SCH-02 | 4 | 12 | 5 |
| #59 Khối kết quả kiểm tra và số giờ tích lũy trên thẻ tuyến | FE | SCR009 R4b, R4d, D16 | 6 | 18 | 5 |
| #60 Bộ test biên cho từng giới hạn giờ lái | QA | BR-SCH-01..04 | 6 | 12 | 4 |

**#10 Nhập nhiệt độ từ file logger**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #61 Bảng lần nhập logger và số đo, chia theo tháng | DB | D20, ADR-0007 | 4 | 10 | 6 |
| #62 Xử lý file logger | gồm sub-issue | ADR-0007, BR-HACCP-01 |  |  |  |
| ↳ #95 Đọc CSV logger, chống nạp trùng, lưu số đo | BE | ADR-0007 | 6 | 18 | 6 |
| ↳ #96 So ngưỡng theo đợt và ghi khoảng trống trên 15 phút | BE | BR-HACCP-01, BR-TEMP-01 | 4 | 12 | 6 |
| #63 Màn hình tải file logger và kết quả nhập | FE | ADR-0007, SC-W-22 | 4 | 12 | 6 |

**#11 Làm rõ yêu cầu và kiểm thử tích hợp**

| Issue | Loại | Spec | SWP | Giờ | Sprint |
|---|---|---|---|---|---|
| #64 Làm rõ giờ lái: ngoại lệ thỏa thuận lao động, định nghĩa tuần/năm, nguồn giờ thực tế | BA | Q16, Q17, Q19, A5-01, A5-02 | 4 | 8 | 1 |
| #65 Soạn phương án xử lý hàng treo lúc kiểm nhập và gửi khách chọn | BA | A-17 | 2 | 4 | 1 |
| #66 Làm rõ mốc 日付逆転 khi hàng còn trên đường và ai duyệt cảnh báo giờ lái | BA | A-05, S-04, permissions.md | 2 | 4 | 2 |
| #67 Kiểm thử luồng nhập → cách ly → duyệt giải phóng | QA | FLOW-01 | 6 | 12 | 5 |
| #68 Kiểm thử luồng đơn → phân bổ → tuyến → xuất → xác nhận giao | QA | FLOW-02, FLOW-03 | 8 | 16 | 6 |
| #69 Đo hiệu năng phân bổ và truy vết ở mức tải mục tiêu | QA | NFR-PERF-01, NFR-PERF-02 | 6 | 12 | 6 |

## 3. Hạng mục thuộc ràng buộc riêng của đề: giới hạn giờ lái xe tải 2024

Tổng: **15 hạng mục, 77 SWP, 220 giờ**, gắn label `driver-hours-2024`.

| Ràng buộc | Issue | Vì sao tách riêng |
|---|---|---|
| Trần pháp lý không được nới | #53 | Trần nằm trong code, tham số chỉ được chặt hơn. Gộp vào phần master thì dễ bị làm như một ô cấu hình bình thường |
| Ràng buộc trong ngày 13h, tối đa 15h, và số ngày vượt 13h | #90 | Vừa có mức cảnh báo vừa có mức chặn, lại phải đếm theo tuần |
| Nghỉ giữa hai ca: chuẩn 11h, tối thiểu 9h | #91 | Cần dữ liệu của ca **trước**, không tính được từ một tuyến |
| Lái liên tục 4h phải nghỉ đủ 30 phút | #92, #58 | Tính từ điểm dừng và điểm nghỉ, không phải từ tổng giờ. Phần gợi ý tách ra vì làm sau vẫn không ảnh hưởng tuân thủ |
| Trung bình 9h/ngày (2 ngày) và 44h/tuần (2 tuần) | #93 | Cửa sổ trượt trộn thực tế với kế hoạch |
| 284h/tháng, 3.300h/năm, làm thêm 960h/năm | #94 | Dữ liệu dài hạn, có mốc đầu tháng và đầu năm |
| Phải có giờ làm thực tế mới kiểm được | #87, #88, #89, #57 | Đây là việc nhập dữ liệu, độc lập với luật. LAB-1 không tính riêng phần này |
| Vi phạm thì cấm công bố, không có nút bỏ qua | #56, #59 | Cổng chặn ở server là chốt cuối; phần màn hình chỉ giúp sửa sớm |
| Chứng minh kiểm đúng | #60, #64 | Sai một phút ở biên là sai luật. Phần diễn giải luật phải có người trả lời, không để dev tự đoán |

## 4. Chỗ hở và mâu thuẫn của LAB-4 phát hiện khi chia

| Spec | Chỗ hở/mâu thuẫn | Xử lý |
|---|---|---|
| `database-diagram.md` § 2.3 ↔ BR-TEMP-01 | Đổi ngưỡng nhiệt phải duyệt chéo nhưng không có loại yêu cầu tương ứng | Đã sửa thiết kế (PREMISE S-01) |
| SCR009 ↔ A-18 | Cho tách đơn theo dải nhiệt nhưng lại cấm một đơn ở hai tuyến | Đã sửa thiết kế (PREMISE S-02) |
| SCR007 ↔ A-18 | API xuất chỉ nhận một nhiệt độ xe dù đơn có thể đi hai xe | Đã sửa thiết kế (PREMISE S-03) |
| ADR-0008 ↔ BR-DATE-01 | Mốc 日付逆転 cần POD hoàn tất, nhưng POD chưa có thiết kế nên không bao giờ có mốc | Đã sửa thiết kế (PREMISE S-04) |
| SCR009 ↔ `route_stops` | Điểm nghỉ khai ở hai chỗ, DB không lưu được điểm nghỉ giữa đường | Đã sửa thiết kế (PREMISE S-05) |
| ADR-0004 ↔ SCR009 | Bộ tham số giờ lái thiếu 4 giá trị mà màn hình đang dùng | Đã sửa thiết kế (PREMISE S-06) |
| A-11 ↔ giờ chốt tuyến 14:00 | Đòi giờ thực tế của ca chưa kết thúc, nên mọi tuyến đều bị chặn | Đã sửa thiết kế (PREMISE S-07) |
| `database-diagram.md` § 2.2 ↔ code | Tên event trong spec khác tên prototype đang ghi | Đã sửa thiết kế (PREMISE S-08) |
| A-21 | "Trong tuần" không rõ tuần lịch hay 7 ngày trượt | Giả định (PREMISE A5-01), hỏi lại ở #64 |
| BR-SCH-04 | Không ghi ngày bắt đầu của tháng và năm | Giả định (PREMISE A5-02), hỏi lại ở #64 |
| BR-EXP-01 | Nói ngưỡng 7 ngày nằm ở master nhưng không có bảng | Giả định (PREMISE A5-03) |
| A-17 (hàng treo) | Hàng treo "chờ QA quyết" nhưng không có màn hình hay API để quyết | Tạo issue làm rõ (#65) |
| `permissions.md`, ALERT_CLOSE_HIGH | Cảnh báo giờ lái mức cao phải do QA hoặc ADMIN duyệt đóng, trong khi hai vai trò này không phụ trách vận tải | Tạo issue làm rõ (#66) |
| A-05 | Hàng đang trên đường chưa được tính là mốc, nên đơn kế tiếp có thể nhận hạn sớm hơn | Tạo issue làm rõ (#66) |
| `permissions.md` (vai trò) | Yêu cầu gốc nhắc 8 vai trò, thiết kế gộp còn 6 | Để mở: hai vai trò còn lại (tài xế, kiểm toán) gắn với phần chưa thiết kế, chưa ảnh hưởng issue nào |
