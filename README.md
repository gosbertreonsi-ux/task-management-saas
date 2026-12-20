# TaskFlow - Project Management System

**TaskFlow** is a modern project and task management application designed to help individuals and teams organize work, track progress, and collaborate efficiently.

---

## 🛠️ Built With

* **Frontend:** React
* **State Management:** Zustand
* **Backend:** Node.js
* **Database:** PostgreSQL
* **ORM:** Prisma

---

## 🚀 Key Features

### 1. User Authentication
Secure onboarding experience with seamless account creation and login dashboards.
* **Sign Up:** User-friendly registration form with real-time input placeholders.
* **Sign In:** Secure login screen featuring credential validation and password visibility toggles.

| Account Creation | Secure Login |
| :---: | :---: |
| ![Create Account](saas2.jpg) | ![Sign In](saas1.jpg) |

### 2. Centralized Dashboard
A comprehensive workspace overview that aggregates real-time performance and workload data.
* **Metric Cards:** At-a-glance counters for total projects, total tasks, completed milestones, and pending items.
* **Progress Analytics:** Visual progress bars displaying overall milestone completion percentages.
* **Activity Tracking:** Quick-view sections highlighting recent projects and upcoming items.

![Dashboard Overview](saas3.jpg)

### 3. Task Tracking & Workspace Activity
Granular management hubs to monitor everyday development cycles and operations.
* **Project Directories:** Clean lists displaying active projects alongside dedicated descriptions.
* **Status Flags:** Color-coded task status elements indicating if an item is *In Progress* or *Completed*.

![Workspace Activity](saas4.jpg)

### 4. Profile & Account Settings
Self-service user management panels to keep account details accurate and secure.
* **Identity Management:** Easy updates for full names and primary email addresses.
* **Security Controls:** Dedicated inputs to safely change or update account passwords.

![Profile Settings](saas5.jpg)

- For features visit the site...

---

## ⚙️ Installation & Local Setup

Follow these steps to get your development environment running locally.

### 1. Clone the Repository & Install Dependencies
Navigate into your project root directory and install the required packages:
```bash
npm install
```

### 2. Configure Environment Variables
Create a `.env` file in your root server directory and configure your PostgreSQL database connection string along with your secrets:
```env
DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE_NAME?schema=public"
JWT_SECRET="your_jwt_secret_key"
```

### 3. Database Migration & Prisma Client
Initialize your database schemas and generate the Prisma client:
```bash
# Run migrations to update your PostgreSQL database schema
npx prisma migrate dev --name init

# Generate Prisma Client
npx prisma generate
```

### 4. Run the Application
Start your development environment:
```bash
npm run dev
```

## Architecture and system flow

```mermaid
flowchart LR
N0["React AuthProvider and routes"] --> N1["Express server"] --> N2["Prisma"] --> N3["PostgreSQL"]
```

## Actual selected folder structure

```text
task-management-saas/
frontend/{src/,public/,package.json,package-lock.json,vite.config.ts}
frontend/src/App.tsx
server/{src/,prisma/,dist/,package.json,package-lock.json,prisma.config.ts}
server/src/server.ts
saas1.jpg
saas2.jpg
saas3.jpg
saas4.jpg
saas5.jpg
README.md
```

Braces group actual siblings; unexpanded directories and ancillary paths are omitted.

## Engineering audit

Architecture based on entrypoints, manifests and existing database documentation; API integration not verified. Zustand claimed in old README but absent from frontend manifest. Root has no package manifest: install separately in frontend and server. Review JWT authorization, tenant isolation, migrations and tracked dist. Existing screenshots preserved, not independently verified.

## Local installation and verification

Use a compatible maintained Node.js runtime.

```powershell
# In each frontend and server directory:
npm.cmd ci
npm.cmd run build
npm.cmd run dev
```

 No verified public URL. Capture genuine screenshots and test primary workflows before release. Source review only; no runtime tests or application code changes.
