# Sáu kỹ năng tạo khác biệt cho web developer

Brief Exercise 3.2 mô tả các kỹ năng được đánh giá cao trong bối cảnh AI hỗ trợ viết code. Bài nộp nên giải thích mỗi kỹ năng bằng ví dụ cụ thể từ Lab 6, thay vì chỉ liệt kê tên công nghệ.

## 1. TypeScript strict và schema runtime

TypeScript giúp phát hiện sai kiểu trong lúc phát triển; Zod kiểm tra dữ liệu thực đi qua form, API và MCP. Trong Lab 6, có thể minh họa bằng contract xin upload được dùng để validate cả client lẫn server.

## 2. Kiến trúc component hiện đại

Biết chia UI thành component/hook có trách nhiệm rõ ràng, quản lý vòng đời effect và phân biệt code chạy client/server. Ví dụ: tách feed, auth, realtime và upload thay vì gom vào một component.

## 3. Backend vững và bảo mật

Kiểm tra danh tính và dữ liệu ở server, giới hạn quyền upload, bảo vệ secret, và xử lý XSS/CSRF/session phù hợp kiến trúc. Ví dụ Lab 6: ID token, presigned URL ngắn hạn, MIME/size validation và không đưa storage key vào bundle.

## 4. CI/CD và quan sát hệ thống

Tự động hóa typecheck, lint, unit/E2E tests; biết đọc log, lỗi console và telemetry để tìm nguyên nhân. Ví dụ: CI kiểm tra flow upload và realtime feed trên mỗi thay đổi.

## 5. Kỷ luật kiểm chứng code AI

Đọc diff, tìm giả định, tái hiện bug và viết test trước khi tin output AI. Dùng `AI_FAILURE_AUDIT.md` để ghi một lỗi AI thật, cách phát hiện và bằng chứng bản sửa.

## 6. MCP tooling và accessibility

Biết tạo tool có schema, giới hạn quyền và đưa kết quả lỗi có cấu trúc; đồng thời xây UI dùng được với bàn phím và công nghệ hỗ trợ. Ví dụ: MCP audit tool tìm control không semantic, sau đó xác minh bằng Playwright/accessibility snapshot.

## Liên hệ với dữ liệu trong đề

Ảnh bài tập dẫn nguồn Stack Overflow, GitHub Octoverse và Stanford. Khi nộp báo cáo, hãy trích dẫn đúng nguồn và năm theo tài liệu giảng viên cung cấp; không biến số liệu trong slide thành kết luận rộng hơn nếu chưa có nguồn gốc/phạm vi khảo sát.
