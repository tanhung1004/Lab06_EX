# Exercise 2.1 — Building a Custom MCP Server

## Mục tiêu

Tạo MCP server v2 với tool schema rõ ràng, transport an toàn và lỗi tool có thể xử lý mà không làm chết tiến trình.

## Task list

- [ ] **Chốt SDK:** xác minh tên package, phiên bản, API `registerTool`, schema Zod và output contract từ docs/package đang dùng.
- [ ] **Server bootstrap:** tạo entry point và shutdown behavior; nếu dùng stdio, giữ stdout chỉ chứa frame JSON-RPC.
- [ ] **Tool registration:** đăng ký tool tường minh với description, input schema, output schema và handler.
- [ ] **Error contract:** phân biệt validation/runtime error với lỗi protocol; trả dạng được SDK hỗ trợ (`isError`, content và structured output nếu được hỗ trợ).
- [ ] **Logging:** chuyển log/debug sang stderr ở stdio mode.
- [ ] **Filesystem scope:** mọi file tool nhận đường dẫn qua root guard; chặn path traversal, symlink escape nếu có rủi ro.
- [ ] **HTTP transport (nếu rubric yêu cầu):** bind `127.0.0.1`; allowlist Origin và trả 403 khi mismatch.
- [ ] **Tests:** tool discovery/schema, valid/invalid input, tool error, stdout protocol cleanliness và path escape.

## Đầu ra

- MCP server có entry point và tool được schema hóa.
- Transport config theo stdio; HTTP chỉ khi cần.
- Protocol/security tests.

## Điều kiện hoàn tất

- Client MCP kết nối và gọi tool thành công.
- stdout không chứa text log ngoài protocol.
- Input sai được báo lỗi rõ; lỗi dự kiến không kết thúc process.
- Tool không đọc/ghi ngoài repo.

## Kiểm chứng cần ghi

- Unit tests cho handlers và protocol integration test với MCP client.
- Ghi phiên bản SDK, transport đã bật và output shape được test.

## Phụ thuộc

Chốt monorepo root và công nghệ trước khi cài. Sprint 3 thêm hai audit tools trên server này.
