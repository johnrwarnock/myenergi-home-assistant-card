# myenergi Flow Card

Radial energy-flow card for Home Assistant, styled after the myenergi app: a self-consumption hub in the middle with solar, home, eddi, zappi, battery and grid/generator around it. Chevrons run along each spoke in the direction power is moving, faster for bigger flows.

## Config

```yaml
type: custom:myenergi-flow-card
title: Right now                 # optional
hub:
  self_consumption_entity: sensor.solar_share_of_load   # optional, otherwise calculated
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

Any node you leave out isn't drawn. Power entities in kW are converted automatically. Icons are any `mdi:` icon. Inactive nodes don't show a power reading; the home reading remains visible above its circle. A check appears next to eddi when its status is "Max temp reached", and next to zappi when its `status_entity` reports "Fully charged", "Charge complete", "Completed", or "Charged", and next to the battery when SoC is above 98% and it isn't charging. Up arrows replace the check while a device is boosting: eddi or zappi when their `status_entity` reports "Boosting", and the battery when any `battery.boost_entity` is "on" or reports a boost ("Boost", "Target Charge", "Duration Charging" — libbi's boost modes). A small badge on the top-left of a node shows its mode: the active heater (1 or 2) on eddi while it's heating, from `eddi.heater_entity`; and an up arrow on zappi while it's charging at the maximum rate — Fast mode, boosting, or `zappi.max_rate_entity` in one of `zappi.max_rate_states` (default `Dump`). A crossed-out plug appears next to zappi when `plug_entity` (or `status_entity`) reports "EV Disconnected"; pause bars appear there when a car is plugged in but isn't drawing power, unless it's full or boosting.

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
