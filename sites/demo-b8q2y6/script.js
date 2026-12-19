'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');

  const courseSelect = document.getElementById('courseSelect');
  const courseTriggers = document.querySelectorAll('.select-course-trigger');

  const reservationForm = document.getElementById('reservationForm');
  const formError = document.getElementById('formError');
  const reserveDateInput = document.getElementById('reserveDate');

  const demoModal = document.getElementById('demoModal');
  const modalEyebrow = document.getElementById('modalEyebrow');
  const modalTitle = document.getElementById('modalTitle');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalConfirmBtn = document.getElementById('modalConfirmBtn');

  // 予約日の最小値を本日以降に設定
  if (reserveDateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    reserveDateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // ハンバーガーメニュー開閉
  const setDrawerState = (open) => {
    if (!menuToggle || !mobileDrawer) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'メニューを閉じる' : 'メニューを開く');
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
  };

  if (menuToggle) {
    menuToggle.addEventListener('click', () => {
      const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setDrawerState(!isExpanded);
    });
  }

  drawerLinks.forEach((link) => {
    link.addEventListener('click', () => setDrawerState(false));
  });

  // メニューカードのボタンから予約フォームのコースを自動選択
  courseTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const targetCourse = trigger.getAttribute('data-course');
      if (courseSelect && targetCourse) {
        courseSelect.value = targetCourse;
      }
    });
  });

  // モーダル制御（XSS対策のためテキストノード・textContentのみ使用）
  const openModal = ({ eyebrow, titleNodes, messageText, summaryItems = [] }) => {
    if (!demoModal || !modalTitle || !modalBody) return;

    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = '';
    titleNodes.forEach((node) => modalTitle.appendChild(node));

    modalBody.textContent = '';
    const leadP = document.createElement('p');
    leadP.style.margin = '0';
    leadP.textContent = messageText;
    modalBody.appendChild(leadP);

    if (summaryItems.length > 0) {
      const listEl = document.createElement('div');
      listEl.className = 'modal-summary-list';

      summaryItems.forEach(({ label, value }) => {
        const item = document.createElement('div');
        item.className = 'modal-summary-item';

        const labelEl = document.createElement('span');
        labelEl.className = 'modal-summary-label';
        labelEl.textContent = label;

        const valueEl = document.createElement('span');
        valueEl.className = 'modal-summary-value';
        valueEl.textContent = value;

        item.appendChild(labelEl);
        item.appendChild(valueEl);
        listEl.appendChild(item);
      });

      modalBody.appendChild(listEl);
    }

    demoModal.classList.add('is-open');
    demoModal.setAttribute('aria-hidden', 'false');
    modalConfirmBtn?.focus();
  };

  const closeModal = () => {
    if (!demoModal) return;
    demoModal.classList.remove('is-open');
    demoModal.setAttribute('aria-hidden', 'true');
  };

  modalCloseBtn?.addEventListener('click', closeModal);
  modalConfirmBtn?.addEventListener('click', closeModal);
  demoModal?.addEventListener('click', (event) => {
    if (event.target === demoModal) {
      closeModal();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && demoModal?.classList.contains('is-open')) {
      closeModal();
    }
  });

  // 予約フォーム送信（外部送信せずデモモーダルで入力サマリーを表示）
  if (reservationForm) {
    reservationForm.addEventListener('submit', (event) => {
      event.preventDefault();
      if (formError) formError.textContent = '';

      const guestName = document.getElementById('guestName')?.value.trim() || '';
      const guestTel = document.getElementById('guestTel')?.value.trim() || '';
      const course = courseSelect?.value || '';
      const reserveDate = reserveDateInput?.value || '';
      const reserveTime = document.getElementById('reserveTime')?.value || '';
      const guestNote = document.getElementById('guestNote')?.value.trim() || '';

      if (!guestName || !guestTel || !course || !reserveDate || !reserveTime) {
        if (formError) {
          formError.textContent = '必須項目（お名前・お電話番号・コース・ご希望日・時間帯）をすべてご入力ください。';
        }
        return;
      }

      const demoSpan = document.createElement('span');
      demoSpan.className = 'nowrap';
      demoSpan.textContent = '（デモ表示）';

      const summary = [
        { label: 'お名前', value: guestName },
        { label: 'お電話番号', value: guestTel },
        { label: 'ご希望コース', value: course },
        { label: 'ご希望日時', value: `${reserveDate} ${reserveTime}` }
      ];
      if (guestNote) {
        summary.push({ label: 'ご要望', value: guestNote });
      }

      openModal({
        eyebrow: 'RESERVATION DEMO',
        titleNodes: [
          document.createTextNode('予約リクエストを受け付けました'),
          demoSpan
        ],
        messageText: 'こちらは営業用デザインサンプルのため、実際の予約送信は行われません。以下の内容で受け付けイメージを確認いただけます。',
        summaryItems: summary
      });

      reservationForm.reset();
    });
  }
});
