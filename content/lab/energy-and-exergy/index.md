---
title: Not All Kilowatt-hours Are Equal
description: Calculate the exergy of heat and electricity. Change the supply and ambient temperatures to see how much of the heat could ideally become useful work.
date: 2026-12-11
draft: false
weight: 20
fullText: true
related_publications:
  - zhang-2018-energy-flexibility
  - zhang-2019-integrated-energy-system
---

How much useful work can equal quantities of electricity and heat provide? Energy describes quantity. Exergy measures the maximum useful work that could be obtained relative to a reference environment. Change the temperatures to see how the work potential of heat responds while the energy quantity stays the same.

{{< experiment >}}

## Reference inputs

| Parameter | Symbol | Default | Range | Step |
| --- | --- | ---: | --- | ---: |
| Energy quantity (kWh) | E | 100 | 10 to 500 | 10 |
| Ambient temperature (°C) | T₀ in Celsius | 0 | −20 to 30 | 5 |
| Heat supply temperature (°C) | T in Celsius | 60 | 20 to 500 | 5 |

The heat supply temperature must be at least as high as ambient temperature. The experiment calculates at full precision and displays results to one decimal place.

## Mathematical formulation

The system boundary is a transfer of energy as electrical work or as heat supplied at a single constant temperature. Convert each input temperature to Kelvin by adding 273.15. In the equations, `T` is the absolute heat supply temperature and `T₀` is the absolute ambient temperature.

- **Electrical exergy** equals the electrical work supplied, `Ex_electricity = E`.
- **Thermal exergy** is `Ex_heat = E × (1 − T₀ / T)`. The factor in parentheses is the fraction of transferred heat an ideal reversible engine could convert to work between the two temperatures.
- **Thermal anergy** is the remaining thermal energy, `E − Ex_heat`. Thermal exergy and anergy sum to E. At `T = T₀`, the heat has zero exergy relative to that environment.

In the reference case, `1 − 273.15 / 333.15 ≈ 0.1801`. For 100 kWh of heat, that gives about 18.0 kWh of exergy and 82.0 kWh of anergy. The electricity has 100.0 kWh of exergy. [Engineering Thermodynamics, equation 12.13](https://www.eng.uwaterloo.ca/~jzelek/teaching/syde361/0066ch12.pdf#page=10)

## Interpretation and limitations

Electricity has high work potential. For a fixed environment, higher-temperature heat has a higher exergy fraction. Low-temperature heat can still meet heating needs if available at a suitable temperature. Matching energy quality to the end use can therefore matter even when the energy quantities are equal. A heat pump can deliver more heat than the electrical energy it draws because the rest comes from a heat source. [ASHRAE Handbook, Applied Heat Pump and Heat Recovery Systems](https://handbook.ashrae.org/handbooks/S24/SI/S24_Ch09/S24_Ch09_si.aspx)

The expression applies to heat transferred at a constant temperature. A finite body cooling through a temperature range requires an analysis that accounts for the changing temperature. The model covers heat at or above the reference temperature and leaves refrigeration outside scope. The chart’s temperature levels are illustrative. Exergy measures work potential. Costs, emissions, sustainability and fuel chemical exergy require separate analyses.

## Further reading

This experiment accompanies the essay {{< companion "/insights/beyond-electrification" "Beyond Electrification: The Right Energy for the Right Purpose" >}}. The publications below provide context on integrating electricity and heat. The exergy calculation here follows the thermodynamic model above, independently of those publications’ data.
