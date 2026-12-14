# Customers and location matching

The **Timeline**, **Locations** and **Customers** tabs are part of the administrator-only Sunrise Triplog panel. A directory is shared across configured vehicles. The selected vehicle determines which trips are displayed. Customer rules apply to old and new drives whenever you open a day.

## Install this build

1. Back up the existing integration and Home Assistant configuration.
2. Update Sunrise Ford Triplog through HACS. For manual installs, copy the package's `custom_components/sunrise_ford_triplog` into the Home Assistant configuration's `custom_components` folder. Keep the database and the rest of `.storage` in place.
3. Restart Home Assistant, enable the integration if disabled, and refresh the panel. The compiled frontend ships with the Python files.
4. Open **Customers → + New** to create a record. To migrate an existing directory, use **Import customers** and choose your private JSON export. Select **Confirm import**. Existing IDs and names are skipped. The import is a snapshot. Future edits are local to Home Assistant.
5. Choose a customer to see its matched history. Select a visit to open that day. Use **Only customers without GPS pins** to find missing coverage.

Keep the customer file and preview private. They contain location data. The directory is saved in the Home Assistant private store `.storage/sunrise_ford_triplog.customers`. Include it in backups. **Export saved customers** saves the current directory independently of the trip log. If two admins edit at once, the older view must refresh before saving.

## Manage a site

The timeline displays numbered GPS stops when a route is missing. **Load street map** requests map resources from external providers. Tile requests can reveal the viewed area. The stop list stays on your device. Recorded routes use the existing online map automatically.

- Choose **+ New** or select an existing customer. Set a friendly name, contact, color, category, work or personal lane, notes and one or more GPS pins. Each pin accepts decimal latitude, longitude and a radius between 1 and 5,000 meters. Adjust the radius to fit the lot.
- **Timeline → Details → Link customer** and **Locations → Link customer** can prefill a pin from an actual stop. Select an existing record or create a new one. Check the coordinates, 100 m suggested radius and proposed exact name before saving. A first GPS reading can occur after departure. Use arrival coordinates when possible.
- An exact name per line can capture a business when GPS drifts. Exact names apply across the archive, so use site-specific aliases. Remove generic chain names before saving. Map and website links open external sites only on request. Imported business hours are snapshots.
- Existing user-defined places and Home take precedence. The resolver checks customer names and aliases ignoring punctuation and case. An alias shared by several customers needs an unambiguous GPS match. A named neighboring business keeps its name unless linked through a matching name. Otherwise the closest pin within its own radius wins. A tie within ten meters across customers is left unassigned. Explicit pause edits still win.
- **Delete customer → Confirm deletion** removes that customer's rules. The next view resolves names again using the remaining rules. Trip coordinates, addresses, miles, notes, routes and pause edits stay intact.
- **Locations** counts arrivals. The directory also shows unmatched departures. Estimated time on site uses consecutive arrival and departure fixes within 200 meters, matched to the same customer or same unassigned place, up to 24 hours apart. Missing durations stay unknown. Time on site is an estimate.

## Export from Sunrise Cable

Run `python tools/export_customers.py "path/to/timeline.db" "Sunrise-customers.json"` outside the integration folder. A timeline JSON file can also be used as input. The exporter reads the source without editing it, omits event history and attachments, and refuses to overwrite a file. A customer without pins with exactly one assigned work stop outside Kia receives an editable 120 m pin. Check the named additions printed by the tool.

## Development

The React and TypeScript source is in `customer-ui`. Run `npm ci` and `npm run build` there. Vite generates `custom_components/sunrise_ford_triplog/frontend/customers.js`. The existing Home Assistant web component loads it when a directory tab opens. No npm installation is needed on Home Assistant. Run `python -m pytest test -q` from the repo root.

The panel uses the archived vehicle trips. The standalone desktop event canvas, manual non-driving events, photo archive, desktop media tools, Google ingestion and graphical range exports remain in Sunrise Cable.
