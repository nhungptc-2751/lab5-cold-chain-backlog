# PREMISE.md — Tiền đề thay đổi so với LAB-4

Không thêm màn hình lớn nào. Các thay đổi dưới đây đều lộ ra khi chia thiết kế LAB-4 thành task: nhìn từng spec thì hợp lý, nhưng đặt cạnh nhau thì không làm được hoặc mâu thuẫn.

> Các mục "Sửa/Thêm" do AI đề xuất khi chia task; người học chưa kiểm lại từng dòng. Bảng này ghi đè lên spec LAB-4; các file spec gốc chưa được cập nhật.

## 1. Spec được thêm, bỏ, sửa so với LAB-4

| Mã | Spec (mã/file LAB-4) | Thêm/Bỏ/Sửa | Trước → sau | Vì sao | Issue bị ảnh hưởng |
|---|---|---|---|---|---|
| S-01 | `data/database-diagram.md` § 2.3 (change_requests) | Sửa | 5 loại yêu cầu → 6 loại, thêm `TEMP_POLICY_CHANGE`; bảng `temperature_policies` thêm `change_request_id`; QA đề nghị, ADMIN duyệt | Chỗ hở khi chia task: BR-TEMP-01 bắt đổi ngưỡng nhiệt phải qua duyệt chéo, nhưng danh sách loại yêu cầu không có loại này nên không viết được API | {#I07}, {#I08.2}, {#I10} |
| S-02 | `SCR009` § Validation (`stops[].order`) | Sửa | "1 đơn không nằm ở 2 tuyến" → "không trùng cặp đơn + dải nhiệt" | Mâu thuẫn khi chia task: A-18 cho tách đơn nhiều dải sang nhiều xe, còn luật kiểm tra của màn hình lại cấm | {#I35}, {#I36} |
| S-03 | `SCR007` § 出荷確定 (body API xuất) | Sửa | Một số đo `vehicle_temp_c` → danh sách số đo theo từng tuyến; đơn chỉ xuất được khi mọi dải nhiệt đã nằm trong tuyến công bố | Hệ quả của S-02: đơn có thể đi trên nhiều xe, một số đo không đủ để biết xe nào lệch nhiệt | {#I27.2}, {#I29} |
| S-04 | `deliveries` (D06), `SCR007`, ADR-0008 | Thêm | Trạng thái giao có thêm `IN_TRANSIT`; thêm API xác nhận giao tối thiểu trên web cho CS | Chỗ hở khi chia task: mốc 日付逆転 lấy từ lần giao đã được chấp nhận, nhưng màn POD chưa thiết kế. Không có gì chuyển lần giao sang `ACCEPTED` thì phép kiểm tra đảo ngày luôn cho qua | {#I27.1}, {#I28}, {#I57} |
| S-05 | `SCR009` § Validation, `route_stops` (D04) | Sửa | Điểm nghỉ khai ở hai chỗ (`stops[].break_min` và `breaks[]`), DB chỉ có một → một bảng `route_breaks` (sau điểm dừng nào, cách bao nhiêu phút, nghỉ bao lâu) | Mâu thuẫn khi chia task: gợi ý chèn nghỉ trước mốc 4 giờ cần điểm nghỉ nằm **giữa** hai điểm dừng, cột trên điểm dừng không biểu diễn được | {#I35}, {#I38.2}, {#I44.3}, {#I47} |
| S-06 | ADR-0004 (bộ tham số giờ lái) | Sửa | 9 tham số → 13 tham số, thêm: số ngày vượt 13h/tuần, mức nghỉ chuẩn 11h, tổng nghỉ 30 phút, mỗi lần nghỉ tối thiểu 10 phút | Chỗ hở khi chia task: SCR009 dùng các giá trị này nhưng ADR không liệt kê, sẽ bị ghi cứng trong code | {#I42}, {#I44.1} |
| S-07 | A-11, A-12, `flows/route-publish-driver-hours.md` | Sửa | Cần đủ giờ thực tế trong cả cửa sổ tính → thực tế đủ **đến hết hôm trước**, hôm nay dùng kế hoạch đã công bố; khi thực tế về thì kiểm tra lại | Mâu thuẫn khi chia task: tuyến cho ngày mai được chốt lúc 14:00 hôm nay, lúc đó ca hôm nay chưa kết thúc. Giữ nguyên thiết kế cũ thì mọi tuyến đều bị chặn vì thiếu dữ liệu | {#I44.2}, {#I45}, {#I46} |
| S-08 | `data/database-diagram.md` § 2.2 (tên event) | Sửa | Ghi rằng prototype đã dùng `STATUS_RELEASE`, `STATUS_SCRAP` → prototype thực tế ghi `STATUS_AVAILABLE`, `STATUS_SCRAPPED`; phải đổi cả code lẫn dữ liệu cũ sang tên mới | Phát hiện khi chấm lại điểm có đối chiếu code: chỉ thêm ràng buộc như LAB-4 ghi thì giải phóng và hủy lô sẽ lỗi ngay | {#I01} |

## 2. Giả định bổ sung

Mã `A-xx` là giả định của LAB-4 và vẫn giữ nguyên. Mã `A5-xx` là giả định mới của LAB-5.

| Giả định | Chỗ spec/RFP để ngỏ | Ảnh hưởng tới issue/estimate |
|---|---|---|
| **A5-01** "Tuần" khi đếm số ngày vượt 13h là 7 ngày trượt | A-21 chỉ ghi "trong tuần", không nói tuần lịch hay 7 ngày bất kỳ. Cách trượt chặt hơn | {#I44.1}. Nếu khách chọn tuần lịch: sửa cách cắt cửa sổ và test |
| **A5-02** Tháng tính theo tháng lịch; năm bắt đầu ngày 01/04 | Spec ghi giới hạn tháng và năm nhưng không ghi ngày bắt đầu | {#I44.5}, {#I49}. Mốc đầu năm để thành tham số nên đổi không phải viết lại |
| **A5-03** Mốc cảnh báo sắp hết hạn 7 ngày để là hằng số cấu hình của ứng dụng | BR-EXP-01 nói lấy từ master có phiên bản, nhưng thiết kế DB không có bảng nào chứa | {#I32}. Nếu cần sửa trên màn hình thì thêm issue mới |
| **A5-04** Đội giả định: 3 BE, 2 FE, 1 QA, 1 BA; 6 giờ làm việc thực mỗi ngày; sprint 2 tuần | RFP không quy định đội phía vendor | Cách xếp sprint, không đổi SWP |

## 3. Hướng đã chốt

LAB-4 đã chốt các hướng lớn (tự dựng tuyến, nhập CSV nhiệt độ, POD bằng PWA). Dưới đây là các điểm LAB-4 còn để ở mục "Open questions".

| Vấn đề | Các phương án ở LAB-4 | Phương án chốt | Vì sao |
|---|---|---|---|
| Đơn phân bổ được một phần (`SCR007`) | (a) thêm trạng thái `PARTIAL` · (b) suy ra từ số lượng | (b) | Trạng thái riêng phải đồng bộ mỗi lần gỡ hoặc phân bổ lại. Số lượng đã có sẵn và luôn đúng |
| Dải nhiệt của xe khi xuất (`SCR007`) | (a) dùng chung dải của kho · (b) dải riêng cho xe | (a) | Không có số liệu nào cho dải riêng. Dùng chung thì mọi lần đo theo một bảng chính sách |
| Đưa chính sách giao về "chưa thiết lập" (`SCR010`) | (a) cho phép, có cảnh báo · (b) cấm | (a), phải qua duyệt chéo | Hợp đồng có thể hết hiệu lực. Về trạng thái trống thì hệ thống chặn phân bổ, tức là an toàn |
| Sửa ngưỡng nhiệt và tham số giờ lái trên màn hình | LAB-4 cho phép ADMIN đổi qua duyệt chéo nhưng không có thiết kế màn hình | Bản đầu chỉ có kiểm tra ở server và phiên bản 1 nạp sẵn, chưa làm màn hình | Đổi ngưỡng nhiệt chưa có thiết kế màn hình. Đổi tham số giờ lái cần hai ADMIN có xác thực nhiều lớp, mà phần đăng nhập SSO chưa nằm trong đợt này |
