---
title: Beyond Electrification
description: Compare peak grid capacity for two district heating systems. See how waste heat and biomass change heat pump demand and the need for a larger grid connection.
date: 2026-12-11
draft: false
weight: 10
fullText: true
related_publications:
  - zhang-2018-energy-flexibility
  - zhang-2019-integrated-energy-system
---

When can local heat sources allow a community to meet its heating and industrial electricity demands within its existing grid capacity? Compare fully electrified heating with an integrated energy system that uses recovered waste heat and biomass heat before running heat pumps. Both configurations plan for the same services. This illustrative model represents one peak operating condition for a hypothetical community.

{{< experiment >}}

## Reference inputs

| Parameter | Symbol | Default | Range | Step |
| --- | --- | ---: | --- | ---: |
| District heating demand (MWₜₕ) | H | 100 | 50 to 200 | 5 |
| Industrial electricity demand (MWₑ) | I | 50 | 0 to 100 | 5 |
| Available grid capacity (MWₑ) | G | 60 | 20 to 150 | 5 |
| Available waste heat (MWₜₕ) | W | 40 | 0 to 100 | 5 |
| Available useful biomass heat (MWₜₕ) | B | 40 | 0 to 100 | 5 |
| Heat pump coefficient of performance (dimensionless) | COP | 3 | 2 to 5 | 0.5 |

MWₑ measures electrical power and MWₜₕ measures thermal power. All capacities are instantaneous. The model calculates at full precision and displays results to one decimal place.

## Mathematical formulation

**A · Fully electrified heating.** Planned heat pump output `Q_HP = H`. Recovered waste heat `Q_waste = 0` and biomass heat `Q_biomass = 0`.

**B · Integrated energy system.** The dispatch rule takes `Q_waste = min(W, H)`, followed by `Q_biomass = min(B, H − Q_waste)`. Heat pumps supply `Q_HP = H − Q_waste − Q_biomass`. The thermal balance is `Q_waste + Q_biomass + Q_HP = H`. Unused waste heat and biomass heat are `W − Q_waste` and `B − Q_biomass` respectively.

In both cases heat pumps draw `P_HP = Q_HP / COP` from the grid and absorb `Q_source = Q_HP − P_HP` from their source. Their thermal output combines that source heat and the electrical work input. The grid must supply `P_total = I + P_HP`. A scenario fits when `P_total ≤ G`. Its shortfall and headroom are `max(0, P_total − G)` and `max(0, G − P_total)` respectively. [Purdue University, Thermodynamics I, heat pump energy balance](https://engineering.purdue.edu/ME200/files/homework/HW23/ME200-Spring2020-HW23-web.html)

Electricity capacity released is `P_total,A − P_total,B`. Additional grid capacity avoided is the difference between the two shortfalls. The electricity capacity reduction percentage divides capacity released by A’s total requirement. The local heat share divides the waste and biomass heat actually used in B by H. Both shares are multiplied by 100.

At the reference inputs, the heat pump in A supplies 100 MWₜₕ from about 33.3 MWₑ of electricity and 66.7 MWₜₕ of source heat. In B, 80 MWₜₕ of local heat leaves 20 MWₜₕ for the heat pump. B reduces the required connection capacity by 26.7 MWₑ and avoids 23.3 MWₑ of additional capacity. The remaining 3.3 MWₑ is headroom under the existing limit.

## Assumptions and limitations

- The model assumes the grid capacity is available to the modelled consumers, industrial electricity demand is inflexible and the heating and electricity peaks coincide.
- COP stays constant. The model assumes enough suitable source heat for the heat pumps and assumes local heat is recoverable at a suitable temperature when needed. The waste heat input is independent of the modelled industrial electricity demand.
- Waste heat has priority over biomass by assumption. Biomass enters the boundary as useful thermal output after conversion. Fuel input and losses from biomass conversion lie outside the boundary.
- Planned flows show the capacity needed to deliver the services. For a configuration with a grid shortfall, additional capacity or flexibility would be needed. The model leaves any rationing of heat and industrial demand unspecified.
- The model omits auxiliary electricity, heating network losses, thermal storage, chronological dispatch, costs and emissions. It evaluates infrastructure requirements under the stated assumptions. Affordability, competing resource uses, biomass sustainability and economic optimisation are outside its scope.

## Further reading

This experiment accompanies the essay {{< companion "/insights/beyond-electrification" "Beyond Electrification: The Right Energy for the Right Purpose" >}}. The publications below discuss integrated energy systems and flexibility. The model here uses illustrative inputs and is independent of those studies’ datasets and results.
