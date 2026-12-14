# Customers and location matching

In **Timeline**, the Day arrows jump to the previous or next date with a real departure or arrival. **Week** covers Sunday through Saturday in Home Assistant's time zone and skips headings for days without activity. Its arrows move a week at a time. Select a date heading for one day, a drive for its route, or **All week** to return to the stop overview.

## Visits and billing

New trips use the configured vehicle's ignition, odometer and tracker. The timeline refreshes after a save and follows the Home Assistant date when **Today** or **This week** is selected. A date selected for review stays in view. A stop fills in its departure and hours after the next drive is archived. Saved customer and place rules apply automatically.

Smart Trip subtracts short ignition-off pauses from driving time. For a matching FordPass tracker, Triplog can exclude a long parked start when wheel torque was off, the modem was disconnected for at least 15 minutes, and a fresh unchanged odometer and nearby GPS fix support the wake-up time. Drive details retain the earlier ignition time. The wake-up time is an estimate. Ignition alone cannot identify every stop during a loss of telemetry.

For new drives, two pins for a single saved site can bridge a gap up to 500 meters with an unchanged odometer. Conflicting matches remain separate. The Google Timeline file is historical evidence and does not track a phone for new trips.

Each stop appears on its arrival and departure dates with the full visit duration. Days spent parked in between have no entries. **Export** counts the visit once on the arrival date. Drives count on departure. Missing endpoints leave visit hours blank. Review unlinked stops before billing. Only visits linked to customers enter the customer hours summary.

The Excel workbook includes a summary and sortable activity with numeric hours and miles. CSV includes activity without subtotal rows. Both calculate normal time on weekdays from 9 AM to 5 PM in the Home Assistant time zone. All remaining time is off hours. Display precision does not round billing hours to half hours.

An optional private file at `.storage/sunrise_ford_triplog/timeline_evidence.json` supplies previously matched Google Timeline visits. The panel checks the original trip identifiers, times, coordinates, distances and odometer readings before using a match. The timeline and exports flag recovered times as **Google Timeline**. When a recorded drive includes multiple stops, leg distances are estimates that add up to the original mileage. Removing the file restores the original view. Keep this file private and separate from the integration code.

Zero-distance ignition cycles are excluded when the odometer is unchanged and both GPS fixes are within 30 m, or within 100 m on the same road or matched site. Expand the stationary records under each day to review. Drives with measured travel are kept, including short nearby movements flagged for review. The archived data stays unchanged. A visit requires nearby endpoints within 200 m and compatible location and odometer readings. Gaps over 24 hours need a corroborating odometer.

US addresses use house number, street, city, state and ZIP where available. The distance selector switches between miles with mph and kilometers with km/h. It remembers your choice in this browser. US installations default to miles, as do English panels when no country is available. These display settings leave archived measurements and GPS matching radii unchanged.

The **Timeline**, **Locations**, **Known places** and **Customers** tabs are part of the administrator-only Sunrise Triplog panel. A directory is shared across configured vehicles. The selected vehicle determines which trips are displayed. Rules apply to old and new drives whenever you open a day.

## Group several stops under one name

1. In **Locations**, select the checkboxes next to the addresses or GPS points for the same site. You can change the search while selecting additional rows.
2. Choose **Link known place** for home, hotels and frequent stops or **Link customer** for a customer. You can also select **+** on a Timeline stop to use the arrival and departure readings together.
3. Under **Add to existing**, select a name or search by name, address, alias or contact. If the list is empty, you can import a directory here without losing your selected stops. You can also create a new entry. Choose **+ New home** for the Home Assistant home zone. One Home entry can contain many addresses and pins.
4. Review the suggested addresses and GPS pins. New place pins default to 30 meters and customer pins to 100 meters. Adjust or remove individual pins as needed. Use **Back to list** to choose another entry or **Save changes** to update past and future matches.

**Known places** and **Customers** have separate views, import files and exports. A place file contains a `places` list. Keep both exports private. The directory badges count arrivals. History also includes unmatched departures. Expand the addresses on a grouped location to see the individual variants. Removing a rule leaves the archived GPS readings and original addresses intact.

## Install this build

1. Back up the existing integration and Home Assistant configuration.
2. Update Sunrise Ford Triplog through HACS. For manual installs, copy the package's `custom_components/sunrise_ford_triplog` into the Home Assistant configuration's `custom_components` folder. Keep the database and the rest of `.storage` in place.
3. Restart Home Assistant, enable the integration if disabled, and refresh the panel. The compiled frontend ships with the Python files.
4. Open **Customers → + New** to create a record. To migrate an existing directory, use **Import customers** and choose your private JSON export. Select **Confirm import**. Existing IDs and names are skipped. The import is a snapshot. Future edits are local to Home Assistant.
5. Choose a customer to see its matched history. Select a visit to open that day. Use **Only customers without GPS pins** to find missing coverage.

Keep the customer file and preview private. They contain location data. The directory is saved in the Home Assistant private store `.storage/sunrise_ford_triplog.customers`. Include it in backups. **Export saved customers** saves the current directory independently of the trip log. If two admins edit at once, the older view must refresh before saving.

## Manage a site

The street map opens automatically in Day and Week. Tap a drive's name to see its path, or its duration to expand the departure, arrival and elapsed time. Durations of 24 hours or more show elapsed days, hours and minutes. Exports keep numeric hours.

Saved GPS tracks take priority. Select a drive's name and choose **Estimate route** to preview a possible road route from the van's start and finish. **Send once** shares that drive's two coordinates with the public routing service. For automatic estimates on Day and Week maps, configure your own OSRM server under **Settings → OSRM route smoothing** and enable it. The map works with archived trips and needs no phone tracker.

Dashed teal lines show **Estimated route**. The roads may differ from those driven. Amber lines simply connect GPS points when directions are unavailable. The map never uses a router's mileage or time for billing or exports. Missing endpoints and stops less than 25 meters apart skip estimation.

On supported Home Assistant versions the built-in map displays the stops. Select a pin or its number in the list to zoom in. **Fit stops** brings all pins back into view. Choose **Offline stops** to show a local grid instead. This setting is saved in your browser. Street tile requests can reveal the viewed area. See [map privacy](privacy.md#triplog-panel-map).

- Choose **+ New** or select an existing customer. Set a friendly name, contact, color, category, work or personal lane, notes and one or more GPS pins. Each pin accepts decimal latitude, longitude and a radius between 1 and 5,000 meters. Adjust the radius to fit the lot.
- **Timeline → + → Customer** and **Locations → Link customer** can prefill pins from an actual stop. Select an existing record or create a new one. Check the coordinates, 100 m suggested radius and proposed exact name before saving. A first GPS reading can occur after departure. Use arrival coordinates when possible.
- An exact name per line can capture a business when GPS drifts. Exact names apply across the archive, so use site-specific aliases. Remove generic chain names before saving. Map and website links open external sites only on request. Imported business hours are snapshots.
- Existing user-defined places and Home take precedence. The resolver checks customer names and aliases ignoring punctuation and case. An alias shared by several customers needs an unambiguous GPS match. A named neighboring business keeps its name unless linked through a matching name. Otherwise the closest pin within its own radius wins. A tie within ten meters across customers is left unassigned. Explicit pause edits still win.
- **Delete customer → Confirm deletion** removes that customer's rules. The next view resolves names again using the remaining rules. Trip coordinates, addresses, miles, notes, routes and pause edits stay intact.
- **Locations** counts arrivals. The directory also shows unmatched departures. Estimated time on site uses consecutive arrival and departure fixes within 200 meters, matched to the same customer or same unassigned place, up to 24 hours apart. Missing durations stay unknown. Time on site is an estimate.

## Export from Sunrise Cable

Run `python tools/export_customers.py "path/to/timeline.db" "Sunrise-customers.json"` outside the integration folder. A timeline JSON file can also be used as input. The exporter reads the source without editing it, omits event history and attachments, and refuses to overwrite a file. A customer without pins with exactly one assigned work stop outside Kia receives an editable 120 m pin. Check the named additions printed by the tool.

## Development

The React and TypeScript source is in `customer-ui`. Run `npm ci` and `npm run build` there. Vite generates `custom_components/sunrise_ford_triplog/frontend/customers.js`. The existing Home Assistant web component loads it when a directory tab opens. No npm installation is needed on Home Assistant. Run `python -m pytest test -q` from the repo root.

The panel uses the archived vehicle trips. The standalone desktop event canvas, manual non-driving events, photo archive, desktop media tools, Google ingestion and graphical range exports remain in Sunrise Cable.
