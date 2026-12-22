# DapperDen Men's Grooming Studio

Website **#35 of the 100 Websites Challenge** — a complete, professional
website for a men's grooming studio in Lahore, Pakistan.

Built by **Abdullah Mahmood**.

## What it is

A six-page grooming studio website for **DapperDen Men's Grooming Studio**:

- **Home** (`index.html`) — hero with master barbers, hygiene promise and
  online booking, why DapperDen, services preview (Hair / Beard / Facial),
  booking banner, testimonials
- **Services** (`services.html`) — 9 services with fixed Rs. prices and
  timings, filterable by group: Hair (Signature Haircut Rs. 1,500, Hair
  Colour Rs. 3,500, Keratin Treatment Rs. 8,000), Beard (Beard Trim Rs. 800,
  Beard Shape & Style Rs. 1,200, Hot-Towel Shave Rs. 1,800), Facial & Skin
  (Skin Cleanup Rs. 2,500, Signature Facial Rs. 4,000, Head Massage
  Rs. 1,500) — plus the hot-towel shave feature banner
- **Stylists** (`stylists.html`) — Usman Raza (Master Barber, 12 yrs, fades
  & classic cuts), Bilal Ahmed (Beard Specialist, 9 yrs, beard sculpting &
  hot-towel shave), Daniyal Khan (Skin & Facial Expert, 7 yrs, facials &
  head massage)
- **Booking** (`booking.html`) — three clear steps: pick service & stylist,
  see the cost live, then submit. Service picker (9 services), stylist
  picker (any stylist free; Usman +Rs. 500, Bilal/Daniyal +Rs. 300), extras
  (Hair Wash Rs. 300, Styling Finish Rs. 500, Eyebrow Threading Rs. 300),
  date & time, live cost estimate; a submitted booking gets a reference
  like `DD-XXXXXX` and a one-tap WhatsApp confirmation to the studio
- **About** (`about.html`) — the DapperDen story (founded 2020, Johar Town,
  Lahore), 3 membership plans (Classic Rs. 5,000, Premium Rs. 9,000, Royal
  Rs. 15,000/month), testimonials (4.9★ from 850+ reviews) and FAQs
- **Contact** (`contact.html`) — 1st Floor, Plaza 8, Main Boulevard, Johar
  Town, Lahore. Mon–Thu & Sat 11:00 AM – 10:00 PM, Fri 11:00 AM – 1:00 PM &
  3:00 – 10:00 PM, Sun 12:00 – 8:00 PM. Studio reception 0300 123 4567,
  hello@dapperden.pk, Google Maps directions, and an inquiry form

## How to run locally

No build step and no backend. Any static server works:

```bash
# Option 1 — Python (from this folder)
python3 -m http.server 8000
# then open http://localhost:8000

# Option 2 — just open index.html in a browser
```

Google Fonts (Manrope + Sora) load from fonts.googleapis.com; the site
falls back to system fonts offline.

## Project structure

```text
.
├── index.html            # Home
├── services.html         # Services + group filter + prices
├── stylists.html         # 3 stylist profiles
├── booking.html          # Service & stylist pickers, live cost,
│                         # reference + WhatsApp
├── about.html            # Story, memberships, testimonials, FAQs
├── contact.html          # Hours, location, inquiry form
├── assets/
│   ├── css/
│   │   └── style.css     # All styles (responsive, light + dark)
│   ├── js/
│   │   └── script.js     # Menu, filter, booking form + live estimate
│   │                     # + reference + WhatsApp, inquiry form, FAQ,
│   │                     # hours highlight, open/closed badge
│   └── img/
│       ├── img-01.jpg    # Hero — studio interior, barber chairs
│       ├── img-02.jpg    # Haircut — barber cutting a client's hair
│       ├── img-03.jpg    # Beard — straight-razor beard shaping
│       ├── img-04.jpg    # Facial — client during a facial treatment
│       ├── img-05.jpg    # Hot-towel shave ritual
│       └── img-06.jpg    # Grooming products on a wooden shelf
├── README.md
└── .gitignore
```

## Notes

- Bookings are front-end only: the form validates the required fields
  and shows an on-page confirmation. There is no server or database.
- Prices, stylists, hours and contact details are the studio's own
  content from the finished website — please update them here if the
  studio changes them.
- The hero "Open Now" badge is time-aware: it reads the visitor's
  clock against the opening hours above.

## Challenge

This is website #35 in Abdullah Mahmood's **100 Websites Challenge**
— one professional business website at a time, following the
"Top 100 Business Website Ideas for Pakistan" list.
