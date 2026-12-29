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

Kết quả: {{value:epics}} epic, {{value:issues}} issue, {{value:leaves}} hạng mục có điểm, {{value:swp}} SWP, {{value:hours}} giờ.

{{table:sprints}}

## 2. Spec → issue

| Spec | Epic | Issue/sub-issue | Phần spec chưa thành issue và vì sao |
|---|---|---|---|
| SCR003 入荷検品 + FLOW-01 | {#EP04} | {#I14}, {#I15}, {#I16}, {#I17}, {#I18.1}, {#I18.2}, {#I19} | Phần xử lý hàng treo của QA: spec chưa có màn hình. Phương án đã soạn ở {#I54}, khách chọn xong mới tạo issue |
| SCR004 在庫照会・隔離 | {#EP05} | {#I20}, {#I21}, {#I22}, {#I23} | Truy vết xuôi/ngược và xuất CSV thu hồi: thuộc màn SC-W-27..30, chưa có thiết kế chi tiết |
| SCR007 引当・出荷 + FLOW-02 | {#EP06} | {#I24.1}, {#I24.2}, {#I24.3}, {#I25}, {#I26}, {#I27.1}, {#I27.2}, {#I28}, {#I29.1}, {#I29.2} | Kiểm tra theo định dạng mã riêng của khách: chưa có mẫu mã (A-19) |
| SCR008 アラート | {#EP07} | {#I30}, {#I31}, {#I60}, {#I32}, {#I33} | Hồ sơ sự cố lệch nhiệt (SC-W-25): chưa có thiết kế chi tiết |
| SCR009 配車計画 | {#EP08} | {#I34}, {#I35}, {#I36}, {#I37.1}, {#I37.2}, {#I38.1}, {#I38.2}, {#I41} | App tài xế nhận tuyến: chưa có thiết kế chi tiết |
| SCR009 phần giờ lái + FLOW-03 + SC-W-42 | {#EP09} | {#I42}, {#I43.1}, {#I43.2}, {#I43.3}, {#I44.1}, {#I44.2}, {#I44.3}, {#I44.4}, {#I44.5}, {#I45}, {#I46}, {#I47}, {#I48}, {#I49} | Ghi sự cố bất khả kháng: mức P1, chưa có màn hình. Màn sửa bộ tham số: xem PREMISE § 3 |
| SCR010 納品期限マスタ | {#EP03} | {#I11}, {#I12}, {#I13.1}, {#I13.2} | Nhập hàng loạt bằng CSV: LAB-4 ghi rõ ngoài phạm vi |
| ADR-0001 kiến trúc một khối | – | – | Prototype đã theo kiến trúc này, không có việc phải làm |
| ADR-0002 + `permissions.md` | {#EP01} | {#I04}, {#I05}, {#I59} | Đăng nhập SSO và xác thực nhiều lớp (D18): chờ thông tin hệ thống tài khoản của khách |
| ADR-0003 khóa dòng khi ghi | {#EP06}, {#EP04} | {#I14}, {#I24.1}, {#I27.1} | – |
| ADR-0004 luật có phiên bản | {#EP03}, {#EP09} | {#I10}, {#I11}, {#I42} | Lập và duyệt thay đổi ngưỡng nhiệt (SC-W-36), tham số giờ lái: chưa có thiết kế màn hình, bản đầu nạp sẵn phiên bản 1 |
| ADR-0005 log chỉ ghi thêm | {#EP01} | {#I01}, {#I02}, {#I06} | Xuất gói bằng chứng và lưu trữ 3 năm: chưa có thiết kế chi tiết |
| ADR-0006 tự dựng tuyến | {#EP08}, {#EP09} | {#I36}, {#I41}, {#I45} | – |
| ADR-0007 nhập CSV logger | {#EP10} | {#I50}, {#I51.1}, {#I51.2}, {#I52} | Biểu đồ nhiệt độ (SC-W-23): chưa có thiết kế chi tiết |
| ADR-0008 POD ngoại tuyến | {#EP06} | {#I28} (chỉ bản tối thiểu trên web) | PWA và hàng đợi ngoại tuyến: chưa có thiết kế màn hình, chưa có câu trả lời về thiết bị |
| Duyệt chéo § 2.3 (D10) | {#EP02} | {#I07}, {#I08.1}, {#I08.2}, {#I09} | – |
| Index (D09) và chỉ tiêu hiệu năng | {#EP01}, {#EP11} | {#I03}, {#I58} | Diễn tập khôi phục dữ liệu: việc vận hành, làm khi có môi trường thật |
| IF-ERP-01, IF-MAIL-01 (`architecture.md`) | – | – | Kết nối ERP: chưa có mẫu file của khách, tạm dùng dữ liệu mẫu. Gửi email cảnh báo: chưa có thông tin máy chủ mail |
| D19 khách thứ 5 | – | – | Thuộc chuyển đổi dữ liệu, cần danh sách mã khách từ phía khách |

LAB-4 còn 44 màn hình chưa có trong prototype. SC-W-22, SC-W-37 và SC-W-42 đã có issue ở trên, phần còn lại **không chia ở đợt này** vì LAB-4 mới có tên màn hình, chưa có luồng và trạng thái. Chia lúc này chỉ ra các task mơ hồ.

### Danh sách đầy đủ

{{table:backlogList}}

## 3. Hạng mục thuộc ràng buộc riêng của đề: giới hạn giờ lái xe tải 2024

Tổng: **{{value:lawCount}} hạng mục, {{value:lawSwp}} SWP, {{value:lawHours}} giờ**, gắn label `driver-hours-2024`.

| Ràng buộc | Issue | Vì sao tách riêng |
|---|---|---|
| Trần pháp lý không được nới | {#I42} | Trần nằm trong code, tham số chỉ được chặt hơn. Gộp vào phần master thì dễ bị làm như một ô cấu hình bình thường |
| Ràng buộc trong ngày 13h, tối đa 15h, và số ngày vượt 13h | {#I44.1} | Vừa có mức cảnh báo vừa có mức chặn, lại phải đếm theo tuần |
| Nghỉ giữa hai ca: chuẩn 11h, tối thiểu 9h | {#I44.2} | Cần dữ liệu của ca **trước**, không tính được từ một tuyến |
| Lái liên tục 4h phải nghỉ đủ 30 phút | {#I44.3}, {#I47} | Tính từ điểm dừng và điểm nghỉ, không phải từ tổng giờ. Phần gợi ý tách ra vì làm sau vẫn không ảnh hưởng tuân thủ |
| Trung bình 9h/ngày (2 ngày) và 44h/tuần (2 tuần) | {#I44.4} | Cửa sổ trượt trộn thực tế với kế hoạch |
| 284h/tháng, 3.300h/năm, làm thêm 960h/năm | {#I44.5} | Dữ liệu dài hạn, có mốc đầu tháng và đầu năm |
| Phải có giờ làm thực tế mới kiểm được | {#I43.1}, {#I43.2}, {#I43.3}, {#I46} | Đây là việc nhập dữ liệu, độc lập với luật. LAB-1 không tính riêng phần này |
| Vi phạm thì cấm công bố, không có nút bỏ qua | {#I45}, {#I48} | Cổng chặn ở server là chốt cuối; phần màn hình chỉ giúp sửa sớm |
| Chứng minh kiểm đúng | {#I49}, {#I53} | Sai một phút ở biên là sai luật. Phần diễn giải luật phải có người trả lời, không để dev tự đoán |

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
| A-21 | "Trong tuần" không rõ tuần lịch hay 7 ngày trượt | Giả định (PREMISE A5-01), hỏi lại ở {#I53} |
| BR-SCH-04 | Không ghi ngày bắt đầu của tháng và năm | Giả định (PREMISE A5-02), hỏi lại ở {#I53} |
| BR-EXP-01 | Nói ngưỡng 7 ngày nằm ở master nhưng không có bảng | Giả định (PREMISE A5-03) |
| A-17 (hàng treo) | Hàng treo "chờ QA quyết" nhưng không có màn hình hay API để quyết | Tạo issue làm rõ ({#I54}) |
| `permissions.md`, ALERT_CLOSE_HIGH | Cảnh báo giờ lái mức cao phải do QA hoặc ADMIN duyệt đóng, trong khi hai vai trò này không phụ trách vận tải | Tạo issue làm rõ ({#I55}) |
| A-05 | Hàng đang trên đường chưa được tính là mốc, nên đơn kế tiếp có thể nhận hạn sớm hơn | Tạo issue làm rõ ({#I55}) |
| `permissions.md` (vai trò) | Yêu cầu gốc nhắc 8 vai trò, thiết kế gộp còn 6 | Để mở: hai vai trò còn lại (tài xế, kiểm toán) gắn với phần chưa thiết kế, chưa ảnh hưởng issue nào |
