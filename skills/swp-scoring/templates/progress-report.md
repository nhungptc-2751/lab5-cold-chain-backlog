# progress-report.md — Báo cáo tiến độ Sprint 1

> Sprint mô phỏng: tiến độ, người làm và phản hồi của khách là giả định để luyện viết báo cáo.

## 1. Thông tin sprint

- **Iteration trên Project:** Sprint 1
- **Giai đoạn mô phỏng:** 2027-01-04 → 2027-01-15 (10 ngày làm việc). Số liệu chốt cuối ngày 15/01.
- **Mục tiêu sprint:** không phân bổ quá tồn, log không sửa được, có khung duyệt chéo, có bảng dữ liệu cho phần giờ lái.
- **Đánh giá: trễ.** Xong {{value:doneSwp}}/{{value:sprintSwp}} SWP ({{value:donePct}}%). Mục tiêu chống phân bổ quá tồn **chưa được xác nhận**, vì code đã xong nhưng test đồng thời chưa chạy xong.

## 2. Tình trạng

{{table:status}}

Ba việc chưa xong ({{value:left}} SWP) không được tính là hoàn thành. Trên Project chúng vẫn nằm ở Sprint 1 vì đây là số liệu lúc chốt sprint; khi mở Sprint 2 sẽ được chuyển sang.

**Sprint 2 đang quá tải:** {{value:sprint2Swp}} SWP đã xếp cộng {{value:left}} SWP chuyển sang là {{value:sprint2Load}}, trong khi Sprint 1 chỉ làm được {{value:doneSwp}}. Có thể dời {#I13.1}, {#I14} và {#I15} sang Sprint 3 vì không việc nào khác trong Sprint 2 phải chờ chúng, nhưng vẫn còn {{value:sprint2After}} SWP. Vì vậy cần chọn giữa thu hẹp phạm vi và thêm người ngay đầu Sprint 2.

## 3. Burndown

![Burndown Sprint 1](swp-report/burndown-sprint-1.svg)

{{table:burndown}}

- **Tuần đầu ngày nào cũng chậm hơn kế hoạch**, từ 4 đến 8 SWP, vì các hạng mục DB phải làm tuần tự: bảng audit xong thì RPC phân bổ mới bắt đầu được.
- **Tuần hai khoảng cách tăng từ 8 lên 16 SWP.** {#I08.2} bị trả lại khi xem code, {#I53} chờ khách, còn {#I24.2} tới ngày cuối mới xong nên test {#I24.3} không kịp.
- **Cuối sprint còn {{value:left}} SWP so với kế hoạch là 0.** Phần này gồm một việc chờ xem lại, một việc test làm dở và một việc chờ khách.

**Ảnh hưởng tới các sprint sau.** Còn {{value:restSwp}} SWP cho 5 sprint, tức cần khoảng {{value:needPerSprint}} SWP mỗi sprint, trong khi Sprint 1 đạt {{value:doneSwp}}. Giữ nguyên tốc độ này thì cần khoảng {{value:sprintsAtPace}} sprint, **không kịp mốc xong phần build ngày 26/03/2027**. Một sprint chưa đủ để kết luận về tốc độ, nên đánh giá lại cuối Sprint 2.

## 4. Rủi ro trễ

| Rủi ro | Issue | Ảnh hưởng tới mốc nào | Hành động | Ai làm, khi nào |
|---|---|---|---|---|
| Tốc độ thực thấp hơn mức cần để kịp mốc | Toàn bộ | Xong phần build 26/03/2027 | Trình khách hai phương án: dời nhập file logger ({#EP10}) ra sau mốc này, hoặc thêm người. Đo lại tốc độ cuối Sprint 2 | PM trình 19/01, đo lại 29/01 |
| Khách chưa trả lời về giờ lái: ngoại lệ thỏa thuận lao động, cách tính tuần và năm, nguồn giờ thực tế | {#I53} → {#I44.1}, {#I44.5}, {#I43.2} | Hết Sprint 3 (12/02): bộ kiểm tra giờ lái | Làm tiếp theo giả định chặt hơn (PREMISE A5-01, A5-02). Gửi khách danh sách câu hỏi kèm hạn trả lời; quá hạn thì đưa lên cuộc họp quản lý | BA-1 gửi 18/01, hạn trả lời 25/01 |
| Test đồng thời của phân bổ có thể lộ lỗi khóa dòng | {#I24.3} → {#I26}, {#I27.1} | Hết Sprint 4 (26/02): xuất kho | Chạy xong test trước khi nhận việc mới. Có lỗi thì sửa ngay, chưa làm tiếp phần xuất kho | QA-1 và BE-1, 19/01 |
| Khung duyệt chéo chưa qua xem code, bốn issue khác đang chờ | {#I08.2} → {#I09}, {#I12}, {#I21}, {#I31} | Hết Sprint 2 (29/01): chính sách giao | Sửa lỗi duyệt hai lần, thêm test hai người duyệt cùng lúc, xem code lại trong ngày | BE-2 sửa 18/01, BE-1 xem 19/01 |
| Dịch vụ bản đồ có thể không cho lưu kết quả 24 giờ | {#I37.1} → {#I37.2}, {#I41} | Hết Sprint 4 (26/02): công bố tuyến | Thử nghiệm sớm trong Sprint 2. Không dịch vụ nào phù hợp thì hỏi khách về giấy phép sẵn có | BE-1, 22/01 |

**Cần khách quyết định:**
1. Dời phần nhập file logger hay thêm người, trước 22/01/2027.
2. Trả lời bộ câu hỏi về giờ lái, trước 25/01/2027.
