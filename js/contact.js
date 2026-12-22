import { t } from './i18n.js';

let emailjsLoaded = false;

async function loadEmailJS() {
  if (emailjsLoaded) return window.emailjs;

  emailjsLoaded = true;
  return window.emailjs;
}

function getConfig() {
  const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
  const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
  const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

  if (!serviceId || !templateId || !publicKey) {
    return null;
  }

  return {
    serviceId,
    templateId,
    publicKey,
  };
}

function validateForm(data) {
  const errors = {};

  if (!data.name.trim()) errors.name = t('contact.errors.nameRequired');
  if (!data.email.trim()) errors.email = t('contact.errors.emailRequired');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    errors.email = t('contact.errors.emailInvalid');
  if (!data.subject.trim()) errors.subject = t('contact.errors.subjectRequired');
  if (!data.message.trim()) errors.message = t('contact.errors.messageRequired');

  return errors;
}

function showFieldError(field, message) {
  const errorEl = document.getElementById(`${field}-error`);
  const input = document.getElementById(field);
  if (errorEl) errorEl.textContent = message;
  if (input) input.setAttribute('aria-invalid', message ? 'true' : 'false');
}

function clearErrors() {
  ['name', 'email', 'subject', 'message'].forEach((field) => {
    showFieldError(field, '');
  });
}

export function initContact() {
  const form = document.getElementById('contact-form');
  const feedback = document.getElementById('form-feedback');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearErrors();

    const formData = new FormData(form);
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      subject: formData.get('subject'),
      message: formData.get('message'),
    };

    const errors = validateForm(data);
    if (Object.keys(errors).length > 0) {
      Object.entries(errors).forEach(([field, msg]) => showFieldError(field, msg));
      return;
    }

    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = t('contact.form.sending');

    const config = await getConfig();

    if (
      !config ||
      config.serviceId === 'YOUR_SERVICE_ID' ||
      config.publicKey === 'YOUR_PUBLIC_KEY'
    ) {
      feedback.textContent = t('contact.feedback.notConfigured');
      feedback.className = 'mt-4 text-sm text-gray-400';
      feedback.setAttribute('role', 'status');
      submitBtn.disabled = false;
      submitBtn.textContent = t('contact.form.submit');
      return;
    }

    try {
      const emailjs = await loadEmailJS();
      emailjs.init(config.publicKey);

      await emailjs.send(config.serviceId, config.templateId, {
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
      });

      feedback.textContent = t('contact.feedback.success');
      feedback.className = 'mt-4 text-sm text-white';
      feedback.setAttribute('role', 'status');
      form.reset();
    } catch {
      feedback.textContent = t('contact.feedback.error');
      feedback.className = 'mt-4 text-sm text-gray-400';
      feedback.setAttribute('role', 'alert');
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = t('contact.form.submit');
    }
  });
}
