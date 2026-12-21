document.documentElement.classList.add('enhanced');

const menu = document.querySelector('.menu-button');
const navigation = document.querySelector('#navigation');
if (menu && navigation) {
  const setMenu = opened => {
    menu.setAttribute('aria-expanded', String(opened));
    navigation.classList.toggle('is-open', opened);
  };
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      menu.focus();
    }
  });
}
const spanish = document.documentElement.lang === 'es';
const today = new Intl.DateTimeFormat('sv-SE',{timeZone:'America/New_York',dateStyle:'short'}).format(new Date());
const upcoming = document.querySelector('[data-upcoming]');
if (upcoming) {
  const rows = [...upcoming.children];
  const next = rows.filter(row => row.dataset.deadline >= today).slice(0, 4);
  rows.forEach(row => { row.hidden = !next.includes(row); });
  if (!next.length) {
    const empty = document.createElement('li');
    empty.textContent = spanish ? 'No hay nuevos plazos en el calendario publicado.' : 'There are no more deadlines in the published calendar.';
    upcoming.append(empty);
  }
}

const names = {
  upcoming: ['Upcoming','Próximo'], archive:['Past event','Evento pasado'],
  open:['Open','Abierto'], closed:['Closed','Cerrado'], due:['Deadline today','Vence hoy'],
  pending:['Dates unavailable','Fechas sin confirmar']
};
const normalize = value => value.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();
for (const collection of document.querySelectorAll('.collection')) {
  const form = collection.querySelector('form');
  const rows = [...collection.querySelectorAll('[data-result]')];
  const count = collection.querySelector('.results-count');
  const empty = collection.querySelector('.no-results');
  const inputs = [...form.querySelectorAll('[name]')];

  for (const row of rows) {
    const {end, deadline} = row.dataset;
    if (end) row.dataset.status = end < today ? 'archive' : 'upcoming';
    else if (deadline !== undefined) row.dataset.status = !deadline ? 'pending' : deadline < today ? 'closed' : deadline === today ? 'due' : 'upcoming';
    const statusLabel = row.querySelector('[data-status-label]');
    if (statusLabel && row.dataset.status) statusLabel.textContent = names[row.dataset.status][spanish ? 1 : 0];
  }

  const index = rows.map(row => [row,normalize(row.textContent+' '+(row.dataset.search||''))]);
  const restore = () => {
    const url = new URL(location.href);
    inputs.forEach(input => { input.value = url.searchParams.get(input.name) || ''; });
  };
  const render = (syncUrl = false) => {
    const query = normalize(form.elements.q.value);
    const filters = inputs.filter(input => input.name !== 'q' && input.value);
    let matches = 0;
    for (const [row, searchable] of index) {
      const found = query.split(/\s+/).every(term => searchable.includes(term)) &&
        filters.every(input => row.dataset[input.name] === input.value);
      row.hidden = !found;
      if (found) matches++;
    }
    count.textContent = matches + ' ' + count.dataset.resultLabel;
    empty.hidden = matches > 0;
    if (syncUrl) {
      const url = new URL(location.href);
      inputs.forEach(({name,value}) => value ? url.searchParams.set(name,value) : url.searchParams.delete(name));
      history.replaceState(null,'',url);
    }
  };
  restore();
  render();
  form.addEventListener('submit', event => { event.preventDefault(); render(true); });
  form.addEventListener('input', () => render(true));
  form.addEventListener('reset', () => setTimeout(() => render(true), 0));
  addEventListener('popstate', () => { restore(); render(); });
}
const language = document.querySelector('[data-language]');
language?.addEventListener('click', () => {
  const target = new URL(language.href);
  const query = new URLSearchParams(location.search);
  // Country labels are localized; the remaining filters use locale-independent ids.
  query.delete('country');
  target.search = query.toString();
  target.hash = location.hash;
  language.href = target.href;
});
