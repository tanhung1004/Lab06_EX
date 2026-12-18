# Hướng dẫn làm việc trong repository

## Mục đích

Repository này triển khai Lab 6 theo các exercise trong rubric: sửa frontend legacy, xây pipeline upload media, tạo MCP audit tools/QA agent và bổ sung kiểm chứng CI.

## Trước khi sửa

- Đọc README và `Exercise/docs/TASK_DECOMPOSITION.md`.
- Xem cấu trúc thực tế và các `package.json` hiện có; không giả định cây thư mục trong tài liệu đã được triển khai.
- Tìm `AGENTS.md` gần thư mục đang sửa nhất. Hướng dẫn ở thư mục con có thể bổ sung hoặc thu hẹp hướng dẫn này.
- Chia thay đổi thành phạm vi nhỏ; không ghi kết quả test hoặc commit hash chưa tồn tại.

## Quy tắc kỹ thuật

- Frontend: React 19, TypeScript strict, Vite, Firebase Modular SDK và schema runtime Zod.
- Backend: Express 5, Mongoose 8, xác thực Firebase ID token ở server và kiểm tra dữ liệu đầu vào.
- MCP/agent: đăng ký tool với schema; giới hạn vòng lặp bằng `stopWhen`; yêu cầu phê duyệt người dùng trước khi ghi/sửa file.
- Media: trình duyệt gửi file trực tiếp tới object storage bằng URL/chữ ký ngắn hạn. Không đưa storage secret vào bundle client.
- Form upload trên trình duyệt dùng `FormData` native, không tự đặt multipart boundary.
- Danh sách React cần key ổn định; tương tác dùng phần tử HTML có ngữ nghĩa và tên truy cập được.
- Listener realtime phải có chủ sở hữu rõ ràng và cleanup đúng vòng đời. Delta cần chống trùng theo `_id`.
- Không dùng `ReactDOM.render`, `gridfs-stream`, `multer-gridfs-storage`, callback Mongoose kiểu cũ hoặc connection flags đã lỗi thời.
- Không commit `.env`, credential, token, presigned URL còn hiệu lực hoặc dữ liệu cá nhân.

## Bảo mật media

- Validate MIME và byte size ở server; MIME do client khai báo không đủ để xác nhận nội dung file.
- Ràng buộc loại nội dung vào chữ ký upload và đặt thời hạn không quá 300 giây theo rubric.
- Nếu có route proxy avatar qua Multer, giới hạn kích thước, kiểm tra magic bytes và dùng phiên bản đã xác minh bản vá bảo mật tại thời điểm cài.
- Chỉ lưu URL và metadata cần thiết sau khi upload thành công; kiểm tra `response.ok` ở mọi bước fetch.

## Lệnh và kiểm chứng

Các lệnh chuẩn dự kiến ở workspace `Exercise/`:

```sh
npm run typecheck
npm run lint
npm run test
npm run audit
npm run e2e
npm run verify
```

Chỉ dùng lệnh đã được khai báo trong `package.json`. `verify` phải chạy typecheck, lint, unit tests, audit và E2E theo cấu hình repo. Cập nhật `Exercise/docs/VERIFICATION.md` bằng lệnh, kết quả và commit thực tế.

## Quy tắc sửa file và agent

- Agent phải giới hạn số bước; rubric yêu cầu `stopWhen` với tối đa 15 bước cho QA agent.
- Tool có thể ghi/sửa file phải đi qua phê duyệt người dùng (`toolApproval`).
- MCP stdio: stdout chỉ dành cho JSON-RPC; log và chẩn đoán ghi stderr.
- MCP HTTP nếu được bật: chỉ bind localhost và kiểm tra `Origin` theo cấu hình cho phép.
- Công cụ audit phải giới hạn đường dẫn trong repo và chống path traversal.
- Lỗi đầu vào hoặc lỗi runtime dự kiến phải được trả về có cấu trúc; không làm dừng tiến trình MCP.

## Hoàn tất thay đổi

- Thêm hoặc cập nhật kiểm thử phù hợp với thay đổi.
- Chạy các lệnh kiểm chứng liên quan và ghi kết quả thật.
- Giữ commit nhỏ, có thông điệp mô tả một mục đích. Không viết trước commit hash trong audit.
- Không tuyên bố đạt WCAG/production-ready chỉ dựa trên lint hoặc một snapshot; ghi rõ phạm vi kiểm tra.
