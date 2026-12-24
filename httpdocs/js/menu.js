'use strict';
document.documentElement.classList.add('js');
{
  const ac = document.querySelector('.menu-ac');
  const menu = document.querySelector('#menu');
  const ayarla = acik => { ac.setAttribute('aria-expanded', acik); menu.classList.toggle('acik', acik); };
  ac.addEventListener('click', () => ayarla(ac.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', o => {
    if (o.key === 'Escape' && menu.classList.contains('acik')) { ayarla(false); ac.focus(); }
  });
}
