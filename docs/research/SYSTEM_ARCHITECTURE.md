# Kiến trúc và ranh giới dữ liệu

Trang chính dùng hash router trong js/app.js → lessons.json và config/model.json → iframe bài. Nội dung Python → tools/build_all.py → HTML tĩnh. MathJax dựng công thức, JSXGraph dựng hình; nhiều bài dùng thêm ảnh dựng sẵn. mastery.js xử lý kiểm tra qua bài, lesson-bridge.js thông báo cho trang cha, progress.js lưu tiến độ. Kho dữ liệu câu hỏi độc lập trong data/.

Xưởng trong lab/ dùng mô-đun ES thuần → model.mjs sinh đề và chọn kỹ năng → app.mjs hiển thị, lưu sự kiện trên thiết bị. SVG và thanh trượt hoạt động với tọa độ nguyên từ −5 đến 5. Trang giáo viên dùng bộ nhớ phiên và tải CSV riêng; đóng trang có thể mất dữ liệu. Không có kho tổng hợp tập trung. Service worker chỉ đăng ký trong lab/ và lưu danh sách tệp hữu hạn. Mỗi thay đổi tài nguyên phải tăng phiên bản cache.

Máy chủ tài khoản cũ là Apps Script bên ngoài. Bản phát triển tắt mặc định, giữ khả năng cấu hình dịch vụ riêng cho đơn vị khi xác định xong chủ quản, quyền truy cập và vòng đời dữ liệu. Không gửi dữ liệu thử tới dịch vụ gốc.
