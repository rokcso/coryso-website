/**
 * The only JavaScript on the site: the product filter.
 *
 * Progressive enhancement. With JS disabled every entry stays visible and the
 * count line still reads correctly, so the page is complete without this file.
 *
 * It holds no prose. The two strings it prints are handed to it by the form as
 * data attributes, already formatted for the page's language, and the only
 * thing this file does is substitute `{shown}` and `{total}`. That is why the
 * Chinese page does not need a second copy of the script, and why adding a
 * language does not mean editing JavaScript.
 */
const form = document.querySelector<HTMLFormElement>('[data-filter]');

if (form) {
  const input = form.querySelector<HTMLInputElement>('input[type="search"]');
  const status = document.querySelector<HTMLElement>('[data-filter-count]');
  const empty = document.querySelector<HTMLElement>('[data-filter-empty]');
  const entries = Array.from(document.querySelectorAll<HTMLElement>('[data-entry]'));

  /** Both templates describe the whole list, so `{total}` is its length. */
  const label = (template: string, shown: number) =>
    template.replaceAll('{shown}', String(shown)).replaceAll('{total}', String(entries.length));

  const all = form.dataset.countAll ?? '';
  const some = form.dataset.countSome ?? '';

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

    if (status) status.textContent = query ? label(some, shown) : all;
    if (empty) empty.hidden = shown !== 0;
  };

  input?.addEventListener('input', apply);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    apply();
  });

  apply();
}
