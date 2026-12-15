# احجزلي · E7gezly

**Live app: https://michaelhenr.github.io/E7gezly/**

**Someone you trust goes early and holds your place.** A parking spot, a hospital queue, a busy restaurant table, a store line or a government office queue. You arrive to a place that's already yours.

- **Requester** (صاحب الطلب): request in 3 taps, follow the hold live, hand over with a PIN, pay cash or Visa, rate and tip.
- **Hagez** (حاجز): sees the best places to earn and nearby requests on the map, accepts, checks in, takes the PIN, gets paid.

The app works in English and Egyptian Arabic (right to left).

## Run it

| Way | How |
|---|---|
| Just open it | Double-click `dist/e7gezly.html`. One file, works offline. The maps need internet for imagery. |
| Local server | `npm install` then `npm run build` then `npm start`, and open http://localhost:8080 |
| GitHub Pages | Every push to `main` builds and publishes `dist/` (see `.github/workflows/pages.yml`). In the repo, open Settings, Pages and choose "GitHub Actions" once. |

## What's inside

| Feature | Notes |
|---|---|
| Real places | 34 real Cairo hospitals, malls, government offices, garages and restaurants with exact coordinates from OpenStreetMap. Each opens a panel with an embedded Google Map, Google Maps, Directions and Street View links, and "Hold a place here". |
| Google Maps | A button opens the current map view in Google Maps; every district, place and booking links to Google Maps directions |
| Live counts | Every request is saved anonymously to Firestore (type, district, place name, day; nothing personal). Each district sign shows the real number of requests in the last 7 days. If Firestore can't be reached, the app counts this device's requests and says so. |
| Map with 3 views | Default (OpenStreetMap), Satellite (Esri World Imagery, with place labels) and Terrain (Esri World Topo), switched like Google Maps |
| Demand sign per district | 17 Cairo districts. Each sign shows the most requested place type there and its count. It pulses when demand is high. Filter by type to see where each type is busiest. Tap for a breakdown, average hold time, Hagezeen nearby, "Request here" and directions. |
| Map layers | Demand heat, live Hagezeen (or open requests for a Hagez), my bookings, search, locate me |
| Offline sketch map | If map imagery can't load (no internet, or the claude.ai preview), the map draws a simplified Cairo (Nile, islands, Ring Road, main axes, Mokattam) in all 3 styles, so it always works |
| Calendar | Month, week (starts Saturday) and agenda views, colour per type, filters, day timeline, overlap warnings |
| Google Calendar | "Add to Google Calendar" on every booking, and export of all bookings as one `.ics` file with reminders |
| Bookings | Repeat Sunday–Thursday or weekly, reminders, "running late +15 min", saved places |
| Pricing | Hourly rate per type, +10–20% in busy areas (shown in the bill), 10% service fee |
| Sharing | Share a booking on WhatsApp; directions to the place from each booking |
| Trust | Handover PIN that the Hagez must enter, verified-ID badge, ratings and tips |

Request counts on the map are **real** (Firestore project `e7gezly-d67d1`, rules in `firestore.rules`). The "usually busiest" type per district, Hagezeen and the demo bookings are sample data. Data is saved in the browser only.

## Project layout

```
src/index.html   page shell and styles
src/app.js       app logic: roles, requests, calendar, wallet, strings (EN/AR)
src/map.js       Leaflet map, 3 views, demand signs, layers, offline sketch
src/data.js      Cairo districts (real coordinates), sample demand, sketch geometry
build.py         inlines everything into dist/e7gezly.html
```

See `DEVELOPMENT.md` for how we develop it and the plan to production.
