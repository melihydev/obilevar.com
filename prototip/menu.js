// Mobil menü: bütün sayfalarda ortak.
document.documentElement.classList.add('js');
const ac = document.querySelector('.menu-ac');
const menu = document.querySelector('#menu');
function menuyu(acik) { ac.setAttribute('aria-expanded', acik); menu.classList.toggle('acik', acik); }
ac.addEventListener('click', () => menuyu(ac.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.classList.contains('acik')) { menuyu(false); ac.focus(); }
});
