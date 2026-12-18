# Exercise 0.1 — React 19, TypeScript Strict và Auth Hygiene

## Mục tiêu

Loại bỏ mount API cũ và vòng lặp đăng ký Firebase auth; chuẩn hóa type/runtime validation và form accessibility.

## Task list

- [ ] **Khảo sát:** tìm entry point React, cấu hình TS, Firebase init và component đăng nhập/đăng ký.
- [ ] **React 19 mount:** chuyển sang `createRoot` từ `react-dom/client`; xác nhận chỉ có một root mount.
- [ ] **Type safety:** bật strict TypeScript cho app; định nghĩa type dữ liệu form và trạng thái auth.
- [ ] **Runtime validation:** tạo Zod schemas cho sign-in/sign-up payload; hiển thị lỗi validation thân thiện.
- [ ] **Firebase modular:** thay namespace API bằng Modular SDK; giữ cấu hình public ở `VITE_*` và không đưa admin/storage secret vào client.
- [ ] **Auth lifecycle:** đặt `onAuthStateChanged` trong auth provider/hook, subscribe một lần theo vòng đời và unsubscribe khi cleanup; không phụ thuộc username/input.
- [ ] **Accessible form:** xóa `<center>`; dùng `<form onSubmit>`, label liên kết bằng `useId`, thông báo lỗi được liên kết qua `aria-describedby`.
- [ ] **Accessible dialog:** dùng `<dialog>` native với tên, mô tả, focus/close behavior phù hợp; xác nhận keyboard interaction.
- [ ] **Regression coverage:** test validation, submit, auth loading/signed-in/signed-out và không tạo listener mới khi gõ.

## Đầu ra

- React entry point hiện đại.
- Auth client modular và hook/provider có cleanup.
- Form/dialog có schema và accessibility markup.
- Tests tái hiện lỗi subscribe theo từng phím.

## Điều kiện hoàn tất

- Không còn `ReactDOM.render`.
- Auth observer không bị đăng ký lại khi input đổi; cleanup được kiểm chứng.
- Typecheck đạt; payload sai bị schema từ chối.
- Có thể thao tác form bằng bàn phím; label và lỗi có quan hệ truy cập được.

## Kiểm chứng cần ghi

- `npm run typecheck` (hoặc script tương ứng trong workspace).
- Unit tests cho auth subscription và form validation.
- Kiểm tra thủ công keyboard/focus của dialog; ghi browser và kết quả.

## Phụ thuộc

Khảo sát repo và xác định phiên bản React/Firebase hiện có. Cấu hình Firebase thật cần có ở môi trường chạy, không commit file `.env`.
