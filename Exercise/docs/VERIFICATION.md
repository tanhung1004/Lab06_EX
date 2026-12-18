# Verification Log

## 2026-12-18 — Ex2/Ex3 working tree

| Gate | Command | Observed result |
|---|---|---|
| TypeScript | `npm run typecheck` | Passed for contracts, web, API, and MCP. |
| Lint | `npm run lint` | Passed for web. MCP and API lint rules are not yet configured. |
| Unit | `npm run test` | Passed: 2 files, 4 tests. |
| Build | `npm run build` | Passed for contracts, web, API, and MCP. |
| Dependency audit | `npm run audit` | Failed: critical MongoDB driver advisories inherited from required Mongoose 8. |
| E2E | `npm run e2e` | Browser binary missing locally; Chromium installation started. |

The GitHub Actions workflow has not been observed running yet. The audit gate is expected to fail until the Mongoose/driver compatibility decision is resolved; no green CI result is claimed.

Chỉ ghi kết quả từ lệnh đã chạy trên checkout/commit được nêu. Không dùng trạng thái dự kiến làm bằng chứng đạt.

## Mẫu lần chạy

### YYYY-MM-DD — `<commit hash hoặc working tree>`

| Cổng | Lệnh | Kết quả | Ghi chú/bằng chứng |
|---|---|---|---|
| Typecheck | `npm run typecheck` | Chưa chạy |  |
| Lint | `npm run lint` | Chưa chạy |  |
| Unit tests | `npm run test` | Chưa chạy |  |
| Audit | `npm run audit` | Chưa chạy |  |
| E2E | `npm run e2e` | Chưa chạy |  |

## 2026-12-18 — Exercise 0, working tree trước commit cuối

| Cổng | Lệnh | Kết quả | Ghi chú/bằng chứng |
|---|---|---|---|
| Typecheck | `npm run typecheck` | Đạt | Strict TypeScript cho `Exercise/Ex_0`. |
| Lint | `npm run lint` | Đạt | ESLint và jsx-a11y/React Hooks rules cho frontend. |
| Production build | `npm run build` | Đạt | Vite build thành công; Pusher được tách chunk riêng. |
| Unit tests | — | Chưa chạy | Chưa tạo test suite trong chặng này. |
| Audit | — | Chưa chạy | MCP audit thuộc Sprint 3. |
| E2E | — | Chưa chạy | Playwright thuộc Exercise 3. |

Đây là ghi nhận cho Exercise 0; các cổng của toàn repo chưa được thiết lập/chạy.
