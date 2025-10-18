const sidebar = document.getElementById('mobile-sidebar');
const menuButton = document.getElementById('menu');
const closeButton = document.getElementById('close-btn');
const mainContent = document.getElementById('main-page');

if (sidebar && menuButton && closeButton && mainContent) {
  menuButton.addEventListener('click', () => {
    sidebar.classList.remove('hidden');
    mainContent.classList.add('hidden');
  });

  closeButton.addEventListener('click', () => {
    sidebar.classList.add('hidden');
    mainContent.classList.remove('hidden');
  });
}
