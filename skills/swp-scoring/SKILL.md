---
name: swp-scoring
description: Chấm điểm SWP (Scope × Complexity) cho issue/sub-issue, quy ra giờ, chọn mẫu để người kiểm lại và xuất báo cáo HTML. Dùng khi cần ước lượng backlog trước khi đưa lên GitHub Project.
---

# swp-scoring

> **Đây là skill tự viết để thay thế tạm.** Lúc làm bài, máy chưa có skill chấm SWP chính thức của khóa học. Thang điểm dưới đây do bài này tự đặt, không phải chuẩn chung. Khi có skill chính thức thì chấm lại và ghi vào `data/reviewed-scores.json`.

## Thang điểm

**SWP = Scope × Complexity.** Chấm trên hạng mục nhỏ nhất (issue không có sub-issue, hoặc sub-issue).

| Scope | Nghĩa |
|---|---|
| 1 | Sửa một chỗ: một luật, một nhánh, một cột |
| 2 | Một bảng, một endpoint, một thành phần giao diện hoặc một kịch bản test |
| 3 | Nhiều phần trong cùng một luồng: vài endpoint, hoặc một màn hình có nhiều trạng thái |
| 4 | Cả một màn hình phức tạp hoặc một luồng đi qua nhiều module |

| Complexity | Nghĩa |
|---|---|
| 1 | Cách làm đã rõ, đã có mẫu trong code |
| 2 | Có luật nghiệp vụ rẽ nhánh, phân quyền, hoặc chuyển dữ liệu cũ |
| 3 | Có tranh chấp đồng thời, luật pháp lý theo cửa sổ thời gian, hoặc phụ thuộc bên ngoài chưa rõ |

**Trần: 8 SWP.** Vượt trần thì phải tách, không được hạ điểm cho vừa.

## Quy ra giờ

Giờ = SWP × hệ số theo loại việc: BE 3 · FE 3 · DB 2,5 · QA 2 · BA 2. Đã gồm code, unit test và sửa lỗi của chính hạng mục đó. Chưa gồm quản lý dự án, dự phòng, UAT.

## Các bước

1. Khai báo hạng mục trong `data/backlog-*.mjs`: tên, loại, Scope, Complexity, spec, tiêu chí hoàn thành, phụ thuộc.
2. Chạy `node scripts/generate-documents.mjs`. Script dừng nếu có hạng mục vượt trần, thiếu tiêu chí, hoặc xếp sprint trước việc nó phụ thuộc.
3. Kiểm mẫu: hạng mục điểm cao nhất của mỗi epic và 3 hạng mục điểm thấp nhất. Người chấm lại **không xem** điểm của lần chấm đầu.
4. Ghi điểm chốt và lý do vào `data/reviewed-scores.json`, rồi chạy lại bước 2.
5. Chạy `scripts/publish-to-github.mjs` để ghi issue, SWP, giờ, trạng thái, Iteration lên GitHub Project.

## Lỗi hay gặp

- Chấm Complexity theo cảm giác "việc này quan trọng". Quan trọng không đồng nghĩa với khó.
- Cộng điểm cả issue cha lẫn sub-issue, làm tổng bị nhân đôi. Chỉ cộng ở hạng mục nhỏ nhất.
- Hạ điểm để vừa trần thay vì tách việc.
