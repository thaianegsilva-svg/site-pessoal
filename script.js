const filterButtons = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('.project');
const matchesCategory = (project, category) => category === 'all' || project.dataset.category.split(' ').includes(category);
filterButtons.forEach(button => {
  button.querySelector('span').textContent = String([...projects].filter(project => matchesCategory(project, button.dataset.filter)).length).padStart(2, '0');
});
document.querySelector('[data-project-total]').textContent = String(projects.length).padStart(2, '0');
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
  let count = 0;
  projects.forEach(project => { project.hidden = !matchesCategory(project, button.dataset.filter); if (!project.hidden) count++; });
  document.querySelector('.filter-status').textContent = `${count} projetos exibidos`;
  document.getElementById('galeria')?.scrollTo({ left: 0, behavior: 'instant' });
  updateGalleryControls();
}));
document.querySelectorAll('a[href="#origo"]').forEach(link => link.addEventListener('click', () => {
  if (document.getElementById('origo')?.hidden) document.querySelector('[data-filter="all"]').click();
}));
document.querySelectorAll('[data-category-link]').forEach(link => link.addEventListener('click', () => {
  document.querySelector(`[data-filter="${link.dataset.categoryLink}"]`).click();
}));
document.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => {
  const gallery = document.getElementById('galeria');
  gallery.scrollBy({ left: gallery.clientWidth * 0.85 * Number(button.dataset.gallery), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
}));
function updateGalleryControls() {
  const gallery = document.getElementById('galeria');
  if (!gallery) return;
  document.querySelector('[data-gallery="-1"]').disabled = gallery.scrollLeft <= 1;
  document.querySelector('[data-gallery="1"]').disabled = gallery.scrollLeft >= gallery.scrollWidth - gallery.clientWidth - 1;
}
document.getElementById('galeria')?.addEventListener('scroll', updateGalleryControls, { passive: true });
window.addEventListener('resize', updateGalleryControls);
updateGalleryControls();
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.header nav');
menuButton.addEventListener('click', () => { const expanded = menuButton.getAttribute('aria-expanded') !== 'true'; menuButton.setAttribute('aria-expanded', String(expanded)); menuButton.setAttribute('aria-label', expanded ? 'Fechar menu' : 'Abrir menu'); navigation.classList.toggle('is-open', expanded); });
const closeMenu = () => { menuButton.setAttribute('aria-expanded', 'false'); menuButton.setAttribute('aria-label', 'Abrir menu'); navigation.classList.remove('is-open'); };
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
document.getElementById('year').textContent = new Date().getFullYear();
