# myenergi Flow Card

Radial energy-flow card for Home Assistant, styled after the myenergi app: a self-consumption hub in the middle, with the house at the top and then, clockwise, grid/generator, solar and your devices (battery, eddi, zappi). Active nodes glow in their colour, idle ones go grey, and a soft band with a chevron runs along each spoke in the direction power is moving, faster for bigger flows. Nodes are spaced evenly; a generator with `hide_when_idle` only takes a slot while it's running.

## Config

```yaml
type: custom:myenergi-flow-card
title: Right now                 # optional
hub:
  self_consumption_entity: sensor.solar_share_of_load   # optional, otherwise calculated
  show_leaf: false                # optional: hide the leaf and show the percentage larger
  popup:                          # optional: show any card in a pop-up when the centre is tapped
    title: Solar & battery – today
    card:                         # any Lovelace card config
      type: energy-distribution
  tap_action:                     # used when there's no popup; any standard HA action. Default: the Energy dashboard
    action: navigate
    navigation_path: /energy
solar:
  name: Solar
  power_entity: sensor.solar_power
  daily_entity: sensor.solar_energy_today
home:
  name: House
  power_entity: sensor.house_load
eddi:
  name: Hot water
  power_entity: sensor.eddi_power
  status_entity: sensor.eddi_status
zappi:
  name: Car
  power_entity: sensor.zappi_power
  mode_entity: select.zappi_charge_mode
  status_entity: sensor.zappi_status      # set this to show the check when fully charged
  plug_entity: sensor.zappi_plug_status   # crossed-out plug when no car is connected, pause when plugged in but not charging
battery:
  name: Batteries
  power_entity: sensor.battery_power    # + discharging / - charging (invert: true to flip)
  soc_entity: sensor.battery_soc
  popup:                                # optional on any node: show a card instead of more-info
    title: Batteries – today            # defaults to the node's name
    card:
      type: history-graph
      entities:
        - sensor.battery_soc
  idle_threshold_w: 100                 # net flow under this shows the battery as idle (default 100)
grid:
  name: Generator                       # or Grid
  icon: mdi:generator-stationary
  power_entity: sensor.generator_power  # + importing / - exporting
  hide_when_idle: true                  # handy for off-grid generators
display:
  flow_animation_speed: auto            # auto | fast | slow | off
  idle_threshold_w: 30
```

Tapping solar, home, battery, eddi or zappi opens Home Assistant's more-info dialog (with history) for that node's `power_entity`; set `tap_entity` on the node to open a different entity, e.g. a daily kWh sensor. Give a node a `popup:` (same shape as `hub.popup`) to show any Lovelace card in the built-in pop-up instead; its title defaults to the node's name.

Tapping the centre opens `hub.popup` if set (no browser_mod needed; close with ✕, Escape or tapping outside). Otherwise it runs `hub.tap_action`, so it can navigate to a view, open more-info, or open a popup (e.g. `fire-dom-event` with browser_mod). Set `action: none` to disable it.

Any node you leave out isn't drawn. Power entities in kW are converted automatically. Icons are any `mdi:` icon. Inactive nodes don't show a power reading; the home reading remains visible above its circle. A check appears next to eddi when its status is "Max temp reached", and next to zappi when its `status_entity` reports "Fully charged", "Charge complete", "Completed", or "Charged", and next to the battery when SoC is above 98% and it isn't charging. Up arrows show on the left of a device while it's boosting (and ▶ on the right while it's running): eddi or zappi when their `status_entity` reports "Boosting", and the battery when any `battery.boost_entity` is "on" or reports a boost ("Boost", "Target Charge", "Duration Charging" — libbi's boost modes). A small badge on the top-left of a node shows its mode: the active heater (1 or 2) on eddi while it's heating, from `eddi.heater_entity`; and an up arrow on zappi while it's charging at the maximum rate — Fast mode, boosting, or `zappi.max_rate_entity` in one of `zappi.max_rate_states` (default `Dump`). A crossed-out plug appears next to zappi when `plug_entity` (or `status_entity`) reports "EV Disconnected"; pause bars appear there when a car is plugged in but isn't drawing power, unless it's full or boosting.

### Controls in the pop-ups

Add `controls` to `zappi`, `eddi` or `battery` to put a control strip at the top of that node's pop-up (the pop-up opens even without a `popup.card`).

```yaml
zappi:
  controls:
    hold_entity: input_datetime.em_manual_hold_zappi   # date + time helper
    modes: [Eco, Eco+, Fast]                            # charge mode pills
    boost_amounts: [5, 10, 20]                          # kWh, via myenergi.myenergi_boost
    reserve_entity: input_number.em_zappi_reserve_soc   # optional: battery level to keep, %
    reserve_state_entity: input_select.em_zappi_reserve # Off / Fast / Boost / Solar / Paused
    reserve_soc_entity: sensor.combined_battery_soc     # defaults to battery.soc_entity
eddi:
  controls:
    hold_entity: input_datetime.em_manual_hold_eddi
    mode_entity: select.eddi_operating_mode             # On / Stop, and boost target
    boost_times: [30, 60]                               # minutes, via myenergi.myenergi_eddi_boost
battery:
  controls:
    name: Libbi
    hold_entity: input_datetime.em_manual_hold_libbi
    mode_entity: select.libbi_operating_mode            # Normal / Stopped / Export
    grid_charge_entity: switch.libbi_charge_from_grid   # used for "Charge"
    dump_block_entity: sensor.battery_soc               # Discharge refused at or above...
    dump_block_above: 95
```

Every control also sets `hold_entity` to now + `hold_hours` (default 2), or to 2099 when "Keep my choice until I change it back" is ticked, and a person badge shows on the node until then. "Back to automatic" sets it to the past. With `reserve_entity` and `reserve_state_entity` set, "Stop fast charging when batteries drop to" appears on the zappi pop-up, with − / + buttons in 5% steps and a 50% minimum. Fast and boosts set `reserve_state_entity` to `Fast` or `Boost` and hold until released; your automation watches the battery level, switches the zappi to Eco+ at the reserve and moves the state on to `Solar` or `Paused`.

The card only sets the helpers: your automations need to skip a device while its helper is in the future, and hand it back when it ends.

### Device priority

The devices sit round the ring in priority order: going anticlockwise from the house, the first device gets surplus first. If priorities change (in the card, the app or an automation), the devices swing round the hub to their new places, spokes and all.

To change the order, long-press zappi, eddi or the battery (or tap **Device priority ›** in its pop-up). The card goes into arrange mode: the rest of the card dims and each device shows its priority number. Drag a device and it swings round the hub on its spoke: next to the house for first, or drop it onto another device to share surplus equally. Tap **Done** or anywhere else on the card to finish. Keyboard: arrow keys move the focused device, Enter finishes. The card also says which devices libbi can power: libbi only powers devices ahead of it.

```yaml
priorities:
  title: Device priority                 # optional
  devices:
    - node: zappi
      entity: number.zappi_device_priority          # the device's myenergi priority
      target_entity: input_number.em_priority_zappi # optional, see below
    - node: eddi
      entity: number.eddi_device_priority
    - node: battery
      name: Libbi                                   # optional, defaults to the node's name
      entity: number.libbi_device_priority
```

Without `target_entity`, the card writes the device's priority number directly. With it, the card writes the helper instead, and your automation copies it to the device. Use that if an automation keeps priorities in line, so it enforces your chosen order rather than undoing it. In arrange mode, a dashed priority badge marks a device that hasn't caught up yet.

## Development

`npm run build` produces the release file (`dist/`, what HACS installs). For testing changes on the live dashboard without cutting a release:

- `npm run deploy:dev` typechecks, builds a copy registered as `custom:myenergi-flow-card-dev`, and copies it to HA's `/config/www/myenergi-dev/` over SSH (the Advanced SSH & Web Terminal add-on). Site settings (SSH host alias, dashboard, dev-only config) live in `scripts/local.json`, which isn't committed: copy `scripts/local.example.json` to start.
- It then points the dashboard resource at the new file with a fresh `?v=` (`scripts/bump-resource.py`). HA caches `/local` files for 31 days, so a fixed URL would keep old code in browsers.
- `npm run sync:test-view` creates or refreshes the admin-only **myenergi dev** dashboard (`/myenergi-dev/flow`): the live card's config from your dashboard, plus `dev_overlay`, shown as the dev build next to the HACS release. It never writes to the live dashboard. It talks to HA's websocket API from inside the SSH add-on (`scripts/ha_ws.py`), so no token leaves HA.
- When it looks right, commit, bump the version, push, and update through HACS.
