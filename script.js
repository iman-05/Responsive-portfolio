function toggleMenu() {
  const menu = document.querySelector('.menu-links');
  const icon = document.querySelector('.hamburger-icon');
  menu.classList.toggle('open');
  icon.classList.toggle('open');
}

// Optional: Close menu when clicking outside (for better UX)
document.addEventListener('click', function(event) {
  const menu = document.querySelector('.menu-links');
  const icon = document.querySelector('.hamburger-icon');
  const hamburgerNav = document.getElementById('hamburger-nav');
  if (
    menu.classList.contains('open') &&
    !hamburgerNav.contains(event.target)
  ) {
    menu.classList.remove('open');
    icon.classList.remove('open');
  }
});
