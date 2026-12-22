# User Flows & Screen Specifications

**Dự án:** Task Planner Mobile App  
**Role phụ trách:** BA / UI-UX  

---

## 1. Luồng điều hướng tổng thể (App Navigation Flow)

```mermaid
flowchart TD
    Start["Mở App (LoadingScreen)"] --> CheckOnboarding{"Đã xem Onboarding?"}
    CheckOnboarding -- "Chưa" --> Onboarding["OnboardingScreen (3 slides)"]
    Onboarding --> CheckAuth
    CheckOnboarding -- "Rồi" --> CheckAuth{"Đã có JWT hợp lệ?"}
    CheckAuth -- "Chưa" --> AuthStack["AuthStack: LoginScreen / RegisterScreen"]
    AuthStack -->|"Đăng nhập/Đăng ký thành công"| MainTabs
    CheckAuth -- "Rồi" --> MainTabs["MainTabs + Custom BottomNavigation"]

    MainTabs --> Dashboard["DashboardScreen"]
    MainTabs --> Explore["ExploreScreen (Templates & Tips)"]
    MainTabs --> Tasks["TaskStack: TaskListScreen -> TaskDetailScreen"]
    MainTabs --> Study["StudyStack: StudyPlanListScreen -> StudyPlanDetailScreen"]
    MainTabs --> Stats["StatsScreen (Thống kê thực tế)"]
    MainTabs --> Profile["ProfileScreen -> SettingsScreen"]
    MainTabs --> ContentDetail["ContentDetailScreen"]
```

---

## 2. Danh sách màn hình & Đặc tả chức năng

| STT | Màn hình | File | Chức năng chính |
| :--- | :--- | :--- | :--- |
| 1 | `LoadingScreen` | `mobile/src/screens/LoadingScreen.tsx` | Kiểm tra `hasSeenOnboarding` và `token` trong `AsyncStorage`. |
| 2 | `OnboardingScreen` | `mobile/src/screens/OnboardingScreen.tsx` | 3 slides giới thiệu app, nút "Bỏ qua" / "Bắt đầu". |
| 3 | `LoginScreen` | `mobile/src/screens/LoginScreen.tsx` | Form đăng nhập Email/Password, validate input, chuyển sang Đăng ký. |
| 4 | `RegisterScreen` | `mobile/src/screens/RegisterScreen.tsx` | Form đăng ký Tên, Email, Mật khẩu, Xác nhận mật khẩu. |
| 5 | `DashboardScreen` | `mobile/src/screens/DashboardScreen.tsx` | Hero card mục tiêu hiện tại, Quick Actions, gợi ý & danh sách việc cần làm. |
| 6 | `TaskListScreen` | `mobile/src/screens/TaskListScreen.tsx` | Danh sách task, tìm kiếm, lọc theo trạng thái, mở `TaskFormModal`, xóa task. |
| 7 | `TaskDetailScreen` | `mobile/src/screens/TaskDetailScreen.tsx` | Xem chi tiết task, đổi trạng thái nhanh, chỉnh sửa thông tin. |
| 8 | `StudyPlanListScreen` | `mobile/src/screens/StudyPlanListScreen.tsx` | Danh sách kế hoạch học tập, thanh tiến độ, tạo mới & xóa kế hoạch. |
| 9 | `StudyPlanDetailScreen` | `mobile/src/screens/StudyPlanDetailScreen.tsx` | Xem tiến độ, thêm phiên học (`sessions`), đánh dấu hoàn thành phiên học. |
| 10 | `ExploreScreen` | `mobile/src/screens/ExploreScreen.tsx` | Tìm kiếm & tạo nhanh các mẫu kế hoạch học tập / công việc gợi ý. |
| 11 | `StatsScreen` | `mobile/src/screens/StatsScreen.tsx` | Thống kê thực tế từ API: tỷ lệ hoàn thành Task, phân bổ trạng thái, phút học. |
| 12 | `ProfileScreen` | `mobile/src/screens/ProfileScreen.tsx` | Thông tin tài khoản, điều hướng sang `SettingsScreen`, đăng xuất. |
| 13 | `SettingsScreen` | `mobile/src/screens/SettingsScreen.tsx` | Bật/tắt thông báo, chọn giao diện, đồng bộ `preferences` với Backend. |
| 14 | `ContentDetailScreen` | `mobile/src/screens/ContentDetailScreen.tsx` | Hiển thị chi tiết bài viết / hướng dẫn học tập từ Dashboard hoặc Explore. |
