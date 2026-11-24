/**
 * The only JavaScript on the site: the product filter.
 *
 * Progressive enhancement. With JS disabled every entry stays visible and the
 * count line still reads correctly, so the page is complete without this file.
 */
const form = document.querySelector<HTMLFormElement>('[data-filter]');

if (form) {
  const input = form.querySelector<HTMLInputElement>('input[type="search"]');
  const status = document.querySelector<HTMLElement>('[data-filter-count]');
  const empty = document.querySelector<HTMLElement>('[data-filter-empty]');
  const entries = Array.from(document.querySelectorAll<HTMLElement>('[data-entry]'));

  const apply = () => {
    if (!input) return;
    const query = input.value.trim().toLowerCase();
    let shown = 0;

    for (const entry of entries) {
      const haystack = (entry.dataset.search ?? '').toLowerCase();
      const hit = query === '' || haystack.includes(query);
      entry.hidden = !hit;
      if (hit) shown += 1;
    }

    if (status) {
      status.textContent = query
        ? `${shown} of ${entries.length} shown`
        : `${entries.length} products`;
    }
    if (empty) empty.hidden = shown !== 0;
  };

  input?.addEventListener('input', apply);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    apply();
  });

  apply();
}
