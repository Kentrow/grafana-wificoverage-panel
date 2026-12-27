# Changelog

## 1.0.1 (2026-12-27)

First stable version: same panel as 0.2.0. 1.0.0 was not released.

- A change that would break a dashboard or its queries now waits for the next major version.
- The UniFi recipe of the README has been tested on a real network.
- The README says which Grafana versions the plugin follows: those Grafana Labs supports, 12.4 and later today.

## 0.2.0 (2026-12-01)

- Grafana 12.4 and later are supported, instead of 13.2 and later.
- Tables with one row per access point or per radio, such as from SQL: numeric columns are metrics recognised by their name, `x` and `y` the position.
- **Data** options for other label and metric names: AP label, band label, and the end of each metric name.
- Bands also read as `ng`, `na`, `6e`, `2.4G` or `2_4ghz`.
- Without an info series, the position and inventory labels come from the other series.
- README recipes for UniFi (UnPoller) and TP-Link Omada (omada_exporter).
- Zoom and pan of the plan: Ctrl+wheel or a pinch at the pointer, buttons, drag to move; the map is painted for the part shown, so it stays sharp.
- The legend gives the share of the floor in good coverage, and the share of each level on hover; it follows the what-if changes.
- What-if mode: change the transmit power of an access point, real or added, from -20 to +10 dB on every band.
- Catalog screenshots taken again with the zoom and the share of good coverage, and two new ones: the what-if mode and the co-channel view.
- **Palette** option: blue, a single hue whose lightness follows the signal, readable with every colour vision, besides red to green.
- Best AP view: a thin gap of the background colour parts the cells of two access points, so that they stand apart with every colour vision. Its catalog screenshot is taken again.
- **Channel** view: the channel of the dominant access point, to check the channel plan. **Co-channel** view: how many other access points are heard on its channel above a level, -82 dBm by default; overlapping channels count on 2.4 GHz. Hovering gives the channel and names the access points heard on it.
- While an access point is dragged, the map is computed at a coarser resolution when needed to take about 40 ms, so that it follows the pointer on large floors; the full resolution comes back on release.
- New logo: the Wi-Fi arcs from weak to strong signal over a floor, on a dark tile that stands out on light and dark themes.

## 0.1.3 (2026-11-25)

- The catalog page no longer has an Installation section: the catalog shows how to install every plugin.

## 0.1.2 (2026-11-21)

Fixes.

- An access point less than 1 m from a wall, such as one mounted on it, no longer loses up to 3 dB in its own room and gets the full loss of that wall on the far side.
- In a range query, the series that stopped before the end of the range are ignored, as an instant query would: an access point that stopped reporting its radios no longer keeps its last coverage.
- A warning in the legend when the thresholds do not go down from Good to Fair, Weak and Hide below.
- When Grafana serves the plugin from another origin, such as a CDN, the coverage is still computed in a web worker instead of falling back to the main thread.

## 0.1.1 (2026-11-04)

Signed release: same plugin code as 0.1.0, now signed by Grafana Labs.

## 0.1.0 (2026-10-29)

Initial release.

- Predicted coverage per band on a floor plan: log-distance model with wall losses, soft shadows, computed in a web worker.
- Signal (RSSI) and best AP views, thresholds and legend, hover with the best and second AP.
- APs from Prometheus series joined by the `ap` label, positions from `x` and `y` labels or placed by hand.
- Plan editor, from the panel editor or with "Edit plan" in dashboard edit mode: move APs, draw and edit walls and rooms, change the material of several walls at once with Ctrl+click, set the scale from a known length, upload a plan, undo and redo.
- What-if mode: move, add or switch off APs without saving.
- Data links from each AP.
- Migration handler for options saved by earlier builds.
