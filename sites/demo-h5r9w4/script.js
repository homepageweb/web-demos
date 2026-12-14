document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileDrawer.hidden = isExpanded;
    });

    mobileDrawer.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileDrawer.hidden = true;
      });
    });
  }

  // 2. Concerns Checklist Counter
  const concernCheckboxes = document.querySelectorAll(".concern-checkbox");
  const concernStatus = document.getElementById("concernStatus");

  if (concernCheckboxes.length > 0 && concernStatus) {
    const updateConcernCount = () => {
      const checkedCount = Array.from(concernCheckboxes).filter((cb) => cb.checked).length;
      if (checkedCount === 0) {
        concernStatus.textContent = "気になる項目をタップしてチェックしてみてください";
      } else {
        concernStatus.textContent = `現在 ${checkedCount} 個当てはまっています（初回お試しコースで原因をチェックできます）`;
      }
    };
    concernCheckboxes.forEach((cb) => cb.addEventListener("change", updateConcernCount));
  }

  // 3. Pre-select Course from CTA Buttons
  const courseSelect = document.getElementById("course");
  document.querySelectorAll("[data-select-course]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetCourse = btn.getAttribute("data-select-course");
      if (courseSelect && targetCourse) {
        courseSelect.value = targetCourse;
      }
    });
  });

  // 4. Set minimum date to today on date input
  const dateInput = document.getElementById("preferredDate");
  if (dateInput) {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, "0");
    const dd = String(today.getDate()).padStart(2, "0");
    dateInput.min = `${yyyy}-${mm}-${dd}`;
  }

  // 5. Modal Helpers
  const modal = document.getElementById("demoModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalOkBtn = document.getElementById("modalOkBtn");

  const openModal = (titleText, bodyNode) => {
    if (!modal || !modalTitle || !modalBody) return;
    modalTitle.innerHTML = "";
    const demoTag = "（デモ表示）";
    if (titleText.includes(demoTag)) {
      const mainPart = titleText.replace(demoTag, "");
      modalTitle.appendChild(document.createTextNode(mainPart));
      const span = document.createElement("span");
      span.className = "nowrap";
      span.textContent = demoTag;
      modalTitle.appendChild(span);
    } else {
      modalTitle.textContent = titleText;
    }
    modalBody.innerHTML = "";
    modalBody.appendChild(bodyNode);
    modal.hidden = false;
    modalOkBtn?.focus();
  };

  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
  };

  modalCloseBtn?.addEventListener("click", closeModal);
  modalOkBtn?.addEventListener("click", closeModal);
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && !modal.hidden) {
      closeModal();
    }
  });

  // 6. Floating LINE CTA & Reserve Channel LINE Demo Modal
  const openLineDemoModal = () => {
    const wrapper = document.createElement("div");

    const p1 = document.createElement("p");
    p1.textContent = "実際の店舗サイトでは、ここから神納ひかり整骨院の公式LINEトーク画面へ直接遷移し、そのままご予約・ご相談いただけます。";
    wrapper.appendChild(p1);

    const p2 = document.createElement("p");
    p2.textContent = "このデモサイトでは、ページ下部の「Web予約フォーム」から送信動作をご確認いただけます。";
    wrapper.appendChild(p2);

    const jumpBtn = document.createElement("a");
    jumpBtn.href = "#contact";
    jumpBtn.className = "btn btn-accent btn-block";
    jumpBtn.style.marginTop = "12px";
    jumpBtn.textContent = "Web予約フォームへ移動する";
    jumpBtn.addEventListener("click", closeModal);
    wrapper.appendChild(jumpBtn);

    openModal("LINE予約・ご相談（デモ表示）", wrapper);
  };

  const lineTriggers = document.querySelectorAll("#lineCtaBtn, .js-line-demo-trigger");
  lineTriggers.forEach((btn) => {
    btn.addEventListener("click", openLineDemoModal);
  });

  // 7. Reservation Form Submission
  const form = document.getElementById("reservationForm");
  const formError = document.getElementById("formError");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (formError) {
        formError.hidden = true;
        formError.textContent = "";
      }

      const name = document.getElementById("name")?.value.trim() || "";
      const contactInfo = document.getElementById("contactInfo")?.value.trim() || "";
      const course = document.getElementById("course")?.value || "";
      const preferredDate = document.getElementById("preferredDate")?.value || "";
      const preferredTime = document.getElementById("preferredTime")?.value || "";
      const message = document.getElementById("message")?.value.trim() || "（記入なし）";

      if (!name || !contactInfo || !preferredDate) {
        if (formError) {
          formError.textContent = "お名前・ご連絡先・ご希望日をご入力ください。";
          formError.hidden = false;
        }
        return;
      }

      const wrapper = document.createElement("div");
      const intro = document.createElement("p");
      intro.textContent = "以下の内容で仮受付いたしました。実際の運用時は自動返信メールやLINE通知と連携できます。";
      wrapper.appendChild(intro);

      const list = document.createElement("ul");
      list.className = "modal-summary-list";

      const rows = [
        ["お名前", name],
        ["ご連絡先", contactInfo],
        ["ご希望コース", course],
        ["ご希望日時", `${preferredDate} ${preferredTime}`],
        ["ご相談内容", message],
      ];

      rows.forEach(([label, val]) => {
        const li = document.createElement("li");
        const strong = document.createElement("strong");
        strong.textContent = `${label}：`;
        li.appendChild(strong);
        li.appendChild(document.createTextNode(val));
        list.appendChild(li);
      });

      wrapper.appendChild(list);
      openModal("予約リクエストを受け付けました（デモ表示）", wrapper);
      form.reset();
    });
  }
});
