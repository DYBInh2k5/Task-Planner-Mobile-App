# Product Requirements Document (PRD) — Task Planner Mobile App

**Phiên bản:** 1.0  
**Dự án:** Task Planner Mobile App  
**Repository:** `DYBInh2k5/Task-Planner-Mobile-App`  
**Role phụ trách:** BA / PM  

---

## 1. Tổng quan & Mục tiêu sản phẩm

**Task Planner Mobile App** là ứng dụng di động hỗ trợ người dùng cá nhân quản lý công việc hàng ngày (Task Management) và lập kế hoạch học tập có mục tiêu (Study Planning) trên nền tảng React Native, kết nối với REST API Node.js + SQLite.

### Vấn đề cần giải quyết
- Người dùng (sinh viên, nhân viên văn phòng) thường tách rời công việc cần làm (to-do) và kế hoạch học tập dài hạn, dẫn đến khó theo dõi thời gian thực tế và tiến độ hoàn thành.
- Cần một ứng dụng gọn nhẹ, giao diện trực quan, hỗ trợ phân loại độ ưu tiên, theo dõi phiên học và thống kê tiến độ tập trung.

### Mục tiêu phiên bản v1.0 (MVP)
1. Đăng ký, đăng nhập bảo mật bằng JWT và tự động duy trì phiên đăng nhập.
2. Quản lý công việc (CRUD, lọc theo trạng thái/độ ưu tiên/danh mục, tìm kiếm, ghi nhận thời điểm hoàn thành).
3. Quản lý kế hoạch học tập (tạo lộ trình theo môn, mục tiêu phút/ngày, thêm phiên học, đánh dấu hoàn thành & tự động tính tiến độ).
4. Dashboard tổng quan, màn hình Khám phá (mẫu kế hoạch & mẹo học tập), Thống kê tiến độ thực tế từ API, và Cài đặt cá nhân hóa.

---

## 2. Đối tượng người dùng (Personas)

| Persona | Nhu cầu chính | Tính năng sử dụng nhiều nhất |
| :--- | :--- | :--- |
| **Sinh viên / Học viên** | Lập lịch ôn thi theo môn, chia nhỏ phiên học hàng ngày, theo dõi số phút đã học. | Study Plans, Sessions, Stats |
| **Người đi làm** | Quản lý task công việc & cá nhân theo mức độ ưu tiên (`urgent`, `high`, `medium`, `low`) và deadline. | Tasks, Dashboard, Quick Actions |

---

## 3. User Stories & Acceptance Criteria (AC)

### Epic 1: Onboarding & Authentication (Xác thực)
- **US-01 (Onboarding):** Là người dùng mới, tôi muốn xem 3 slide giới thiệu tính năng chính khi mở app lần đầu để hiểu cách sử dụng.
  - **AC:** Chỉ hiển thị ở lần mở đầu tiên; lưu trạng thái `hasSeenOnboarding = true` vào `AsyncStorage`.
- **US-02 (Đăng ký):** Là người dùng mới, tôi muốn đăng ký tài khoản bằng tên, email và mật khẩu (>= 6 ký tự).
  - **AC:** Validate email hợp lệ, mật khẩu >= 6 ký tự, email không trùng lặp; mật khẩu được hash bằng `bcryptjs`; trả về JWT (`7d`) và `user.id` hợp lệ.
- **US-03 (Đăng nhập & Auto-login):** Là người dùng đã có tài khoản, tôi muốn đăng nhập và được tự động vào Dashboard ở những lần mở app sau.
  - **AC:** Lưu `token` và `user` vào `AsyncStorage`; khi token hết hạn hoặc trả về 401, xóa storage và điều hướng về màn hình Login.

### Epic 2: Task Management (Quản lý công việc)
- **US-04 (Tạo công việc):** Tôi muốn tạo công việc mới với tiêu đề, mô tả, độ ưu tiên (`low`, `medium`, `high`, `urgent`), danh mục (`work`, `personal`, `study`, `health`, `other`), thời gian ước tính và hạn hoàn thành.
  - **AC:** Tiêu đề bắt buộc; dữ liệu lưu gắn với `userId` của người đang đăng nhập; danh sách task cập nhật ngay lập tức.
- **US-05 (Cập nhật & Hoàn thành công việc):** Tôi muốn chuyển trạng thái công việc (`todo` → `in-progress` → `completed` / `cancelled`) hoặc chỉnh sửa nội dung.
  - **AC:** Khi chuyển sang `completed` lần đầu, hệ thống tự động ghi nhận `completedAt`.
- **US-06 (Tìm kiếm, Lọc & Xóa):** Tôi muốn tìm kiếm theo tiêu đề, lọc theo trạng thái và xóa công việc không cần thiết (có hộp thoại xác nhận).

### Epic 3: Study Plan Management (Kế hoạch học tập)
- **US-07 (Tạo kế hoạch học tập):** Tôi muốn tạo kế hoạch theo môn học với ngày bắt đầu, ngày kết thúc (`endDate > startDate`) và mục tiêu phút/ngày.
  - **AC:** Backend kiểm tra `endDate > startDate`; khởi tạo `progress` với 0 phiên học.
- **US-08 (Phiên học & Tiến độ):** Tôi muốn thêm các phiên học (chủ đề, thời lượng phút, ghi chú) và đánh dấu hoàn thành từng phiên.
  - **AC:** Hook `beforeSave` của Sequelize tự động tính lại `totalSessions`, `completedSessions`, `totalMinutes`, `studiedMinutes`.

### Epic 4: Dashboard, Explore, Stats & Settings
- **US-09 (Dashboard):** Hiển thị lời chào theo user, mục tiêu hiện tại, Quick Actions (Thêm mới, Lọc/Tìm kiếm, Kế hoạch học, Thống kê) và danh sách công việc gần đây.
- **US-10 (Explore):** Cho phép tìm kiếm và áp dụng nhanh các mẫu kế hoạch học tập / công việc gợi ý.
- **US-11 (Stats):** Hiển thị số liệu thực tế từ Backend: tỷ lệ hoàn thành Task, phân bổ theo trạng thái, tổng số phút đã học trên Study Plans.
- **US-12 (Profile & Settings):** Xem thông tin cá nhân, chỉnh sửa tùy chọn thông báo/ngôn ngữ/giao diện và đăng xuất an toàn.

---

## 4. Yêu cầu phi chức năng (NFR)
- **Bảo mật:** Mật khẩu hash bằng `bcryptjs` (salt rounds = 12), xác thực Bearer JWT, giới hạn request (`express-rate-limit`: 100 req / 15 phút), bảo vệ HTTP headers bằng `helmet`.
- **Hiệu năng:** Thời gian phản hồi API < 300ms cho các thao tác CRUD cục bộ; đánh index trên `(userId, status)`, `(userId, dueDate)`, `(category)` trong bảng `tasks`.
- **Độ tin cậy:** Toàn bộ API chính phải có Integration Test tự động bằng Jest đạt 100% pass trước khi merge.
