# 🚀 Task Planner - Hướng dẫn cài đặt và chạy

## 📋 Tổng quan dự án

**Task Planner** là ứng dụng quản lý công việc cá nhân và lập kế hoạch học tập với:
- **Backend**: Node.js + Express + SQLite + Sequelize
- **Mobile**: React Native + TypeScript + React Navigation + React Native Paper
- **State Management**: Zustand
- **Authentication**: JWT

## ✅ Trạng thái hiện tại

### 🎯 **Đã hoàn thành:**
- ✅ Backend API hoàn chỉnh với SQLite database
- ✅ Mobile app với tất cả screens chính
- ✅ TypeScript configuration và type definitions
- ✅ Authentication flow (login/register/onboarding)
- ✅ Task management (CRUD operations)
- ✅ Study plan management
- ✅ Modern UI với Material Design
- ✅ Navigation system hoàn chỉnh
- ✅ State management với Zustand

### 📱 **Screens đã tạo:**
1. **OnboardingScreen** - Giới thiệu app (3 slides)
2. **LoginScreen** - Đăng nhập với tabs
3. **RegisterScreen** - Đăng ký tài khoản
4. **DashboardScreen** - Trang chủ với quick actions
5. **ContentDetailScreen** - Chi tiết nội dung
6. **SettingsScreen** - Cài đặt ứng dụng
7. **TaskListScreen** - Danh sách công việc
8. **TaskDetailScreen** - Chi tiết công việc
9. **StudyPlanListScreen** - Danh sách kế hoạch học
10. **StudyPlanDetailScreen** - Chi tiết kế hoạch học
11. **ExploreScreen** - Khám phá (placeholder)
12. **StatsScreen** - Thống kê (placeholder)
13. **ProfileScreen** - Thông tin cá nhân

## 🛠️ Cài đặt và chạy

### 1. **Backend (Node.js + SQLite)**

```bash
# Di chuyển vào thư mục backend
cd backend

# Cài đặt dependencies (đã hoàn thành)
npm install

# Chạy server development
npm run dev
```

**✅ Backend đã chạy thành công tại:** `http://localhost:3000`
- Database SQLite tự động tạo tại: `backend/src/database/app.db`
- API endpoints: `/api/auth`, `/api/tasks`, `/api/study-plans`

### 2. **Mobile App (React Native)**

```bash
# Di chuyển vào thư mục mobile
cd mobile

# Cài đặt dependencies
npm install

# Chạy Metro bundler
npm start

# Trong terminal khác, chạy app:
# Android:
npm run android

# iOS (cần Xcode):
npm run ios
```

### 3. **Cấu hình bổ sung**

#### **Android:**
- Đảm bảo Android Studio và Android SDK đã cài đặt
- Bật USB Debugging trên thiết bị
- Hoặc sử dụng Android Emulator

#### **iOS:**
- Cần macOS và Xcode
- Chạy: `cd ios && pod install && cd ..`

## 🔧 Troubleshooting

### **Lỗi thường gặp:**

1. **Metro bundler issues:**
```bash
npx react-native start --reset-cache
```

2. **Android build issues:**
```bash
cd android && ./gradlew clean && cd ..
```

3. **Vector Icons không hiển thị:**
```bash
npx react-native link react-native-vector-icons
```

4. **TypeScript errors:**
- Tất cả đã được sửa với custom type definitions trong `mobile/types/`

## 📁 Cấu trúc project

```
task-planner/
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── config/         # Database config
│   │   ├── models/         # Sequelize models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth middleware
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
│   ├── App.tsx             # Main app component
│   └── package.json
└── SETUP_GUIDE.md          # This file
```

## 🎨 Features

### **🔐 Authentication**
- Onboarding flow với 3 slides
- Login/Register với validation
- JWT token management
- Auto-login với AsyncStorage

### **📋 Task Management**
- CRUD operations cho tasks
- Priority levels (low, medium, high, urgent)
- Categories (work, personal, study, health, other)
- Due dates và time tracking
- Search và filter functionality

### **📚 Study Plans**
- Tạo kế hoạch học theo môn học
- Daily goals và progress tracking
- Study sessions với topics
- Complete/incomplete tracking

### **🎯 Modern UI**
- Material Design với React Native Paper
- Custom bottom navigation với center FAB
- Glassmorphism effects
- Gradient backgrounds
- Smooth animations

## 🚀 Next Steps

1. **Chạy backend:** `cd backend && npm run dev`
2. **Chạy mobile:** `cd mobile && npm start`
3. **Test trên thiết bị:** `npm run android` hoặc `npm run ios`
4. **Customize:** Chỉnh sửa theme, colors, content theo ý muốn

## 📞 Support

Nếu gặp vấn đề:
1. Kiểm tra backend đang chạy tại port 3000
2. Đảm bảo mobile device/emulator connected
3. Check Metro bundler logs
4. Restart Metro với `--reset-cache`

**🎉 Project đã sẵn sàng để chạy và phát triển!**