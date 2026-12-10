async function start(root) {
  const form = root.querySelector('form');
  const status = root.querySelector('[role=status]');
  const chart = root.querySelector('.experiment-chart');

  try {
    const [model, view] = await Promise.all([import(root.dataset.model), import(root.dataset.chart)]);
    const update = async () => {
      if (!form.checkValidity()) {
        chart.hidden = true;
        status.textContent = 'Enter a value within the limits shown for each input.';
        return;
      }
      try {
        const values = Object.fromEntries(Array.from(form.querySelectorAll('input'), input => [input.name, input.valueAsNumber]));
        const result = model.calculate(values);
        const summary = model.describe(result);
        status.textContent = summary;
        if (!window.Plotly) {
          chart.hidden = true;
          status.textContent += ' The chart could not load.';
          return;
        }
        const css = getComputedStyle(root);
        const theme = {
          accent: css.getPropertyValue('--teal').trim(),
          grid: css.getPropertyValue('--line').trim()
        };
        const { data, layout } = view.figure(result, theme);
        chart.hidden = false;
        chart.setAttribute('aria-label', summary);
        await window.Plotly.react(chart, data, {
          margin: { t: 20, l: 58, r: 16, b: 55 },
          paper_bgcolor: 'transparent', plot_bgcolor: 'transparent',
          font: { color: css.color }, ...layout
        }, { responsive: true, displaylogo: false, displayModeBar: false });
      } catch {
        chart.hidden = true;
        status.textContent = 'The model could not display this result. Reset the inputs or use the worked example.';
      }
    };
    form.hidden = false;
    form.addEventListener('submit', event => event.preventDefault());
    form.addEventListener('input', update);
    form.addEventListener('reset', () => requestAnimationFrame(update));
    new MutationObserver(update).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    await update();
  } catch {
    status.textContent = 'The model could not load. The method and worked example are available above.';
  }
}

for (const root of document.querySelectorAll('.experiment')) start(root);
