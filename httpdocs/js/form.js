'use strict';
/* Hataları gönderirken alanın altında gösterir. Asıl denetim sunucudadır. */
{
  const form = document.querySelector('form[data-iletisim]');
  if (form) {
    form.noValidate = true;
    const denetle = alan => {
      const kutu = document.getElementById(`${alan.id}-hata`);
      const bos = alan.required && !alan.value.trim();
      const iyi = !bos && alan.checkValidity() && !(alan.minLength > 0 && alan.value.trim().length < alan.minLength);
      alan.setAttribute('aria-invalid', !iyi);
      kutu.textContent = iyi ? '' : alan.dataset.hata;
      return iyi;
    };
    const alanlar = [...form.querySelectorAll('[data-hata]')];
    for (const a of alanlar) a.addEventListener('input', () => { if (a.getAttribute('aria-invalid') === 'true') denetle(a); });
    form.addEventListener('submit', o => {
      const yanlis = alanlar.filter(a => !denetle(a));
      if (yanlis.length) { o.preventDefault(); yanlis[0].focus(); } else form.querySelector('[type="submit"]').disabled = true;
    });
    addEventListener('pageshow', () => { form.querySelector('[type="submit"]').disabled = false; });
  }
  document.querySelector('.kutu')?.focus();
}
