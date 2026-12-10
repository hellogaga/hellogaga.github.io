(() => {
  const dialog = document.querySelector('#site-search');
  const input = dialog.querySelector('input');
  const list = dialog.querySelector('ul');
  const status = dialog.querySelector('[role=status]');
  const openButton = document.querySelector('#search-button');
  let previousFocus;
  let index;
  let loading = false;

  function update() {
    list.replaceChildren();
    if (!index) return;
    const term = input.value.trim();
    const matches = term ? index.search(term, { limit: 12 }) : [];
    status.textContent = term ? (matches.length ? 'Search results' : 'No matching pages.') : '';
    for (const { item } of matches) {
      const row = list.appendChild(document.createElement('li'));
      const link = row.appendChild(document.createElement('a'));
      link.href = item.url;
      link.textContent = item.title;
      row.appendChild(document.createElement('p')).textContent = item.description;
    }
  }

  async function open() {
    if (dialog.open) return;
    previousFocus = document.activeElement;
    dialog.showModal();
    input.focus();
    if (index || loading) return;
    loading = true;
    status.textContent = 'Loading search…';
    try {
      const response = await fetch(dialog.dataset.index);
      if (!response.ok) throw new Error('Search index unavailable');
      index = new Fuse(await response.json(), {
        keys: [{ name: 'title', weight: 3 }, 'description', 'content'],
        threshold: 0.3, ignoreLocation: true
      });
      update();
    } catch {
      status.textContent = 'Search could not load. Close and reopen to try again.';
    } finally {
      loading = false;
    }
  }

  openButton.addEventListener('click', open);
  input.addEventListener('input', update);
  dialog.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      event.preventDefault();
      dialog.close();
    }
  });
  dialog.addEventListener('close', () => {
    input.value = '';
    update();
    (previousFocus === document.body ? openButton : previousFocus)?.focus();
  });
  document.addEventListener('keydown', event => {
    if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey &&
        !event.target.matches('input, textarea, select, [contenteditable]')) {
      event.preventDefault();
      open();
    }
  });
})();
