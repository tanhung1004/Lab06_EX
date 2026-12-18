# Exercise 1.1 — Replacing GridFS with Presigned Storage

## Mục tiêu

Thay lưu binary trong MongoDB/GridFS bằng tải trực tiếp từ client lên object storage; backend chỉ cấp quyền ngắn hạn và lưu metadata.

## Task list

- [ ] **Chọn provider:** chọn R2/S3 hoặc Cloudinary cho bản đầu; ghi endpoint, CORS và public/CDN URL strategy.
- [ ] **Định nghĩa contract:** schema request xin ký (MIME, size), response (URL, method/headers, object key, expiry) và metadata post.
- [ ] **Client xin quyền upload:** gọi signing API do Exercise 1.2 cung cấp với auth token, MIME và size; validate response theo contract.
- [ ] **Client upload:** PUT binary trực tiếp lên storage, kiểm tra status/response, sau đó POST metadata về API.
- [ ] **UI states:** hiển thị tiến độ, lỗi, hủy upload nếu hỗ trợ và trạng thái thành công; không tạo post nếu upload binary thất bại.
- [ ] **Persistence:** chỉ lưu URL/key và metadata cần thiết; không lưu file binary trong document.
- [ ] **CORS/config:** cấu hình storage cho origin cần thiết và phương thức/headers chính xác.
- [ ] **Tests:** mock storage signer và kiểm tra happy path, lỗi ký, lỗi PUT, hết hạn và metadata invalid.

## Đầu ra

- Client direct-upload flow ba bước: xin chữ ký → upload trực tiếp → lưu metadata.
- UI tiến độ upload và contract dùng chung với API.
- Test không phụ thuộc credential production.

## Điều kiện hoàn tất

- File evidence không đi qua RAM của Express server.
- Signature giới hạn loại nội dung, thời gian và object scope.
- Client kiểm tra lỗi ở từng HTTP request; không lưu post khi upload thất bại.
- Server không tiết lộ secret trong JSON response hoặc bundle client.

## Kiểm chứng cần ghi

- Unit/API tests cho signer và contract.
- E2E hoặc fake storage cho chuỗi sign → PUT → create post.
- Kiểm tra bundle client không chứa secret; kiểm tra CORS cho origin dự kiến.

## Phụ thuộc

Auth client từ Exercise 0.1; post/feed contract từ Exercise 0.2; signing API từ Exercise 1.2.
