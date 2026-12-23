# En Route 1.10.0
Deploy: upload these files to the same static HTTPS host and folder, so saved data carries over. Apps Script is unchanged.

Services (free, no key, no uptime guarantee):
- Minimal map: OpenFreeMap (free, no key, no SLA) drawn by MapLibre. Fallback and Detailed style: tile.openstreetmap.org.
- Search: Photon (allows search-as-you-type, fair use). Backup: Nominatim (max 1 request/second, no autocomplete).
- Routing: FOSSGIS OSRM, backup OSRM demo server. Personal, low-volume use; about 1 request/second; car only, no live traffic.
- Libraries: Leaflet and markercluster from cdnjs. The map needs a connection.
Coordinates found automatically are best matches: check the pins.
Google Takeout CSV lists have no coordinates; those places import without a pin until you search and pick a location.
