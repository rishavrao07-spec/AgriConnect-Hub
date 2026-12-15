# AgriConnect Hub — v1.4 (Interactive homepage features and About)

Responsive agricultural website built with HTML5, CSS3, JavaScript, React and Vite. Includes the existing homepage, service cards, searchable farming resources, sample news and a new farmer login page and demonstration dashboard.

## Start in VS Code (Windows)
1. Extract this ZIP to a new folder outside OneDrive (for example `C:\Projects\AgriConnect-Hub-V5`).
2. Open the extracted folder containing `package.json` in VS Code using File > Open Folder.
3. Open Terminal > New Terminal. Use Node.js 22 or 24 and npm.
4. Run `npm install` and then `npm run dev`.
5. Open the URL shown in the terminal (normally http://localhost:5173/).

This version includes a Vite-specific npm override for Rollup's WebAssembly implementation, intended to avoid the native Rollup loading error seen on Windows. The workaround has not been verified on your Windows PC. If the install or startup fails, share the complete terminal output. Do not reuse the old `node_modules` directory or lockfile.

## Test the login
Click Farmer Login in the navbar, or visit http://localhost:5173/#login.
- Email: farmer@example.com
- Password: Agri1234

Use the Fill demo credentials button to populate the fields, then Sign in. Invalid credentials show an error. A successful login opens the demo dashboard; Logout returns to the login page. The signed-in flag is in React memory only, so refreshing resets it. The demo never stores or sends a password. This is **not production authentication**: there is no backend, registration, database or password reset. Never use real credentials in the demo.

## Build
```bash
npm run build
npm run preview
```

## Notes
Images and fonts use external URLs and require internet access. News contains original sample educational articles, not a live news feed. Email signup is a non-persistent frontend demonstration. Real authentication, live weather data, payments and backend APIs are not included.

## Farming resources
Click Resources in the navigation bar. Select any of the seven guide rows to expand its details; select it again to close it. Search by title or content (e.g. wheat, drip, or compost). Only one guide opens at a time. The seasonal calendar uses approximate Indian cropping windows and the expense log is illustrative. This educational content is not a live crop calendar or farm record database.

## V4: expanded sections
- About Us: mission, vision and platform overview.
- Services: all six service cards expand into detailed guidance, with links opening related resource guides.
- Resources: seven searchable guides, including farm equipment and marketing.
- News: three expandable educational articles, not real-time news.
- Contact: supplied email agroconnect@gmail.com and phone +91 8888888888, with mailto and tel links, in the Contact section and footer. Availability and ownership have not been verified.

Service content is general educational guidance, not personalized professional advice. Marketplace and crop monitoring are informational only; no live transactions, sensor data, weather integration or support ticket system. No backend is included.

## V5: interactive homepage features
- Click Smart Farming, Equipment, Crop Health, Weather or Farmer Support in the homepage feature strip to open its details. Click the same feature again or the close button to collapse the panel. Only one panel opens at once.
- Each feature includes four practical topics, a note and related resource or contact links. Weather is educational, not a live forecast; crop health is not automated diagnosis; equipment and support are informational only.
- About AgriConnect now includes a visible mission and vision, expanded purpose, core values, offerings and navigation links.
- All V4 features, demo login credentials and the Rollup WebAssembly override are retained.
