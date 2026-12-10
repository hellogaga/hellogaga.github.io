export function figure({ duration, energy }, theme) {
  return {
    data: [{
      type: 'scatter', mode: 'lines+markers', x: [0, duration], y: [0, energy],
      line: { color: theme.accent, width: 3 },
      hovertemplate: '%{x:.1f} h · %{y:.1f} kWh<extra></extra>'
    }],
    layout: {
      xaxis: { title: 'Elapsed time (h)', rangemode: 'tozero', gridcolor: theme.grid },
      yaxis: { title: 'Cumulative energy (kWh)', rangemode: 'tozero', gridcolor: theme.grid },
      showlegend: false
    }
  };
}
