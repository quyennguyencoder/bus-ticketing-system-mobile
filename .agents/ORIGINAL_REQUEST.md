# Original User Request

## 2026-06-23T08:48:18Z

Dự án này nhằm mục đích chuyển đổi (migrate) các UI Components và Pages còn lại từ dự án web (HTML/React/Tailwind) sang dự án di động React Native (sử dụng NativeWind).

Working directory: D:\dev\projects\bus-ticketing-react-native
Integrity mode: benchmark

## Requirements

### R1. Migrate UI Components
Chuyển đổi các file trong `src/components` (như Badge, Select, EmptyState, Spinner...) từ thẻ HTML (`div`, `span`, `button`, `input`...) sang các component của React Native (`View`, `Text`, `TouchableOpacity`, `TextInput`...). Hãy thay thế `lucide-react` bằng `lucide-react-native`. 

### R2. Migrate Pages (Screens)
Chuyển đổi các màn hình trong `src/app` (bao gồm `login.tsx`, `register.tsx`, `search.tsx`, `checkout.tsx`, `(tabs)/...`, `trip/[id].tsx`) từ HTML sang React Native. Giữ lại cấu trúc điều hướng của Expo Router.

### R3. Giữ nguyên Business Logic
Không thay đổi logic quản lý state của Zustand (`useAuthStore`, v.v.) hay các lệnh gọi API qua Axios. Bạn chỉ cần điều chỉnh lớp View (giao diện).

### R4. Xử lý TypeScript Errors
Sau khi thay đổi mã nguồn, hãy chạy `npx tsc --noEmit` để phát hiện và sửa các lỗi cú pháp TypeScript liên quan đến việc thay thế HTML Elements bằng React Native Elements.

## Acceptance Criteria

### Verification Programmatic
- [ ] Khi chạy lệnh `npx tsc --noEmit` trong thư mục dự án, không có lỗi TypeScript nào liên quan đến HTML elements (như `HTMLDivElement` hay `React.HTMLAttributes`).
- [ ] Tìm kiếm chuỗi (ví dụ dùng PowerShell `Select-String`) cho các thẻ `div`, `span`, `button`, `input` trong thư mục `src/components` và `src/app` trả về kết quả rỗng (tức là đã xóa sạch thẻ HTML gốc).
- [ ] Các import từ `lucide-react` đã được chuyển hết sang `lucide-react-native`.
