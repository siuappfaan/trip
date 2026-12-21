WAYFARE v1.2.1
==============

PACKAGE CONTENTS
- index.html: application UI and client-side logic
- apps-script.gs: existing Google Sheets backend (no backend schema change required)
- sw.js: versioned service-worker cache
- manifest.webmanifest and icon.svg: restored from v1.0.0

DEPLOYMENT
1. Back up Wayfare from Settings before updating.
2. Extract this ZIP.
3. Deploy all six files to the same static hosting location used by v1.1.0.
4. Keep the existing Google Apps Script deployment URL in Settings > Google Sheets.
5. Existing localStorage keys (`wayfare.data` and `wayfare.set`) are retained. The data document now includes a `places` collection; older data is initialised safely.

DATA PRESERVATION
- Existing trips, itinerary items, collections, currency preferences and sync URL are preserved.
- The existing Apps Script backend stores the JSON document as text, so it does not require a new sheet schema.
- Saved-place deletions use the existing deletion-tombstone mechanism to prevent deleted places reappearing during sync.
- Geoapify API keys are stored in the browser's local settings and are not included in the synced trip data. Configure a key separately on each device if you choose to use Geoapify.

LOCATION SEARCH
- No paid Google Places dependency is used.
- Without a Geoapify key, Wayfare uses the public Photon endpoint, which is free to try and requires no account. It is a community-operated service without an uptime guarantee and may rate-limit or become unavailable.
- For a free-tier alternative, create a Geoapify account and add its API key in Settings > Map & Location Search. Check Geoapify's current plan, credit allowance, attribution and terms before relying on it; free-tier terms can change.
- Search is debounced, stale requests are ignored, provider errors fall back to Photon when a Geoapify key is configured, and selected results are checked for valid coordinates.
- A result is not attached to an itinerary item until the user explicitly selects it. If search is unavailable, users can drop a pin directly on the trip map.

MAP
- MapLibre GL JS is loaded from a CDN.
- The basemap defaults to OpenFreeMap's light Positron style to avoid a dark map obscuring details. Dark style remains an explicit preference. The app uses a warm cream / ivory base with eucalyptus, olive, terracotta and warm-navy accents.
- OpenFreeMap's public hosted styles are free to use without an API key, but the public service does not provide a service-level agreement. Map tiles and search require an internet connection; saved itinerary data remains available offline.
- The map opens to the trip destination's geographic extent (for example, a city or country) and expands to include itinerary coordinates outside that area. If the destination cannot be geocoded, it frames the itinerary points; if there are none, it falls back to an Australia-wide view.
- Map pins use high-contrast day colours and stop numbers, with clustering at lower zoom levels. The map opens with all itinerary pins visible rather than only the selected day. Existing itinerary entries that have a location name but no saved coordinates are automatically geocoded (up to six per map opening) using the trip destination as context; ambiguous or unresolved entries may still need manual place selection.
- Connections between itinerary stops request road-driving geometry from the public OSRM demo routing service. Solid terracotta lines indicate a returned road route; dashed terracotta lines indicate a straight-line fallback if the routing service is unavailable or cannot route between points. These are driving routes only, not walking or public-transport routes. The public demo service has no uptime guarantee and is not suitable for high-volume production use. Nearby points are clustered at lower zoom levels. Selecting a map-list row centres the map and opens its place preview.

GOOGLE MAPS IMPORT
- The Places screen accepts CSV, JSON/GeoJSON and KML files. Extract the relevant file from a Google Takeout ZIP before importing; ZIP archives are not imported directly.
- For Google Maps saved lists, Google Takeout's "Saved" export typically provides one CSV per list. The CSV contains place titles, notes and Google Maps URLs, but generally not coordinates. Wayfare preserves the note and original link; coordinates are extracted from a URL only when the URL itself contains them. Other places remain saved without a map pin until the user searches and confirms their location in Edit Place.
- For starred places, export "Maps (your places)" from Google Takeout. Its Saved Places.json file can be imported as GeoJSON where it contains point features and coordinates.
- Google My Maps is a separate product: export a map as KML from Google My Maps and import that KML into Wayfare.
- Existing shared Google Maps list refresh remains a legacy best-effort feature in apps-script.gs. It relies on an undocumented Google endpoint and may stop working if Google changes it. Google Takeout is the more portable import path.

SETTINGS
- Appearance: System, Light or Dark.
- Home currency, distance units and time format.
- Map style and optional Geoapify API key.
- Google Sheets connection management, backup/restore and What's New.

TESTING PERFORMED
- JavaScript syntax validation (Node.js).
- Google Apps Script syntax validation (Node.js parse check).
- Service-worker syntax validation.
- Manifest JSON validation.
- HTML parsing, unique static IDs and hidden file-input checks.
- Runtime smoke tests for startup, home, Settings, Places, itinerary navigation and legacy-data merge.
- Simulated location autocomplete and explicit coordinate selection tests.
- Google Takeout CSV import test covering notes, source links, embedded coordinates and unresolved places.
- Simulated MapLibre integration test covering route layers, clustered point source, day-coloured pins and labels.
- Destination framing and quick-add form syntax checks. Road-routing integration is implemented with a straight-line fallback; live OSRM routing and real-device map rendering have not been verified.

NOT VERIFIED IN THIS ENVIRONMENT
- Live Geoapify or Photon requests.
- Live OpenFreeMap tile/style availability, live OSRM road routing or real-device map rendering.
- Live Google Sheets synchronisation against your deployed Apps Script URL.
- Device-specific Android browser/PWA behaviour and actual mobile scrolling.

Before relying on the release, deploy it to a test URL or make a backup and test it on your phone. In particular, verify the live map loads, place search works on your network, and Google Sheets sync still connects to your existing deployment.
