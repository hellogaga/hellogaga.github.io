import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import test from 'node:test';
import * as grid from '../content/lab/beyond-electrification/model.js';
import * as exergy from '../content/lab/energy-and-exergy/model.js';
import { figures as gridFigures } from '../content/lab/beyond-electrification/chart.js';
import { figures as exergyFigures } from '../content/lab/energy-and-exergy/chart.js';

const lab = new URL('../content/lab/', import.meta.url);
const read = (slug, name) => JSON.parse(readFileSync(new URL(`${slug}/${name}.json`, lab), 'utf8'));
const gridInputs = read('beyond-electrification', 'inputs');
const exergyInputs = read('energy-and-exergy', 'inputs');
const defaults = definitions => Object.fromEntries(definitions.map(input => [input.name, input.default]));
const close = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-10, `${actual} should equal ${expected}`);

function verifyGrid(inputs, result) {
  const { electrified, integrated } = result;
  for (const scenario of [electrified, integrated]) {
    for (const value of Object.values(scenario).filter(value => typeof value === 'number')) {
      assert.ok(Number.isFinite(value) && value >= 0);
    }
    close(scenario.wasteHeat + scenario.biomassHeat + scenario.heatPumpHeat, inputs.heating);
    close(scenario.sourceHeat + scenario.heatPumpElectricity, scenario.heatPumpHeat);
    close(scenario.heatPumpHeat / inputs.cop, scenario.heatPumpElectricity);
    close(scenario.industry + scenario.heatPumpElectricity, scenario.gridRequired);
    assert.ok(scenario.wasteHeat <= inputs.waste && scenario.biomassHeat <= inputs.biomass);
    assert.equal(scenario.feasible, scenario.gridRequired <= inputs.grid);
    close(scenario.gridShortfall, Math.max(0, scenario.gridRequired - inputs.grid));
    close(scenario.gridHeadroom, Math.max(0, inputs.grid - scenario.gridRequired));
  }
  assert.ok(integrated.gridRequired <= electrified.gridRequired);
  assert.ok(result.capacityReleased >= 0 && result.expansionAvoided >= 0);
  assert.ok(result.expansionAvoided <= result.capacityReleased + 1e-10);
  close(integrated.wasteHeat + result.unusedWaste, inputs.waste);
  close(integrated.biomassHeat + result.unusedBiomass, inputs.biomass);
  assert.doesNotMatch(grid.describe(result), /NaN|Infinity|undefined/);
}

test('electrification reference case closes both balances and distinguishes grid relief from expansion', () => {
  const inputs = defaults(gridInputs);
  assert.deepEqual(inputs, { heating: 100, industry: 50, grid: 60, waste: 40, biomass: 40, cop: 3 });
  const result = grid.calculate(inputs);
  verifyGrid(inputs, result);
  const { electrified: a, integrated: b } = result;
  assert.deepEqual([a.heatPumpHeat, a.wasteHeat, a.biomassHeat, a.plannedHeat], [100, 0, 0, 100]);
  assert.deepEqual([b.heatPumpHeat, b.wasteHeat, b.biomassHeat, b.plannedHeat], [20, 40, 40, 100]);
  close(a.heatPumpElectricity, 100 / 3);
  close(b.heatPumpElectricity, 20 / 3);
  close(a.gridRequired, 250 / 3);
  close(b.gridRequired, 170 / 3);
  close(a.gridShortfall, 70 / 3);
  close(b.gridShortfall, 0);
  close(a.gridHeadroom, 0);
  close(b.gridHeadroom, 10 / 3);
  close(result.capacityReleased, 80 / 3);
  close(result.expansionAvoided, 70 / 3);
  close(result.electricityReductionPercent, 32);
  close(result.localHeatPercent, 80);
  assert.deepEqual([a.feasible, b.feasible], [false, true]);
  assert.match(grid.describe(result), /integrated configuration fits/);
});

test('dispatch, no local resources and grid feasibility at and across the limit', () => {
  const base = defaults(gridInputs);
  const run = changes => {
    const inputs = { ...base, ...changes };
    const result = grid.calculate(inputs);
    verifyGrid(inputs, result);
    return result;
  };
  const noLocal = run({ waste: 0, biomass: 0 });
  assert.deepEqual(noLocal.electrified, noLocal.integrated);
  assert.match(grid.describe(noLocal), /identical/);

  const excess = run({ waste: 70, biomass: 80 });
  assert.deepEqual([excess.integrated.wasteHeat, excess.integrated.biomassHeat, excess.unusedBiomass], [70, 30, 50]);
  assert.equal(excess.integrated.heatPumpElectricity, 0);

  const wasteOnly = run({ heating: 50, waste: 100, industry: 0 });
  assert.deepEqual([wasteOnly.integrated.wasteHeat, wasteOnly.unusedWaste, wasteOnly.integrated.biomassHeat], [50, 50, 0]);
  assert.equal(wasteOnly.integrated.gridRequired, 0);
  assert.equal(wasteOnly.integrated.heatPumpElectricity, 0);

  const both = run({ grid: 100, cop: 2 });
  assert.equal(both.electrified.gridRequired, 100);
  assert.equal(both.electrified.gridHeadroom, 0);
  assert.equal(both.expansionAvoided, 0);
  assert.deepEqual([both.electrified.feasible, both.integrated.feasible], [true, true]);
  assert.match(grid.describe(both), /Both configurations fit/);

  const neither = run({ grid: 20 });
  assert.deepEqual([neither.electrified.feasible, neither.integrated.feasible], [false, false]);
  assert.match(grid.describe(neither), /Both configurations still require/);
  for (const value of [0, Infinity, NaN]) assert.throws(() => run({ cop: value }), RangeError);
  assert.throws(() => run({ waste: -1 }), RangeError);
});

test('electrification balances hold across combinations of reference inputs and slider limits', () => {
  const cases = gridInputs.reduce((cases, { name, min, max, default: reference }) =>
    cases.flatMap(inputs => [...new Set([min, reference, max])].map(value => ({ ...inputs, [name]: value }))), [{}]);
  for (const inputs of cases) verifyGrid(inputs, grid.calculate(inputs));
});

test('exergy reference case and thermodynamic limits use absolute temperatures', () => {
  const inputs = defaults(exergyInputs);
  assert.deepEqual(inputs, { energy: 100, ambient: 0, temperature: 60 });
  const reference = exergy.calculate(inputs);
  close(reference.ambientKelvin, 273.15);
  close(reference.temperatureKelvin, 333.15);
  close(reference.electricalExergy, 100);
  close(reference.thermalExergy, 6000 / 333.15);
  close(reference.thermalAnergy, 100 - 6000 / 333.15);
  close(reference.thermalExergyPercent, 6000 / 333.15);
  assert.equal(exergy.calculate({ ...inputs, ambient: 20, temperature: 20 }).thermalExergy, 0);
  for (const energy of [10, 500]) {
    for (const ambient of [-20, 0, 30]) {
      let previous = -1;
      for (let temperature = Math.max(20, ambient); temperature <= 500; temperature += 5) {
        const result = exergy.calculate({ energy, ambient, temperature });
        close(result.thermalExergy + result.thermalAnergy, energy);
        assert.ok(result.thermalExergy >= 0 && result.thermalExergy <= energy);
        assert.ok(result.thermalExergyPercent > previous);
        previous = result.thermalExergyPercent;
        assert.doesNotMatch(exergy.describe(result), /NaN|Infinity|undefined/);
      }
    }
  }
  close(exergy.calculate({ energy: 500, ambient: -20, temperature: 500 }).thermalExergy, 500 * 520 / 773.15);
  for (const invalid of [{ ambient: 30, temperature: 20 }, { ambient: -273.15 }, { temperature: NaN }, { energy: 0 }]) {
    assert.throws(() => exergy.calculate({ ...inputs, ...invalid }), RangeError);
  }
});

test('plotted stacks and Sankeys represent both demand and balanced heat pump flows', () => {
  const inputs = defaults(gridInputs);
  const result = grid.calculate(inputs);
  const [heat, electricity, a, b] = gridFigures(result, {});
  const barTotal = (figure, index) => figure.data.reduce((sum, trace) => sum + trace.x[index], 0);
  for (const [index, scenario, figure] of [[0, result.electrified, a], [1, result.integrated, b]]) {
    assert.equal(barTotal(heat, index), inputs.heating);
    close(barTotal(electricity, index), scenario.gridRequired);
    const { node, link } = figure.data[0];
    const pumps = node.label.indexOf('Heat pumps');
    const incoming = link.value.filter((_, index) => link.target[index] === pumps);
    assert.deepEqual(incoming, [scenario.heatPumpElectricity, scenario.sourceHeat]);
    close(incoming.reduce((a, b) => a + b), link.value[link.source.indexOf(pumps)]);
  }
  const limit = electricity.layout.shapes.find(shape => shape.type === 'line');
  assert.equal(limit.x0, inputs.grid);
  assert.equal(electricity.layout.shapes.filter(shape => shape.type === 'rect').length, 1);
  const zeroGrid = grid.calculate({ ...inputs, heating: 50, waste: 100, industry: 0 });
  const integratedFlow = gridFigures(zeroGrid, {})[3].data[0];
  assert.deepEqual(integratedFlow.node.label, ['Waste heat', 'Heating']);
  assert.deepEqual(integratedFlow.link.value, [50]);

  const energy = exergy.calculate({ ...defaults(exergyInputs), ambient: 30 });
  const [bars, curve] = exergyFigures(energy, {});
  close(barTotal(bars, 0), energy.energy);
  close(barTotal(bars, 1), energy.energy);
  assert.equal(curve.data[0].x.at(0), energy.ambient);
  assert.equal(curve.data[0].y.at(0), 0);
  assert.equal(curve.data[0].x.at(-1), 500);
  assert.ok(curve.data[1].x.every(level => level >= energy.ambient));
  assert.deepEqual(curve.data[2].y, [energy.thermalExergyPercent]);
});

for (const [slug, model, definitions] of [
  ['beyond-electrification', grid, gridInputs], ['energy-and-exergy', exergy, exergyInputs]
]) {
  test(`${slug} static reference output and display fields match the model`, () => {
    const inputs = defaults(definitions);
    const results = model.calculate(inputs);
    const reference = { inputs, results, interpretation: model.describe(results) };
    const display = read(slug, 'display');
    const paths = [...display.metrics.map(metric => metric.value), ...(display.rows ?? []).flatMap(row => row.values),
      ...(display.notes ?? []).map(note => note.value)];
    for (const path of paths) {
      const value = path.split('.').reduce((data, key) => data[key], results);
      assert.ok(Number.isFinite(value) || typeof value === 'boolean', `${path} must have a valid result`);
    }
    if (process.argv.includes('--update-reference')) {
      writeFileSync(new URL(`${slug}/reference.json`, lab), `${JSON.stringify(reference, null, 2)}\n`);
    } else {
      assert.deepEqual(read(slug, 'reference'), reference);
    }
  });
}
