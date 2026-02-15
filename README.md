# Vistra Document Management System

This project is a simple Document Management System

->It allows users to:
. Create folders
. Upload documents (simulated, no actual file storage)
. View documents and folders in a structured table
. Search across folders and documents
. Paginate results
. View computed folder sizes

->The project is built using:
. Frontend: Next.js (App Router) + TypeScript + TailwindCSS
. Backend: Node.js + Express + TypeScript
. Database: MySQL 8
. ORM: Prisma

# TABLE OF CONTENT

- [Prerequisites](#prerequisites)
- [DatabaseSetup](#database-setup)
- [BackendSetup](#backend-setup)
- [FrontendSetup](#frontend-setup)
- [TestApplication](#how-to-test-the-application)
- [TestPostmanCollection](#api-testing-postman-collection)
- [DesignDecision](#-design-decisions)
- [ProjectStructure](#-project-structure)

# Prerequisites

Before running the project, ensure the following are installed:
. Node.js (>= 18 recommended)
. npm (comes with Node)
. MySQL 8
. Git

You can verify installations using:
node -v
npm -v
mysql --version

# DATABASE SETUP

1️- Start MySQL
a- If using Homebrew (Mac): brew services start mysql@8.0
b- If using Windows:
Start MySQL from:
. MySQL Installer
. Services Manager (services.msc) Or MySQL Workbench

2- Create the Database
Login to MySQL: mysql -u root -p
Then create the database:
CREATE DATABASE vistra_docs;
EXIT;

# BACKEND SETUP

Navigate to the backend folder:
a- cd backend
b- npm install

    **Configure Backend environment variables**
    Create a backend/.env file inside the backend folder and add:

    DATABASE_URL="mysql://root:YOUR_PASSWORD@localhost:3306/vistra_docs"
    PORT=5001

    Replace YOUR_PASSWORD with your MySQL password  -> IMPORTANT

c- Run Prisma migrations- This will create all required tables: "npx prisma migrate deploy"

d- Start backend server: npm run dev

    Backend will run at: http://localhost:5001

# FRONTEND SETUP

Open a new terminal and navigate to frontend:
a- cd frontend
b- npm install

    **Configure Frontend Environment Variables**
    Create a frontend/.env.local file inside the frontend folder:

    NEXT_PUBLIC_API_URL=http://localhost:5001
    If your backend runs on a different port, update port value accordingly.

c- Start frontend: npm run dev

    Frontend will run at: http://localhost:3000

# HOW TO TEST THE APPLICATION

After starting both backend and frontend:

Open http://localhost:3000

Create a new folder

Upload a document (simulated metadata entry)

Verify:
. Document appears in table
. Folder size updates automatically
. Pagination works
. Search works smoothly
. Empty state appears when no data exists

You can also reset the database by running:
DELETE FROM Document;
DELETE FROM Folder;

# API Testing (Postman Collection)

A Postman collection is included in this repository to help test all backend APIs easily.
Location: /postman/Vistra-Document-System.postman_collection.json

    Using the Collection:
        .Open Postman
        .Click Import
        .Select the collection file from the /postman folder
        .Set the baseUrl variable

        Base URL Variable
        The collection uses a variable: {{baseUrl}}

        By default, it should be set to: http://localhost:5001
        If your backend runs on a different port, update the variable accordingly

    Available Endpoints
        The collection includes:
        GET /folders
        POST /folders
        GET /documents
        POST /documents
        GET /search?q=
        You can use these requests to verify backend functionality independently of the frontend

# # DESIGN DECISIONS

BACKEND
Backend follows layered architecture:
Routes → Controllers → Services → Repositories

    . Folder size is dynamically computed based on associated documents.

    . TypeScript is used across both frontend and backend

FRONTEND
The frontend is built using Next.js (App Router) with client-side rendering and TypeScript for type safety.

React Query is used for data fetching, caching, and background updates.

Search is debounced to improve performance and avoid unnecessary re-renders.

A reusable DataTable, SearchBar, and Modal component are implemented to follow DRY principles along with Custom Reusable hooks.

Folder size is dynamically displayed based on associated documents.

The UI is fully responsive (desktop table layout, mobile card layout).

TailwindCSS is used for consistent spacing, layout, and styling.

# # PROJECT STRUCTURE

A monolith project structure is followed.

vistra-document-system/
backend/
frontend/
docs/postman/Vistra-Document-Management-APIs.postman_collection.json
README.md

--FRONTEND--
app/ → routing
components/ui → reusable UI
components/documents → feature-level components
hooks/ → logic
services/ → API
types/ → TS types
utils/ → helpers

--BACKEND--
prisma/ → Database layer (Schema + Migrations)
src/
. config/ → Configuration (DB connection setup)
. controllers/ → Request handling layer
. middleware/ → Express middlewares (error handling)
. repositories/ → Direct DB interaction layer
. routes/ → API route definitions
. services/ → Business logic layer
. types/ → TypeScript interfaces
. utils/ → Reusable helpers
. app.ts → Application bootstrap (Express setup)

## Thank you for reviewing the assignment
