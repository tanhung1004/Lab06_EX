# Exercise 3.1 — AGENTS.md Standard và Verification CI Gates

## Mục tiêu

Đặt hướng dẫn repo rõ ràng và tự động chặn thay đổi không đạt typecheck, lint, unit tests, audit hoặc E2E.

## Task list

- [ ] **Repo contract:** ghi stack, cấu trúc, cách cài/chạy, scripts, conventions, giới hạn bảo mật và PR expectations trong root `AGENTS.md`.
- [ ] **Hierarchy:** thêm AGENTS.md thư mục con chỉ khi có hướng dẫn riêng; ghi rõ phạm vi kế thừa.
- [ ] **Workspace scripts:** thống nhất `typecheck`, `lint`, `test`, `audit`, `e2e`, `verify` và làm cho từng lệnh chạy local.
- [ ] **CI workflow:** tạo GitHub Actions workflow với Node/package manager đúng lockfile; chạy install, typecheck, lint, Vitest, audit và Playwright E2E.
- [ ] **Browser setup:** cài browser/deps Playwright trong CI; lưu report khi fail nếu phù hợp.
- [ ] **Secret hygiene:** không in env secrets trong logs; chỉ dùng GitHub Actions secrets cho credential cần thiết, ưu tiên fake service trong tests.
- [ ] **Commit practice:** tạo commit nhỏ theo mục tiêu, message mô tả thay đổi; không yêu cầu hash giả định trong docs.
- [ ] **CI verification:** chạy workflow trên branch/PR và sửa lỗi cho đến khi các gate pass.

## Đầu ra

- `AGENTS.md` và workflow CI.
- Package scripts/documentation đồng bộ.
- CI run link/status làm bằng chứng.

## Điều kiện hoàn tất

- Cùng lệnh CI chạy local được.
- CI thực thi đủ các gate rubric yêu cầu.
- Workflow không báo pass khi bước bị skip hoặc lỗi bị nuốt.
- `VERIFICATION.md` ghi commit và kết quả run thật.

## Kiểm chứng cần ghi

- Lệnh local `npm run verify`.
- Link/ID GitHub Actions run và commit tested.

## Phụ thuộc

Scripts và tests của Exercise 0–2; workflow sẽ chưa chạy hữu ích trước khi các scripts tương ứng tồn tại.
