# Exercise 1.2 — Express 5 Signing API và Multer Security

## Mục tiêu

Xây backend async an toàn cho signing/media endpoints; loại bỏ callback/connection flags cũ và bảo vệ nhánh upload proxy nếu có. Đây là nền API cho client ở Exercise 1.1.

## Task list

- [ ] **Backend setup:** dùng Express 5 và Mongoose 8; kết nối từ env đã validate, không truyền các connection flags lỗi thời.
- [ ] **Auth middleware:** xác minh Firebase Bearer ID token ở server; trả 401 khi thiếu/sai token.
- [ ] **Request validation:** dùng schema runtime cho MIME allowlist và `size <= 5 MB`; trả 400 cho input sai.
- [ ] **Signing route:** triển khai `POST /api/v2/media/sign`, buộc Content-Type vào signature và thời hạn không quá 300 giây.
- [ ] **Post route/model:** tạo strict schema cho owner, media URL/key, caption và timestamps; index theo query/sort feed thực tế.
- [ ] **Async errors:** dùng async/await theo Express 5; bổ sung một error handler chung với response không làm lộ stack/secrets.
- [ ] **Multer decision:** chỉ thêm Multer nếu cần proxy avatar nhỏ; nếu direct upload cho mọi media thì ghi rõ không có route Multer.
- [ ] **Multer guard (nếu dùng):** xác minh advisory và phiên bản patched hiện hành, pin dependency; giới hạn file size, allowlist, kiểm tra magic bytes thay vì tin filename/MIME client.
- [ ] **Realtime publish:** phát delta sau khi persistence thành công; không phát trước commit DB.
- [ ] **Tests:** 401 auth, 400 validation, hết hạn/chữ ký, giới hạn file/magic bytes (nếu có), DB/error path và event sau khi save.

## Đầu ra

- API Express 5, auth middleware, schema/model, storage signer và error middleware.
- Nếu có upload proxy: Multer guard có giới hạn và kiểm tra nội dung thực.
- API tests với fake storage/DB phù hợp.

## Điều kiện hoàn tất

- Request không hợp lệ bị chặn server-side.
- Không có credential trong response/client bundle.
- Không còn GridFS middleware hoặc Mongoose callback API cũ.
- Async rejection được xử lý tập trung.
- Multer chỉ xuất hiện khi có route proxy; phiên bản cài đáp ứng advisory đã kiểm tra.

## Kiểm chứng cần ghi

- Vitest/Supertest cho API status và validation.
- Test file boundary/magic bytes nếu có Multer.
- Ghi version/package advisory đã xác minh trong PR/commit notes.

## Phụ thuộc

Chốt provider và media contract trước khi code. Firebase Admin config, MongoDB và storage credentials cần được khai báo ngoài Git; Exercise 1.1 dùng signing API này.
