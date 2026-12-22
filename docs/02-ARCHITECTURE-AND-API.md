# System Architecture & API Specification

**Dự án:** Task Planner Mobile App  
**Role phụ trách:** DEV / Tech Lead / BA  

---

## 1. Kiến trúc tổng thể (System Architecture)

```mermaid
flowchart LR
    Mobile["Mobile App (React Native 0.73 + TypeScript)"]
    Store["Zustand Stores (auth, task, onboarding)"]
    Storage["AsyncStorage (JWT + User + Onboarding)"]
    API["Express.js REST API (:3000)"]
    AuthMW["JWT Auth Middleware"]
    ORM["Sequelize ORM"]
    DB[("SQLite (app.db / :memory: in test)")]

    Mobile --> Store
    Store --> Storage
    Mobile -->|"Axios + Bearer Token"| API
    API --> AuthMW
    AuthMW --> ORM
    ORM --> DB
```

### Tech Stack
- **Mobile (`mobile/`):** React Native 0.73.2, TypeScript, React Navigation 6 (Stack + Bottom Tabs), React Native Paper 5, Zustand 4, Axios, Linear Gradient, Vector Icons, Date Picker.
- **Backend (`backend/`):** Node.js, Express 4, Sequelize 6, SQLite3, JWT (`jsonwebtoken`), `bcryptjs`, `express-validator`, `helmet`, `cors`, `express-rate-limit`.
- **Testing:** Jest (`backend/tests/api.test.js`).

---

## 2. Thiết kế cơ sở dữ liệu (ERD)

```mermaid
erDiagram
    USERS ||--o{ TASKS : "owns"
    USERS ||--o{ STUDY_PLANS : "owns"

    USERS {
        int id PK
        string name
        string email UK
        string password
        string avatar
        json preferences
        datetime createdAt
        datetime updatedAt
    }

    TASKS {
        int id PK
        string title
        text description
        enum priority "low|medium|high|urgent"
        enum status "todo|in-progress|completed|cancelled"
        enum category "work|personal|study|health|other"
        datetime dueDate
        int estimatedTime
        int actualTime
        json tags
        json subtasks
        int userId FK
        datetime completedAt
        datetime createdAt
        datetime updatedAt
    }

    STUDY_PLANS {
        int id PK
        string title
        text description
        string subject
        datetime startDate
        datetime endDate
        int dailyGoal
        json sessions
        json progress
        enum status "active|completed|paused|cancelled"
        int userId FK
        datetime createdAt
        datetime updatedAt
    }
```

---

## 3. REST API Contract

**Base URL:**
- Localhost / iOS Simulator: `http://localhost:3000/api`
- Android Emulator: `http://10.0.2.2:3000/api`

**Authentication Header:** `Authorization: Bearer <jwt_token>`

### 3.1. Health Check
- `GET /health` → `200 OK` `{ "status": "OK", "timestamp": "..." }`

### 3.2. Auth (`/api/auth`)
| Method | Endpoint | Auth | Mô tả | Response |
| :--- | :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Public | Đăng ký user mới (`name`, `email`, `password`) | `201` `{ token, user: { id, name, email, preferences } }` |
| `POST` | `/api/auth/login` | Public | Đăng nhập (`email`, `password`) | `200` `{ token, user: { id, name, email, preferences } }` |
| `GET` | `/api/auth/me` | Bearer | Lấy thông tin user hiện tại (ẩn `password`) | `200` `{ id, name, email, preferences, ... }` |
| `PUT` | `/api/auth/preferences` | Bearer | Cập nhật `name` hoặc `preferences` (theme, notifications, language) | `200` `{ id, name, email, preferences }` |

### 3.3. Tasks (`/api/tasks`)
| Method | Endpoint | Auth | Mô tả |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/tasks` | Bearer | Lấy danh sách task của user (hỗ trợ `?status=&category=&priority=&page=&limit=`) |
| `POST` | `/api/tasks` | Bearer | Tạo task mới (`title` bắt buộc) |
| `PUT` | `/api/tasks/:id` | Bearer | Cập nhật task; tự set `completedAt` khi chuyển sang `completed` |
| `DELETE` | `/api/tasks/:id` | Bearer | Xóa task |
| `GET` | `/api/tasks/stats` | Bearer | Trả về số lượng task theo trạng thái `{ todo, in-progress, completed, cancelled }` |

### 3.4. Study Plans (`/api/study-plans`)
| Method | Endpoint | Auth | Mô tả |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/study-plans` | Bearer | Lấy danh sách kế hoạch học tập của user |
| `GET` | `/api/study-plans/:id` | Bearer | Lấy chi tiết 1 kế hoạch học tập |
| `POST` | `/api/study-plans` | Bearer | Tạo kế hoạch học tập (`title`, `subject`, `startDate`, `endDate`, `dailyGoal`) |
| `PUT` | `/api/study-plans/:id` | Bearer | Cập nhật kế hoạch học tập |
| `DELETE` | `/api/study-plans/:id` | Bearer | Xóa kế hoạch học tập |
| `POST` | `/api/study-plans/:id/sessions` | Bearer | Thêm phiên học (`topic`, `duration`, `notes`) |
| `PUT` | `/api/study-plans/:id/sessions/:sessionId/complete` | Bearer | Đánh dấu hoàn thành phiên học & tự tính lại `progress` |
