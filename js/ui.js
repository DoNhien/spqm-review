/* Shared UI helpers: navigation, dark mode, badges, toasts, formatting */
(function () {
  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme === "dark" ? "dark" : "light");
    const btn = document.getElementById("themeToggleBtn");
    if (btn) {
      btn.setAttribute("aria-label", theme === "dark" ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối");
      btn.innerHTML = theme === "dark"
        ? '<span aria-hidden="true">☀️</span><span class="hide-sm"> Sáng</span>'
        : '<span aria-hidden="true">🌙</span><span class="hide-sm"> Tối</span>';
    }
  }

  function initTheme() {
    const state = window.SPQMStore.loadState();
    applyTheme(state.theme || "light");
  }

  function toggleTheme() {
    const state = window.SPQMStore.loadState();
    const next = state.theme === "dark" ? "light" : "dark";
    window.SPQMStore.setTheme(next);
    applyTheme(next);
  }

  function updateMistakeBadges() {
    const activeWeak = window.SPQMStore.getWeakQuestionIds("active").length;
    document.querySelectorAll("[data-mistake-badge]").forEach((el) => {
      if (activeWeak > 0) {
        el.textContent = activeWeak > 99 ? "99+" : String(activeWeak);
        el.classList.remove("hidden");
      } else {
        el.textContent = "";
        el.classList.add("hidden");
      }
    });
  }

  function initShell(activePage) {
    initTheme();
    const header = document.getElementById("appHeader");
    const bottomNav = document.getElementById("appBottomNav");

    const navItems = [
      { id: "home", href: "index.html", icon: "🏠", label: "Tổng quan" },
      { id: "study", href: "study.html", icon: "🎓", label: "Học" },
      { id: "quiz", href: "quiz.html", icon: "📝", label: "Kiểm tra" },
      { id: "mistakes", href: "mistakes.html", icon: "🎯", label: "Hay sai", badge: true },
      { id: "written", href: "written.html", icon: "📖", label: "Tự luận" }
    ];

    if (header) {
      header.innerHTML = `
        <div class="header-inner">
          <a href="index.html" class="brand">
            <span class="brand-mark">SP</span>
            <span class="brand-text">
              <strong>SPQM Review</strong>
              <small>Ôn tập Kiểm tra</small>
            </span>
          </a>
          <nav class="desktop-nav" aria-label="Điều hướng chính">
            ${navItems.map(item => `
              <a href="${item.href}" class="nav-link ${activePage === item.id ? "active" : ""}">
                <span>${item.label}</span>
                ${item.badge ? '<span class="nav-badge hidden" data-mistake-badge></span>' : ''}
              </a>
            `).join("")}
          </nav>
          <button type="button" id="themeToggleBtn" class="icon-btn" title="Đổi giao diện Sáng/Tối"></button>
        </div>
      `;
    }

    if (bottomNav) {
      bottomNav.innerHTML = navItems.map(item => `
        <a href="${item.href}" class="bottom-nav-item ${activePage === item.id ? "active" : ""}">
          <span class="bn-icon-wrap">
            <span class="bn-icon" aria-hidden="true">${item.icon}</span>
            ${item.badge ? '<span class="bn-badge hidden" data-mistake-badge></span>' : ''}
          </span>
          <span class="bn-label">${item.label}</span>
        </a>
      `).join("");
    }

    const themeBtn = document.getElementById("themeToggleBtn");
    if (themeBtn) {
      themeBtn.addEventListener("click", toggleTheme);
      applyTheme(window.SPQMStore.loadState().theme || "light");
    }

    updateMistakeBadges();
  }

  function showToast(message) {
    let container = document.getElementById("toastContainer");
    if (!container) {
      container = document.createElement("div");
      container.id = "toastContainer";
      container.className = "toast-container";
      document.body.appendChild(container);
    }
    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("show"));
    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 260);
    }, 2400);
  }

  function getTopicById(id) {
    return (window.SPQM_TOPICS || []).find(t => t.id === id) || { id, short: id, name: id, lectureRef: "" };
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDuration(sec) {
    const s = Math.max(0, Math.floor(sec || 0));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`;
  }

  function formatDate(ts) {
    if (!ts) return "—";
    try {
      return new Intl.DateTimeFormat("vi-VN", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(ts));
    } catch (e) {
      return new Date(ts).toLocaleString();
    }
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  window.SPQMUI = {
    initShell,
    updateMistakeBadges,
    showToast,
    getTopicById,
    escapeHtml,
    formatDuration,
    formatDate,
    shuffleArray
  };
})();
