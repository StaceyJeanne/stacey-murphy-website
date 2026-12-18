const menu = document.querySelector('.menu-toggle');
const navigation = document.getElementById('site-navigation');
const narrowHeader = window.matchMedia('(max-width: 850px)');

function setMenuOpen(open) {
  menu.setAttribute('aria-expanded', String(open));
}

function updateHeader() {
  const menuHadFocus = document.activeElement === menu;
  const navigationHadFocus = navigation.contains(document.activeElement);
  menu.hidden = !narrowHeader.matches;
  setMenuOpen(false);
  if (narrowHeader.matches && navigationHadFocus) menu.focus();
  if (!narrowHeader.matches && menuHadFocus) navigation.querySelector('a').focus();
}

menu.addEventListener('click', () => {
  setMenuOpen(menu.getAttribute('aria-expanded') === 'false');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menu.focus();
  }
});

window.addEventListener('pageshow', updateHeader);
narrowHeader.addEventListener('change', updateHeader);
updateHeader();
