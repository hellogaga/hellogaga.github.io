function scenario({ heating, industry, grid, cop }, wasteHeat, biomassHeat) {
  const heatPumpHeat = heating - wasteHeat - biomassHeat;
  const heatPumpElectricity = heatPumpHeat / cop;
  const gridRequired = industry + heatPumpElectricity;
  return {
    wasteHeat, biomassHeat, heatPumpHeat, heatPumpElectricity, industry,
    plannedHeat: wasteHeat + biomassHeat + heatPumpHeat,
    sourceHeat: heatPumpHeat - heatPumpElectricity,
    gridRequired,
    gridShortfall: Math.max(0, gridRequired - grid),
    gridHeadroom: Math.max(0, grid - gridRequired),
    feasible: gridRequired <= grid
  };
}

export function calculate({ heating, industry, grid, waste, biomass, cop }) {
  if (![heating, industry, grid, waste, biomass, cop].every(Number.isFinite) ||
      heating <= 0 || Math.min(industry, grid, waste, biomass) < 0 || cop < 1) {
    throw new RangeError('Use positive heating demand, non-negative capacities and a COP of at least 1.');
  }

  const inputs = { heating, industry, grid, cop };
  const wasteHeat = Math.min(waste, heating);
  const biomassHeat = Math.min(biomass, heating - wasteHeat);
  const electrified = scenario(inputs, 0, 0);
  const integrated = scenario(inputs, wasteHeat, biomassHeat);
  const capacityReleased = electrified.gridRequired - integrated.gridRequired;
  return {
    gridAvailable: grid,
    electrified, integrated, capacityReleased,
    expansionAvoided: electrified.gridShortfall - integrated.gridShortfall,
    electricityReductionPercent: 100 * capacityReleased / electrified.gridRequired,
    localHeatPercent: 100 * (wasteHeat + biomassHeat) / heating,
    unusedWaste: waste - wasteHeat,
    unusedBiomass: biomass - biomassHeat
  };
}

export function describe({ electrified, integrated, localHeatPercent }) {
  if (localHeatPercent === 0) {
    const outcome = electrified.feasible ? 'Both fit within the available grid capacity.' :
      'Both require additional grid capacity or other flexibility measures.';
    return `With zero local thermal supply the two configurations are identical. ${outcome}`;
  }
  if (electrified.feasible) {
    return 'Both configurations fit within the available grid capacity. The integrated configuration leaves more headroom. Neither requires additional capacity.';
  }
  if (integrated.feasible) {
    return 'With local thermal resources, the integrated configuration fits the same planned heating and industrial electricity services within the grid limit. Fully electrified heating requires additional grid capacity.';
  }
  return 'Local thermal resources lower the electricity capacity requirement. Both configurations still require additional grid capacity or other flexibility measures.';
}
