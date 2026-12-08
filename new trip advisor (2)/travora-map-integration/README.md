# Travora Map Integration

This bundle integrates the supplied destination/attraction map API into your existing Vite + React Travora UI, while keeping the existing Java Spring Boot backend separate.

## 1. Install the map API

Copy the `map-api` folder beside your React project and Java backend folder.

Open a terminal in `map-api`:

```powershell
npm install
$env:NOMINATIM_UA="TravoraMap/1.0 (your-real-contact-email@example.com)"
npm start
```

Replace the sample contact email with your own contact address before using geocoding. The map API starts on port 3000.

## 2. Install React map dependencies

Open a terminal in your existing Vite React project (the folder containing its `package.json`):

```powershell
npm install leaflet react-leaflet
```

Copy `frontend/src/Map.jsx` and `frontend/src/Map.css` into your React project's `src` folder.

If your Vite app uses a different map API port/host, create/update `.env` in the React project:

```env
VITE_MAP_API_URL=http://localhost:3000/api/map
```

Restart `npm run dev` after changing `.env`.

## 3. Add the map to Travora.jsx

The uploaded Travora.jsx already imports `TravoraMap` from `./Map`, but the component isn't rendered in the supplied content. Render it inside the existing `<div className="travora-page">`, preferably after the destinations section and before the “How Travora works” section:

```jsx
<section className="section section-alt" id="explore-map">
  <div className="container">
    <TravoraMap />
  </div>
</section>
```

Use the existing import:

```jsx
import TravoraMap from "./Map";
```

Do not add a second import if it is already present.

## 4. Start all services

Terminal 1, Java backend (unchanged):
```powershell
gradle bootRun
```

Terminal 2, map API:
```powershell
npm start
```
Run this from `map-api`.

Terminal 3, React frontend:
```powershell
npm run dev
```
Run this from the existing React project.

## 5. Test endpoints

- `http://localhost:3000/api/map/destinations`
- `http://localhost:3000/api/map/destinations/jaipur/attractions`
- `http://localhost:3000/` (standalone Leaflet demo page)
- Java backend health remains `http://localhost:8080/api/health`

## Notes

- The Java backend remains responsible for authentication and trip data; this map service only provides map destinations, attraction coordinates, and geocoding.
- The sample destinations file contains Jaipur and Manali. The destination cards in Travora.jsx (Kyoto, Lisbon, Banff, etc.) are separate illustrative UI data and are not automatically included in the map API.
- The geocoder is rate-limited and caches queries in memory. Nominatim requires an identifying User-Agent; configure `NOMINATIM_UA` with a real contact email.
- This local development CORS allowlist includes common Vite ports. Add your actual frontend origin if you use another port.
