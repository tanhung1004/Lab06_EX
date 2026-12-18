# Ex3.2 — Sáu kỹ năng tạo lợi thế cho web developer (2026)

## Bối cảnh và cách đọc số liệu

[Stack Overflow Developer Survey 2025](https://survey.stackoverflow.co/2025/ai) ghi nhận 46% người trả lời không tin độ chính xác của kết quả AI; đây là khảo sát ý kiến, không phải tỷ lệ lỗi của mọi đoạn code AI. [GitHub Octoverse 2026](https://blog.github.com/news-insights/octoverse/octoverse-commits-pushes-reach-new-highs-in-2026-as-developers-build-with-agents/) ghi nhận TypeScript đạt 3,62 triệu người đóng góp hằng tháng trong giai đoạn tháng 9/2025 đến tháng 9/2026; chỉ số này đo hoạt động trên GitHub. [Nghiên cứu Stanford Digital Economy Lab, tháng 8/2026](https://digitaleconomy.stanford.edu/app/uploads/2026/08/Canaries_August2026.pdf) ước tính việc làm của nhóm 22–25 tuổi trong các nghề tiếp xúc AI thấp hơn 19% so với xu hướng đối chứng; không thể diễn giải thành “mọi vị trí lập trình viên mới giảm 19%”.

## 1. TypeScript strict và schema runtime

Kiểu tĩnh bắt lỗi lúc viết code; Zod kiểm tra dữ liệu thực đi qua ranh giới mạng. Lab 6 dùng schema chung tại `Exercise/shared/contracts/src/` cho payload ký upload và bài đăng, cùng TypeScript strict ở frontend và backend. Đây là bằng chứng cụ thể hơn việc chỉ ghi “biết TypeScript” trên CV.

## 2. Kiến trúc component và vòng đời React

Lab 6 chia xác thực, feed, realtime và form vào các module riêng. `Ex_0/src/feed/usePusherDelta.ts` dọn subscription khi unmount; `Ex_0/src/feed/feedReducer.ts` ghép delta theo `_id`. Ứng viên cần giải thích được luồng dữ liệu và cleanup thay vì chỉ dựng màn hình.

## 3. Backend, dữ liệu và bảo mật

`Ex_1/src/app.ts` xác thực Firebase ID token, xác minh object trước khi lưu bài. `Ex_1/src/storage.ts` ký URL ngắn hạn và kiểm tra metadata; `Ex_1/src/upload.ts` giới hạn avatar 5 MB. Các quyết định này cho thấy khả năng kiểm soát ranh giới tin cậy ở server.

## 4. CI/CD và khả năng quan sát

`.github/workflows/ci.yml` chạy typecheck, lint, unit test, audit, build và Playwright E2E. Kiểm chứng tự động giúp phát hiện lỗi tích hợp khi thay đổi code. Dự án hiện chưa có tracing hoặc dashboard production, nên chưa thể tuyên bố đã triển khai observability đầy đủ.

## 5. Kỷ luật kiểm chứng mã AI

Số liệu Stack Overflow về mức độ tin tưởng nhắc rằng output AI cần được đọc, chạy và kiểm tra theo contract. Lab 6 dùng `Exercise/docs/VERIFICATION.md` để chỉ ghi lệnh đã chạy; `Exercise/shared/contracts/src/media.test.ts` kiểm tra giới hạn upload và magic bytes. Giá trị nằm ở khả năng phát hiện giả định sai, không phải tốc độ tạo code thuần túy.

## 6. MCP tooling và accessibility

`Ex_2/src/tools.ts` khai báo tool có input/output schema, chặn đường dẫn thoát repo và trả lỗi `isError`. `Ex_0` dùng dialog, label và button semantic. Bộ quét source của MCP chỉ gợi ý vấn đề; cần kiểm tra bằng trình duyệt và người dùng thực trước khi kết luận đạt WCAG.

## Giới hạn

Các số liệu thị trường ở trên có phạm vi mẫu riêng và không chứng minh một công nghệ tự nó bảo đảm việc làm. Repo chứng minh kỹ năng thông qua mã nguồn và các gate; các dịch vụ Firebase, MongoDB, R2/S3 và Pusher cần cấu hình thật để đánh giá tích hợp end-to-end với backend.
