document.addEventListener('DOMContentLoaded', () => {
  const badge = document.querySelector('.cart-count');
  const items = JSON.parse(localStorage.getItem('aa_cart') || '[]');
  if (badge) badge.textContent = items.length;

  document.querySelectorAll('.mobile-nav a').forEach(link => {
    link.addEventListener('click', () => {
      const oc = bootstrap.Offcanvas.getInstance(document.getElementById('mobileMenu'));
      if (oc) oc.hide();
    });
  });
});