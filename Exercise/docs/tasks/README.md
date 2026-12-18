# Checklist theo từng bài

Mỗi file dưới đây mô tả phạm vi, thứ tự task, đầu ra, điều kiện hoàn tất, kiểm chứng và phụ thuộc. Các checklist đang ở trạng thái **chưa triển khai**; đánh dấu `[x]` chỉ sau khi hoàn thành thực tế.

| Bài | Task plan | Phụ thuộc chính |
|---|---|---|
| Exercise 0.1 | [React 19, TypeScript và Auth](EX_0.1.md) | Khảo sát repo |
| Exercise 0.2 | [FormData và realtime feed](EX_0.2.md) | Khảo sát repo |
| Sprint 1 | [Social Evidence Feed](SPRINTS.md#sprint-1--social-evidence-feed) | Exercise 0.1, 0.2 |
| Exercise 1.2 | [Signing API và upload security](EX_1.2.md) | Backend env, contract media |
| Exercise 1.1 | [Direct media upload](EX_1.1.md) | Exercise 0.1/0.2, signing API của 1.2 |
| Sprint 2 | [Tích hợp media pipeline](SPRINTS.md#sprint-2--signed-direct-media-upload) | Exercise 1.1, 1.2 |
| Exercise 2.1 | [Custom MCP server](EX_2.1.md) | Cấu trúc repo và phiên bản SDK đã chốt |
| Exercise 2.2 | [Bounded QA agent](EX_2.2.md) | Exercise 2.1, MCP browser tools |
| Sprint 3 | [Web-dev audit tools](SPRINTS.md#sprint-3--web-dev-audit--qa-agent) | Exercise 2.1, feed chạy được |
| Exercise 3.1 | [AGENTS.md và CI gates](EX_3.1.md) | Scripts và test commands của workspace |
| Exercise 3.2 | [Career skills 2026](EX_3.2.md) | Số liệu/nguồn do đề hoặc giảng viên cung cấp |

## Quy tắc dùng checklist

- Giữ nguyên task chưa làm ở `[ ]`; không đánh dấu hoàn tất chỉ vì đã tạo file khung.
- Ghi test hoặc lệnh cụ thể ở cột/bullet kiểm chứng.
- Nếu rubric chính thức khác kế hoạch, cập nhật tài liệu và ghi rõ quyết định.
- Ghi sự cố AI thực tế trong `../../../AI_FAILURE_AUDIT.md`; không tạo ví dụ giả.
