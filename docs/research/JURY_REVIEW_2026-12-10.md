# Phiếu thẩm định lại của cố vấn • 10/12/2026

**Kết luận xét hồ sơ:** nguyên mẫu có thể trình diễn. Chưa đủ minh chứng để dự báo giải tỉnh. Điểm dễ bị chất vấn nhất là tác giả của phần kỹ thuật cốt lõi, sau đó là phép kiểm chứng tác động riêng của đề xuất thích ứng. Giá trị sử dụng của kho đề nằm ở việc học sinh có thể tự luyện và tự kiểm tra. Kho đề dùng câu hỏi của Bộ và không được tính là học liệu do nhóm học sinh sáng tạo.

Căn cứ đối chiếu: bảng 20 mục tại [LEGAL_COMPLIANCE.md](LEGAL_COMPLIANCE.md), Phụ lục 2 quy chế cấp quốc gia, trang 25–27. Chưa xác minh phiếu chấm tỉnh riêng. Bảng dưới ghi nhận mức minh chứng theo năm nhóm, không quy đổi thành giải hay tổng điểm chính thức.

| Nhóm, điểm tối đa theo khung đối chiếu | Nhận định ban đầu | Sau sửa | Điều kiện để cải thiện hồ sơ |
|---|---|---|---|
| Vấn đề kỹ thuật · 10 | Có giả định về mạng, điện thoại và tự học của học sinh miền núi. | Đã có tình huống lỗi cụ thể của thuật toán. Chưa đo tần suất ngoài lớp. | Sau phê duyệt, thu nhu cầu ẩn danh, ghi số thiết bị và tình huống có thật. Chọn một nhu cầu ưu tiên. |
| Thiết kế và phương pháp · 15 | Hai chế độ học dùng chung nội dung. | Có quy tắc phân lượt củng cố và phép thử tái lập. | Học sinh tự đề xuất hai phương án, dự đoán ưu/nhược và chọn tiêu chí trước khi xem kết quả. |
| Chế tạo và thử nghiệm · 20 | Có bản chạy và bộ kiểm thử. Lỗi chọn mãi kỹ năng yếu đầu tiên. | Với 60 lượt đều sai, ba kỹ năng đều được thử 20 lượt. Có kiểm thử điểm, thời gian và phục hồi bài thi. | Học sinh tự triển khai phần đã chọn, ghi commit, kiểm tra bằng điện thoại thật, lưu lần thất bại và bản sửa. |
| Sáng tạo · 20 | Cơ chế dựa trên quy tắc và điểm có trọng số. | Có thể chỉ rõ cơ chế đã sửa và điều kiện phát huy. Chưa đo tác động tới việc nắm kiến thức. | So sánh luân phiên cố định với ưu tiên kỹ năng yếu cùng nội dung và thời lượng. Tách điểm Toán khỏi thuật ngữ tiếng Anh. |
| Trình bày và phỏng vấn · 35 | Chưa quan sát học sinh độc lập thuyết trình, sửa lỗi, giải thích dữ liệu. | Có mã nguồn, ngân hàng đề có xuất xứ và ca thử cho buổi phản biện. | Chuẩn bị poster ẩn danh. Cho học sinh chọn một ca thất bại, tự tái hiện, đọc kết quả và giải thích giới hạn. Chưa cho điểm phỏng vấn. |

## Quyết định thiết kế và bằng chứng

- Trước sửa, sau khi cả ba kỹ năng đều có lượt, hàm chọn phần tử đầu tiên dưới ngưỡng. Chuỗi toàn sai giữ kỹ năng 0 được chọn lặp lại. Sau sửa, trong số các kỹ năng còn cần củng cố, ưu tiên kỹ năng có lần thử xa nhất. Khi chỉ còn một kỹ năng yếu vẫn có thể gặp lại ngay. Ca thử dùng dữ liệu SYNTHETIC độc lập với học sinh.
- Ngân hàng thi có 44 câu nguồn, 22 câu mỗi năm. Mỗi đề giữ 12 câu chọn đáp án, 4 nhóm đúng/sai, 6 câu ngắn. Trong từng phần, lấy đều hai năm rồi xáo thứ tự. Sinh 24 ứng viên, ưu tiên số chủ đề khác nhau lớn nhất, sau đó chọn tổng bình phương tần số chủ đề nhỏ nhất. Tần số mất cân đối làm đại lượng này tăng. Quy tắc ưu tiên độ phủ, chưa có tham số năng lực hoặc độ khó thực nghiệm.
- Kết quả hiển thị câu trả lời, khóa chấm, nguồn năm/mã/phần/câu, điểm từng câu và ba chủ đề mất nhiều điểm nhất. Không dùng một đề ghép để kết luận học lực hay dự báo điểm thi thật. Một câu có thể thuộc nhiều chủ đề. Nhãn chính và hai đề nguồn giới hạn độ chính xác của gợi ý.
- Ca kiểm thử 1.000 lượt sinh đề, không lặp câu trong đề, tỷ lệ nguồn, tổng điểm 10 hoặc 0, các mức điểm đúng/sai, số thập phân và các giá trị trống. Trình duyệt ở 360, 768, 1366 px kiểm tra chọn đáp án, giữ bài khi tải lại, ảnh câu hỏi, nộp bài, bảng điểm, hết giờ và mở hai bộ đề. Mô phỏng màn hình nhỏ khác với đo trên máy Android thật.
- Đáp án nằm trong ứng dụng chạy cục bộ. Mục đích là tự luyện. Câu sử dụng ảnh để giữ đúng công thức và hình; trình đọc màn hình cần bản phiên âm toán học có kiểm định. Học sinh có thể dùng thao tác phóng to trên điện thoại. Mô-đun thi chưa công bố khả năng hoạt động ngoại tuyến.

## Ba việc có ảnh hưởng lớn nhất đến khả năng tranh giải

1. **Học sinh làm chủ một thay đổi cốt lõi.** Mỗi tác giả ghi giả thuyết về tình huống thuật toán chọn chưa tốt, định nghĩa đầu vào, viết một ca kiểm thử trước, tự sửa và so sánh kết quả. Giữ lịch sử công việc thực tế. Giáo viên kiểm tra bằng một tình huống mới khi phỏng vấn.
2. **Đo hiệu quả chuyển giao.** Sau khi trường duyệt kế hoạch và hoàn tất đồng ý tham gia, so sánh hai chế độ trên cùng kỹ năng vectơ, nội dung và thời lượng. Dùng câu chưa từng luyện để đo trước, sau và sau một khoảng trì hoãn thống nhất. Chỉ định trước điểm Toán làm kết quả chính, điểm thuật ngữ làm kết quả phụ. Báo số bỏ cuộc và sai lệch thiết bị. Xem [quy trình thực nghiệm](EXPERIMENT_PROTOCOL.md). Không dùng lượt thi thử tự chọn làm nhóm đối chứng.
3. **Kiểm định chất lượng ngân hàng.** Tổ Toán rà từng nhãn, hình cắt và khóa chấm, đánh dấu câu có bút tích. Đánh giá độ khó độc lập trước khi so sánh điểm giữa các đề ghép. Giáo viên hỗ trợ chuyên môn, học sinh tự giải thích nguyên lý ghép và hạn chế. Trước khi nộp, kiểm tra điều kiện sử dụng bản chụp bên thứ ba và khai báo đúng phần AI thực hiện.

**Trạng thái riêng:** mô-đun thi thử được kiểm thử kỹ thuật; nghiên cứu trên học sinh chưa hoàn thành; hồ sơ dự thi tỉnh chưa đủ căn cứ nghiệm thu.
