'use strict';
document.addEventListener('click', o => {
  const b = o.target.closest('[data-onay]');
  if (b && !confirm(b.dataset.onay)) o.preventDefault();
});
document.querySelector('#gorsel')?.addEventListener('change', o => {
  const dosya = o.target.files[0], resim = document.querySelector('#onizleme');
  if (dosya) { resim.src = URL.createObjectURL(dosya); resim.hidden = false; }
});
