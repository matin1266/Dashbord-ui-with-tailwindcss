const sidebar = document.getElementById('mobile-sidebar');
const menuButton = document.getElementById('ali');
const closeButton = document.getElementById('matin');
const mainContent = document.getElementById('reza');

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
