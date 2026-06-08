// Set transition and hide immediately so the fade-in plays on every load
document.documentElement.style.transition = 'opacity 0.3s ease';
document.documentElement.style.opacity = '100';

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.style.opacity = '1';
});

document.addEventListener('click', (e) => {
  const link = e.target.closest('a');
  if (!link) return;

  const href = link.getAttribute('href');
  if (!href) return;

  // Skip anchor links, mailto/tel, and links opening in a new tab
  if (href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') return;

  e.preventDefault();
  document.documentElement.style.opacity = '0';
  setTimeout(() => { window.location.href = link.href; }, 300);
});
