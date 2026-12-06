# gyalmu sherpa — portfolio

Next.js 15 site built from the Paper designs (Hero → CD work carousel → About, plus a page per project),
with a password-protected upload desk at `/admin`.

## Run it locally

```bash
npm install
npm run dev
```

- Site: http://localhost:3000
- Upload desk: http://localhost:3000/admin (password `figs` locally; set `ADMIN_PASSWORD` in `.env.local` to change it)

Locally, everything you save goes into `content/content.json` and images into `public/uploads/`.

## Adding projects (the studio desk)

1. Go to `/admin` and log in.
2. **+ new CD** → title, what it is, year, client, role, liner notes.
3. Pick the disc colour (or upload disc artwork), upload a cover for the sleeve.
4. Drop all the project images/videos into **side A**. Drag to reorder; tick "full width" for a hero shot.
5. Tick **show on the site** and press **create CD**. It's live straight away.

The list on `/admin` sets the order the CDs spin in (↑ ↓), and **live/hidden** toggles a project without deleting it.
**about & playlist** edits the hero text and photo, the polaroid, bio, facts, Spotify link/code and songs.

Very large JPG/PNG/WebP files are resized to 3200px and converted to WebP in the browser before upload.

## Put it on Vercel

1. Push this repo to GitHub, then in Vercel: **Add New → Project → import the repo** (framework: Next.js, no settings to change).
2. **Settings → Environment Variables**: add `ADMIN_PASSWORD` (a real password).
3. **Storage → Create → Blob** (public access), then connect it to this project for Production and Preview.
   This adds `BLOB_STORE_ID` (or `BLOB_READ_WRITE_TOKEN` on older stores) automatically.
4. **Deployments → Redeploy** so the new variables are picked up.
5. Open `https://<your-site>/admin` and start uploading.

On Vercel, content and images live in the Blob store. The site starts out showing whatever is in
`content/content.json` and becomes fully editable from the moment you save something in `/admin`.

Vercel's free (Hobby) plan includes 1 GB of Blob storage. Export web-sized images (≈2500px wide) to stretch it.
