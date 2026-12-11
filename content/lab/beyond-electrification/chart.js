const scenarioLabels = ['A · Electrified', 'B · Integrated'];

function bar(name, values, colour, unit) {
  return {
    type: 'bar', orientation: 'h', name, y: [0, 1], x: values,
    marker: { color: colour },
    text: values.map(value => value > 0 ? value.toFixed(1) : ''),
    textposition: 'inside', textangle: 0, insidetextanchor: 'middle', insidetextfont: { color: '#fff' },
    hovertemplate: `${name} · %{x:.1f} ${unit}<extra></extra>`
  };
}

function barsLayout(unit, max, theme) {
  return {
    barmode: 'stack', bargap: 0.43, uniformtext: { minsize: 10, mode: 'hide' },
    margin: { t: 12, r: 12, b: 94, l: 100 },
    xaxis: { title: `Power (${unit})`, range: [0, max], gridcolor: theme.grid, zeroline: false },
    yaxis: { range: [1.5, -0.5], tickvals: [0, 1], ticktext: scenarioLabels, fixedrange: true }
  };
}

function flow(scenario, title, theme) {
  const { industry, heatPumpElectricity, heatPumpHeat, sourceHeat, wasteHeat, biomassHeat } = scenario;
  const names = ['Required grid', 'Source heat', 'Waste heat', 'Biomass heat', 'Heat pumps', 'Industry', 'Heating'];
  const links = [
    [0, 5, industry, 'MWₑ', theme.electricity],
    [0, 4, heatPumpElectricity, 'MWₑ', theme.electricity],
    [1, 4, sourceHeat, 'MWₜₕ', theme.source],
    [4, 6, heatPumpHeat, 'MWₜₕ', theme.accent],
    [2, 6, wasteHeat, 'MWₜₕ', theme.amber],
    [3, 6, biomassHeat, 'MWₜₕ', theme.green]
  ].filter(([, , value]) => value > 0);
  const nodes = [...new Set(links.flatMap(([from, to]) => [from, to]))];
  const colours = [theme.electricity, theme.source, theme.amber, theme.green, theme.accent, theme.electricity, theme.accent];
  const feasibility = scenario.feasible ? 'Within the available grid capacity.' :
    `Exceeds available grid capacity by ${scenario.gridShortfall.toFixed(1)} MWₑ. The full flows require extra capacity.`;
  return {
    title,
    supplementary: true,
    note: `${feasibility} Link widths are scaled within this diagram.`,
    data: [{
      type: 'sankey', arrangement: 'snap',
      node: { label: nodes.map(node => names[node]), color: nodes.map(node => colours[node]), pad: 16, thickness: 12, hoverinfo: 'skip' },
      link: {
        source: links.map(([from]) => nodes.indexOf(from)),
        target: links.map(([, to]) => nodes.indexOf(to)),
        value: links.map(([, , value]) => value),
        customdata: links.map(([, , , unit]) => unit),
        color: links.map(([, , , , colour]) => colour),
        hovertemplate: '%{source.label} → %{target.label}<br>%{value:.1f} %{customdata}<extra></extra>'
      }
    }],
    layout: { margin: { t: 10, b: 12, l: 10, r: 10 } }
  };
}

export function figures({ electrified, integrated, gridAvailable }, theme) {
  const cases = [electrified, integrated];
  const values = key => cases.map(scenario => scenario[key]);
  const thermal = 'MWₜₕ';
  const electrical = 'MWₑ';
  const totals = values('gridRequired');
  const electricLayout = barsLayout(electrical, 1.28 * Math.max(gridAvailable, ...totals), theme);
  const limit = { type: 'line', x0: gridAvailable, x1: gridAvailable, yref: 'paper', y0: 0, y1: 1,
    line: { color: theme.ink, dash: 'dash', width: 2 } };
  const shortfalls = cases.flatMap(({ feasible, gridRequired }, index) => feasible ? [] : [{
    type: 'rect', x0: gridAvailable, x1: gridRequired, y0: index - 0.285, y1: index + 0.285,
    line: { color: theme.warning, width: 2 }
  }]);
  const gridNote = `The dashed line marks ${gridAvailable.toFixed(1)} MWₑ of available grid capacity.`;
  return [
    {
      title: 'Planned thermal supply',
      note: 'Both configurations plan for the same heating demand.',
      data: [bar('Heat pumps', values('heatPumpHeat'), theme.accent, thermal),
        bar('Waste heat', values('wasteHeat'), theme.amber, thermal),
        bar('Biomass heat', values('biomassHeat'), theme.green, thermal)],
      layout: barsLayout(thermal, electrified.plannedHeat * 1.06, theme)
    },
    {
      title: 'Required electricity grid capacity',
      note: shortfalls.length ? `${gridNote} The outlined portion of a bar shows its shortfall.` : gridNote,
      data: [bar('Industrial electricity', values('industry'), theme.electricity, electrical),
        bar('Heat pump electricity', values('heatPumpElectricity'), theme.accent, electrical)],
      layout: {
        ...electricLayout,
        shapes: [...shortfalls, limit],
        annotations: totals.map((total, index) => ({
          x: total, y: index, text: total.toFixed(1), showarrow: false, xanchor: 'left', xshift: 8,
          font: { color: cases[index].feasible ? theme.ink : theme.warning }
        }))
      }
    },
    flow(electrified, 'Planned flows for fully electrified heating', theme),
    flow(integrated, 'Planned flows for the integrated energy system', theme)
  ];
}
