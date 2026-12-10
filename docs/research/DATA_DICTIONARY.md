# Từ điển dữ liệu

Dữ liệu luyện cục bộ: skill (số nguyên 0–2 tương ứng tọa độ, độ dài, tích vô hướng); ok (đúng/sai); at (mili giây Unix, để xác định thứ tự và hạn ôn). Không thu tên, lớp, địa chỉ, định vị. Trên thiết bị dùng chung các lượt cùng chế độ có thể bị trộn. Dùng hồ sơ trình duyệt mới riêng cho mỗi người khi thử nghiệm.

Nhật ký xuất từ máy học sinh gồm mode, skill, correct và at_ms. Không tự nối hai thiết bị. Thẻ điền từ có lịch 1, 3, 7 ngày khi trả lời đúng, sau một phút khi sai.

CSV phiên: type (DEMO để tập thao tác hoặc RESEARCH khi được duyệt), session (UUID), participant (UUID), arm (fixed/adaptive), pre, post (0–10). post rỗng nghĩa là chưa đo. Chỉ các cặp đủ điểm mới tham gia tính mức tiến bộ trung bình. Một dòng cho một người; bảng đối chiếu danh tính nếu cần do giáo viên giữ riêng và kiểm soát truy cập. Không gửi CSV lên GitHub.

Biểu mẫu mở rộng ghi riêng mã phiên, mã người, điểm CLIL, đề chuyển giao, điểm trễ, số lần luyện, phút thực học và lý do thiếu. Đồng hồ trên thiết bị có thể sai. Không dùng dấu thời gian để suy ra trí thông minh hoặc xếp loại chính thức.

### Nhật ký lượt luyện vectơ v1

Tệp JSON giữ version=1, assignment (kind DEMO/RESEARCH, session và id là mã UUID, arm là fixed/adaptive), responses theo thứ tự. Mỗi lượt có skill (0 tọa độ, 1 độ dài, 2 tích vô hướng), variant (số lượt trước đó của kỹ năng), answer (đáp số người học). Giữ tối đa 18 lượt; không có tên, thời điểm tuyệt đối hay định danh trường lớp. Số thứ tự sự kiện được dùng để tái hiện thứ tự chọn kỹ năng. RESEARCH vẫn là dữ liệu giả danh cần quản lý riêng. CSV điểm và JSON nhật ký ghép bằng mã phiên, mã người, nhóm và loại phiên. Khi thay đổi quy tắc hoặc bộ sinh, phải giữ bộ đọc v1 cho nhật ký đã phát hành hoặc tạo phiên bản mới.
