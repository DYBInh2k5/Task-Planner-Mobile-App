# Project Links & Ecosystem Directory — Task Planner Mobile App

Tài liệu tổng hợp toàn bộ đường dẫn hệ thống, thiết kế, quản lý dự án, triển khai và kiểm thử cho **Task Planner Mobile App**.

---

## 1. Source Code & CI/CD (DEV)
- **GitHub Repository:** https://github.com/DYBInh2k5/Task-Planner-Mobile-App
- **GitHub Actions (CI/CD & APK Builds):** https://github.com/DYBInh2k5/Task-Planner-Mobile-App/actions
- **Latest Verified APK Build (`#50965859661`):** https://github.com/DYBInh2k5/Task-Planner-Mobile-App/actions/runs/50965859661

---

## 2. Production Backend & Database (DEV / Ops)
- **Vercel Production API:** https://task-planner-backend-iota.vercel.app
- **Health Check Endpoint:** https://task-planner-backend-iota.vercel.app/health
- **Vercel Project:** `task-planner-backend` (`prj_4GmOtI6bRqBfrK5fshkXkp51ICGW`)
- **Neon Postgres Database:** `task-planner-db` (`proud-frog-92098778`, region `aws-us-west-2`)

---

## 3. Product Management & BA Documentation (PM / BA)
- **Notion Project Home:** https://app.notion.com/p/43ec13a73d6c8155a3fbd1310d97e7dd?pvs=204
- **PRD (Product Requirements Document):** [docs/01-PRD.md](./01-PRD.md)
- **System Architecture & REST API Spec:** [docs/02-ARCHITECTURE-AND-API.md](./02-ARCHITECTURE-AND-API.md)
- **User Flows & Screen Specifications:** [docs/03-USER-FLOWS-AND-SCREENS.md](./03-USER-FLOWS-AND-SCREENS.md)
- **QA Test Plan:** [docs/04-QA-TEST-PLAN.md](./04-QA-TEST-PLAN.md)

---

## 4. UI/UX Design (BA / Design)
- **Figma Design File (`Task Planner Mobile App — UI & Flows`):** https://www.figma.com/design/glVeld8TfOzKA0BVwehAFL
  - Bao gồm: `UI Kit · Công việc & Học tập` + 10 màn hình (`01 - Login` → `10 - Thêm phiên học`).

---

## 5. Quality Control (QC)
- **Mozark Test Context Manager (TCM):**
  - Organization: `CodyOrganization_8402a4` (`eb1e804d-eaef-41bf-ab83-3b43e88402a4`)
  - Project: `Starter Project` (`842fb9b0-d4d8-4d63-8914-f5710b5fff34`)
  - Test Plan: `TP-1` (*Task Planner Mobile App v1.0 — Sprint 1 Test Plan*)
  - Test Cases: `TC-1` (Auth Flow), `TC-2` (Task Management CRUD), `TC-3` (Study Plan & Sessions)
- **Backend Automated Tests:** `cd backend && npm test` (Jest — 7 integration tests)

---

## 6. Hướng dẫn Clone lại để tiếp tục phát triển
```bash
git clone https://github.com/DYBInh2k5/Task-Planner-Mobile-App.git
cd Task-Planner-Mobile-App

# Backend
cd backend
cp .env.example .env
npm install --workspaces=false
npm test
npm run dev

# Mobile
cd ../mobile
npm install --workspaces=false
./node_modules/.bin/tsc --noEmit
npm start
```
