# Task Planner Mobile App

Ứng dụng React Native cho quản lý công việc cá nhân và lập kế hoạch học tập.

## 🚀 Cài đặt và Chạy

### Prerequisites
- Node.js >= 16
- React Native CLI
- Android Studio (cho Android)
- Xcode (cho iOS)

### 1. Cài đặt dependencies
```bash
cd mobile
npm install
```

### 2. Cài đặt pods (iOS only)
```bash
cd ios && pod install && cd ..
```

### 3. Chạy backend
```bash
cd ../backend
npm install
npm run dev
```

### 4. Chạy mobile app

**Android:**
```bash
npm run android
```

**iOS:**
```bash
npm run ios
```

## 📱 Tính năng

### 🎯 Quản lý công việc
- ✅ Tạo, sửa, xóa công việc
- 🏷️ Phân loại theo độ ưu tiên và danh mục
- ⏰ Đặt hạn hoàn thành
- 📊 Theo dõi tiến độ
- 🔍 Tìm kiếm và lọc

### 📚 Kế hoạch học tập
- 📅 Tạo kế hoạch học theo môn học
- 🎯 Đặt mục tiêu học hàng ngày
- ✏️ Thêm các phiên học với chủ đề cụ thể
- 📈 Theo dõi tiến độ hoàn thành
- ✅ Đánh dấu phiên học đã hoàn thành

### 👤 Quản lý tài khoản
- 🔐 Đăng ký/Đăng nhập
- 👤 Thông tin cá nhân
- ⚙️ Cài đặt ứng dụng
- 🌙 Chế độ sáng/tối

### 🎨 Giao diện hiện đại
- 📱 Onboarding screen với animation
- 🏠 Dashboard với quick actions
- 📖 Content detail screen
- ⚙️ Settings screen với toggles
- 🎯 Bottom navigation với center FAB

## 🛠️ Công nghệ sử dụng

### Frontend
- **React Native 0.73** + TypeScript
- **React Navigation 6** - Điều hướng
- **React Native Paper** - UI Components
- **Zustand** - State Management
- **Axios** - HTTP Client
- **React Hook Form** - Form handling
- **AsyncStorage** - Local storage
- **Linear Gradient** - Gradient effects
- **Blur View** - Glassmorphism effects

### Backend
- **Node.js** + Express
- **SQLite** + Sequelize ORM
- **JWT** Authentication
- **bcryptjs** Password hashing
- **Express Validator** Input validation

## 📁 Cấu trúc project

```
mobile/
├── src/
│   ├── components/     # Shared components
│   │   ├── BottomNavigation.tsx
│   │   └── TaskFormModal.tsx
│   ├── screens/        # App screens
│   │   ├── OnboardingScreen.tsx
│   │   ├── LoginScreen.tsx
│   │   ├── RegisterScreen.tsx
│   │   ├── DashboardScreen.tsx
│   │   ├── ContentDetailScreen.tsx
│   │   ├── SettingsScreen.tsx
│   │   ├── TaskListScreen.tsx
│   │   ├── TaskDetailScreen.tsx
│   │   ├── StudyPlanListScreen.tsx
│   │   ├── StudyPlanDetailScreen.tsx
│   │   ├── ExploreScreen.tsx
│   │   ├── StatsScreen.tsx
│   │   └── ProfileScreen.tsx
│   ├── stores/         # Zustand stores
│   │   ├── authStore.ts
│   │   ├── taskStore.ts
│   │   └── onboardingStore.ts
│   ├── services/       # API services
│   │   └── api.ts
│   └── theme.ts        # App theme
├── App.tsx             # Main app component
└── index.js           # Entry point

backend/
├── src/
│   ├── config/         # Database config
│   ├── models/         # Sequelize models
│   ├── routes/         # API routes
│   ├── middleware/     # Auth middleware
│   └── database/       # SQLite database file
└── package.json
```

## 🔧 Cấu hình

### API Endpoint
Mặc định: `http://localhost:3000/api`

Để thay đổi, sửa file `mobile/src/services/api.ts`:
```typescript
const BASE_URL = 'your-api-url';
```

### Database
SQLite database sẽ được tạo tự động tại `backend/src/database/app.db`

## 🚀 Build Production

### Android APK
```bash
npm run build:android
```
File APK: `android/app/build/outputs/apk/release/`

### iOS
```bash
# Trong Xcode
# Product > Archive > Distribute App
```

## 🐛 Troubleshooting

### Metro bundler issues
```bash
npx react-native start --reset-cache
```

### Android build issues
```bash
cd android && ./gradlew clean && cd ..
```

### iOS build issues
```bash
cd ios && pod install && cd ..
```

### Vector Icons không hiển thị
```bash
npx react-native link react-native-vector-icons
```

## 📝 API Documentation

### Authentication
- `POST /api/auth/register` - Đăng ký
- `POST /api/auth/login` - Đăng nhập
- `GET /api/auth/me` - Thông tin user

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
- `DELETE /api/study-plans/:id` - Xóa kế hoạch
- `POST /api/study-plans/:id/sessions` - Thêm phiên học
- `PUT /api/study-plans/:id/sessions/:sessionId/complete` - Hoàn thành phiên học

## 🤝 Contributing

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.