# Baguio Trip Itinerary Website

A phone-friendly website for a 3-day, 2-night Baguio trip, for travelers aged 30 to 40 who like walking and taking pictures.

**Starting point:** Megatower 7 condo, Honeymoon Road, Baguio City
(Confirm the exact Google Maps pin. One listing places a Megatower 7 unit on A. Rimando Road.)

**Budget to build and host:** ₱0, no card and no API key.

## Features

1. **Map** that opens at the condo, with pins for tourist spots.
2. **Spot popup** with name, photo tip, best time for pictures, and two buttons: **Walk** and **Ride**.
3. **Route on the same page**, with distance and estimated time.
4. **Food popup** ("Gutom na ba kayo?") after a route is chosen. **Yes** shows the 3 nearest food places to the chosen spot, each with Walk and Ride buttons.
5. **Day tabs** (Day 1, 2, 3) that show only that day's pins.
6. **Backup button** that opens the route in Google Maps.

## Mobile first

- Design for a phone held upright first (about 360 to 430px wide); wider screens come second.
- Main buttons sit near the bottom, within thumb reach, including **"Nasaan ako?"** and **"Balik sa Condo"**.
- Map fills about the top half; spot cards scroll below it in one column.
- Popups slide up from the bottom and do not cover the whole map.
- No hover effects and no sideways scrolling.
- Keep the page light so it loads fast on mobile data.
- Test on both Android (Chrome) and iPhone (Safari).

## Live location

- A **blue dot** shows where they are and moves as they walk (`navigator.geolocation.watchPosition`).
- A big **"Nasaan ako?"** button asks for location permission and centers the map on them.
- **Walk** and **Ride** routes start from their current location. If location is off or denied, routes start from the condo.
- **"Balik sa Condo"** draws the route from where they are back to the condo.
- If permission is denied, show simple steps to turn it on.
- Location works only over HTTPS (Vercel provides this) and may be less accurate indoors.
- Open the link in Chrome or Safari, not inside Messenger's built-in browser, which may block location.
- The position is used on the phone to draw the map and routes. The site does not save it, but route start and end points are sent to the routing server.

## Tech stack

| Part | Tool |
|---|---|
| Page | HTML, CSS, JavaScript |
| Map | Leaflet with OpenStreetMap tiles (keep the attribution visible) |
| Walking routes | `https://routing.openstreetmap.de/routed-foot/route/v1/driving/` |
| Ride routes | `https://routing.openstreetmap.de/routed-car/route/v1/driving/` |
| Hosting | Vercel Hobby (free) |

Route request format (longitude comes first):

```
{base}{fromLng},{fromLat};{toLng},{toLat}?overview=full&geometries=geojson
```

Google Maps backup link (`travelmode` is `walking` or `driving`):

```
https://www.google.com/maps/dir/?api=1&origin={lat},{lng}&destination={lat},{lng}&travelmode=walking
```

## Draft itinerary

| Day | Theme | Stops |
|---|---|---|
| 1 | Walk near the condo | Baguio Cathedral, Session Road, Burnham Park, Night Market |
| 2 | Ride out | Mines View Park, Wright Park, The Mansion, Camp John Hay |
| 3 | Light day | Baguio City Public Market for pasalubong, then home |

Check opening hours and entrance fees before the trip.

## Data format

```js
const spot = {
  name: "Burnham Park",
  type: "tourist",        // "tourist" or "food"
  day: 1,                 // tourist spots only
  lat: null,              // copy from the map
  lng: null,
  photoTip: "",
  bestTime: ""
};
```

"Nearest food" is the straight-line distance from the chosen spot to each food place, sorted, top 3.

## Files

```
index.html
style.css
app.js
places.js
```

## Design: easy for non-techy users

- **One screen only.** No menus, login or settings.
- **Three big day buttons** at the top, map in the middle, spot cards below.
- **Tap a card or a pin**, then tap **🚶 Lakad** or **🚕 Sakay**. No typing.
- **Big text and buttons** (text at least 18px, buttons at least 48px tall).
- **Simple Taglish labels**, always with words beside icons.
- **One popup at a time**, each with a clear **Isara** (close) button.
- **"Balik sa Condo" button** that is always visible, to show the way back.
- **Friendly error message** with the Google Maps backup button if a route does not load.
- Pine green and off-white colors with strong contrast.

**Test before sending:** let Mom use it on her phone without help. Fix anything that makes her stop or ask.

## To do

- [ ] Confirm the condo pin
- [ ] Confirm travel dates
- [ ] Add coordinates for each tourist spot
- [ ] Choose food places and verify they are open
- [ ] Build and test on a phone
- [ ] Deploy to Vercel and send the link

## Limitations

- Needs mobile data.
- No live traffic and no turn-by-turn guidance on the page.
- Jeepney routes are not included.
- The free map and routing servers are for light use and have no uptime guarantee.
