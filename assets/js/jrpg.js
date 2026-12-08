(() => {
  const theme = document.querySelector('#theme');
  try { const saved = localStorage.getItem('tn-window-color'); if ([...theme.options].some(o => o.value === saved)) theme.value = saved; } catch {}
  const apply = () => document.documentElement.dataset.makoTheme = theme.value;
  apply();
  theme.addEventListener('change', () => { apply(); try { localStorage.setItem('tn-window-color', theme.value); } catch {} });
  const links = [...document.querySelectorAll('.menu a')];
  const mark = id => links.forEach(a => { if (a.hash === '#' + id) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current'); });
  links.forEach(a => a.addEventListener('click', () => mark(a.hash.slice(1))));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(e => e.isIntersecting).sort((a,b) => a.boundingClientRect.top-b.boundingClientRect.top);
      if (visible.length) mark(visible[0].target.id);
    }, {rootMargin:'0px 0px -65% 0px',threshold:0});
    document.querySelectorAll('main section').forEach(section => observer.observe(section));
  }
})();
