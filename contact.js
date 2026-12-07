const contactForm = document.querySelector('#contact-form');
const accessKey = contactForm.elements.namedItem('access_key').value.trim();
const submitButton = contactForm.querySelector('button[type="submit"]');
const status = document.querySelector('#contact-status');

if (accessKey) {
  submitButton.textContent = 'Send message';
  document.querySelector('#contact-help').textContent = 'Your submission is sent by email through Web3Forms.';
}

contactForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (submitButton.disabled) return;

  const fields = new FormData(contactForm);
  if (!accessKey) {
    const subject = encodeURIComponent(fields.get('subject').trim());
    const message = encodeURIComponent(
      'Reply email: ' + fields.get('email') + '\r\n\r\n' +
      fields.get('message').replace(/\r?\n/g, '\r\n')
    );
    const email = document.querySelector('#contact-email').href;
    window.location.href = email + '?subject=' + subject + '&body=' + message;
    return;
  }

  submitButton.disabled = true;
  status.textContent = 'Sending your message…';
  try {
    const response = await fetch(contactForm.action, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(Object.fromEntries(fields))
    });
    const result = await response.json();
    if (response.ok && result.success === true) {
      contactForm.reset();
      status.textContent = 'Message sent.';
    } else {
      status.textContent = 'Web3Forms could not send your message. Try again or use the email link below.';
    }
  } catch {
    status.textContent = 'Could not confirm delivery. You can try again or use the email link below.';
  } finally {
    submitButton.disabled = false;
  }
});

contactForm.hidden = false;
