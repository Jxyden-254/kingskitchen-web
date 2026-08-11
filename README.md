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

## Editing prices

Prices are placeholders so you can adjust them anytime. They live in:

- `services.html` — the `<div class="price">` lines in each service section.
- `index.html` — the same, in the service preview cards.
- `booking.html` / `inquiry.html` — the dropdown option labels, if you
  want to rename services.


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
