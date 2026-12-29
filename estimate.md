# estimate.md — Ước lượng

## 1. Báo cáo HTML của skill

`swp-report/index.html` ([mở trực tiếp](https://nhungptc-2751.github.io/lab5-cold-chain-backlog/swp-report/)). Tổng: **348 SWP, 973 giờ (121,6 MD)** cho 74 hạng mục.

> **Lưu ý:** báo cáo do skill tự viết `skills/swp-scoring` xuất ra. Lúc làm bài chưa có skill chấm SWP chính thức của khóa học. Thang điểm ghi trong `skills/swp-scoring/SKILL.md`.

## 2. Mẫu kiểm lại

Skill chọn hạng mục điểm cao nhất của mỗi epic và 3 hạng mục điểm thấp nhất. Một agent khác chấm lại mà không được xem điểm lần đầu, có đọc spec và code prototype. Kết quả: 10/14 mẫu ra cùng SWP. Bốn mẫu lệch: #71 và issue đọc file logger cũ (nay đã tách thành #95, #96) bị chấm 9, vượt trần, thay vì 6, #46 được 6 thay vì 8, #27 được 1 thay vì 2.

Cột "Bạn chốt" là điểm chốt sau khi đối chiếu hai lần chấm của AI. Người học chưa tự chấm lại từng mẫu.

| Issue | Skill chấm (Scope × Complexity → SWP) | Bạn chốt | Lý do |
|---|---|---|---|
| #12 Chặn sửa/xóa log tồn kho và ràng buộc loại event | 2 × 2 → 4 | 2 × 2 → 4 | Giữ. Lần chấm mù ra cùng điểm, và phát hiện thêm việc đổi tên event cũ. Vẫn trong một bảng nên không tăng Scope |
| #71 Khung duyệt/từ chối dùng chung, chạy trong một transaction | 2 × 3 → 6 | 2 × 3 → 6 | Giữ 6 nhưng thu hẹp nội dung. Lần chấm mù ra 9 vì mô tả cũ gồm cả phần áp dụng của mọi loại yêu cầu. Phần đó đã chuyển về issue của từng loại, hai loại chưa có màn hình thì để sau |
| #22 Bảng temperature_policies và đánh giá nhiệt theo phiên bản | 3 × 2 → 6 | 3 × 2 → 6 | Giữ. Hai lần chấm giống nhau: bảng mới, đổi hàm đánh giá, lưu phiên bản ở dòng nhập |
| #26 Chuyển kiểm nhập vào RPC inspect_line | 3 × 2 → 6 | 2 × 3 → 6 | Đổi thành phần, SWP không đổi. Chỉ là một RPC (Scope 2) nhưng có tranh chấp bấm hai lần (Complexity 3) |
| #34 Hộp thoại cách ly/giải phóng/hủy và nhãn chờ duyệt | 3 × 2 → 6 | 3 × 2 → 6 | Giữ. Ba thao tác và thêm trạng thái chờ duyệt, bị từ chối |
| #76 RPC allocate_order khóa lô và kiểm lại số khả dụng | 2 × 3 → 6 | 2 × 3 → 6 | Giữ. Khóa dòng là phần khó nhất của phân bổ |
| #46 Danh sách cảnh báo: đồng hồ hạn, sắp theo hạn, nhận việc, chờ duyệt | 4 × 2 → 8 | 3 × 2 → 6 | Giảm 8 → 6. Màn hình danh sách đã có ở prototype, chỉ thêm trạng thái |
| #49 API lưu nháp và sửa tuyến | 3 × 2 → 6 | 3 × 2 → 6 | Giữ. Prototype mới có API đọc, chưa có tạo và sửa |
| #53 Trần pháp lý trong code và bộ tham số có phiên bản | 2 × 3 → 6 | 3 × 2 → 6 | Đổi thành phần, SWP không đổi. Có hằng số, bảng và kiểm tra ở server (Scope 3), nhưng chỉ là so sánh từng giá trị (Complexity 2) |
| #95 Đọc CSV logger, chống nạp trùng, lưu số đo | 2 × 3 → 6 | 2 × 3 → 6 | Tách từ issue 6 SWP cũ. Lần chấm mù ra 9, vượt trần, nên chia thành đọc file (6) và so ngưỡng (4). Complexity 3 vì chưa có file mẫu |
| #68 Kiểm thử luồng đơn → phân bổ → tuyến → xuất → xác nhận giao | 4 × 2 → 8 | 4 × 2 → 8 | Giữ ở mức trần. Đi qua 5 bước nghiệp vụ và 7 mã loại trừ. Nếu làm quá 2 ngày thì tách theo đơn một dải và đơn nhiều dải |
| #14 Bổ sung index cho các truy vấn tồn, giao hàng, truy vết | 2 × 1 → 2 | 2 × 1 → 2 | Giữ điểm, sửa tiêu chí: phải thử trên dữ liệu lớn, vì dữ liệu mẫu quá nhỏ nên DB có thể không dùng index |
| #27 Sửa lỗi hàng 常温 lệch nhiệt không nhận được | 1 × 2 → 2 | 1 × 1 → 1 | Giảm 2 → 1. Chỉ sửa một nhánh, cách làm đã rõ |
| #29 Tự cách ly hàng 消費期限 đã hết hạn khi nhận | 1 × 2 → 2 | 1 × 2 → 2 | Giữ. Một nhánh, nhưng phải phân biệt đúng hai loại hạn |

## 3. Quy đổi ra giờ

**Cách chọn:** quy từ SWP theo hệ số cố định cho từng loại việc, không ước lượng trực tiếp từng issue.

**Vì sao:** với 74 hạng mục, ước lượng tay từng cái dễ lệch nhau giữa các epic. Dùng hệ số thì khi SWP đổi, giờ đổi theo và ai cũng tính lại được. Đổi lại, cách này kém chính xác với hạng mục cá biệt, nên phải chỉnh hệ số sau Sprint 1.

**Quy tắc:** Giờ = SWP × hệ số.

| Loại việc | Giờ/SWP | Căn cứ |
|---|---|---|
| BE, FE | 3 | Giả định ban đầu: 6 SWP bằng khoảng 3 ngày làm việc, 6 giờ thực mỗi ngày |
| DB | 2,5 | Migration ít phần giao diện và ít vòng sửa hơn |
| QA, BA | 2 | Không có code sản phẩm; thời gian chờ khách không tính vào giờ |

Áp dụng cho mọi hạng mục, không có ngoại lệ (xem cột Giờ trong báo cáo HTML). Giờ đã gồm code, unit test và sửa lỗi của chính hạng mục; **chưa gồm** quản lý dự án, dự phòng, UAT. Hệ số là giả định, chưa có số đo từ dự án thật.

## 4. Tổng theo epic

| Epic | Số issue (sub-issue) | Tổng SWP | Tổng giờ | Ghi chú |
|---|---|---|---|---|
| #1 Nền tảng dữ liệu, audit và phân quyền | 7 (0) | 26 | 71 |  |
| #2 Duyệt chéo dùng chung (maker-checker) | 3 (2) | 20 | 58 |  |
| #3 Chính sách nhiệt và thời hạn giao có phiên bản | 4 (2) | 28 | 81 |  |
| #4 Kiểm nhập (SCR003 入荷検品) | 6 (2) | 27 | 81 |  |
| #5 Tồn kho và cách ly (SCR004 在庫照会・隔離) | 4 (0) | 16 | 48 |  |
| #6 Phân bổ và xuất kho (SCR007 引当・出荷) | 6 (7) | 50 | 138 |  |
| #7 Cảnh báo và thời hạn xử lý 15 phút (SCR008 アラート) | 5 (0) | 22 | 64 |  |
| #8 Dựng và công bố tuyến (SCR009 配車計画) | 6 (4) | 40 | 112 |  |
| #9 Giới hạn giờ lái xe tải 2024 (改善基準告示) | 8 (8) | 73 | 212 | Ràng buộc riêng của đề |
| #10 Nhập nhiệt độ từ file logger | 3 (2) | 18 | 52 |  |
| #11 Làm rõ yêu cầu và kiểm thử tích hợp | 6 (0) | 28 | 56 |  |
| **Tổng** | **58 (27)** | **348** | **973** | 121,6 MD |

Riêng ràng buộc giờ lái 2024 (gồm cả issue làm rõ #64): **220 giờ / 77 SWP**.

## 5. So với estimate LAB-1

LAB-1 ước lượng cả dự án là 795,6 MD, gồm thiết kế, test, UAT, chuyển đổi dữ liệu, quản lý và dự phòng. Không so con số đó với LAB-5 được. Bảng dưới chỉ lấy **các dòng LAB-1 tương ứng với từng epic** (1 MD = 8 giờ, đã gồm unit test và sửa lỗi).

| Phần | LAB-1 (giờ) | LAB-5 (giờ) | Chênh | Vì sao |
|---|---|---|---|---|
| #1 Nền tảng dữ liệu, audit và phân quyền<br>LAB-1: BE nền tảng (3.10) + audit BE của FT-24 (10.4) | 100,8 | 71 | −29,8 | Prototype đã có khung API, RLS và log. Gói bằng chứng và lưu trữ 3 năm nằm trong số LAB-1 nhưng chưa có thiết kế nên chưa chia |
| #2 Duyệt chéo dùng chung (maker-checker)<br>LAB-1: FT-27 Phê duyệt & thông báo (4.5, 4.6) | 67,2 | 58 | −9,2 | Gần bằng nhau. LAB-5 không gồm thông báo email, bù lại có thêm loại yêu cầu mới (PREMISE S-01) |
| #3 Chính sách nhiệt và thời hạn giao có phiên bản<br>LAB-1: FT-25 Master data (4.3, 4.4), LAB-1 tính cả 7 loại master | 145,6 | 81 | −64,6 | LAB-1 tính 7 loại master, LAB-5 chỉ có chính sách nhiệt và chính sách giao |
| #4 Kiểm nhập (SCR003 入荷検品)<br>LAB-1: FT-02 Kiểm tra & nhận hàng (5.3, 5.4) | 112 | 81 | −31 | Luật kiểm nhập đã chạy ở prototype. Phần thêm là ảnh, hàng từ chối/treo và ghi trong một transaction |
| #5 Tồn kho và cách ly (SCR004 在庫照会・隔離)<br>LAB-1: FT-03 Cách ly (5.5, 5.6) + FT-07 Tra cứu tồn (6.7, 6.8) | 107,2 | 48 | −59,2 | Màn hình và API đã có ở prototype, chỉ siết luật và thêm duyệt chéo |
| #6 Phân bổ và xuất kho (SCR007 引当・出荷)<br>LAB-1: FT-09 Allocation (7.3–7.6) + FT-11 Kiểm tra trước xuất (7.9, 7.10) | 236,8 | 138 | −98,8 | Bộ 7 luật loại trừ đã có và đã test ở prototype. Phần còn lại là khóa dòng, gỡ phân bổ, xuất kho. Có thêm xác nhận giao tối thiểu (PREMISE S-04) |
| #7 Cảnh báo và thời hạn xử lý 15 phút (SCR008 アラート)<br>LAB-1: FT-19 Alarm & deviation (8.3, 8.4) | 89,6 | 64 | −25,6 | Danh sách cảnh báo đã có. Hồ sơ sự cố lệch nhiệt nằm trong số LAB-1 nhưng chưa có thiết kế |
| #8 Dựng và công bố tuyến (SCR009 配車計画)<br>LAB-1: FT-14 Lập tuyến (9.1, 9.2) + FT-16 Phát hành lịch (9.6, 9.7) | 201,6 | 112 | −89,6 | App tài xế nhận lịch nằm trong số LAB-1 nhưng chưa có thiết kế. Có thêm việc điểm nghỉ và tách đơn theo dải (PREMISE S-02, S-05) |
| #9 Giới hạn giờ lái xe tải 2024 (改善基準告示)<br>LAB-1: FT-15 Tuân thủ giờ lái (9.3, 9.4, 9.5) | 145,6 | 212 | +66,4 | **Tăng.** LAB-1 gộp thành một engine và một màn hình, chưa tính riêng việc nhập giờ thực tế, kiểm tra lại khi dữ liệu về muộn (PREMISE S-07) và bộ test biên |
| #10 Nhập nhiệt độ từ file logger<br>LAB-1: FT-18 Giám sát nhiệt độ (8.1, 8.2) | 123,2 | 52 | −71,2 | Biểu đồ nhiệt độ chưa có thiết kế. Bảng ngưỡng nhiệt đã tính ở epic chính sách |
| #11 Làm rõ yêu cầu và kiểm thử tích hợp<br>LAB-1: Kiểm thử tích hợp (13.3, 13.4) | 128 | 56 | −72 | LAB-1 tính kiểm thử tích hợp cho cả hệ thống, LAB-5 chỉ cho 2 luồng chính và hiệu năng |
| **Tổng phần so được** | **1457,6** | **973** | **−484,6** |  |

**Đọc bảng này thế nào.** LAB-5 thấp hơn chủ yếu vì hai lý do: prototype đã có sẵn một phần, và phần chưa có thiết kế thì chưa chia. Nó **không** có nghĩa là dự án rẻ hơn LAB-1. Phần tăng thật là epic giờ lái: nếu giữ số LAB-1 thì phần khó nhất của dự án bị thiếu giờ.
