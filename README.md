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

## Known issues (to be fixed)

- **Frontend `axios` is missing from `package.json`** — it is imported in several
  files but not listed as a dependency, so a fresh install will fail to build.
  Fix: `npm install axios` inside `my-data-table-app/`.
- **API URLs are hardcoded to `http://localhost:3000`** throughout the frontend.
  They need an env-based base URL (e.g. `REACT_APP_API_URL`) before deploying.
- **Default admin password must be changed** — `admin-init` seeds a default admin
  account with a weak password. Change it before any deployment.
- `mysql2` is installed but unused — only `pg` (PostgreSQL) is used.
