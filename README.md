# Product B: Kho lạnh 3 dải nhiệt và điều phối giao hàng

**Đề:** Product B

Dự án giả định cho mục đích học tập. Không có khách hàng thật, dữ liệu thật hay chi phí thật.

## Tổng quan

- Chia từ bản thiết kế **LAB-4** (bản đã nộp).
- PREMISE **có thay đổi**: 8 chỗ sửa hoặc thêm trong thiết kế, 4 giả định mới. Xem [PREMISE.md](PREMISE.md).
- **11 epic**, 58 issue, 74 hạng mục có điểm, 348 SWP, 973 giờ.
- Sprint đã mô phỏng: **Sprint 1** (2027-01-04 → 2027-01-15).
- Ràng buộc riêng của đề (giờ lái xe tải 2024) được tách thành epic #9: xem [task-breakdown.md](task-breakdown.md) § 3.

## Link

- Repo: https://github.com/nhungptc-2751/lab5-cold-chain-backlog
- GitHub Project: https://github.com/users/nhungptc-2751/projects/1
- Báo cáo HTML của skill chấm SWP: [mở trực tiếp](https://nhungptc-2751.github.io/lab5-cold-chain-backlog/swp-report/) (file `swp-report/index.html`)
- Kiểm tra bằng cửa sổ ẩn danh: đã mở repo, một issue, README và Project khi không đăng nhập ngày 29/12/2026, đều truy cập được. Agent kiểm bằng yêu cầu web không kèm tài khoản, chưa phải cửa sổ ẩn danh của người học

## Cấu trúc repo

| File/thư mục | Nội dung |
|---|---|
| `README.md` | File này |
| `PREMISE.md` | Tiền đề thay đổi so với LAB-4, giả định bổ sung, hướng đã chốt |
| `task-breakdown.md` | Nguyên tắc chia, spec → issue, hạng mục giờ lái 2024, chỗ hở của LAB-4 |
| `estimate.md` | Mẫu kiểm điểm, quy đổi giờ, tổng theo epic, so với LAB-1 |
| `progress-report.md` | Báo cáo tiến độ Sprint 1 |
| `AI-report.md` | Cách dùng AI và cách kiểm kết quả |
| `swp-report/` | Báo cáo HTML của skill và biểu đồ burndown |
| `.nojekyll` | File rỗng để GitHub Pages hiển thị báo cáo HTML nguyên bản |
| `skills/swp-scoring/` | Skill tự viết: thang điểm, dữ liệu backlog, script sinh tài liệu và ghi lên Project |

## Spec → epic

Spec LAB-4 nằm ở repo riêng tư nên ở đây chỉ ghi mã; mô tả trong từng issue đủ để đọc độc lập.

| Spec | Epic trên Project | Ghi chú |
|---|---|---|
| ADR-0002, ADR-0005, D08, D09, D17 | #1 — Nền tảng dữ liệu, audit và phân quyền | |
| `database-diagram.md` § 2.3, D10 | #2 — Duyệt chéo dùng chung | PREMISE S-01 |
| SCR010, ADR-0004, D01, D02, D15 | #3 — Chính sách nhiệt và thời hạn giao có phiên bản | 1/3 và 1/2 là điều khoản hợp đồng, không phải luật |
| SCR003, FLOW-01, D05, D12 | #4 — Kiểm nhập | Hai loại hạn 賞味期限 và 消費期限 không được lẫn |
| SCR004, BR-QUAR-01 | #5 — Tồn kho và cách ly | |
| SCR007, FLOW-02, ADR-0003, D06, D07, D13 | #6 — Phân bổ và xuất kho | 日付逆転 so với lần giao trước của cùng khách và SKU. PREMISE S-03, S-04 |
| SCR008, D14 | #7 — Cảnh báo và thời hạn 15 phút | |
| SCR009, ADR-0006, D03, D04 | #8 — Dựng và công bố tuyến | PREMISE S-02, S-05 |
| BR-SCH-01..04, FLOW-03, SC-W-42, D11 | #9 — Giới hạn giờ lái xe tải 2024 | **Ràng buộc riêng của đề.** Không có nút bỏ qua. PREMISE S-06, S-07 |
| ADR-0007, D20 | #10 — Nhập nhiệt độ từ file logger | |
| FLOW-01..03, NFR-PERF, câu hỏi mở | #11 — Làm rõ yêu cầu và kiểm thử tích hợp | |
