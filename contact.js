const contactForm = document.querySelector('#contact-form');
const contactEmail = document.querySelector('#contact-email');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = new FormData(contactForm);
  const subject = encodeURIComponent(fields.get('subject').trim());
  const body = encodeURIComponent(fields.get('body').replace(/\r?\n/g, '\r\n'));
  window.location.href = contactEmail.href + '?subject=' + subject + '&body=' + body;
});

contactForm.hidden = false;
