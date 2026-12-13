# PlaceMate – Campus Placement Management System

PlaceMate is a full-stack campus placement management platform built using the MERN stack. It connects students, recruiters, and placement officers through a centralized system for managing job drives, checking eligibility, submitting applications, and tracking recruitment progress.

## Live Demo

- **Live Application:** https://place-mate-bay.vercel.app/
- **Backend API:** https://placemate-api-9zwd.onrender.com
- **API Health Check:** https://placemate-api-9zwd.onrender.com/api/health
- **GitHub Repository:** https://github.com/Aryan-Raj-Source/PlaceMate

## Features

### 1. Authentication and Authorization
- Registration and login for Students, Recruiters, and Placement Officers.
- JWT-based authentication.
- Password hashing using bcryptjs.
- Role-based access control for protected resources.

### 2. Student Module
- Student profile management.
- Browse available placement drives.
- View eligibility requirements based on CGPA, branch, and graduation year.
- Apply to eligible job drives.
- Prevention of duplicate applications.
- Track application statuses.

### 3. Recruiter Module
- Recruiter registration and company profile management.
- Create, publish, and close job drives.
- Configure eligibility criteria, including minimum CGPA, branches, and graduation years.
- View applicants for their drives.
- Update application statuses.

### 4. Placement Officer Module
- Dedicated placement officer dashboard.
- View students, recruiters, open drives, and applications.
- Monitor campus placement activity.
- Review and manage placement drives and applications.

### 5. Additional Features
- Server-side eligibility validation.
- RESTful API architecture.
- Persistent dark and light theme preference.
- MongoDB-backed data persistence.
- Responsive user interface.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React 18, Vite |
| Styling | Tailwind CSS 4 |
| Routing | React Router |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Validation | Zod |
| Testing | Node.js Test Runner, Supertest |
| Deployment | Vercel, Render, MongoDB Atlas |

## Application Architecture

PlaceMate follows a client-server architecture.

```text
             User
               |
               v
      React Frontend (Vercel)
               |
          REST API Requests
               |
               v
      Express Backend (Render)
               |
          Mongoose ODM
               |
               v
        MongoDB Atlas
```

**Frontend:** React handles the user interface, navigation, authentication state, and role-specific dashboards.

**Backend:** Express.js provides REST APIs for authentication, user profiles, job drives, applications, and dashboards.

**Database:** MongoDB stores application data, with Mongoose handling database models and operations.

**Authentication:** JWT is used to authenticate protected requests, while bcryptjs hashes user passwords.

## Screenshots and Demo

### 1. Landing Page

![PlaceMate Homepage](docs/screenshots/homepage.png)

### 2. Student Dashboard

![PlaceMate Student Dashboard](docs/screenshots/student-dashboard.png)

### 3. Recruiter Dashboard

![PlaceMate Recruiter Dashboard](docs/screenshots/recruiter-dashboard.png)

### 4. Placement Officer Dashboard

![PlaceMate Placement Officer Dashboard](docs/screenshots/officer-dashboard.png)

**Live Application:** https://place-mate-bay.vercel.app/

## Installation and Setup

### Prerequisites

- Node.js 20 or newer
- npm
- MongoDB 7 or MongoDB Atlas
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Aryan-Raj-Source/PlaceMate.git
cd PlaceMate
```

### 2. Configure Backend Environment Variables

Create a `.env` file inside the `server` directory using the example:

```powershell
Copy-Item server\.env.example server\.env
```

Configure the following variables in `server/.env`:

| Variable | Description |
|---|---|
| PORT | Backend server port (default: 5000) |
| MONGODB_URI | MongoDB connection string |
| JWT_SECRET | Secret key used for JWT signing |
| JWT_EXPIRES_IN | JWT expiration time (example: 1d) |
| CLIENT_ORIGIN | Frontend origin allowed by CORS |
| OFFICER_INVITE_CODE | Invite code for placement officer registration |

Use your own credentials and keep `.env` files private.

### 3. Install and Run Backend

```powershell
npm.cmd --prefix server install
npm.cmd --prefix server run dev
```

Backend runs on:

```text
http://localhost:5000
```

Health check:

```text
http://localhost:5000/api/health
```

### 4. Install and Run Frontend

Open another terminal at the project root:

```powershell
npm.cmd --prefix client install
npm.cmd --prefix client run dev
```

Frontend runs at:

```text
http://localhost:5173
```

During local development, Vite proxies `/api` requests to the backend.

## Testing

Run backend automated tests:

```powershell
npm.cmd --prefix server test
```

The backend test suite uses Node.js's built-in test runner and Supertest. The completed test run passed all **4 tests**.

Build the frontend:

```powershell
npm.cmd --prefix client run build
```

The production build is generated in `client/dist/`.

Major application workflows were also manually verified:

- Student registration, login, and dashboard.
- Recruiter login and job-drive management.
- Job-drive publishing and student applications.
- Application status updates.
- Placement officer dashboard.
- Dark/light theme persistence.
- Application navigation and nested-route refresh.

## Deployment

### Backend – Render

- Root Directory: `server`
- Build Command: `npm install`
- Start Command: `npm start`
- Configure the required environment variables.
- Connect the backend to MongoDB Atlas.

### Frontend – Vercel

- Root Directory: `client`
- Build Command: `npm run build`
- Output Directory: `dist`
- Configure `VITE_API_BASE_URL` with the deployed backend URL:

```text
https://placemate-api-9zwd.onrender.com
```

The Vercel configuration supports client-side routing and refreshing nested application routes.

## AI Development Experience – Code0

Code0 VS Code Extension was used during the development of PlaceMate to assist with implementation, configuration, and debugging.

### Development Activities Using Code0

**1. Initial Project Development**
- Used Code0 to assist with the initial PlaceMate implementation based on the planned requirements and role-based workflows.
- Reviewed the generated implementation and independently tested the application locally.
- Outcome: Established the initial full-stack application structure and core workflows.

**2. Dark and Light Theme Implementation**
- Used Code0 to implement persistent dark and light theme functionality.
- Reviewed the changes and manually verified both themes and preference persistence after refreshing the application.
- Outcome: Added theme switching without changing the core business workflows.

**3. Frontend API Configuration**
- Used Code0 to improve API base URL handling in the frontend.
- Reviewed the existing JWT authorization, session storage, request handling, and API error behavior.
- Independently verified the deployment configuration.
- Outcome: Prepared the frontend API configuration for local and production environments.

**4. Deployment Readiness**
- Used Code0 to assist with deployment-related configuration and documentation.
- Reviewed the Vercel SPA rewrite configuration and frontend environment-variable example.
- Ran the backend tests and frontend production build locally before deployment.
- Outcome: Successfully deployed the frontend on Vercel and backend on Render.

### Independent Verification

AI-generated suggestions were reviewed rather than accepted without verification.

I independently:
- Ran the application locally.
- Tested the major role-based workflows.
- Verified API connectivity and database-backed operations.
- Checked authentication and application navigation.
- Ran automated backend tests and frontend production builds.
- Verified the deployed frontend and backend health endpoint.

This process helped me understand the application architecture, API integration, authentication flow, database operations, and deployment configuration.

## Known Limitations

- The backend is hosted on Render's free service tier and may take some time to respond after inactivity.
- Production functionality depends on the availability of the hosted backend and MongoDB Atlas connection.

## Security

- Never commit real `.env` files, passwords, MongoDB connection strings, JWT secrets, or officer invite codes.
- Keep sensitive environment variables configured through the hosting provider's environment settings.
- Use `.env.example` files only for placeholder configuration values.

## Author

**Aryan Raj**

B.Tech – Computer Science and Engineering (AI & ML)