# Quy tắc chọn kỹ năng và cách tái hiện

Với từng kỹ năng, lấy tối đa sáu lượt gần nhất, xếp cũ trước. Gán trọng số wᵢ=i từ 1 đến n; cᵢ=1 khi đúng, 0 khi sai. S=(1+Σwᵢcᵢ)/(2+Σwᵢ). Một lần đúng cho 2/3; tiếp theo sai cho 2/5. Chưa có lượt phải hiển thị “chưa có dữ liệu”. S là chỉ số vận hành, chưa hiệu chuẩn thành xác suất nắm vững.

1. Ưu tiên kỹ năng chưa có lượt. 2. Trong các kỹ năng có S<0,72 hoặc dưới ba lượt, chọn kỹ năng có lần thử xa nhất theo thứ tự sự kiện. 3. Khi cả ba đạt, gợi ý ôn kỹ năng có lần làm xa nhất và thông báo nếu đã qua ba ngày. 4. Chế độ cố định luân phiên theo số lượt, dùng cùng bộ sinh đề. Mỗi chế độ có khóa lưu riêng. Luồng quyết định được ghi ra màn hình tại mỗi lượt.

So sánh: quy tắc thuần đơn giản nhưng ít phân biệt bằng chứng mới; điểm có trọng số phản ứng nhanh hơn và nhạy với chuỗi câu dễ. Mastery Learning cho phép củng cố trước khi chuyển; ngưỡng 0,72 là giả định cần phân tích nhạy cảm. Ôn cách quãng ở đây mới có mốc ba ngày. Knowledge tracing cần dữ liệu tuần tự, phân tách theo người học và kiểm định dự báo; hiện chưa đủ dữ liệu huấn luyện. Không dùng thời gian trả lời trong công thức.

Rủi ro: khi chỉ một kỹ năng yếu, học sinh có thể gặp lại kỹ năng này liên tiếp; các biến thể lặp theo chu kỳ. Kiểm tra tỷ lệ bị kẹt và dùng đề chuyển giao độc lập. Lệnh tái hiện: node tests/test-vector.mjs.


```mermaid
flowchart TD
 A[Nhận lượt làm] --> B{Chế độ cố định?}
 B -->|Có| C[Luân phiên ba kỹ năng]
 B -->|Không| D{Có kỹ năng chưa thử?}
 D -->|Có| E[Chọn kỹ năng chưa thử]
 D -->|Không| F{Thiếu lượt hoặc dưới ngưỡng?}
 F -->|Có| G[Củng cố]
 F -->|Không| H[Ôn kỹ năng lâu nhất]
```

## Lộ trình sau đăng nhập • 11/12/2026

Trang Tổng quan và Tiến độ dùng cùng một quy tắc. Lấy khối đã chọn rõ trên máy; nếu chưa chọn, dùng lớp ghi trên tài khoản. Trong khối này, tìm lần mở gần nhất của một bài còn mở và chưa hoàn thành. Khi chưa có bài dở, dùng thứ tự chương trình và các bài tiên quyết đã khai báo. Thẻ ôn tập hiển thị riêng: xét kết quả nộp gần nhất của từng bài, chọn bài có lượt nộp gần đây nhất dưới 70%. Hiển thị điểm và mức luyện làm căn cứ. Ngưỡng này là lựa chọn thiết kế để gợi ý ôn, cần đánh giá bằng dữ liệu thực. Một lượt mở bài chỉ cho biết em đã truy cập; không suy ra số phút học, vị trí đọc hay năng lực. Dùng dữ liệu SYNTHETIC để thử trình duyệt bằng tests/test-learning-plan.py. Chức năng này do AI hỗ trợ triển khai trên bản cố vấn.
