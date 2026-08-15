import { LEGAL_DOCUMENT_VERSION } from '../shared/legal.js';

const phonePattern = /[0-9]/g;

function setFieldError(form, fieldName, message = '') {
  const field = form.querySelector(`[data-field="${fieldName}"]`);
  if (!field) return;
  field.classList.toggle('is-invalid', Boolean(message));
  const error = field.querySelector('.field-error');
  if (error) error.textContent = message;
}

function validateForm(form) {
  const data = new FormData(form);
  const name = String(data.get('name') || '').trim();
  const phone = String(data.get('phone') || '').trim();
  const question = String(data.get('question') || '').trim();
  const consent = data.get('consent') === 'on';
  const errors = {};

  if (name.length < 2) errors.name = 'Укажите имя.';
  else if (name.length > 80) errors.name = 'Имя слишком длинное.';

  const phoneDigits = phone.match(phonePattern)?.join('') || '';
  if (phoneDigits.length < 10) errors.phone = 'Укажите номер телефона.';
  else if (phoneDigits.length > 15) errors.phone = 'Проверьте номер телефона.';

  if (question.length > 1000) errors.question = 'Вопрос слишком длинный.';
  if (!consent) errors.consent = 'Необходимо дать согласие на обработку данных.';

  ['name', 'phone', 'question'].forEach((fieldName) => setFieldError(form, fieldName, errors[fieldName] || ''));
  const consentBlock = form.querySelector('[data-consent]');
  if (consentBlock) consentBlock.classList.toggle('is-invalid', Boolean(errors.consent));

  return { valid: Object.keys(errors).length === 0, data, errors };
}

function setStatus(form, message, type = '') {
  const status = form.querySelector('[data-form-status]');
  if (!status) return;
  status.className = `form-status is-visible${type ? ` form-status--${type}` : ''}`;
  status.textContent = message;
}

function setSubmitState(form, isLoading) {
  const button = form.querySelector('.form-submit');
  if (!button) return;
  button.disabled = isLoading || form.querySelector('input[name="consent"]')?.checked !== true;
  button.setAttribute('aria-busy', String(isLoading));
  button.firstChild.textContent = isLoading ? 'Отправляем заявку… ' : 'Отправить заявку ';
}

function enableNewRequest(form) {
  const status = form.querySelector('[data-form-status]');
  if (!status) return;
  const resetButton = document.createElement('button');
  resetButton.type = 'button';
  resetButton.className = 'form-reset';
  resetButton.textContent = 'Новая заявка';
  status.append(' ', resetButton);
  resetButton.addEventListener('click', () => {
    form.reset();
    form.querySelectorAll('.field').forEach((field) => field.classList.remove('is-invalid'));
    form.querySelectorAll('.field-error').forEach((error) => { error.textContent = ''; });
    form.querySelector('[data-consent]')?.classList.remove('is-invalid');
    status.className = 'form-status';
    status.textContent = '';
    setSubmitState(form, false);
  });
}

async function submitLead(form) {
  const result = validateForm(form);
  if (!result.valid) {
    setStatus(form, 'Проверьте поля формы и установите согласие.', 'error');
    form.querySelector('.is-invalid input, .is-invalid textarea')?.focus();
    return;
  }

  const button = form.querySelector('.form-submit');
  const payload = {
    name: String(result.data.get('name') || '').trim(),
    phone: String(result.data.get('phone') || '').trim(),
    question: String(result.data.get('question') || '').trim(),
    consent: true,
    consentVersion: LEGAL_DOCUMENT_VERSION,
    company: String(result.data.get('company') || '').trim(),
  };

  setStatus(form, 'Передаём заявку оператору…');
  setSubmitState(form, true);

  try {
    const response = await fetch('/api/lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok || body.ok !== true) throw new Error(body.message || 'Не удалось отправить заявку.');

    setStatus(form, 'Заявка отправлена. Мы свяжемся с вами в удобном формате.', 'success');
    if (button) button.textContent = 'Заявка отправлена';
    form.querySelectorAll('input, textarea').forEach((control) => { control.disabled = true; });
    enableNewRequest(form);
  } catch (error) {
    setStatus(form, error.message || 'Не удалось отправить заявку. Попробуйте ещё раз.', 'error');
    setSubmitState(form, false);
  }
}

export function initLeadForms() {
  document.querySelectorAll('.lead-form').forEach((form) => {
    const consent = form.querySelector('input[name="consent"]');
    const submit = form.querySelector('.form-submit');
    consent?.addEventListener('change', () => {
      form.querySelector('[data-consent]')?.classList.remove('is-invalid');
      setSubmitState(form, false);
    });

    form.querySelectorAll('input, textarea').forEach((control) => {
      control.addEventListener('input', () => {
        const fieldName = control.name;
        if (fieldName && fieldName !== 'consent' && fieldName !== 'company') setFieldError(form, fieldName, '');
      });
    });

    submit?.addEventListener('click', (event) => {
      if (submit.disabled && !consent?.checked) {
        event.preventDefault();
        const consentBlock = form.querySelector('[data-consent]');
        consentBlock?.classList.add('is-invalid');
        setStatus(form, 'Чтобы отправить заявку, установите согласие.', 'error');
      }
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitLead(form);
    });
  });
}
