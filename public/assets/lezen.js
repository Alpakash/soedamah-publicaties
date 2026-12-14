// Alleen langere publicaties krijgen een inhoudsopgave. De tekst blijft volledig zichtbaar.
(() => {
  const body = document.querySelector('.article-body');
  if (!body) return;
  const headings = [...body.querySelectorAll('h2')].filter(h => h.textContent.trim());
  if (headings.length < 4 || body.textContent.length < 8500) return;
  const contents = document.createElement('details');
  contents.className = 'chapters';
  const summary = document.createElement('summary');
  summary.textContent = 'Inhoud';
  const nav = document.createElement('nav');
  nav.setAttribute('aria-label', 'Hoofdstukken');
  headings.forEach((heading, index) => {
    heading.id ||= 'deel-' + (index + 1);
    heading.tabIndex = -1;
    const link = document.createElement('a');
    link.href = '#' + heading.id;
    link.textContent = heading.textContent.trim();
    nav.append(link);
  });
  contents.append(summary, nav);
  body.before(contents);
})();
