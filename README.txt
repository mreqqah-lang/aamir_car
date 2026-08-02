NETLIFY DEPLOYMENT

This version is made specifically for Netlify.

Files:
- index.html
- netlify/functions/data.mjs
- package.json
- netlify.toml

Recommended deployment:
1. Put all files in a GitHub repository.
2. In Netlify choose: Add new project > Import an existing project.
3. Select the repository and deploy.
4. Open the same Netlify URL on every device.
5. When the badge says Shared Online Data, all devices use the same database.

Important:
- Do not use api.php or data.json on Netlify. Netlify does not run PHP as a web server.
- Shared data is stored in Netlify Blobs.
- The function uses strong consistency so saved changes are read immediately.
- This site currently has no login. Anyone who knows the URL can read and modify the data.
- Large embedded images/PDF files can make the saved JSON too large. Keep attachments small and make backups.

Manual refresh:
Use the refresh button in the app. The app also reloads shared data automatically.
