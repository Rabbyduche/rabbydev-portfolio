const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
const contactButton = document.querySelector('.contact-toggle');
const contactDetails = document.querySelector('#contact-details');

menuButton.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
  menuButton.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Ouvrir le menu');
  });
});

document.querySelector('#year').textContent = new Date().getFullYear();

contactButton.addEventListener('click', () => {
  const isOpen = contactButton.getAttribute('aria-expanded') === 'true';
  contactButton.setAttribute('aria-expanded', String(!isOpen));
  contactDetails.hidden = isOpen;
  contactButton.querySelector('.contact-toggle-icon').textContent = isOpen ? '↗' : '↘';
});
