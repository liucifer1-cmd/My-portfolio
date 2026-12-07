document.getElementById('year').textContent = new Date().getFullYear();
if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
 const observer = new IntersectionObserver(entries => { for (const entry of entries) { if (entry.isIntersecting) { entry.target.classList.add('reveal'); observer.unobserve(entry.target); } } }, {threshold:0.15});
 document.querySelectorAll('.project,.toolgrid article,.portrait').forEach(el => observer.observe(el));
}