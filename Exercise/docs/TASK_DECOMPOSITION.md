# Task Decomposition — Lab 6

Kế hoạch này chia đề thành các task có đầu ra và điều kiện hoàn tất rõ ràng. Mỗi exercise có checklist riêng trong [`tasks/`](tasks/README.md). Chỉ đánh dấu hoàn tất khi có mã nguồn hoặc bằng chứng tương ứng.

## Thứ tự và phụ thuộc

```mermaid
flowchart LR
  A[Khảo sát repo] --> B[0.1 Auth và React]
  A --> C[0.2 Form và feed realtime]
  B --> D[Sprint 1: Social Feed]
  C --> D
  D --> F[1.2 API và upload security]
  F --> E[1.1 Direct Upload client]
  E --> G[Sprint 2: tích hợp upload]
  A --> H[2.1 MCP server]
  H --> I[2.2 QA agent]
  I --> J[Sprint 3: audit tools]
  B --> K[3.1 CI và governance]
  C --> K
  F --> K
  I --> K
  K --> L[3.2 Career note và bảo vệ]
```

Thứ tự trên là đường đi thuận tiện. Exercise 2 có thể phát triển song song sau khi chốt cấu trúc repo; E2E tích hợp cần ứng dụng và các contract liên quan đã sẵn sàng.

## Mâu thuẫn và giả định trong brief

- **Agent step limit:** ảnh Exercise 2.2 ghi tối đa 20 bước; brief chi tiết ghi 15 bước theo Code Contract/Rubric. Kế hoạch tạm chốt **15** theo brief chi tiết. Đối chiếu rubric chính thức trước khi nộp; nếu là 20, cập nhật code, test và tài liệu đồng bộ.
- **Multer:** brief yêu cầu phiên bản đã vá `>= 2.3.0`, tiêu đề gọi “Multer v2.5”. Xác minh advisory và phiên bản cụ thể trước khi pin. Chỉ cần Multer nếu giữ upload proxy cho avatar.
- **Upload media:** ảnh evidence đi theo direct upload; file không qua RAM của API. Multer là nhánh riêng cho file nhỏ được proxy.
- **MCP:** xác nhận package, phiên bản SDK và dạng output lỗi với API thực tế trước khi viết contract test.
- **Storage:** chọn một provider cho bản triển khai (R2/S3 hoặc Cloudinary), trừ khi rubric yêu cầu hỗ trợ nhiều provider.

## Cổng kiểm chứng chung

- TypeScript: `tsc --noEmit` không lỗi.
- ESLint: không lỗi trong phạm vi repo.
- Vitest: unit/bug reproduction tests đạt.
- Audit: secret/URL và accessibility audit đạt theo phạm vi đã định nghĩa.
- Playwright E2E: luồng chính chạy được trong môi trường kiểm thử.
- Agent loop có giới hạn; mọi tool ghi file cần approval.
- Kết quả chỉ được ghi vào [`VERIFICATION.md`](VERIFICATION.md) sau khi lệnh thực sự chạy.

## Thứ tự thực hiện

1. Khảo sát cấu trúc, package manager, scripts, env names và lỗi legacy.
2. Làm Exercise 0.1, 0.2 rồi tích hợp Sprint 1.
3. Làm Exercise 1.2 để có API ký upload, sau đó Exercise 1.1 cho client direct upload; cuối cùng tích hợp Sprint 2.
4. Làm Exercise 2.1, sau đó Exercise 2.2 và Sprint 3.
5. Thiết lập Exercise 3.1 để kiểm chứng toàn repo; bổ sung CI khi các lệnh chạy local.
6. Hoàn thiện Exercise 3.2, AI failure audit và phần bảo vệ bằng bằng chứng của dự án.
