const contactForm = document.querySelector('[data-contact-form]');
const elements = contactForm.elements;
const enquiryTypes = [...contactForm.querySelectorAll('[name="enquiry_type"]')];
const serviceField = contactForm.querySelector('.contact-service');
const messageLabel = contactForm.querySelector('#contact-message-label');
const status = contactForm.querySelector('[role="status"]');
const submitError = contactForm.querySelector('[role="alert"]');
const submitButton = contactForm.querySelector('[type="submit"]');
const deliveryNote = contactForm.querySelector('#contact-delivery-note');
const params = new URLSearchParams(window.location.search);

let endpoint;
const configuredEndpoint = contactForm.dataset.endpoint.trim();
if (configuredEndpoint) {
  try {
    const url = new URL(configuredEndpoint, window.location.origin);
    if (url.protocol === 'https:' || url.origin === window.location.origin) endpoint = url;
  } catch {
    // Invalid configuration leaves the email option available.
  }
}

function showFieldError(field, message, errorId = field.id + '-error') {
  const error = document.getElementById(errorId);
  error.textContent = message;
  error.hidden = !message;
  if (message) field.setAttribute('aria-invalid', 'true');
  else field.removeAttribute('aria-invalid');
}

function updateEnquiry() {
  const selected = enquiryTypes.find(input => input.checked);
  const isProject = selected?.value === 'project';
  serviceField.hidden = !isProject;
  elements.service.disabled = !isProject;
  messageLabel.textContent = selected?.dataset.prompt || 'What’s on your mind?';
  return selected;
}

const initialType = params.get('type') || (window.location.hash === '#collaboration' ? 'collaboration' : '');
const initialEnquiry = enquiryTypes.find(input => input.value === initialType);
if (initialEnquiry) initialEnquiry.checked = true;
const initialService = params.get('service');
if (initialType === 'project' && [...elements.service.options].some(option => option.value === initialService)) {
  elements.service.value = initialService;
}
updateEnquiry();

for (const radio of enquiryTypes) {
  radio.addEventListener('change', () => {
    updateEnquiry();
    showFieldError(enquiryTypes[0], '', 'enquiry-type-error');
  });
}
for (const field of [elements.name, elements.email, elements.message]) {
  field.addEventListener('input', () => showFieldError(field, ''));
}

function showSubmitError(message) {
  status.textContent = '';
  submitError.textContent = message;
  submitError.hidden = false;
}

contactForm.noValidate = true;
contactForm.hidden = false;
if (endpoint) deliveryNote.textContent = 'Your enquiry will be sent to Kate.';

contactForm.addEventListener('submit', async event => {
  event.preventDefault();
  if (submitButton.disabled) return;
  status.textContent = '';
  submitError.hidden = true;

  const enquiry = updateEnquiry();
  const name = elements.name.value.trim();
  const email = elements.email.value.trim();
  const organisation = elements.organisation.value.trim();
  const message = elements.message.value.trim();

  const errors = [
    [enquiryTypes[0], enquiry ? '' : 'Choose an enquiry type.', 'enquiry-type-error'],
    [elements.name, !name ? 'Enter your full name.' : ''],
    [elements.email, !email || elements.email.validity.typeMismatch ? 'Enter a valid email address.' : ''],
    [elements.message, !message ? 'Enter a message.' : ''],
  ];
  for (const [field, error, errorId] of errors) showFieldError(field, error, errorId);
  const firstError = errors.find(([, error]) => error);
  if (firstError) {
    firstError[0].focus();
    return;
  }
  if (elements._gotcha.value) {
    showSubmitError('This enquiry could not be prepared. Email Kate directly using the link on this page.');
    return;
  }

  const subject = enquiry.dataset.subject;
  const service = elements.service.disabled || !elements.service.value ? '' : elements.service.selectedOptions[0].text;
  if (!endpoint) {
    const body = [
      message, '',
      'Name: ' + name,
      'Email: ' + email,
      ...(organisation ? ['Organisation: ' + organisation] : []),
      'Enquiry: ' + subject,
      ...(service ? ['Service: ' + service] : []),
    ].join('\r\n');
    window.location.href = 'mailto:' + contactForm.dataset.email +
      '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    status.textContent = 'Send the draft from your email app. If it didn’t open, use the direct email link on this page.';
    return;
  }

  const payload = new FormData(contactForm);
  payload.set('name', name);
  payload.set('email', email);
  payload.set('organisation', organisation);
  payload.set('message', message);
  payload.set('subject', subject);
  if (service) payload.set('service', service);
  else payload.delete('service');

  submitButton.disabled = true;
  submitButton.textContent = 'Sending…';
  contactForm.setAttribute('aria-busy', 'true');
  status.textContent = 'Sending your enquiry…';
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      body: payload,
      headers: { Accept: 'application/json' },
      credentials: 'same-origin',
    });
    if (!response.ok || (await response.json()).ok !== true) throw new Error('Unconfirmed enquiry');
    contactForm.reset();
    updateEnquiry();
    status.textContent = 'Your enquiry was sent. Thank you for getting in touch.';
  } catch {
    showSubmitError('We couldn’t confirm that your enquiry was sent. Try again or email Kate directly. Your message is still here.');
  } finally {
    contactForm.removeAttribute('aria-busy');
    submitButton.disabled = false;
    submitButton.textContent = 'Start a Conversation';
  }
});
