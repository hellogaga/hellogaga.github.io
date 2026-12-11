import { exergyFraction } from './model.js';

const referenceTemperatures = [
  [22, 'Indoor comfort'], [35, 'Low-temperature heating'], [60, 'Illustrative district heating'],
  [100, 'Hot water or low-temperature process heat'], [300, 'Industrial process heat']
];

function bar(name, values, total, colour) {
  return {
    type: 'bar', orientation: 'h', name, x: values, y: ['Electricity', 'Heat'],
    marker: { color: colour },
    text: values.map(value => value > 0 ? `${value.toFixed(1)} (${(100 * value / total).toFixed(1)}%)` : ''),
    textposition: 'inside', textangle: 0, insidetextanchor: 'middle', insidetextfont: { color: '#fff' },
    customdata: values.map(value => 100 * value / total),
    hovertemplate: `${name}<br>%{x:.1f} kWh · %{customdata:.1f}%<extra></extra>`
  };
}

export function figures(result, theme) {
  const { energy, ambient, temperature, thermalExergy, thermalAnergy, thermalExergyPercent } = result;
  const temperatures = Array.from({ length: 101 }, (_, index) => ambient + (500 - ambient) * index / 100);
  const percent = value => 100 * exergyFraction(ambient, value);
  const levels = referenceTemperatures.filter(([value]) => value >= ambient);
  return [
    {
      title: 'Equal energy, different exergy',
      note: 'Both bars have the same energy quantity. The teal segments compare their work potential.',
      data: [bar('Exergy', [energy, thermalExergy], energy, theme.accent),
        bar('Anergy', [0, thermalAnergy], energy, theme.amber)],
      layout: {
        barmode: 'stack', bargap: 0.43, uniformtext: { minsize: 10, mode: 'hide' },
        margin: { t: 12, b: 88, l: 85, r: 12 },
        xaxis: { title: 'Energy (kWh)', range: [0, energy * 1.07], gridcolor: theme.grid },
        yaxis: { autorange: 'reversed', fixedrange: true }
      }
    },
    {
      title: 'Exergy fraction by heat supply temperature',
      note: 'The dashed line shows electricity at 100%. The crosses indicate illustrative temperature levels. The filled marker shows the selected heat temperature.',
      data: [
        { type: 'scatter', mode: 'lines', name: 'Heat', x: temperatures, y: temperatures.map(percent),
          line: { color: theme.accent, width: 3 },
          hovertemplate: '%{x:.1f} °C · %{y:.1f}% exergy<extra>Heat</extra>' },
        { type: 'scatter', mode: 'markers', name: 'Illustrative levels',
          x: levels.map(([value]) => value), y: levels.map(([value]) => percent(value)),
          customdata: levels.map(([, label]) => label), marker: { symbol: 'cross', color: theme.electricity, size: 7 },
          hovertemplate: '%{customdata}<br>%{x:.0f} °C · %{y:.1f}% exergy<extra></extra>' },
        { type: 'scatter', mode: 'markers', name: 'Selected heat', x: [temperature], y: [thermalExergyPercent],
          cliponaxis: false,
          marker: { color: theme.ink, size: 10, line: { color: theme.surface, width: 1 } },
          hovertemplate: '%{x:.0f} °C · %{y:.1f}% exergy<extra>Selected heat</extra>' }
      ],
      layout: {
        showlegend: false, margin: { t: 16, b: 56, l: 58, r: 18 },
        xaxis: { title: 'Heat supply temperature (°C)', range: [ambient, 500], gridcolor: theme.grid, zeroline: false },
        yaxis: { title: 'Exergy (%)', range: [0, 107], gridcolor: theme.grid },
        shapes: [{ type: 'line', xref: 'paper', x0: 0, x1: 1, y0: 100, y1: 100,
          line: { color: theme.ink, dash: 'dash', width: 2 } }]
      }
    }
  ];
}
