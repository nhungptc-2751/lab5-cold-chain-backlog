# estimate.md — Ước lượng

## 1. Báo cáo HTML của skill

`swp-report/index.html` ([mở trực tiếp](https://nhungptc-2751.github.io/lab5-cold-chain-backlog/swp-report/)). Tổng: **{{value:swp}} SWP, {{value:hours}} giờ ({{value:md}} MD)** cho {{value:leaves}} hạng mục.

> **Lưu ý:** báo cáo do skill tự viết `skills/swp-scoring` xuất ra. Lúc làm bài chưa có skill chấm SWP chính thức của khóa học. Thang điểm ghi trong `skills/swp-scoring/SKILL.md`.

## 2. Mẫu kiểm lại

Skill chọn hạng mục điểm cao nhất của mỗi epic và 3 hạng mục điểm thấp nhất. Một agent khác chấm lại mà không được xem điểm lần đầu, có đọc spec và code prototype. Kết quả: 10/14 mẫu ra cùng SWP. Bốn mẫu lệch: {#I08.2} và issue đọc file logger cũ (nay đã tách thành {#I51.1}, {#I51.2}) bị chấm 9, vượt trần, thay vì 6, {#I33} được 6 thay vì 8, {#I15} được 1 thay vì 2.

Cột "Bạn chốt" là điểm chốt sau khi đối chiếu hai lần chấm của AI. Người học chưa tự chấm lại từng mẫu.

{{table:samples}}

## 3. Quy đổi ra giờ

**Cách chọn:** quy từ SWP theo hệ số cố định cho từng loại việc, không ước lượng trực tiếp từng issue.

**Vì sao:** với {{value:leaves}} hạng mục, ước lượng tay từng cái dễ lệch nhau giữa các epic. Dùng hệ số thì khi SWP đổi, giờ đổi theo và ai cũng tính lại được. Đổi lại, cách này kém chính xác với hạng mục cá biệt, nên phải chỉnh hệ số sau Sprint 1.

**Quy tắc:** Giờ = SWP × hệ số.

| Loại việc | Giờ/SWP | Căn cứ |
|---|---|---|
| BE, FE | 3 | Giả định ban đầu: 6 SWP bằng khoảng 3 ngày làm việc, 6 giờ thực mỗi ngày |
| DB | 2,5 | Migration ít phần giao diện và ít vòng sửa hơn |
| QA, BA | 2 | Không có code sản phẩm; thời gian chờ khách không tính vào giờ |

Áp dụng cho mọi hạng mục, không có ngoại lệ (xem cột Giờ trong báo cáo HTML). Giờ đã gồm code, unit test và sửa lỗi của chính hạng mục; **chưa gồm** quản lý dự án, dự phòng, UAT. Hệ số là giả định, chưa có số đo từ dự án thật.

## 4. Tổng theo epic

{{table:epicTotals}}

Riêng ràng buộc giờ lái 2024 (gồm cả issue làm rõ {#I53}): **{{value:lawHours}} giờ / {{value:lawSwp}} SWP**.

## 5. So với estimate LAB-1

LAB-1 ước lượng cả dự án là 795,6 MD, gồm thiết kế, test, UAT, chuyển đổi dữ liệu, quản lý và dự phòng. Không so con số đó với LAB-5 được. Bảng dưới chỉ lấy **các dòng LAB-1 tương ứng với từng epic** (1 MD = 8 giờ, đã gồm unit test và sửa lỗi).

{{table:lab1}}

**Đọc bảng này thế nào.** LAB-5 thấp hơn chủ yếu vì hai lý do: prototype đã có sẵn một phần, và phần chưa có thiết kế thì chưa chia. Nó **không** có nghĩa là dự án rẻ hơn LAB-1. Phần tăng thật là epic giờ lái: nếu giữ số LAB-1 thì phần khó nhất của dự án bị thiếu giờ.
