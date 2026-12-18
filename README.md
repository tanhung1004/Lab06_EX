# Lab06_EX — Social Evidence Feed

Dự án nâng cấp ứng dụng feed xã hội từ mã legacy thành ứng dụng TypeScript có xác thực, tải media an toàn, cập nhật realtime và quy trình kiểm chứng tự động. Repo cũng có MCP server và QA agent để rà soát lỗi bảo mật, accessibility và chất lượng code.

## Mục tiêu

- Sửa các lỗi React/Firebase và feed trong Exercise 0.
- Tải media trực tiếp lên object storage qua presigned URL; lưu metadata trong MongoDB.
- Xây MCP audit tools và agent có giới hạn bước, cần người duyệt trước khi ghi file.
- Ghi quy tắc repo, audit lỗi AI và kỹ năng nghề nghiệp trong các tài liệu Markdown.

## Cấu trúc dự kiến

```text
.
├── .github/workflows/ci.yml       # typecheck, lint, unit tests, E2E
├── AGENTS.md                      # hướng dẫn cho người và coding agents
├── AI_FAILURE_AUDIT.md            # nhật ký lỗi AI có bằng chứng
├── Exercise/
│   ├── shared/contracts/          # schema Zod dùng chung
│   ├── Ex_0/                      # React/Vite client và tests
│   ├── Ex_1/                      # Express/Mongoose API và tests
│   ├── Ex_2/                      # MCP tools, agent và tests
│   ├── Ex_3/                      # career note và Playwright E2E
│   └── docs/                      # kế hoạch, prompt log, xác minh
└── .gitignore
```

Chi tiết phạm vi và thứ tự thực hiện nằm trong [Exercise/docs/TASK_DECOMPOSITION.md](Exercise/docs/TASK_DECOMPOSITION.md). Đây là khung làm việc; các package, source code và workflow chỉ được coi là hoàn thành khi đã được triển khai và chạy kiểm chứng.

## Cách làm việc

1. Đọc `AGENTS.md` và `Exercise/docs/TASK_DECOMPOSITION.md`.
2. Kiểm tra cấu trúc, scripts và dependency hiện có trước khi sửa.
3. Hoàn thành theo từng exercise/sprint; cập nhật tài liệu và tests cùng lúc.
4. Chỉ ghi kết quả kiểm chứng đã chạy thật vào `Exercise/docs/VERIFICATION.md`.
5. Ghi lỗi AI có thật, bản sửa, test và commit tương ứng trong `AI_FAILURE_AUDIT.md`.

## Trạng thái

Khung tài liệu ban đầu. Chưa có bằng chứng rằng ứng dụng, CI hoặc các bài kiểm thử đã được triển khai.
