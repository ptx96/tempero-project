const form = document.querySelector<HTMLFormElement>('[data-contact-form]');

if (form) {
  const success = form.querySelector<HTMLElement>('[data-form-success]')!;
  const error = form.querySelector<HTMLElement>('[data-form-error]')!;
  const button = form.querySelector<HTMLButtonElement>('button[type="submit"]')!;
  const idleLabel = button.textContent!.trim();

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (button.disabled) return;
    success.hidden = true;
    error.hidden = true;
    if (form.dataset.unavailable) {
      error.hidden = false;
      return;
    }

    button.disabled = true;
    button.textContent = form.dataset.sendingLabel ?? idleLabel;

    try {
      const body = new URLSearchParams();
      new FormData(form).forEach((value, name) => body.append(name, String(value)));
      const response = await fetch('/', { method: 'POST', body });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      success.hidden = false;
    } catch {
      error.hidden = false;
    } finally {
      button.disabled = false;
      button.textContent = idleLabel;
    }
  });
}
