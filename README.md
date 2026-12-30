# Baguio Trip Itinerary

A simple, mobile-friendly itinerary website for a 3-day Baguio trip.

## What it does

- Shows Baguio places on an interactive map.
- Separates tourist spots by Day 1, Day 2, and Day 3.
- Lets users choose walk, jeep, or taxi routes.
- Finds nearby food places.
- Tracks the user's location and shows the route back to the condo.
- Saves the chosen day plan in the browser.

The starting point is Megatower 7 Condo on Honeymoon Road. The exact condo pin should be confirmed before the trip.

## How to use

1. Open the website.
2. Choose a day from the trip menu.
3. Tap a map pin or spot in the list.
4. Choose **Lakad**, **Jeep**, or **Taxi** for directions.
5. Use **Nasaan ako?** to find the user's current location.

## Run locally

Open `index.html` in a browser.

For the full experience, serve the project through a local web server. Live location works best with HTTPS or `localhost`.

## Main files

- `index.html` - page layout
- `style.css` - mobile-friendly design
- `app.js` - map, routes, location, menus, and saved plans
- `places.js` - places, food spots, and itinerary data
- `images/` - place photos

## Tools used

- HTML, CSS, and JavaScript
- Leaflet
- OpenStreetMap
- OpenStreetMap routing servers
- Local browser storage

No API key or paid hosting account is required.

## Notes

- An internet connection is needed for map tiles and routes.
- Traffic, jeepney routes, opening hours, and entrance fees may change.
- The route information is a guide; check Google Maps for live directions when needed.
