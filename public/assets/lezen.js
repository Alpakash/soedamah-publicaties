// Alleen langere publicaties krijgen een inhoudsopgave. De tekst blijft volledig zichtbaar.
(() => {
  const body = document.querySelector('.article-body');
  if (!body) return;
  const headings = [...body.querySelectorAll('h2')].filter(h => h.textContent.trim());
  if (headings.length < 4 || body.textContent.length < 5000) return;
  const contents = document.createElement('details');
  contents.className = 'chapters';
  const summary = document.createElement('summary');
  summary.textContent = 'Inhoud';
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Hoofdstukken');
  let number = 0;
  headings.forEach(heading => {
    // De herstelde hoofdstukken 3 en 4 krijgen een eigen anker zodat oude links geldig blijven.
    const chapter = heading.classList.contains('restored-chapter') && heading.textContent.match(/^Hoofdstuk ([34]):/);
    const anchor = chapter ? 'hoofdstuk-' + chapter[1] : 'deel-' + (++number);
    heading.id ||= anchor;
    heading.tabIndex = -1;
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.textContent.trim();
    nav.append(link);
  });
  contents.append(summary, nav);
  body.before(contents);
})();
