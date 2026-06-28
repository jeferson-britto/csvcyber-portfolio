const sections = [...document.querySelectorAll('.slide')];
const links = [...document.querySelectorAll('.side-nav a')];
const current = document.querySelector('#currentSlide');
const toggle = document.querySelector('.menu-toggle');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    current.textContent = entry.target.dataset.index;
    links.forEach(link => link.classList.toggle('active', link.hash === `#${id}`));
    document.title = `${entry.querySelector('h1,h2')?.textContent.trim().replace(/\s+/g, ' ') || 'Consultoria'} | CSV + Cyber`;
  });
}, { threshold: .55 });

sections.forEach(section => observer.observe(section));

toggle.addEventListener('click', () => {
  const open = document.body.classList.toggle('menu-open');
  toggle.setAttribute('aria-expanded', open);
});

links.forEach(link => link.addEventListener('click', () => {
  document.body.classList.remove('menu-open');
  toggle.setAttribute('aria-expanded', 'false');
}));

document.addEventListener('keydown', event => {
  if (!['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp'].includes(event.key)) return;
  const active = Math.max(0, sections.findIndex(section => {
    const rect = section.getBoundingClientRect();
    return rect.top <= innerHeight / 2 && rect.bottom >= innerHeight / 2;
  }));
  const direction = ['ArrowDown', 'PageDown'].includes(event.key) ? 1 : -1;
  const next = sections[Math.min(sections.length - 1, Math.max(0, active + direction))];
  if (next) {
    event.preventDefault();
    next.scrollIntoView({ behavior: 'smooth' });
  }
});
