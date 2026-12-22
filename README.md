# 📱 Task Planner Mobile App

> Ứng dụng quản lý công việc cá nhân và lập kế hoạch học tập được xây dựng với React Native và Node.js

[![React Native](https://img.shields.io/badge/React%20Native-0.73-blue.svg)](https://reactnative.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.8-blue.svg)](https://www.typescriptlang.org/)
[![SQLite](https://img.shields.io/badge/SQLite-3-lightgrey.svg)](https://www.sqlite.org/)

## 🔗 Tài nguyên & Đường dẫn dự án

- **Danh mục liên kết đầy đủ:** [docs/00-PROJECT-LINKS.md](./docs/00-PROJECT-LINKS.md)
- **Production API (Vercel):** https://task-planner-backend-iota.vercel.app/health
- **Figma UI & Design System:** https://www.figma.com/design/glVeld8TfOzKA0BVwehAFL
- **Notion Project Home (PM/BA):** https://app.notion.com/p/43ec13a73d6c8155a3fbd1310d97e7dd?pvs=204
- **Android APK CI/CD (GitHub Actions):** https://github.com/DYBInh2k5/Task-Planner-Mobile-App/actions
- **Tài liệu hệ thống (BA/Tech/QA):** [01-PRD.md](./docs/01-PRD.md) · [02-ARCHITECTURE-AND-API.md](./docs/02-ARCHITECTURE-AND-API.md) · [03-USER-FLOWS-AND-SCREENS.md](./docs/03-USER-FLOWS-AND-SCREENS.md) · [04-QA-TEST-PLAN.md](./docs/04-QA-TEST-PLAN.md)

## 🎯 Tính năng chính

### 📋 Quản lý công việc
- ✅ Tạo, sửa, xóa công việc
- 🏷️ Phân loại theo độ ưu tiên (thấp, trung bình, cao, khẩn cấp)
- 📂 Danh mục: công việc, cá nhân, học tập, sức khỏe
- ⏰ Đặt hạn hoàn thành và theo dõi thời gian
- 🔍 Tìm kiếm và lọc công việc

### 📚 Kế hoạch học tập
- 📅 Tạo kế hoạch học theo môn học
- 🎯 Đặt mục tiêu học hàng ngày (phút)
- ✏️ Thêm các phiên học với chủ đề cụ thể
- 📈 Theo dõi tiến độ hoàn thành
- ✅ Đánh dấu phiên học đã hoàn thành

### 🎨 Giao diện hiện đại
- 📱 Onboarding screen với animation mượt mà
- 🏠 Dashboard với quick actions và thống kê
- 📖 Content detail screen với typography đẹp
- ⚙️ Settings screen với toggles và preferences
- 🎯 Bottom navigation với center FAB button

### 🔐 Xác thực và bảo mật
- 👤 Đăng ký/Đăng nhập với validation
- 🔑 JWT authentication
- 💾 Auto-login với AsyncStorage
- 🛡️ Secure API endpoints

## 🛠️ Công nghệ sử dụng

### Frontend (Mobile)
- **React Native 0.73** + TypeScript
- **React Navigation 6** - Điều hướng
- **React Native Paper** - Material Design UI
- **Zustand** - State Management
- **Linear Gradient** - Gradient effects
- **Vector Icons** - Material Design icons

### Backend
- **Node.js** + Express.js
- **SQLite** + Sequelize ORM
- **JWT** Authentication
- **bcryptjs** Password hashing
- **Express Validator** Input validation

## 🚀 Cài đặt và chạy

### Prerequisites
- Node.js >= 16
- React Native CLI
- Android Studio (cho Android)
- Xcode (cho iOS, chỉ trên macOS)

### 1. Clone repository
```bash
git clone https://github.com/DYBInh2k5/Task-Planner-Mobile-App.git
cd Task-Planner-Mobile-App
```

### 2. Cài đặt và chạy Backend
```bash
cd backend
npm install
npm run dev
```
Backend sẽ chạy tại: `http://localhost:3000`

### 3. Cài đặt và chạy Mobile App
```bash
cd mobile
npm install

# Chạy Metro bundler
npm start

# Trong terminal khác:
# Android
npm run android

# iOS (chỉ trên macOS)
npm run ios
```

## 📁 Cấu trúc dự án

```
Task-Planner-Mobile-App/
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── config/         # Database configuration
│   │   ├── models/         # Sequelize models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Authentication middleware
│   │   └── database/       # SQLite database file
│   └── package.json
├── mobile/                 # React Native app
│   ├── src/
│   │   ├── components/     # Shared components
│   │   ├── screens/        # App screens
│   │   ├── stores/         # Zustand stores
│   │   ├── services/       # API services
│   │   └── theme.ts        # App theme
│   ├── types/              # TypeScript definitions
│   └── package.json
├── README.md
├── SETUP_GUIDE.md          # Detailed setup guide
└── .gitignore
```

## 📱 Screenshots

### Onboarding & Authentication
- Onboarding với 3 slides giới thiệu
- Login/Register với tab switcher
- Modern form design với validation

### Main Features
- Dashboard với hero card và quick actions
- Task management với CRUD operations
- Study plan tracking với progress bars
- Settings với toggles và preferences

### UI/UX Highlights
- Material Design principles
- Smooth animations và transitions
- Glassmorphism effects
- Consistent color scheme
- Responsive layout

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Đăng ký tài khoản
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Thông tin user hiện tại

### Tasks
- `GET /api/tasks` - Lấy danh sách tasks
- `POST /api/tasks` - Tạo task mới
- `PUT /api/tasks/:id` - Cập nhật task
- `DELETE /api/tasks/:id` - Xóa task
- `GET /api/tasks/stats` - Thống kê tasks

### Study Plans
- `GET /api/study-plans` - Lấy danh sách kế hoạch
- `POST /api/study-plans` - Tạo kế hoạch mới
- `PUT /api/study-plans/:id` - Cập nhật kế hoạch
- `POST /api/study-plans/:id/sessions` - Thêm phiên học
- `PUT /api/study-plans/:id/sessions/:sessionId/complete` - Hoàn thành phiên học

## 🐛 Troubleshooting

### Metro bundler issues
```bash
npx react-native start --reset-cache
```

### Android build issues
```bash
cd android && ./gradlew clean && cd ..
```

### Vector Icons không hiển thị
```bash
npx react-native link react-native-vector-icons
```

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**DYBInh2k5**
- GitHub: [@DYBInh2k5](https://github.com/DYBInh2k5)

## 🙏 Acknowledgments

- React Native community
- Material Design guidelines
- SQLite for embedded database
- All open source contributors

---

⭐ Nếu project này hữu ích, hãy cho một star nhé!