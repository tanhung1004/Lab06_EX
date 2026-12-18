# Sprint integration tasks

Sprint là phần ghép các exercise thành trải nghiệm hoàn chỉnh. Hoàn thành exercise riêng chưa đồng nghĩa sprint đã đạt.

## Sprint 1 — Social Evidence Feed

### Mục tiêu

Ghép UI feed gồm stories, form upload evidence và post stream; đảm bảo tương tác semantic và cập nhật realtime.

### Task list

- [ ] Xây `StoriesStrip`, `EvidenceUploadForm`, `PostStream` và `PostCard` theo component boundaries.
- [ ] Thêm loading, empty, error, retry và signed-out states.
- [ ] Dùng nút semantic cho Like/Verify/Share; đặt accessible name; dùng `aria-pressed` cho toggle state.
- [ ] Đảm bảo focus-visible và kích thước tương tác theo yêu cầu rubric; kiểm tra keyboard.
- [ ] Kết nối `useFeed` với initial fetch và delta hook; xử lý event đến trong lúc fetch.
- [ ] Lazy-load media phù hợp; không hiển thị URL chưa được kiểm tra nếu có nguy cơ.
- [ ] Viết component/integration tests; kiểm tra warning/error console trên luồng chính.

### Hoàn tất khi

- Feed render dữ liệu, empty/error states và realtime delta hoạt động.
- Nút có semantic/name/trạng thái; thao tác bàn phím được.
- Không có console warning/error trong luồng được kiểm tra.

## Sprint 2 — Signed Direct Media Upload

### Mục tiêu

Tích hợp client + API + storage cho upload evidence an toàn.

### Task list

- [ ] Kết nối auth token với `POST /api/v2/media/sign`.
- [ ] Validate file ở client để UX tốt; validate lại tại API để bảo mật.
- [ ] Hiển thị progress; kiểm tra response của signing API và storage PUT.
- [ ] Sau PUT thành công, gọi `POST /api/v2/posts` bằng JSON metadata.
- [ ] Chỉ thêm post/feed delta sau khi server xác nhận lưu thành công.
- [ ] Kiểm thử MIME sai, size vượt ngưỡng, thiếu auth, signer/storage failure và retry/cancel behavior.
- [ ] Dùng fake signer/storage trong CI; không cần cloud secret thật để chạy E2E.

### Hoàn tất khi

- Browser tải binary trực tiếp storage; API nhận metadata sau upload.
- Mỗi lỗi trả trạng thái rõ, không tạo post mồ côi ngoài chính sách đã định.
- E2E kiểm chứng happy path và status code quan trọng.

## Sprint 3 — Web-Dev Audit và QA Agent

### Mục tiêu

Dùng MCP tools để audit repo/feed và cung cấp kết quả có thể review.

### Task list

- [ ] Implement `check_env_leaks`: phát hiện pattern secret, `.env` bị track/không ignore và URL Heroku cũ; tránh in giá trị secret nguyên văn.
- [ ] Implement `audit_wcag_buttons`: tìm control click không semantic, button thiếu accessible name và image thiếu alt; lọc false positives phù hợp.
- [ ] Tạo test fixture có lỗi cố ý; xác nhận tool báo lỗi có cấu trúc nhưng process vẫn sống.
- [ ] Chạy audit trên repo thật và ghi findings với file/line, không ghi secrets.
- [ ] Chạy Playwright MCP snapshot trên route feed; tạo report bằng chứng.
- [ ] Nếu dùng `applyPatch`, chỉ đề xuất patch rồi đợi user approval trước khi sửa file.

### Hoàn tất khi

- Hai audit tools có schema/test và output có thể hành động.
- Findings được kiểm tra thủ công; false positives được ghi nhận.
- QA agent có step limit và approval gate.
