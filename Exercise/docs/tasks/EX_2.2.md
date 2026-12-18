# Exercise 2.2 — ToolLoopAgent, Playwright MCP và DevTools MCP

## Mục tiêu

Điều phối agent QA có giới hạn để thu thập bằng chứng UI/accessibility/performance và đề xuất sửa lỗi an toàn.

## Task list

- [ ] **Resolve step limit:** rubric ảnh ghi 20, brief chi tiết ghi 15; xác nhận với rubric chính thức. Hiện kế hoạch tạm dùng 15.
- [ ] **Agent loop:** dùng ToolLoopAgent/SDK đã chốt và cấu hình `stopWhen` tối đa theo rubric; thêm budget nếu SDK hỗ trợ.
- [ ] **Approval gate:** yêu cầu `toolApproval` cho mọi thao tác ghi/sửa file (ví dụ `applyPatch`); audit tools read-only không cần quyền ghi.
- [ ] **Tool connections:** kết nối Playwright MCP cho snapshot/accessibility và DevTools MCP cho console/network/performance khi có môi trường chạy.
- [ ] **Evidence-first output:** agent ghi bước đã làm, trang/route, lỗi, bằng chứng, file đề xuất sửa và lý do.
- [ ] **Failure handling:** timeout, server/tool unavailable và lỗi trang phải trả trạng thái rõ; không tự vòng lặp vô hạn.
- [ ] **Tests:** giới hạn step, approval trước mutate, lỗi tool, timeout và không gọi patch khi chưa duyệt.

## Đầu ra

- QA agent bounded loop.
- Cấu hình MCP browser tools.
- Report/patch proposal có thể review.

## Điều kiện hoàn tất

- Agent dừng ở step limit theo rubric.
- Không ghi file trước approval.
- Kết quả có bằng chứng từ browser tool, không tuyên bố accessibility/performance đạt nếu chưa đo.

## Kiểm chứng cần ghi

- Unit test step/approval behavior.
- Một lần QA chạy trên feed, kèm route và kết quả snapshot/console.

## Phụ thuộc

Exercise 2.1 có server/tool contracts; cần ứng dụng frontend chạy được để audit UI.
