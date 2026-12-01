# Our Love Story
1. Push this folder to GitHub, import into Vercel.
2. Vercel > Storage > Create **Blob** store (Public) > connect to project (adds BLOB_READ_WRITE_TOKEN). Redeploy.
3. Optional env vars: SITE_PASSWORD (default 2012), ADMIN_ID (admin), ADMIN_PASS (123). Change the admin pass!
4. Open the site, click the tiny "admin" link at the bottom of the lock screen or the profiles screen.
Locally: `npm i -g vercel && vercel dev`
