const contactForm = document.querySelector('#contact-form');
const accessKey = contactForm.elements.namedItem('access_key').value.trim();

if (accessKey) {
  contactForm.querySelector('button[type="submit"]').textContent = 'Send message';
  document.querySelector('#contact-help').textContent = 'Your submission is sent by email through Web3Forms.';
} else {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const fields = new FormData(contactForm);
    const subject = encodeURIComponent(fields.get('subject').trim());
    const message = encodeURIComponent(fields.get('message').replace(/\r?\n/g, '\r\n'));
    const email = document.querySelector('#contact-email').href;
    window.location.href = email + '?subject=' + subject + '&body=' + message;
  });
}

contactForm.hidden = false;
