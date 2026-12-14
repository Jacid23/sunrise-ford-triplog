# Sunrise Ford Triplog

[Customers, GPS matching, location history and map setup](docs/customer-directory.md)

![Sunrise Ford Triplog Banner](docs/images/banner.png)

<p align="center">
<b>Automatic Trip History for compatible vehicle data sources in Home Assistant</b>
</p>

<p align="center">

![Home Assistant](https://img.shields.io/badge/Home%20Assistant-2026.6+-41BDF5?logo=homeassistant)
![Marketplace](https://img.shields.io/badge/Marketplace-Custom%20repository-41BDF5)
![Python](https://img.shields.io/badge/Python-3.12+-3776AB?logo=python)
![License](https://img.shields.io/badge/License-MIT-green)
![Version](https://img.shields.io/github/v/release/Jacid23/sunrise-ford-triplog)

</p>

<p align="center">

**Automatic Trip Logging • Journey Management • GPS Route Tracking • Daily History • Smart Statistics**

------------------------------------------------------------------------

Sunrise Ford Triplog is a Home Assistant custom integration that automatically
records the trips of your Ford vehicles.

It is a personal fork of [Ford Triplog](https://github.com/weberdomi-ctrl/ford-triplog)
by weberdomi-ctrl, trimmed down to trip logging: the electric-vehicle and
charging features of the original are removed. It installs as its own
integration (`sunrise_ford_triplog`) with its own database, entities and
sidebar panel, so it can run beside the original Ford Triplog.

It supports several vehicles in one installation: each configured vehicle
keeps its own local Trips, Journeys, Routes, costs, documents and related
history, while the shared dashboard entities and the **Sunrise Triplog**
sidebar panel switch between loaded vehicles.

Ford Connect is the recommended vehicle data source. Compatible FordPass
entities and other entity-based vehicle sources can be used where available.

All data is stored locally inside Home Assistant.

No cloud backend.

No external database.

Your data always remains under your control.

------------------------------------------------------------------------

## Version 3.0.0

The first Sunrise release, based on Ford Triplog 2.8.0:

- Electric-vehicle features removed: charging sessions, charging locations
  and databases, tariffs, state of charge, energy and consumption figures,
  charging receipts and EV warranty types.
- Own integration domain `sunrise_ford_triplog`, own storage in
  `/config/.storage/sunrise_ford_triplog/`, own **Sunrise Triplog** panel.
- Starts with an empty history; it does not read the original Ford Triplog
  database.

- [Installation](docs/installation.md)
- [Configuration](docs/configuration.md)
- [Changelog](CHANGELOG.md)

# Features

## 🚙 Multi-Vehicle Support

Sunrise Ford Triplog supports multiple configured vehicles in one local Triplog database.

Features include:

- Stable internal `vehicle_id` per vehicle
- VIN/device-based vehicle identity discovery where available
- Vehicle-scoped Trips, Journeys and Routes
- Vehicle-scoped current/last state and related metadata
- Shared Sunrise Ford Triplog vehicle selector for dashboard/history context, restored after a Home Assistant restart
- Vehicle-aware options and manual actions
- Existing dashboard entity IDs remain stable instead of being duplicated for every vehicle
- Existing pre-2.5 data is migrated to the original vehicle automatically

The multi-vehicle layer is entity-based. Ford Connect remains the recommended
source for Ford vehicles, while other compatible Home Assistant vehicle
sources can be used when they expose the required states.

------------------------------------------------------------------------

## 🚗 Automatic Trip Logging

- Automatic trip detection
- Start and end timestamps
- Distance travelled
- Driving duration
- Average speed
- Smart Trip support

## 🛣️ Journey Management

Sunrise Ford Triplog automatically combines related trips into a single Journey.

Features include:

- Automatic Journey creation
- Automatic Journey rebuild
- Complete Journey timeline
- Multiple trips per Journey
- Pause detection
- Home-zone based Journey completion
- Configurable timeout and maximum gap
- Native Journey sensor
- Local timezone support
- Rich dashboard attributes

------------------------------------------------------------------------

## 🕓 Daily History

Sunrise Ford Triplog provides a shared date-based History view for stored driving data.

Features include:

- Shared History date selection
- Daily Journey history
- Daily Route history
- Pause receipt access
- Synchronized History sensors
- Home Assistant local calendar dates

------------------------------------------------------------------------

## ⏸️ Pause Management

Detected pauses can be enriched with additional information.

Features include:

- Title
- Category
- Location
- Notes
- Costs
- Manual editing
- Receipt upload and management
- Multiple receipts per pause
- Receipt access from the selected History date
- Journey timeline integration

------------------------------------------------------------------------

## 🛰️ Route Tracker

Sunrise Ford Triplog provides optional GPS route recording for individual trips.

The Route Tracker records position points from a separate Home Assistant position source and links the resulting route to the corresponding Trip ID.

Features include:

- Automatic start and stop together with the Trip
- Support for ABRP latitude/longitude entities
- Support for Home Assistant Companion App Geocoded Location
- Direct Home Assistant `device_tracker` GPS support
- Optional secondary GPS tracker per vehicle, for example a second driver's phone
- High-accuracy Companion App route recording when the selected tracker provides frequent updates
- Persistent route storage
- Smart Trip pause and resume support
- Automatic recovery after Home Assistant restart or integration reload
- Trip start and end GPS points as route endpoints
- Native Last Route sensor
- Native Route History sensor
- GeoJSON route output for Home Assistant maps
- Explicit route start/end and geometric-centre coordinates
- Map-compatible `latitude` / `longitude` point to the route start
- Historical routes by selected date
- Raw GPS points are always preserved
- Vehicle/auxiliary-GPS consistency guard at Trip completion
- Detached phone/device-tracker routes are discarded when they disagree with vehicle GPS by more than 250 m

With two phones, both are recorded during a drive. At the end, the primary phone is checked first, then the secondary one; the first trace that moved and matches the vehicle's start and end within 250 m is used. A phone left at home is therefore ignored.

Route tracking is optional and independent from the normal Sunrise Ford Triplog vehicle tracker.
When the auxiliary Route Tracker is not travelling with the vehicle, Sunrise Ford Triplog keeps the vehicle GPS authoritative instead of storing an implausible phantom route.

------------------------------------------------------------------------

## 🗺️ Optional OSRM Route Matching

Sunrise Ford Triplog can optionally use a local OSRM server to match recorded GPS points to the road network.

This is especially useful when the selected GPS source provides only a limited number of position updates.

Features include:

- Configurable local OSRM server
- Configurable matching radius
- Automatic matching after trip completion
- Automatic chunking of dense traces that exceed common OSRM trace limits
- Overlapping chunk merge for continuous road geometry
- Raw and matched route data stored separately
- Matching diagnostics
- Route maintenance for rebuilding the latest, raw/failed or all stored routes
- No dependency on a public routing service

OSRM is completely optional. Without OSRM, Sunrise Ford Triplog continues to store and display the recorded raw GPS route.

A DACH example for Germany, Austria and Switzerland is available in:

`docs/examples/osrm/`

------------------------------------------------------------------------

## 🧾 Receipt Management

Sunrise Ford Triplog can manage receipts for Journey pauses directly inside Home Assistant.

Features include:

- PDF and image receipt upload
- Multiple receipts per Journey pause
- Receipt browser
- Open stored receipts
- Open pause receipts from the History dashboard
- Delete receipts
- OCR integration (optional)

------------------------------------------------------------------------

## 📤 CSV Export

Sunrise Ford Triplog can export stored history data directly from the Home
Assistant options flow.

Available exports include:

- Trips
- Journeys
- Monthly driving statistics
- Optional start/end date filtering
- Direct CSV download through Home Assistant

The exported files use practical flattened columns and can be used in
spreadsheet applications or external analysis tools.

------------------------------------------------------------------------

## 📊 Statistics

Sunrise Ford Triplog continuously maintains:

- Trip statistics
- Lifetime statistics
- Native Home Assistant sensors
- Top Trip
- Top Journey
- Top Day
- Top Departures & Destinations
- Top Routes with trip count and average distance
- Zone-aware location statistics

------------------------------------------------------------------------



## 💰 Vehicle Costs & TCO

Sunrise Ford Triplog provides a vehicle-scoped operating-cost and Total Cost of Ownership (TCO) module.

Cost areas include:

- Leasing / financing
- Insurance
- Road tax
- Service and maintenance
- Repairs
- Tyres / wear
- Care and accessories
- Vignettes and road tolls
- Other vehicle costs

Costs are stored per `vehicle_id` and allocated economically to the period they belong to. A payment date or payment cadence can still be stored for documentation, but it does not distort the TCO period.

The TCO overview combines:

- Financing
- Insurance
- Road tax
- Maintenance / repairs
- Tolls / vignettes
- Other vehicle costs
- Driven distance from the existing driving statistics

The dashboard-facing TCO sensor provides current-month totals, a rolling monthly breakdown, yearly summaries, fixed/variable cost totals and cost per kilometre. When distance is zero, cost per kilometre remains unavailable instead of dividing by zero.

------------------------------------------------------------------------

## 📄 Vehicle Data, Documents & Warranty

Sunrise Ford Triplog can store vehicle master data and related documents independently for each vehicle.

Supported master data includes:

- VIN
- Registration number
- Make and model
- First registration
- Type approval
- Power
- Empty and gross weight

A registration document can be uploaded as PDF or image. When a usable PDF text layer or configured OCR service is available, Sunrise Ford Triplog can prefill recognized values for review before they are saved.

Additional vehicle documents can be stored locally, including CoC/IVI, service documents, warranty proofs and other files.

Warranty tracking supports a vehicle warranty with time and mileage limits.

The vehicle-details sensor combines stored master data, the live odometer where available and remaining warranty time/distance.

------------------------------------------------------------------------

## 🛟 Configuration Recovery

Sunrise Ford Triplog stores a recovery snapshot of each successfully loaded vehicle ConfigEntry in SQLite.

The snapshot contains the vehicle's source-entity mapping and relevant per-vehicle options. The Home Assistant ConfigEntry remains the live configuration; the SQLite copy is a recovery template only.

If a vehicle still exists in the Sunrise Ford Triplog database but its ConfigEntry is missing, **Add Integration → Sunrise Ford Triplog** offers **Recover vehicle configuration**. The saved vehicle can be selected and the ConfigEntry recreated while retaining its existing `vehicle_id` and stored history.

------------------------------------------------------------------------
## 📍 User-defined Places

Sunrise Ford Triplog supports reusable places for automatically enriching Journey pauses.

A user-defined place can contain:

- Name
- Category
- Description
- Latitude / longitude
- Matching radius
- Optional MDI icon

Places can be created directly from an existing Journey pause. When a later pause occurs inside the configured radius, Sunrise Ford Triplog can reuse the saved place information automatically.

Manual pause edits retain priority over automatically resolved place data.

------------------------------------------------------------------------

## 📅 Monthly Statistics

Sunrise Ford Triplog summarizes driving data per calendar month:

- Monthly driving distance
- Monthly Trip and Journey counts
- Monthly driving time
- Rolling monthly history
- CSV export for monthly driving statistics

------------------------------------------------------------------------

## 📡 Vehicle Source Health

Sunrise Ford Triplog monitors the configured live vehicle-data source.

The source-health model distinguishes between:

- Healthy
- Degraded
- Grace period
- Unavailable
- Unknown

A complete outage is only declared when all monitored live source entities remain unavailable for 20 minutes.

Sunrise Ford Triplog provides:

- A connectivity binary sensor for automations
- A translated status sensor for dashboards and badges
- Dynamic status icons
- One Home Assistant Persistent Notification per continuous outage
- Automatic reset after the source recovers

Short-lived or partial source outages therefore do not immediately create an alert.

------------------------------------------------------------------------

## 🧹 Maintenance Tools

Sunrise Ford Triplog includes guarded maintenance functions for stored history.

- Journey rebuild runs in the background and prevents duplicate/queued maintenance runs
- Historical near-duplicate Trips are filtered deterministically during a full rebuild
- Stored GPS routes can be rebuilt through the configured OSRM server
- Route maintenance can rebuild the latest route, raw/failed routes or all routes
- Raw GPS points are preserved when matched route geometry is rebuilt

------------------------------------------------------------------------

## 🗃️ Local SQLite Storage

Sunrise Ford Triplog uses a local SQLite-only storage architecture with vehicle-scoped history, cost, document and recovery data.

SQLite is the sole productive Sunrise Ford Triplog datastore.

- New and changed Triplog records are written to SQLite
- Parallel JSON production writes are removed
- Existing JSON data remains available as a migration/import source
- Persistent migration markers prevent completed legacy imports from
  being scanned repeatedly after every Home Assistant restart
- Trips, Journeys, Routes, metadata, caches and
  statistics are read from the local SQLite database
- Vehicle identity is stored centrally and operational data is scoped by `vehicle_id`
- Existing pre-2.5 rows are migrated to the original vehicle context automatically
- Financing, insurance, road tax and variable vehicle expenses are stored per vehicle
- Vehicle master data, warranties and document metadata are stored per vehicle
- Successful ConfigEntry configurations are stored as SQLite recovery snapshots
- Raw GPS route points and OSRM-matched route geometry remain stored
  separately
- Receipt files remain on the Home Assistant filesystem and their
  metadata remains linked through Sunrise Ford Triplog storage
- No external database service is required

The SQLite database is stored locally inside the Sunrise Ford Triplog Home
Assistant storage directory.

Sunrise Ford Triplog also persists active Route Tracker data periodically while a
Trip is running and force-saves it on important lifecycle transitions. This
reduces route loss after an unexpected Home Assistant interruption without
writing every individual GPS point directly to SQLite.

------------------------------------------------------------------------

# Requirements

- Home Assistant 2026.6 or newer
- The Home Assistant Marketplace (Home Assistant 2026.11 or newer) or HACS (older versions)
- A compatible vehicle data integration exposing the required Home Assistant entities
  - Ford Connect is recommended for Ford vehicles
  - FordPass can be used where compatible entities are available
  - Other entity-based vehicle sources can be used when they expose compatible ignition, odometer and position data
- Python 3.12+

------------------------------------------------------------------------

# Installation

Sunrise Ford Triplog is installed as a custom repository through the Home
Assistant Marketplace (**Settings → Marketplace**, Home Assistant 2026.11 or
newer) or through HACS on older versions:

1. Add `https://github.com/Jacid23/sunrise-ford-triplog` as a custom
   repository of type **Integration**.
2. Download **Sunrise Ford Triplog** and restart Home Assistant.
3. Add it under **Settings → Devices & services → Add integration**.

See the complete installation guide:

➡ **[Installation Guide](docs/installation.md)**

## First Setup Notes

After installation, it is possible that vehicle or trip data is not
available immediately. Some source entities may temporarily show `0`,
`unknown` or `unavailable` while the configured vehicle integration is
starting.

Sunrise Ford Triplog waits for valid numeric source values and ignores temporary
`unknown` / `unavailable` states. Drive the vehicle once after setup if the
vehicle integration has not yet published current telemetry.

Ford Connect is the recommended source for Ford vehicles. FordPass can
still be used where available, but it is a community-maintained unofficial
integration and can be affected by Ford backend changes. Sunrise Ford Triplog can
also use other compatible entity-based vehicle sources; Ford-specific
capabilities remain limited to supported Ford integrations.

------------------------------------------------------------------------

## Triplog Sidebar

Home Assistant administrators can open **Sunrise Triplog** in the sidebar. Select a
vehicle and a day, or step through days with the arrows.

- **Summary tiles** show distance and driving time for the day.
- **Timeline** puts stops first. Select **+** to link a stop to a customer
  or known place. Tap the duration to see a drive's departure and arrival.
- **Export** saves numeric hours in Excel or CSV. Overnight visits appear
  on arrival and departure dates and count once on arrival.
- **Automatic timing** subtracts short ignition-off pauses. When compatible
  FordPass signals confirm a long parked start, the panel shows an estimated
  departure and keeps the original ignition time in drive details.
- **Map** opens automatically. Select a pin to zoom in. Saved tracks take
  priority. **Estimate route** draws a possible road route between vehicle
  endpoints without changing mileage or billing. See the
  [map and privacy options](docs/customer-directory.md).
- **Vehicle picture:** where the vehicle integration provides one (for example
  FordPass), it appears at the top right.

Select the pencil on a stop to enter its title, category, location, note or
cost.

Choose **Offline stops** to keep the map on a local grid. Street maps
request tiles for the visible area. See [Privacy](docs/privacy.md).

## Dashboard Examples

> The dashboard examples come from the original project. Some cards still
> refer to electric-vehicle sensors that 3.0 removed; those cards show as
> unavailable until the examples are reworked.

Ready-to-use Home Assistant dashboard examples are available in:

`docs/examples/`

### Install the statistics dashboard

The [Triplog statistics dashboard](docs/examples/ford_triplog_statistics_dashboard.yaml)
is an optional Lovelace template with German labels. It uses built-in Home
Assistant cards and needs no additional frontend components.

1. Open the linked YAML file on GitHub. Select **Raw** and copy the full file.
2. In Home Assistant, sign in as an administrator. Go to **Settings → Dashboards
   → Add dashboard → New dashboard from scratch**. Give it a name, such as
   **Triplog Statistics**, and enable **Show in sidebar** if you want quick access.
3. Open the new dashboard. Select the pencil icon, then **⋮ → Raw configuration
   editor**. Paste the template over the default contents of the new dashboard.
4. Go to **Settings → Devices & services → Entities** and filter by **Ford
   Triplog**. Open each entity listed below and copy its **Entity ID**.
5. In the raw editor, replace **every occurrence** of each placeholder with its
   actual entity ID. IDs vary by installation and language. Save and select a
   vehicle at the top of the dashboard to check the cards.

| Placeholder | Sunrise Ford Triplog entity (English name) |
| --- | --- |
| `select.replace_with_triplog_vehicle_selector` | Vehicle |
| `sensor.replace_with_triplog_vehicle_details` | Vehicle details |
| `sensor.replace_with_triplog_cost_overview_tco` | TCO cost overview |
| `sensor.replace_with_triplog_driving_monthly_statistics` | Monthly driving statistics |
| `sensor.replace_with_triplog_top_trip` | Top Trip |
| `sensor.replace_with_triplog_top_day` | Top Day |
| `sensor.replace_with_triplog_top_journey` | Top Journey |
| `sensor.replace_with_triplog_top_locations` | Top Departures & Destinations |
| `sensor.replace_with_triplog_top_routes` | Top Routes |

### Other examples

- Vehicle overview
- Last Trip
- Last Journey
- Journey timeline
- Last Route map
- History date selection
- Journey History
- Route History map
- Pause receipt History
- Vehicle TCO / cost overview
- Vehicle details and warranty
- Top Departures & Destinations
- Top Routes

### OpenStreetMap / Leaflet route map

A simple Google-free option is the HACS **ha-map-card** (`custom:map-card`). Sunrise Ford Triplog exposes map-ready GeoJSON directly on the Last Route and Route History sensors.

Example for Last Route:

```yaml
type: custom:map-card
card_size: 10
entities:
  - entity: sensor.sunrise_ford_triplog_last_route
    geojson:
      attribute: geojson
      hide_marker: true
      color: "#ff0000"
      weight: 6
      opacity: 1
```

The route sensor's normal `latitude` / `longitude` attributes point to the first coordinate of the displayed route, so map cards that use the entity position open at the route start. The previous geometric centre remains available as `center_latitude` / `center_longitude`; explicit `start_*` and `end_*` coordinates are also exposed.

The existing **Google Map Card** + **Config Template Card** example remains an alternative for users who prefer that setup.

The Route History map can be hidden automatically when the selected day contains no route data.

Simply copy the example configuration into Home Assistant and adjust the entity IDs to match your installation.

------------------------------------------------------------------------

# Roadmap

## Version 3.0 — Released

- Forked from Ford Triplog 2.8.0
- Electric-vehicle and charging features removed
- Own integration domain, storage and sidebar panel so it runs beside the original

The history of the original project up to 2.8.0 is in [CHANGELOG.md](CHANGELOG.md).

------------------------------------------------------------------------

# Issues

This is a personal fork. Report problems with this version in this
repository's [issues](https://github.com/Jacid23/sunrise-ford-triplog/issues).

------------------------------------------------------------------------

# Changelog

See:

➡ **[CHANGELOG.md](CHANGELOG.md)**

Release information:

➡ **[RELEASE_NOTES.md](RELEASE_NOTES.md)**

------------------------------------------------------------------------

# License

Sunrise Ford Triplog is released under the MIT License, like the original
Ford Triplog it is based on.

See **LICENSE** for details.

------------------------------------------------------------------------

# Disclaimer

Sunrise Ford Triplog is an independent community project.

It is not affiliated with or endorsed by Ford Motor Company.

Ford®, FordPass® and all related trademarks belong to their respective owners.

------------------------------------------------------------------------

# Credits

Based on [Ford Triplog](https://github.com/weberdomi-ctrl/ford-triplog) by weberdomi-ctrl.
