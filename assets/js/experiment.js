function chartTarget(container, figure, index) {
  if (!container.children[index]) {
    const section = document.createElement('section');
    const title = document.createElement('h2');
    const note = document.createElement('p');
    const chart = document.createElement('div');
    chart.className = 'experiment-chart';
    chart.setAttribute('role', 'img');
    section.append(title, note, chart);
    container.append(section);
  }
  const [title, note, chart] = container.children[index].children;
  title.textContent = figure.title;
  note.textContent = figure.note;
  chart.setAttribute('aria-label', `${figure.title}. ${figure.note} Values are listed in the results below.`);
  return chart;
}

function appearance(root) {
  const css = getComputedStyle(root);
  const palette = key => css.getPropertyValue(`--${key}`).trim();
  return {
    accent: palette('chart-teal'), amber: palette('chart-amber'), green: palette('chart-green'),
    electricity: palette('chart-electricity'), source: palette('chart-source'), warning: palette('chart-warning'),
    grid: palette('line'), ink: palette('ink'), surface: palette('surface')
  };
}

async function start(root) {
  const form = root.querySelector('form');
  const numbers = [...form.querySelectorAll('input[type=number]')];
  const sliders = [...form.querySelectorAll('[data-slider]')];
  const status = root.querySelector('[role=status]');
  const figures = root.querySelector('[data-figures]');
  const supplement = root.querySelector('[data-supplement]');
  const chart = root.querySelector('.experiment-chart');
  const chartArea = figures ?? chart;
  const heading = root.querySelector('[data-result-heading]');
  const interpretation = root.querySelector('[data-interpretation]');
  const fields = root.querySelectorAll('[data-result]');
  const download = root.querySelector('[data-export]');
  let snapshot;

  function showStatus(message = '') {
    status.textContent = message;
    status.hidden = !message;
  }

  try {
    const [model, view] = await Promise.all([import(root.dataset.model), import(root.dataset.chart)]);
    async function update() {
      const inputs = Object.fromEntries(numbers.map(input => [input.name, input.valueAsNumber]));
      let result;
      try {
        if (numbers.some(input => !input.validity.valid)) {
          throw new RangeError('Enter values within the ranges and steps shown for each input.');
        }
        result = model.calculate(inputs);
      } catch (error) {
        chartArea.hidden = true;
        if (supplement) supplement.hidden = true;
        if (download) download.disabled = true;
        if (snapshot) heading.textContent = 'Last valid results';
        showStatus(error instanceof RangeError ? error.message : 'The model could not calculate a result.');
        return;
      }

      const summary = model.describe(result);
      if (heading) {
        heading.textContent = 'Scenario results';
        interpretation.textContent = summary;
        for (const field of fields) {
          const value = field.dataset.result.split('.').reduce((data, key) => data[key], result);
          field.textContent = typeof value === 'boolean' ? (value ? 'Yes' : 'No') : value.toFixed(1);
          if (typeof value === 'boolean') field.dataset.feasible = value;
        }
        snapshot = { inputs, results: result, interpretation: summary };
        download.disabled = false;
      }
      showStatus(heading ? '' : summary);

      try {
        if (!window.Plotly) throw new Error('Plotly unavailable');
        const theme = appearance(root);
        chartArea.hidden = false;
        const plots = figures ? view.figures(result, theme) : [view.figure(result, theme)];
        const primary = plots.filter(plot => !plot.supplementary);
        const secondary = plots.filter(plot => plot.supplementary);
        if (supplement) supplement.hidden = !secondary.length;
        const draw = (plot, target) => {
          if (!figures) target.setAttribute('aria-label', summary);
          return window.Plotly.react(target, plot.data, {
            margin: { t: 20, l: 58, r: 16, b: 55 },
            paper_bgcolor: 'transparent', plot_bgcolor: 'transparent',
            font: { color: theme.ink, family: 'DM Sans, system-ui, sans-serif', size: 12 },
            legend: { orientation: 'h', traceorder: 'normal', x: 0, y: -0.5, itemclick: false, itemdoubleclick: false },
            hoverlabel: { bgcolor: theme.surface, bordercolor: theme.grid, font: { color: theme.ink } },
            ...plot.layout
          }, { responsive: true, displayModeBar: false });
        };
        await Promise.all([
          ...primary.map((plot, index) => draw(plot, figures ? chartTarget(figures, plot, index) : chart)),
          ...secondary.map((plot, index) => draw(plot, chartTarget(supplement, plot, index)))
        ]);
      } catch {
        chartArea.hidden = true;
        if (supplement) supplement.hidden = true;
        showStatus(heading ? 'Charts could not load. The numerical results are available below.' : `${summary} The chart could not load.`);
      }
    }

    // Queue one redraw per frame and wait for any active Plotly render to finish.
    let active = false;
    let pending = false;
    function schedule() {
      pending = true;
      if (active) return;
      active = true;
      requestAnimationFrame(async () => {
        pending = false;
        try {
          await update();
        } finally {
          active = false;
          if (pending) schedule();
        }
      });
    }

    form.hidden = false;
    form.addEventListener('submit', event => event.preventDefault());
    form.addEventListener('input', ({ target }) => {
      if (target.dataset.slider) {
        form.elements.namedItem(target.dataset.slider).value = target.value;
      } else if (target.validity.valid) {
        const slider = sliders.find(input => input.dataset.slider === target.name);
        if (slider) slider.value = target.value;
      }
      if (download) download.disabled = true;
      schedule();
    });
    form.addEventListener('reset', () => {
      if (download) download.disabled = true;
      schedule();
    });
    download?.addEventListener('click', () => {
      const file = new Blob([JSON.stringify(snapshot, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(file);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'energy-lab-scenario.json';
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    });
    new MutationObserver(schedule).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    schedule();
  } catch {
    showStatus('Interactive controls could not load. The method and reference case remain available.');
  }
}

for (const root of document.querySelectorAll('.experiment')) start(root);
