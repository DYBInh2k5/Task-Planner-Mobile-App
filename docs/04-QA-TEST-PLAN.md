# QA Test Plan — Task Planner Mobile App

**Dự án:** Task Planner Mobile App  
**Role phụ trách:** QC  

---

## 1. Phạm vi kiểm thử
- **Backend API (`backend/`):** Kiểm thử tích hợp toàn bộ endpoints `/health`, `/api/auth/*`, `/api/tasks/*`, `/api/study-plans/*` bằng Jest với SQLite `:memory:`.
- **Mobile App (`mobile/`):** Kiểm tra TypeScript (`tsc --noEmit`), Unit Test cho Zustand stores, và kiểm thử giao diện/luồng nghiệp vụ trên thiết bị Android (Android CLI / Mozark).

---

## 2. Ma trận Test Cases

| ID | Nhóm | Kịch bản kiểm thử | Kết quả mong đợi | Trạng thái |
| :--- | :--- | :--- | :--- | :--- |
| TC-01 | Health | `GET /health` | Trả về `200 OK`, `status: "OK"` | Automated (Jest) |
| TC-02 | Auth | `POST /api/auth/register` với thông tin hợp lệ | `201`, trả về `token` và `user.id` (number) | Automated (Jest) |
| TC-03 | Auth | `GET /api/auth/me` với Bearer token | `200`, trả về thông tin user, không lộ `password` | Automated (Jest) |
| TC-04 | Auth | `POST /api/auth/login` đúng & sai mật khẩu | Sai trả về `400`; đúng trả về `200` + `token` | Automated (Jest) |
| TC-05 | Auth | `PUT /api/auth/preferences` cập nhật cài đặt | `200`, lưu và trả về `preferences` mới | Automated (Jest) |
| TC-06 | Tasks | Tạo, liệt kê, hoàn thành (`completedAt` tự set), thống kê, xóa | Tất cả trả về đúng status và dữ liệu đồng bộ | Automated (Jest) |
| TC-07 | Study Plans | Tạo plan, lấy chi tiết, thêm session, hoàn thành session | `progress.completedSessions` & `studiedMinutes` tự cập nhật đúng | Automated (Jest) |
| TC-08 | Mobile UI | Onboarding → Login → Dashboard → Tasks → Study → Stats → Profile | Điều hướng mượt, không crash, không lỗi render | Manual / Mozark |

---

## 3. Hướng dẫn chạy kiểm thử tự động

### Backend Integration Tests
```bash
cd backend
npm test
```

### Mobile TypeCheck & Tests
```bash
cd mobile
npx tsc --noEmit
npm test
```
