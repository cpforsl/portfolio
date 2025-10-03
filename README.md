[README.md](https://github.com/user-attachments/files/22688729/README.md)
# Clinton Forslund — MERN Portfolio (Windows-friendly root scripts)

## Quick start on Windows
- Install deps per folder **or** run the root bootstrap:
  ```powershell
  npm run bootstrap
  npm run dev
  ```

### Manual per-folder install (recommended if bootstrap fails)
```powershell
cd server
copy .env.example .env
npm install
npm run seed
npm run dev
```
Then in another terminal:
```powershell
cd client
copy .env.example .env
npm install
npm run dev
```

Set `VITE_API_BASE_URL=http://localhost:4000` in `client/.env`.
Use Admin button in the UI to log in with creds from `server/.env`.
