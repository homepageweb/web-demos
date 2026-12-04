document.addEventListener('DOMContentLoaded', () => {
  // Mobile drawer toggle
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  function setDrawerState(isOpen) {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
    mobileDrawer.classList.toggle('is-open', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerState(!isOpen);
    });

    drawerLinks.forEach((link) => {
      link.addEventListener('click', () => setDrawerState(false));
    });
  }

  // Concierge inquiry demo form & modal (XSS-safe DOM rendering)
  const inquiryForm = document.getElementById('inquiryForm');
  const formError = document.getElementById('formError');
  const demoModal = document.getElementById('demoModal');
  const modalSummary = document.getElementById('modalSummary');
  const modalClose = document.getElementById('modalClose');
  const modalConfirmBtn = document.getElementById('modalConfirmBtn');

  function openModal() {
    if (!demoModal) return;
    demoModal.classList.add('is-open');
    demoModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!demoModal) return;
    demoModal.classList.remove('is-open');
    demoModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function appendSummaryRow(container, labelText, valueText) {
    const row = document.createElement('div');
    row.className = 'modal-summary-row';

    const label = document.createElement('span');
    label.className = 'modal-summary-label';
    label.textContent = labelText;

    const value = document.createElement('span');
    value.className = 'modal-summary-value';
    value.textContent = valueText || '（未入力）';

    row.appendChild(label);
    row.appendChild(value);
    container.appendChild(row);
  }

  if (inquiryForm && modalSummary) {
    inquiryForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (formError) formError.textContent = '';

      const name = document.getElementById('guestName').value.trim();
      const contact = document.getElementById('guestContact').value.trim();
      const topic = document.getElementById('guestTopic').value;
      const message = document.getElementById('guestMessage').value.trim();

      if (!name || !contact) {
        if (formError) {
          formError.textContent = 'お名前とご連絡先は必須項目です。';
        }
        return;
      }

      while (modalSummary.firstChild) {
        modalSummary.removeChild(modalSummary.firstChild);
      }

      appendSummaryRow(modalSummary, 'お名前', name);
      appendSummaryRow(modalSummary, 'ご連絡先', contact);
      appendSummaryRow(modalSummary, 'お問い合わせ種別', topic);
      appendSummaryRow(modalSummary, 'ご相談内容', message);

      openModal();
    });
  }

  if (modalClose) modalClose.addEventListener('click', closeModal);
  if (modalConfirmBtn) modalConfirmBtn.addEventListener('click', closeModal);
  if (demoModal) {
    demoModal.addEventListener('click', (event) => {
      if (event.target === demoModal) {
        closeModal();
      }
    });
  }
});
