# Kalpa

A photographic travel guide to Kalpa and the Kinnaur district of Himachal Pradesh, India. Visitors can explore village walks, compare places to stay and build a day-by-day itinerary.

[Quick start](#quick-start) · [Content guide](#content-guide) · [Testing](#testing) · [Deployment](#deployment)

![Kalpa homepage showing the village and Kinner Kailash at dawn](docs/kalpa.jpg)

## Explore the guide

| Route | What visitors can do |
| --- | --- |
| `/experiences` | Filter eight guides by walks, culture or views. Explore the photographs with swipes or arrow keys. |
| `/stays` | Search 26 hotels, homestays and hostels by name, type or town. Open a property's listing for current prices and reservations. |
| `/map` | Select a landmark or stay in Google Maps and open directions. |
| `/planning` | Compare transport options and build an itinerary around trip length, season and interests. |
| `/events` | Browse local festivals and seasonal traditions. |
| `/reviews`, `/faq`, `/contact` | Read traveller stories, find answers and prepare an inquiry in an email app. |

The site uses React 19, React Router 7 and Vite 8. GSAP and Lenis handle animation and scrolling with support for reduced motion. Cormorant Garamond and DM Sans are served locally.

## Quick start

Use Node.js 22.12 or later and npm.

```sh
git clone https://github.com/Harmann60/Kalpa.git
cd Kalpa
npm ci
npm run dev
```

Open the local URL printed by Vite. No API key is required to run the guide. Google Maps and Open-Meteo weather data require network access.

### KalpaGuide

Open **Ask KalpaGuide** in the navigation. Try “Plan two days in Kalpa” followed by “Can we skip the hike?” The assistant draws on the same walks, stays and festival listings as the guide. For reservations and directions, it can link to the selected property on the map. It cannot check live rates, road conditions or availability.

The [server endpoint](api/chat.js) streams answers from the OpenAI Responses API. Without a key or if the request fails before the first text arrives, [the widget](src/components/ChatWidget.jsx) labels the result as a site guide lookup. A partial reply stays visible with a retry option.

1. For local development, set `OPENAI_API_KEY` in an untracked `.env.local` file and restart `npm run dev`. The static `npm run preview` server only supports guide lookups.
2. On Vercel, add the same secret under **Settings → Environment Variables** for the intended environments and redeploy. Never give the key a `VITE_` prefix. Optionally set `OPENAI_MODEL` to a compatible streaming model. The default is `gpt-5.4-mini`.
3. Test a follow-up and check for the **GPT** label. Set API usage alerts and a deployment-wide request limit before opening chat to public traffic. The function's burst guard applies to each running instance independently.

The browser keeps chat in memory until a page reload or **New chat**. For each AI request, it sends the question and up to seven recent completed exchanges to the server. The server requests `store: false` and does not write a conversation database. [OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data) apply to API requests.

## Content guide

Most editorial changes live in [public/data](public/data). The site reads these JSON files at runtime.

| File | What to edit |
| --- | --- |
| [experiences.json](public/data/experiences.json) | Guide titles, route IDs, photographs, seasonal notes and related guides |
| [stays.json](public/data/stays.json) | Property names, locations, photographs and provider booking URLs |
| [events.json](public/data/events.json) | Festival descriptions, dates, locations and captions |
| [site.json](public/data/site.json) | Contact information, FAQs and traveller stories |

**Adding a guide** — Assign a unique ID, add its route to the [sitemap](public/sitemap.xml) and match its `place` to a [map destination](src/components/KalpaMapExplorer.jsx). Use distinct photos for the homepage, card, cover and illustrated sections.

**Adding a stay** — Link directly to the property's booking page. Store coordinates as `[latitude, longitude]` or use `null` for a name and address search. Test the result at `/map?place=<property-id>`. The booking provider handles availability, payment and cancellations.

## Testing

| Command | Purpose |
| --- | --- |
| `npm run lint` | Run ESLint |
| `node --test` | Check guide content, streamed replies, input limits and fallback behaviour |
| `npm run build` | Generate the production site in `dist/` |
| `npm run preview` | Serve the latest production build locally |

[GitHub Actions](.github/workflows/ci.yml) runs lint and build checks on pushes and pull requests. Run the [content tests](test/guide-content.test.js) and [chat tests](test/chat.test.js) locally with `node --test`. Chat tests simulate the model and need no credentials.

## Deployment

Import the repository into Vercel using the Vite preset, with `npm run build` as the build command and `dist` as the output directory. The [routing configuration](vercel.json) supports direct links to guide pages and preserves the serverless API route.

Before publishing, verify the canonical domain in [index.html](index.html) and the sitemap, check contact information and traveller submissions, and confirm permission to reuse property photographs.

## Photography and map credits

The [credits page](src/pages/CreditsPage.jsx) lists photographers, original files, licences and location sources. Preserve attribution and applicable share-alike terms when adapting photographs.

The homepage screenshot features [Kinner Kailash Mountain Range](https://commons.wikimedia.org/wiki/File:Kinner_Kailash_Mountain_Range_%28edited%29.jpg) by Anubhav Agarwal, edited by UnpetitproleX. The photograph was resized and cropped for the site and is licensed under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).
