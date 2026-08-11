# Kitchen King's 254 — Website

A complete website for private/event bartending, house party packages, home
service bartending, fine cuisine, catering and other culinary services.

## What's inside

```
index.html        Home page (your original design, expanded)
services.html     Full service list + pricing
gallery.html       Public photo gallery (photos come from the dashboard)
booking.html       Booking form
inquiry.html        Quote / inquiry form for events & catering pricing
dashboard.html      Staff-only dashboard (password protected)
css/style.css       All styling
js/db.js             Shared data layer (see "How data is stored" below)
js/firebase-config.js  Optional: connect a free Firebase project here
js/main.js            Shared site behaviour (menu, visitor counter)
js/dashboard.js       Dashboard logic (login, tables, photo upload)
assets/logo.jpg       Your logo, extracted from the design you sent
```

## How to use it right now (no setup required)

Just open `index.html` in a browser (or upload the whole folder to any
web host). The site works immediately:

- Visitors can browse Services, Gallery, and submit Bookings or Inquiries.
- You log in at `dashboard.html` (link is in the footer, labeled
  "Staff Login") with the password:

  **admin2026**

By default all of this is saved in your **browser's local storage**, which
is perfect for testing on your own computer, but it is *not* shared between
different visitors or devices — each browser only sees its own data.

## Making it "live" for real clients (recommended)

To have visitor counts, bookings, inquiries and gallery photos shared
between every visitor and visible to you from any device, connect a free
Firebase project — no server or coding required:

1. Go to https://console.firebase.google.com and create a project (free).
2. Click the "</>" Web icon to register a web app and copy the config
   object it gives you.
3. Open `js/firebase-config.js` and paste your values in place of the
   `REPLACE_ME` placeholders.
4. In the Firebase Console, open **Firestore Database → Create database**
   (test mode is fine to start).
5. Re-upload the site (or just replace `js/firebase-config.js` on your
   host). That's it — the site automatically switches from local storage
   to Firebase once valid keys are present.

Until step 3 is done, the site quietly uses local storage so nothing is
broken in the meantime.

## Changing the dashboard password

Open `js/dashboard.js` and edit this line near the top:

```js
const DASH_PASSWORD = 'admin2026';
```

Note: this is a simple client-side password, fine for keeping casual
visitors out, but it is visible to anyone who reads the page source. If
you later want real security (e.g. because you're handling sensitive
client data), ask to have it upgraded to Firebase Authentication.

## Editing prices

Prices are placeholders so you can adjust them anytime. They live in:

- `services.html` — the `<div class="price">` lines in each service section.
- `index.html` — the same, in the service preview cards.
- `booking.html` / `inquiry.html` — the dropdown option labels, if you
  want to rename services.

## Editing contact details

Phone number, email and address appear in the footer of every page —
search for "+254 700 000 000" and "hello@kitchenkings254.co.ke" and
replace with your real details (same text everywhere, easy to find).

## The dashboard, what the service provider sees

- **Overview** — total visitors, total bookings, total inquiries, plus a
  quick look at the most recent of each.
- **Bookings** — every booking in full detail (name, phone, service,
  date, time, guest count, location, notes), with a status dropdown
  (new / confirmed / done / cancelled) and a delete button.
- **Inquiries** — every quote request in full detail, with the same
  status and delete controls.
- **Gallery** — upload a photo with an optional caption; it appears on
  the public Gallery page and homepage immediately. Each photo has a
  delete button.

Clients only ever see the public pages — booking and inquiry forms, the
gallery, and service info. They never see the dashboard link's data
unless they have the password.
