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

  const lineCtaBtn = document.getElementById('lineCtaBtn');
  const telCtaBtn = document.getElementById('telCtaBtn');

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

  // 「（デモ表示）」を不自然に改行させないためのヘルパー
  const createTitleWithDemoTag = (mainText) => {
    const textNode = document.createTextNode(`${mainText} `);
    const span = document.createElement('span');
    span.className = 'nowrap';
    span.textContent = '（デモ表示）';
    return [textNode, span];
  };

  // LINE予約ボタン（デモ）
  lineCtaBtn?.addEventListener('click', () => {
    openModal({
      eyebrow: 'LINE RESERVATION',
      titleNodes: createTitleWithDemoTag('LINE公式アカウント連携'),
      messageText: '本番公開時は、こちらから貴店の公式LINE友だち追加・自動予約画面へスムーズに遷移します。'
    });
  });

  // 電話ボタン（デモ）
  telCtaBtn?.addEventListener('click', () => {
    openModal({
      eyebrow: 'TELEPHONE',
      titleNodes: createTitleWithDemoTag('お電話でのご予約・お問い合わせ'),
      messageText: '本番公開時は、スマートフォンの発信画面（tel:0438-00-0000）が直接立ち上がります。施術中はお電話に出られない場合があるため、LINEまたはWeb予約も併せてご案内できます。'
    });
  });

  // Web予約フォーム送信（外部送信なし・バリデーション＋モーダル表示）
  reservationForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!formError) return;
    formError.textContent = '';

    const guestName = document.getElementById('guestName')?.value.trim() || '';
    const guestTel = document.getElementById('guestTel')?.value.trim() || '';
    const guestEmail = document.getElementById('guestEmail')?.value.trim() || '';
    const course = courseSelect?.value || '';
    const reserveDate = reserveDateInput?.value || '';
    const reserveTime = document.getElementById('reserveTime')?.value || '';
    const guestNote = document.getElementById('guestNote')?.value.trim() || '';

    if (!guestName) {
      formError.textContent = 'お名前をご入力ください。';
      return;
    }
    if (!guestTel) {
      formError.textContent = 'お電話番号をご入力ください。';
      return;
    }
    if (!reserveDate || !reserveTime) {
      formError.textContent = 'ご希望日とご希望時間帯をご選択ください。';
      return;
    }

    openModal({
      eyebrow: 'RESERVATION ACCEPTED',
      titleNodes: createTitleWithDemoTag('予約リクエストを受け付けました'),
      messageText: '以下の内容で承りました（※こちらはデモ動作のため実際の送信は行われません）。',
      summaryItems: [
        { label: 'お名前', value: guestName },
        { label: 'お電話番号', value: guestTel },
        { label: 'メールアドレス', value: guestEmail || '未入力' },
        { label: 'ご希望コース', value: course },
        { label: 'ご希望日時', value: `${reserveDate} ${reserveTime}` },
        { label: 'お悩み・ご要望', value: guestNote || '特になし' }
      ]
    });

    reservationForm.reset();
  });
});
