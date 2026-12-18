# AI Failure Audit

Nhật ký này ghi lại lỗi AI **đã xảy ra và được kiểm chứng** trong quá trình làm Lab 6. Không điền ví dụ giả như sự cố thật. Mục này chiếm 15% điểm theo brief được cung cấp.

## Bản ghi lỗi

Sao chép mẫu dưới đây cho mỗi lỗi đã xác nhận:

### [ID] Tiêu đề ngắn — YYYY-MM-DD

- **Prompt:** câu lệnh hoặc yêu cầu liên quan (loại bỏ secret và dữ liệu riêng tư).
- **Output sai:** phần đề xuất/code sai, kèm file hoặc dòng nếu có.
- **Nguyên nhân kỹ thuật:** vì sao lỗi xảy ra và ảnh hưởng của nó.
- **Cách sửa thủ công:** thay đổi đã thực hiện và lý do.
- **Bằng chứng:** lệnh/test đã chạy và kết quả.
- **Commit:** `<hash thật>` — điền sau khi commit chứa bản sửa được tạo.

## Checklist cho buổi bảo vệ 3 phút

### Phase 1 — 60 giây, không dùng AI

- Giải thích luồng xin presigned URL → tải trực tiếp lên storage → lưu metadata.
- Nêu vì sao bỏ GridFS và chữ ký ngắn hạn giới hạn quyền upload như thế nào.

### Phase 2 — 60 giây, dùng AI có kiểm soát

- Chọn một lỗi hoặc thay đổi có thể kiểm chứng.
- Yêu cầu AI nêu giả định và bằng chứng; tự kiểm tra code và test.
- Trình bày kết quả đúng/sai và cách sửa.

### Phase 3 — 60 giây

- Giải thích lựa chọn type, cleanup realtime, xác thực và giới hạn upload.
- Trỏ tới test và commit thực tế hỗ trợ phần trình bày.

## Trạng thái

Chưa có bản ghi lỗi AI thực tế. Hãy thêm bản ghi sau khi có lỗi được tái hiện và kiểm chứng.
