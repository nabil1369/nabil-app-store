# Nabil App Store — Vercel Edition

A Next.js App Router app publishing site for Android APKs, designed for Vercel.

## Stack
- Next.js App Router
- Neon Postgres for admin/app metadata
- Vercel Blob (public) for APK files
- One-time admin setup, bcrypt password hash, signed HTTP-only JWT cookie
- Browser-to-Blob client uploads (does not send large APK through a Vercel Function)

## Deploy with Vercel (recommended, browser workflow)
1. Extract this ZIP on your computer.
2. Create a GitHub repository and upload the project files to its root.
3. In Vercel, choose **Add New → Project**, import that repository, Framework Preset `Next.js`.
4. Create a Neon database (Vercel Storage/Marketplace integration or Neon dashboard). Copy its Postgres connection string.
5. In the Vercel project, open **Storage → Create → Blob**, choose **Public**, and connect it to this project. Ensure the `BLOB_READ_WRITE_TOKEN` environment variable is added.
6. In **Settings → Environment Variables**, add:
   - `DATABASE_URL` = Neon connection string
   - `AUTH_SECRET` = a random secret at least 32 characters (example generator: `openssl rand -base64 48`)
   Blob connection adds `BLOB_READ_WRITE_TOKEN`.
   Select Production, Preview, and Development as appropriate.
7. Deploy. If you added variables after the first deployment, redeploy.
8. Open `https://YOUR-DOMAIN/setup` once and create your admin username/password (12+ characters). The setup route closes after the first admin is created.
9. Sign in at `/login`, open `/admin`, and publish your APKs.

## Local development
Requires Node.js 22+.
```bash
npm install
cp .env.example .env.local
npm run dev
```
Fill `.env.local` with a Neon `DATABASE_URL`, `AUTH_SECRET` (32+ chars), and Blob `BLOB_READ_WRITE_TOKEN`. Open http://localhost:3000/setup.

## Important
- APKs are public because the store is intended to distribute downloadable apps. Do not upload private files.
- Client uploads go directly to Blob to avoid the 4.5 MB Vercel Function request body limit. Current configured application limit is 500 MB; actual limits/quotas depend on the Blob plan.
- Never commit `.env.local` or expose secrets in client-side code.
- Publish only apps you own or are authorized to distribute. Scan APKs for malware and provide clear permissions/privacy information.
- The project does not import the SQLite database from the previous Flask version.
