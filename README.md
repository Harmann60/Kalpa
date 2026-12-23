# Kalpa Tourism

A photographic travel guide to Kalpa and the surrounding villages in Kinnaur, Himachal Pradesh. Built with React, Vite and React Router. The site uses GSAP and Lenis for motion, respects reduced-motion preferences, and serves Cormorant Garamond and DM Sans locally.

## Run locally

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

For linting and a production preview, run the following commands.

```sh
npm run lint
npm run build
npm run preview
```

Vercel serves the SPA and the optional streaming assistant in `api/chat.js`. Configure `OPENAI_API_KEY` on the server to enable it. The Vite preview uses local chat answers. Weather is fetched from Open-Meteo.

## Editing the guide

| Route | Content |
| --- | --- |
| `/` | Swipeable photography, walks, festivals, planning and current weather |
| `/experiences` and `/experiences/:id` | Four guides from `public/data/experiences.json` |
| `/map` | Interactive relief map with places and accommodation layers |
| `/events` | Seasonal calendar from `public/data/events.json` |
| `/stays` | Seven properties, photos and individual booking links in `public/data/stays.json` |
| `/planning` | Travel options, packing lists and itinerary builder |
| `/reviews`, `/faq`, `/contact` | Traveller stories, FAQs and an inquiry prepared for the visitor’s email app |
| `/credits` | Sources for photography, listings and geographic data |

Each accommodation has a property-specific booking URL. The provider shows availability, prices and terms and handles checkout. Images are resized WebP copies from the property listings linked on the credits page. Confirm reuse permissions with the rights holders before public release. Check the existing contact details and traveller submissions in `public/data/site.json` before launch.

Photos of the valley, villages, temple details and cultural scenes are linked to their authors and individual licences on `/credits`. Keep credits and share-alike terms with any redistributed adaptations. Additional Chakka and Roghi photographs come from the original project.

## Map data

Leaflet loads local files when the map opens. The map does not depend on external tile servers. Use `/map?layer=stays` for an overview or `/map?place=kalpa-retreat` to open a specific location. Stay coordinates use latitude followed by longitude. Keep coordinates null for unconfirmed locations, which use a Google Maps name search instead.

- [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) supply the map features under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The [source extract](https://api.openstreetmap.org/api/0.6/map.json?bbox=78.21,31.49,78.3,31.56) was filtered for woodland, buildings, roads, paths and water. Each way in `public/map/kalpa.json` contains ordered latitude and longitude pairs rounded to five decimal places. This derived database remains available at `/map/kalpa.json` under ODbL.
- `public/map/relief.jpg` is a shaded relief derived from [Mapzen Terrain Tiles](https://registry.opendata.aws/terrain-tiles/), using United States 3DEP (formerly NED) and global GMTED2010 and SRTM terrain data courtesy of the U.S. Geological Survey. The four zoom-11 tiles at x 1468–1469 and y 834–835 were mosaicked and cropped to longitude 78.195–78.316 and latitude 31.479–31.575, then rendered with multidirectional hillshading.
- The Chaka Kanda marker is an area reference from [Singh et al.](https://aloki.hu/pdf/2104_33493362.pdf#page=4). Hotel coordinates come from OpenStreetMap and individual listings. The map is for orientation and does not supply trail navigation or live road conditions.
