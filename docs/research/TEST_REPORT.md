# Phiếu kiểm thử kỹ thuật

Mốc đối chiếu 3903203. Đã chạy kiểm tra mô hình Python, lõi toán đồ thị, hình LaTeX, ký hiệu và cú pháp công thức. Bộ snapshot cũ lệch 139 mục ngay tại mốc xuất phát; tái lập bảng băm từ worktree baseline độc lập sau khi so byte 139 HTML và danh mục. Không sửa học liệu để ép khớp kiểm thử.

Bộ node tests/test-vector.mjs: 6 nhóm đạt, gồm 105 phép so đáp số, khởi tạo rỗng, cập nhật sau đúng/sai, ưu tiên kỹ năng chưa làm, cửa sổ 6 lượt, thời điểm ôn. Dữ liệu tổng hợp SYNTHETIC.

Kiểm thử Chromium trên localhost: 360, 768 và 1366 px. Đã đi qua trang chính, tổng quan, chương trình, lớp 10/11/12, từ vựng, tiến độ, tài khoản, tìm kiếm và mở một bài vectơ. Các ca kiểm tra phòng học mới gồm chỉnh tọa độ, đổi ngôn ngữ, nộp đáp số, tải lại, ngắt mạng sau khi cache sẵn, chuyển chế độ và xuất một CSV DEMO. Ba kích thước đều đạt trong lần so trước/sau. Không thay cho Android vật lý. Âm thanh phụ thuộc giọng trình duyệt và chưa nghe kiểm chứng.

Cả 13 nhóm tests/run_all.py đạt sau khi khôi phục snapshot theo mốc xuất phát. Đã thử thêm phục hồi phiên CSV, bài điền từ song ngữ và tính thống kê với dữ liệu SYNTHETIC. Chạy python tools/analyze_session.py FILE.csv để mô tả. Chỉ thêm --independent sau khi kiểm tra phân nhóm độc lập, phân bố, thiếu dữ liệu và đã cài SciPy. Khi đủ phương sai, xuất khoảng Welch 95%, p hai phía và Hedges g xấp xỉ; không dùng tùy chọn cho phân nhóm theo lớp.

Không có thử nghiệm học sinh. Chưa chứng minh offline cho toàn bộ site, tính chính xác sư phạm của mọi bài, an toàn backend bên ngoài, độ tin cậy thống kê hay hiệu quả trên lớp.

11/12/2026. node tests/test-trial.mjs kiểm tra ba kỹ năng yếu giả định trên hai chế độ, giới hạn 18 lượt, sai mã người/nhóm/loại phiên, thay biến thể và thừa lượt. tests/test-trial-ui.py dùng Chromium ở 360, 768, 1366 px, chạy trọn 18 lượt DEMO, mở lại ngoại tuyến sau khi đã tải, đổi người trên cùng thiết bị, tải JSON, đối chiếu đúng và từ chối nhầm mã. Cả ba kích thước đạt. Trong quá trình thử đã sửa lỗi đọc liên kết chứa fragment khi ngoại tuyến và lỗi chuyển sang mã thứ hai trong cùng trang. Bộ test-vector.mjs và luồng hồi quy test-vector-ui.py cũng đạt. Kiểm thử dùng dữ liệu tổng hợp; chưa dùng Android vật lý hoặc dữ liệu học sinh.
