# API
- `GET /api/profile`
- Authenticated edits:
  - `PATCH /api/profile/summary`
  - `PATCH /api/profile/technical-skills`
  - `PATCH /api/profile/projects/:idx`, `POST /api/profile/projects`, `DELETE /api/profile/projects/:idx`
  - `PATCH /api/profile/experience/:idx`
  - `PATCH /api/profile/education/:idx`
  - `PATCH /api/profile/additional-info`

Setup:
1) `cp .env.example .env` and set MONGODB_URI, JWT_SECRET, ADMIN_USERNAME, ADMIN_PASSWORD
2) `npm i`
3) `npm run seed`
4) `npm run dev`
