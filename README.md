# School MedSafe — Flat GitHub Upload

This version is arranged so every project file can be uploaded individually to the
GitHub repository root. You do not need to upload an `app/` or `pages/` folder.

## Upload to GitHub

1. Open the GitHub repository.
2. Choose **Add file → Upload files**.
3. Select all files in this package (including `page.tsx`, `layout.tsx`,
   `globals.css`, `package.json`, and `prepare-pages.cjs`).
4. Upload them together as individual files to the repository root, then commit.

Do not upload the ZIP file itself as the project source.

## How the Next.js build works

The source files remain at the repository root. The `prebuild` and `predev`
scripts run `prepare-pages.cjs`, which generates the required `pages/` directory
before Next.js starts. The generated `pages/` directory is ignored by Git.

Vercel settings:
- Framework Preset: Next.js
- Root Directory: `./`
- Build Command: `npm run build`
- Output Directory: leave blank / default
- Install Command: `npm install`

## Local run

```bash
npm install
npm run dev
```

## Safety status

This is a frontend prototype. It does not authenticate users, persist records,
connect to a database, calculate doses, authorize medication, or dispatch alerts.
Do not enter real student health data or use it to administer medicines.
