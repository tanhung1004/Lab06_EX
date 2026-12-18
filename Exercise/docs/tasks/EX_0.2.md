# Exercise 0.2 — Native FormData, Stable Keys và Delta Feed

## Mục tiêu

Sửa upload multipart trong browser, React reconciliation và cập nhật feed realtime.

## Task list

- [ ] **Khảo sát:** tìm form upload, `postDat`, các `.map()` trong feed và Pusher subscribe/bind hiện có.
- [ ] **Browser FormData:** bỏ package Node `form-data` khỏi code chạy browser; tạo `FormData` native.
- [ ] **Multipart request:** bỏ header `Content-Type` tự đặt cho multipart để browser tự sinh boundary; xử lý response/error.
- [ ] **JSX cleanup:** sửa typo `postDat`, gỡ `console.log` khỏi JSX và thêm key ổn định (`post._id`, story author id phù hợp).
- [ ] **Semantic controls:** đổi clickable `<div>` thành `<button>` hoặc phần tử semantic phù hợp; thêm accessible name và trạng thái khi cần.
- [ ] **Delta contract:** xác định payload/event type và xử lý upsert theo `_id`, deduplicate; quyết định cách xử lý update/delete nếu các event đó có trong backend.
- [ ] **Realtime hook:** tách subscribe khỏi render; tránh stale closure/race condition khi initial fetch và event đến đồng thời.
- [ ] **Cleanup:** unbind event/channel và dispose connection đúng ownership; không disconnect shared singleton khi component khác còn dùng.
- [ ] **Regression tests:** kiểm tra thêm mới không trùng, cập nhật post, cleanup và không refetch toàn `/posts` cho mỗi delta.

## Đầu ra

- Browser upload dùng FormData native.
- Feed có key ổn định và component/action semantic.
- Hook/service Pusher có contract, merge và cleanup rõ ràng.

## Điều kiện hoàn tất

- Không còn Node-only FormData hoặc multipart boundary viết tay trong browser.
- Lỗi typo và key warning được xử lý.
- Realtime event hợp nhất chính xác theo `_id`; initial load vẫn có thể fetch danh sách ban đầu.
- Listener không còn hoạt động sau cleanup; không có full collection refetch theo từng event.

## Kiểm chứng cần ghi

- Unit tests cho FormData/request builder và delta reducer/hook.
- Network inspection xác nhận browser tự tạo multipart boundary.
- Kiểm tra console trong feed flow và ghi kết quả.

## Phụ thuộc

Exercise 0.1 cho app setup/type conventions. Sprint 1 tích hợp UI hoàn chỉnh sau bài này.
