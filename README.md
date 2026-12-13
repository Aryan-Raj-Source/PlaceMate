# PlaceMate

PlaceMate is a campus placement management MVP. It helps students find eligible job drives and track applications, gives recruiters tools to manage drives and applicants, and gives placement officers an overview of campus placement activity.

## Key features

- Account registration and login for students, recruiters, and placement officers.
- JWT-based API authentication, bcryptjs password hashing, and role-based access controls.
- Student and recruiter profile management.
- Recruiter-created job drives with CGPA, branch, and graduation-year criteria.
- Server-side eligibility checks before a student can apply.
- Duplicate application prevention and application status tracking.
- Recruiter and placement officer dashboards and application management.

## Roles and workflows

### Student

Students register with a student ID, branch, graduation year, and CGPA. They can update their profile, browse open drives, check eligibility, apply to eligible drives once, and view application statuses.

### Recruiter

Recruiters register with company information and can update their company profile. They create job drives with eligibility criteria. New drives are drafts; recruiters can publish or close them from the job drives page. Recruiters can view applicants for their own drives and update application statuses.

### Placement Officer

Placement officers register with the configured invite code. Their dashboard summarizes students, recruiters, open drives, and applications. They can review campus applications and manage job drive and application statuses.

### Main workflow

1. A user registers or signs in. The API issues a JWT for authenticated requests.
2. Students and recruiters maintain their role-specific profiles.
3. A recruiter creates a drive, then publishes it from the drives page.
4. A student checks the drive's CGPA, branch, graduation-year, and date/status eligibility. The API checks eligibility again when accepting an application.
5. Students submit one application per drive and can review its current status.
6. The owning recruiter or a placement officer reviews applicants and updates application stages.

## Technology stack

- **Frontend:** React, Vite, Tailwind CSS, React Router
- **Backend:** Node.js, Express
- **Database:** MongoDB with Mongoose
- **Authentication:** JWT and bcryptjs password hashing
- **Validation:** Zod

## Requirements

- Node.js 20 or newer and npm
- MongoDB 7 or newer, locally or through MongoDB Atlas

## Environment variables

Create `server/.env` for local configuration. Keep real connection strings and secrets in that file only.

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | Express port. Defaults to `5000`. |
| `MONGODB_URI` | Yes | MongoDB connection URI. Include the database name and configure Atlas network access for the machine running the API. |
| `JWT_SECRET` | Yes | Private signing secret used for JWTs. Use a long, unique value. |
| `JWT_EXPIRES_IN` | No | JWT lifetime accepted by `jsonwebtoken`, for example `1d`. Defaults to `1d`. |
| `CLIENT_ORIGIN` | No | Frontend origin allowed by CORS. Defaults to `http://localhost:5173`. |
| `OFFICER_INVITE_CODE` | Required for officer registration | Private code that must be supplied when registering as a placement officer. |

Use `server/.env.example` as the configuration template and keep actual values in the local `server/.env`. The example file must contain placeholders only; do not put actual credentials in it.

## Local setup on Windows

1. Open two PowerShell terminals at the repository root.
2. In the first terminal, create `server/.env` from the template and edit it locally:

   ```powershell
   Copy-Item server\.env.example server\.env
   code server\.env
   ```

   Replace the placeholders with your MongoDB URI, JWT secret, and officer invite code. Do not share the file or commit it.

3. Install backend dependencies and start the API:

   ```powershell
   npm.cmd --prefix server install
   npm.cmd --prefix server run dev
   ```

   The API listens on port `5000` by default. Check `http://localhost:5000/api/health` for the health response. The API connects to MongoDB before it starts listening.

4. In the second terminal, install frontend dependencies and start Vite:

   ```powershell
   npm.cmd --prefix client install
   npm.cmd --prefix client run dev
   ```

   Open the local URL printed by Vite (normally `http://localhost:5173`). Vite proxies `/api` requests to the backend.

## Tests and production build

Run from the repository root in PowerShell:

```powershell
npm.cmd --prefix server test
npm.cmd --prefix client run build
```

The backend test script uses Node.js's built-in test runner with Supertest. The production build is written to `client/dist/`.

## Security

Never commit `server/.env`, passwords, MongoDB URIs, JWT secrets, or officer invite codes. The root `.gitignore` excludes `.env` files while allowing `.env.example` to be shared. Keep `server/.env.example` limited to placeholders.
