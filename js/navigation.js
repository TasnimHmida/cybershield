/**
 * CyberShield TN - Navigation
 */

function navigateTo(page) {
  document.querySelectorAll('.page-section').forEach((p) => p.classList.add('hidden'));
  const pageEl = document.getElementById(`page-${page}`);
  if (pageEl) {
    pageEl.classList.remove('hidden');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });

  if (page === 'dashboard') {
    updateDashboard();
  }
}

function toggleMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  if (menu) {
    menu.classList.toggle('hidden');
  }
}
