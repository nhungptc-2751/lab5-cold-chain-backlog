# AI-report.md — Dùng AI trong LAB-5

## 1. Skill và cách viết prompt

Công cụ chính: Claude Code. Người học đưa đề bài và spec LAB-4; agent đọc spec, chia việc và soạn các file.

| Việc | Skill/công cụ | Cách ra lệnh |
|---|---|---|
| Chia task | Không dùng skill có sẵn | Cho agent đọc PREMISE, bảng khác biệt DB, 8 ADR và spec màn hình. Yêu cầu mỗi hạng mục có spec nguồn, tiêu chí kiểm được và phụ thuộc. Ghi vào **một file dữ liệu**, không viết thẳng ra bảng |
| Chấm SWP | `skills/swp-scoring` (tự viết) | Đưa định nghĩa từng mức Scope, Complexity và trần 8 SWP. Vượt trần thì tách |
| Kiểm điểm | Một agent thứ hai | "Chấm lại 14 mẫu, **không được mở** file có điểm lần đầu, lý do phải dẫn từ spec hoặc code" |
| Quy ra giờ | Script trong skill | Chỉ dùng hệ số theo loại việc, không cho AI tự đoán giờ từng việc |
| Báo cáo tiến độ | Script và agent | Số liệu lấy từ cùng file dữ liệu. Yêu cầu nêu việc chưa xong, tốc độ cần đạt và người chịu trách nhiệm từng rủi ro |

**Ghi SWP lên Project.** Agent chạy `scripts/publish-to-github.mjs`. Script đọc điểm chốt từ file dữ liệu, tạo issue và sub-issue, rồi gọi API GitHub để điền SWP, giờ ước lượng, trạng thái, Iteration và người làm giả định. Sau đó một script khác đọc ngược từng mục trên Project để so với file dữ liệu: 96 mục, không mục nào lệch. Lần chạy đầu dừng sau khi tạo issue vì tài khoản chưa có quyền `project`; cấp quyền xong chạy lại, phần đã tạo được giữ nguyên.

Không tìm thấy skill chấm SWP chính thức trên máy, trong thư viện skill, trên GitHub và Drive mà tài khoản truy cập được. Vì vậy bài dùng skill tự viết và ghi rõ điều đó ở mọi nơi có điểm.

## 2. Kiểm tra kết quả của AI

| Bước | Ai/cái gì kiểm | Tình trạng |
|---|---|---|
| Hạng mục vượt trần, thiếu tiêu chí, sai thứ tự phụ thuộc | Script, chạy mỗi lần sinh file | Đã chạy, không còn lỗi |
| Điểm SWP | Agent thứ hai chấm mù 14 mẫu | Đã làm |
| Tính nhất quán giữa các file, tính đúng của luật giờ lái | Agent review độc lập | Đã làm 1 vòng, đã sửa theo kết quả |
| Người học duyệt điểm chốt, PREMISE và báo cáo tiến độ | Người học | **Chưa thực hiện** |

**Vấn đề tìm thấy trong kết quả của AI**

| Vấn đề | Phát hiện nhờ | Xử lý |
|---|---|---|
| Thiết kế LAB-4 (cũng do AI soạn) có 7 chỗ hở hoặc mâu thuẫn, nặng nhất là mọi tuyến sẽ bị chặn vì đòi giờ thực tế của ca chưa kết thúc | Đặt các spec cạnh nhau khi chia task | PREMISE S-01 → S-07 |
| Spec LAB-4 ghi tên event prototype đang dùng, nhưng code dùng tên khác | Agent chấm mù có đọc code; đã kiểm lại bằng cách đọc file | PREMISE S-08 |
| Hai hạng mục bị chấm thấp, thực ra vượt trần | Chấm mù ra 9 thay vì 6 | Một cái thu hẹp nội dung, một cái tách đôi |
| Phân công lần đầu dồn việc cho 2 BE, có sprint tới 87 giờ/người | Script cộng giờ theo người | Thêm BE-3 và chia lại |
| Tiêu chí "truy vấn dùng index" không kiểm được trên dữ liệu mẫu | Agent chấm mù | Đổi thành thử trên dữ liệu có khối lượng gần thực tế |
| Agent review tìm ra việc bị sót: API nhận cảnh báo, ô nhập nhiệt độ theo xe, giới hạn quyền đọc, chuyển trạng thái giao cũ | Review độc lập, đối chiếu spec | Thêm 3 hạng mục, bổ sung tiêu chí |
| Tiêu chí giờ lái viết tắt, dễ hiểu thành "ngày nào trên 9h cũng chặn" thay vì trung bình 2 ngày | Review độc lập | Viết lại tiêu chí ở #92, #93, #94 |
| Báo cáo tiến độ nói chuyển việc sang Sprint 2 nhưng không nêu Sprint 2 bị quá tải | Review độc lập | Thêm số SWP Sprint 2 và đề xuất dời việc |

## 3. Điểm đáng chú ý

**Có hiệu quả**
- **Một nguồn dữ liệu cho mọi thứ.** Bảng Markdown, HTML, burndown và issue sinh từ cùng một file, nên số không lệch nhau. Đổi điểm chỉ cần sửa một chỗ.
- **Chấm mù.** Agent thứ hai không biết điểm lần đầu nên không hùa theo. Cho đọc code thì lộ thêm lỗi mà đọc spec không thấy.
- **Chia task là một cách kiểm thiết kế.** Bảy chỗ sai chỉ lộ ra khi phải viết tiêu chí hoàn thành.

**Còn yếu**
- Cả hai lần chấm đều do AI, dùng cùng một thang điểm, nên có thể cùng sai một hướng. Cần người có kinh nghiệm chấm vài mẫu.
- Hệ số giờ/SWP là giả định. Dự án thật cần lấy số giờ đo được từ 1–2 sprint đầu để chỉnh.
- Agent chấm mù đọc lại nhiều spec chỉ để chấm 14 mẫu. Lần sau nên đưa sẵn trích đoạn spec cho từng mẫu để bớt token.
- Tiến độ sprint là mô phỏng, nên chưa kiểm chứng được AI có viết trung thực khi số liệu thật xấu hay không.
