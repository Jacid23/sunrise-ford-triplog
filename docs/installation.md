# Installation

Sunrise Ford Triplog is installed as a custom repository through the Home
Assistant Marketplace (Home Assistant 2026.11 or newer) or through HACS on
older versions. It is not listed in the default catalog, so searching for
"Ford Triplog" there finds the original project, not this one.

It installs as its own integration (`sunrise_ford_triplog`) and can run beside
the original Ford Triplog without touching its files, entities or database.

---

# Requirements

- Home Assistant 2026.6 or newer
- The Home Assistant Marketplace (Home Assistant 2026.11 or newer) or HACS (older versions)
- A vehicle data integration that provides these entities:
  - Vehicle tracker (`device_tracker`)
  - Ignition state
  - Odometer

Ford Connect is the recommended source for Ford vehicles. FordPass and other
entity-based vehicle sources can be used when they expose the entities above.
The same vehicle entities can feed both Ford Triplog and Sunrise Ford Triplog.

---

# Install

1. Open **Settings → Marketplace** (Home Assistant 2026.11 or newer) or
   **HACS** (older versions).
2. Add a custom repository:
   - Repository: `https://github.com/Jacid23/sunrise-ford-triplog`
   - Type: **Integration**

   In HACS this is **⋮ → Custom repositories**.
3. Open **Sunrise Ford Triplog** from the list and select **Download**.
4. Restart Home Assistant.
5. Go to **Settings → Devices & services → Add integration** and search for
   **Sunrise Ford Triplog**.

## Manual installation

Copy `custom_components/sunrise_ford_triplog` from a published release into
`/config/custom_components/sunrise_ford_triplog` and restart Home Assistant.

---

# Initial configuration

Setup asks for the vehicle entities. They can be changed later under
**Configure → Settings → Vehicle sensors**.

| Field | Example |
| --- | --- |
| Vehicle tracker | `device_tracker.ford_explorer` |
| Ignition | `sensor.explorer_ignition` |
| Odometer | `sensor.explorer_odometer` |

Smart Trip combines short stops into one continuous trip. The timeout decides
how long a stop may last before the trip ends:

| Timeout | Result |
| --- | --- |
| 60 seconds | Very aggressive merging |
| 180 seconds | Recommended |
| 300 seconds | Conservative |

---

# What gets created

- A **Sunrise Ford Triplog** device with sensors named
  `sensor.sunrise_ford_triplog_*`
- The **Sunrise Triplog** sidebar panel for administrators
- A local SQLite database at
  `/config/.storage/sunrise_ford_triplog/sunrise_ford_triplog.db`
- Receipts and vehicle documents under
  `/config/.storage/sunrise_ford_triplog/`
- CSV exports under `/config/sunrise_ford_triplog/export/`

Sunrise Ford Triplog starts with an empty history. It does not read or import
data from an existing Ford Triplog installation.

---

# Updating

1. Open **Settings → Marketplace** or HACS.
2. Update **Sunrise Ford Triplog**.
3. Restart Home Assistant.
4. Open the **Sunrise Triplog** panel and reload the page once without cache
   (Ctrl+F5, or Cmd+Shift+R on a Mac) so the browser loads the new panel
   script.

Back up `/config/.storage/sunrise_ford_triplog/` before updating.

---

# Troubleshooting

## Integration not found

- Check that the custom repository was added with type **Integration**.
- Restart Home Assistant after downloading.

## No trips are recorded

Check that:

- the tracker updates while driving
- the ignition entity changes state
- the odometer increases while driving

See also [Configuration](configuration.md), [Troubleshooting](troubleshooting.md)
and the [FAQ](faq.md).
