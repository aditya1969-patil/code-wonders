# Code Wonders — College / ERP Management System

A college / ERP management system with a NestJS backend and a React frontend.
Master forms (country, state, district, taluka, village/city, university, course,
designation, college) and CRUD screens (enquiries, training paths, menus, and more).

## Stack

- **Backend** (`erp-system-backend/`): NestJS 10 + TypeScript + TypeORM + PostgreSQL,
  JWT + Passport auth, bcrypt, Multer uploads
- **Frontend** (`my-data-table-app/`): Create React App, React 19, MUI + MUI X Data Grid,
  Bootstrap, react-router-dom v7, react-select

## Setup

### Backend

```bash
cd erp-system-backend
npm install
cp .env.example .env   # fill in your database + JWT values
npm run start:dev
```

The API runs on `http://localhost:3000` by default.

### Frontend

```bash
cd my-data-table-app
npm install
npm start
```

## Notes

- **Local-only project** — this ERP was built for local use and is not hosted.
  Frontend API URLs point to `http://localhost:3000` on purpose.
- **Default admin:** seeded on first backend start as `admin`. Set
  `ADMIN_PASSWORD` in `erp-system-backend/.env` to choose the password;
  without it the local-dev fallback is used. Change it before any real use.
