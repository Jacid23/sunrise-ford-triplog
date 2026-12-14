# Privacy

Privacy is one of the core design principles of Sunrise Ford Triplog.

The integration is designed to keep your vehicle history under your control by storing all recorded data locally inside your Home Assistant installation.

Sunrise Ford Triplog does not operate a cloud service and does not require an external account.

---

# Vehicle timing and private visit matches

Trip timing uses the configured vehicle sensors. The optional FordPass checks use the wheel torque and connectivity signals paired with the vehicle tracker. The panel refresh event carries no location or customer data.

The optional file at `.storage/sunrise_ford_triplog/timeline_evidence.json` may include exact times, coordinates and addresses for matched visits. Keep it with private Home Assistant data and out of public repositories, attachments and support logs. The integration reads local matches. It does not sign in to Google or poll a phone.

# Local-First Design

Sunrise Ford Triplog follows a local-first approach.

All processing is performed inside Home Assistant, including:

- Trip recording
- Charging session recording
- Statistics
- Charging location recognition
- Charging history
- User charging locations
- Journey pause metadata
- Receipt metadata
- CSV export generation

No external database is required.

---

# What Sunrise Ford Triplog Stores

The integration stores only the information required to provide its functionality.

Examples include:

- Trip history
- Charging history
- Driving statistics
- Charging statistics
- User-defined charging locations
- Configuration settings
- Charging and pause receipts
- JSON and SQLite storage data
- Generated CSV exports

All data is stored locally.

---

# What Sunrise Ford Triplog Does NOT Upload

Sunrise Ford Triplog never uploads:

- Trip history
- Charging history
- Driving statistics
- Charging statistics
- Charging locations
- Home address
- Workplace address
- User-defined charging locations
- Receipt documents
- Generated CSV exports

There is no Sunrise Ford Triplog cloud service.

---

# FordPass Communication

Sunrise Ford Triplog does not communicate directly with Ford servers.

Instead, it uses the existing Home Assistant FordPass integration.

FordPass communication is limited to retrieving vehicle information already provided by that integration.

Sunrise Ford Triplog simply processes this information locally.

---

# OpenStreetMap Data

The optional charging database is generated from publicly available OpenStreetMap data.

Downloading a charging database requires an internet connection once.

After the download:

- No further internet access is required.
- All charging location lookups are performed locally.
- No vehicle locations are sent to OpenStreetMap.

---

# Triplog Panel Map

The **Triplog** sidebar automatically loads a street map when there are GPS
stops or a route to show. GPS-only trips and the weekly stop overview use
Home Assistant's map component and tile service when available. Triplog
passes stop labels and coordinates to the component in your browser. It
does not create any tracked entities. When a drive has no saved route,
the panel can read positions for the configured vehicle tracker from
Home Assistant history for the displayed period. It uses only fixes
within each drive. The amber lines use those fixes in the browser.

If **OSRM route smoothing** is enabled with a server URL, opening a map
also requests estimated roads for drives without a saved track. The
configured server receives the departure and arrival coordinates only.
Triplog caches up to 128 estimated lines in memory per vehicle.

For a single drive without a road route, **Estimate route → Send once**
asks [FOSSGIS](https://routing.openstreetmap.de/about.html) for directions
using that drive's endpoints. Its server logs the request and receives
the browser's IP address. Canceling sends nothing to this service.
There is no automatic public lookup or bulk export. The browser keeps
the result for the current view only. Offline mode skips both lookups.

Recorded and estimated routes, Swiss aerial imagery and browsers without the required
Home Assistant map support use a standalone map. This loads:

- the MapLibre map library from jsDelivr (`cdn.jsdelivr.net`),
- map tiles from OpenFreeMap (`tiles.openfreemap.org`),
- for **Aerial imagery (Switzerland)**, tiles from swisstopo (`wmts.geo.admin.ch`).

Tile requests reveal the approximate viewed area. Standalone map providers
also receive your browser's IP address. The stop labels and route lines are
drawn locally. Choose **Offline stops** in the map menu to disable street
map requests for subsequent views in this browser. The offline grid shows
the GPS positions with approximate links between each drive's endpoints.

---

# Reverse Geocoding

If enabled, reverse geocoding may be used when no charging location can be identified.

Its purpose is to provide a readable address for a charging session.

Reverse geocoding is only used as the lowest-priority fallback after:

1. FordPass
2. User Charging Locations
3. OpenStreetMap Charging Database

Users who prefer to avoid reverse geocoding can instead create their own charging locations for frequently visited places.

---

# Receipts and Exports

Receipt files are stored locally. Dashboard access to receipt files uses authenticated signed Home Assistant URLs rather than exposing local filesystem paths.

CSV exports are generated locally and are only downloaded when explicitly requested by the user.

---

# Home Assistant Diagnostics

Home Assistant allows diagnostics to be generated for troubleshooting.

Diagnostics are only created when explicitly requested by the user.

They are intended for debugging and support.

Before sharing diagnostics publicly, always review the file for sensitive information.

---

# Home Assistant Backups

Sunrise Ford Triplog data is included in normal Home Assistant backups.

Your trip history, charging history and statistics remain under your control.

You decide:

- where backups are stored
- how long they are retained
- who can access them

---

# Open Source

Sunrise Ford Triplog is an open-source project.

The complete source code is publicly available on GitHub.

Anyone can review:

- how data is collected
- how data is processed
- how data is stored

This transparency allows users to verify the privacy behaviour of the integration themselves.

---

# Data Ownership

All recorded information belongs to you.

Your driving history remains available even if:

- FordPass is temporarily unavailable
- Home Assistant restarts
- the integration is updated

Because the data is stored locally, you always retain full ownership.

---

# Best Practices

To maximise privacy, consider the following recommendations:

- Keep Home Assistant updated.
- Protect your Home Assistant installation with authentication.
- Create regular backups.
- Review diagnostics before sharing them.
- Only install charging databases for countries you actually use.

---

# Frequently Asked Questions

## Does Sunrise Ford Triplog send my trips to a cloud service?

No.

Trip history is stored locally inside Home Assistant.

---

## Does Sunrise Ford Triplog know my home address?

Only if you create a Home charging location or if reverse geocoding resolves your location.

This information remains stored locally.

---

## Can I delete my history?

Yes.

You can remove the Sunrise Ford Triplog storage files at any time.

Deleting the storage removes all recorded trips, charging sessions and statistics.

It is recommended to create a backup before doing so.

---

## Is an internet connection required?

Only for:

- FordPass communication
- Downloading OpenStreetMap charging databases
- Optional reverse geocoding
- The map in the Triplog panel (see below)

Normal trip recording, charging detection and statistics operate locally.

---

## Is Sunrise Ford Triplog GDPR friendly?

Sunrise Ford Triplog is designed around data minimisation and local processing.

Because the integration does not operate a backend service or collect user data, all recorded information remains under the control of the Home Assistant user.
