import { apiRequest } from './api.js';

const form = document.querySelector('#contact-form');
const status = document.querySelector('#contact-status');

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const submitButton = form.querySelector('button[type="submit"]');
  const formData = new FormData(form);

  submitButton.disabled = true;
  status.textContent = 'Sending your message…';

  try {
    const result = await apiRequest('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: formData.get('name'),
        email: formData.get('email'),
        message: formData.get('message'),
      }),
    });
    form.reset();
    status.textContent = result.message;
  } catch (error) {
    status.textContent = `Unable to send your message. ${error.message}`;
  } finally {
    submitButton.disabled = false;
  }
});
