(function () {
  var form = document.querySelector('.contact-form');
  if (!form) return;

  var status = form.querySelector('.form-status');
  var submitButton = form.querySelector('.form-submit');

  function t(key, fallback) {
    return (window.CACCIO_I18N && window.CACCIO_I18N.translate(key)) || fallback;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    status.hidden = true;
    status.className = 'form-status';
    submitButton.disabled = true;
    submitButton.textContent = t('contact.submitLabelSending', '送信中…');

    fetch(form.action, {
      method: 'POST',
      body: new FormData(form),
      headers: { Accept: 'application/json' }
    })
      .then(function (response) {
        status.hidden = false;
        if (response.ok) {
          form.reset();
          status.classList.add('is-success');
          status.textContent = t('contact.successMessage', '送信しました。ありがとうございます。');
        } else {
          status.classList.add('is-error');
          status.textContent = t('contact.errorMessage', '送信に失敗しました。時間をおいて再度お試しください。');
        }
      })
      .catch(function () {
        status.hidden = false;
        status.classList.add('is-error');
        status.textContent = t('contact.errorMessage', '送信に失敗しました。時間をおいて再度お試しください。');
      })
      .finally(function () {
        submitButton.disabled = false;
        submitButton.textContent = t('contact.submitLabel', '送信する');
      });
  });
})();
