(() => {
  'use strict';
  const config = window.WORKSHOP || {};
  const email = config.email || 'dannyjacksoninc@gmail.com';
  document.querySelectorAll('[data-email]').forEach(link => { link.href = 'mailto:' + email; });
  document.querySelectorAll('[data-idea]').forEach(link => { link.href = 'mailto:' + email + '?subject=' + encodeURIComponent('A little tool idea'); });
  const isSafeLink = value => {
    try { return new URL(value).protocol === 'https:'; } catch { return false; }
  };
  if (isSafeLink(config.githubUrl)) {
    document.querySelectorAll('[data-source]').forEach(link => {
      link.href = config.githubUrl; link.removeAttribute('download');
      link.target = '_blank'; link.rel = 'noopener noreferrer';
    });
  }
  if (isSafeLink(config.donationUrl)) {
    const link = document.getElementById('donate-link');
    link.href = config.donationUrl; link.hidden = false;
    document.getElementById('donation-pending').hidden = true;
  }
  const cards = [...document.querySelectorAll('[data-tool]')];
  const filters = [...document.querySelectorAll('[data-filter]')];
  const search = document.getElementById('tool-search');
  let active = 'all';
  const normalize = text => text.toLocaleLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '');
  function filterTools() {
    const terms = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let count = 0;
    cards.forEach(card => {
      const words = normalize(card.textContent + ' ' + card.dataset.keywords);
      const matches = (active === 'all' || card.dataset.category === active) && terms.every(term => words.includes(term));
      card.hidden = !matches; if (matches) count++;
    });
    document.getElementById('no-results').hidden = count > 0;
    document.getElementById('result-status').textContent = count + (count === 1 ? ' tool found.' : ' tools found.');
  }
  filters.forEach(button => button.addEventListener('click', () => {
    active = button.dataset.filter;
    filters.forEach(item => { const selected = item === button; item.classList.toggle('selected', selected); item.setAttribute('aria-pressed', String(selected)); });
    filterTools();
  }));
  search.addEventListener('input', filterTools);
  const navLinks = [...document.querySelectorAll('.nav-link')];
  function activateLink(id) {
    navLinks.forEach(link => {
      const selected = link.getAttribute('href') === '#' + id;
      link.classList.toggle('active', selected);
      if (selected) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current');
    });
  }
  navLinks.forEach(link => link.addEventListener('click', () => activateLink(link.hash.slice(1))));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      const visible = entries.filter(entry => entry.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible.length) activateLink(visible[0].target.id);
    }, { rootMargin: '-10% 0px -45% 0px', threshold: 0 });
    ['tools', 'about', 'support'].forEach(id => observer.observe(document.getElementById(id)));
  }
})();
