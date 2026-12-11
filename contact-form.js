(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = document.getElementById('form-status');
  const fallback = document.getElementById('contact-email-fallback');
  form.addEventListener('invalid', event => {
    const field = event.target;
    const label = form.querySelector('label[for="' + field.id + '"]');
    status.textContent = (label ? label.textContent + ': ' : '') + field.validationMessage;
  }, true);
  form.addEventListener('input', () => { status.textContent = ''; });
  form.addEventListener('submit', () => {
    let source = form.querySelector('input[name="_url"]');
    if (!source) {
      source = document.createElement('input');
      source.type = 'hidden';
      source.name = '_url';
      form.append(source);
    }
    source.value = /^https?:$/.test(location.protocol) ? location.href : 'https://duecarestudio.com/';
    status.textContent = 'Opening the secure submission page. Complete any verification there to finish sending. If it does not open, use the email link below.';
  });
  fallback.addEventListener('click', () => {
    const values = new FormData(form);
    const body = 'Name: ' + (values.get('name') || '') + '\nEmail: ' + (values.get('email') || '') + '\n\n' + (values.get('message') || '');
    fallback.href = 'mailto:nksiingbawi@gmail.com?subject=' + encodeURIComponent('Message from DueCare Studio') + '&body=' + encodeURIComponent(body);
  });
})();
