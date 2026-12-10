// The complete bibliography and the citation text are already in the HTML.
for (const button of document.querySelectorAll('[data-copy-citation]')) {
  if (!navigator.clipboard?.writeText) continue;
  button.hidden = false;
  button.addEventListener('click', async () => {
    const code = button.closest('details').querySelector('code');
    try {
      await navigator.clipboard.writeText(code.textContent);
      button.textContent = 'Copied';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      button.textContent = 'Citation selected for copying';
    }
  });
}

const catalogue = document.querySelector('[data-publications]');
if (catalogue) {
  const form = catalogue.querySelector('form');
  const status = catalogue.querySelector('[role=status]');
  const normalise = text => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const groups = Array.from(catalogue.querySelectorAll('[data-kind]'), section => ({
    section,
    entries: Array.from(section.querySelectorAll('.citation'), row => ({
      row,
      topics: Array.from(row.querySelectorAll('.topic-list li'), li => li.textContent),
      text: normalise(Array.from(row.querySelectorAll('.citation-title,.byline,.imprint,.topic-list li'), el => el.textContent).join(' '))
    }))
  }));

  function filter() {
    const values = new FormData(form);
    const words = normalise(values.get('query').trim()).split(/\s+/).filter(Boolean);
    let count = 0;
    for (const { section, entries } of groups) {
      let visible = 0;
      for (const { row, topics, text } of entries) {
        const selection = values.get('selection');
        row.hidden = !(
          (!values.get('type') || values.get('type') === section.dataset.kind) &&
          (!values.get('year') || values.get('year') === row.dataset.year) &&
          (!selection || row.dataset[selection] === 'true') &&
          (!values.get('topic') || topics.includes(values.get('topic'))) &&
          words.every(word => text.includes(word))
        );
        if (!row.hidden) visible++;
      }
      section.hidden = !visible;
      count += visible;
    }
    const active = [...values.values()].some(value => value.trim());
    status.textContent = active ? (count ? `${count} matching publication${count === 1 ? '' : 's'}` : 'No publications match these filters.') : '';
  }
  form.addEventListener('input', filter);
  form.addEventListener('submit', event => event.preventDefault());
  form.addEventListener('reset', () => requestAnimationFrame(filter));
  form.hidden = false;
  filter();
}
