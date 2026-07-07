# Hilltop Barber Shop

A demo site for Hilltop Barber Shop, built with React + Vite. Includes a public-facing
site and a lightweight admin panel for managing services, barbers, and gallery photos.

## Local development

```bash
npm install
npm run dev
```

Then open the URL shown in the terminal (usually http://localhost:5173).

## Admin panel

Visit `/admin-login` and enter the password `hilltop2026` (change this in
`src/pages/admin/AdminLogin.jsx` before showing this to anyone).

The admin panel covers Services & Prices, Barbers, Gallery, and Appointments
(a simple log for bookings that come in over WhatsApp or by phone, with a
quick status dropdown for Pending / Confirmed / Completed / Cancelled).

**Important:** there is no backend yet. Admin edits are saved to `localStorage`,
which means:
- They persist on refresh, on this one device, in this one browser.
- They are NOT visible to anyone else visiting the site - a customer on their
  own phone will always see the original seed data from `src/data/mockData.js`.
- The password check happens in the browser, so it is not real security - just
  enough to keep this page out of casual view for a demo.

When the Python + SQLite (or Postgres) backend is ready, replace the calls to
`useLocalData()` with real `fetch()` calls to your API, and the admin password
check with a real server-side login. The data shapes in `src/data/mockData.js`
are already written to match what the API should return, so this swap should
be mostly mechanical.

## Build for production

```bash
npm run build
```

Output goes to `dist/`.

## Deploying to Vercel

This repo includes a `vercel.json` with a rewrite rule so that client-side
routes (like `/admin`) don't 404 on refresh. Import the repo on vercel.com,
and Vercel will auto-detect the Vite framework preset.
