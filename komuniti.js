'use strict';
const form = document.getElementById('request-form');
const category = document.getElementById('category');
const message = document.getElementById('message');
document.querySelectorAll('.choose').forEach(button => button.addEventListener('click', () => {
  category.value = button.dataset.category;
  document.getElementById('cadangan').scrollIntoView({block:'start'});
  message.focus({preventScroll:true});
}));
form.addEventListener('submit', event => {
  event.preventDefault();
  if (!form.reportValidity() || !message.value.trim()) { message.focus(); return; }
  const name = document.getElementById('name').value.trim() || 'Tidak dinyatakan';
  const subject = 'CallGuard MY / BaemHM - ' + category.value;
  const body = 'Nama: ' + name + '\nKategori: ' + category.value + '\n\n' + message.value.trim();
  document.getElementById('form-status').textContent = 'Sila tekan Hantar dalam aplikasi e-mel anda. Mesej belum dihantar dari laman ini.';
  window.location.href = 'mailto:baemcrypto@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});
