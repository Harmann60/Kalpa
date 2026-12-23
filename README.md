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
node --test
npm run build
npm run preview
```

Vercel serves the SPA and the optional streaming assistant in `api/chat.js`. Configure `OPENAI_API_KEY` on the server to enable it. The Vite preview uses local chat answers. Weather is fetched from Open-Meteo.

## Editing the guide

| Route | Content |
| --- | --- |
| `/` | Swipeable photography, walks, festivals, planning and current weather |
| `/experiences` and `/experiences/:id` | Eight filterable guides with full-screen photographs from `public/data/experiences.json` |
| `/map` | Google Maps with a place and accommodation selector |
| `/events` | Seasonal calendar from `public/data/events.json` |
| `/stays` | 26 properties, photos and individual booking links in `public/data/stays.json` |
| `/planning` | Travel options, packing lists and itinerary builder |
| `/reviews`, `/faq`, `/contact` | Traveller stories, FAQs and an inquiry prepared for the visitor’s email app |
| `/credits` | Sources for photography, listings and geographic data |

Each accommodation has a property-specific booking URL. The provider shows availability, prices and terms and handles checkout. Images are resized WebP copies from the property listings linked on the credits page. Confirm reuse permissions with the rights holders before public release. Check the existing contact details and traveller submissions in `public/data/site.json` before launch.

Photos of the valley, villages, temple details and cultural scenes are linked to their authors and individual licences on `/credits`. Keep credits and share-alike terms with any redistributed adaptations. Additional Chakka and Roghi photographs come from the original project.

## Finding a stay

Filter the directory by type and town or search for a name. Fourteen entries are in or around Kalpa and ten are in Reckong Peo. The hostels in Sangla and Chitkul are for a separate stop in the Baspa Valley.

## Photography

Assign different photographs to the home feature, experience card, guide cover and illustrated sections. A guide’s full-screen viewer uses its cover and section photographs. Visitors can use arrow keys, buttons or swipes. The thumbnails in the home gallery identify the corresponding slides. Include the photographer, original file and licence on the credits page when adding new photographs.

## Google Maps

The map loads a Google Maps iframe on demand on the map page. It needs an internet connection. The selected location also has a direct Maps link. Use `/map?layer=stays` to choose a stay or `/map?place=kalpa-retreat` for a specific property. Coordinates use latitude followed by longitude. Omit unconfirmed coordinates to search by property name and address instead.

Location references come from the property listings and [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). The Chaka Kanda pin is an area reference from [Singh et al.](https://aloki.hu/pdf/2104_33493362.pdf#page=4). Directions are disabled for this high meadow.
