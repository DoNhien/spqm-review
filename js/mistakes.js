/* Mistake Bank / Weak Questions Tracker Page */
(function () {
  let currentTab = "active"; // 'active' | 'all_wrong' | 'starred'
  let revealAll = false;

  function getFilteredItems() {
    const state = window.SPQMStore.loadState();
    const mcqs = window.SPQM_MCQS || [];

    const items = mcqs.map(q => {
      const s = state.mcqStats[String(q.id)] || {
        attempts: 0, correct: 0, wrong: 0, streak: 0, starred: false, resolved: false, lastWrongAt: null
      };
      return { q, s };
    }).filter(({ s }) => {
      if (currentTab === "active") return s.wrong > 0 && !s.resolved;
      if (currentTab === "all_wrong") return s.wrong > 0;
      if (currentTab === "starred") return !!s.starred;
      return false;
    });

    // Rank by highest wrong count, then highest error rate, then most recent mistake
    items.sort((a, b) => {
      if (b.s.wrong !== a.s.wrong) return b.s.wrong - a.s.wrong;
      const ra = a.s.attempts ? a.s.wrong / a.s.attempts : 0;
      const rb = b.s.attempts ? b.s.wrong / b.s.attempts : 0;
      if (rb !== ra) return rb - ra;
      return (b.s.lastWrongAt || 0) - (a.s.lastWrongAt || 0);
    });

    return items;
  }

  function render() {
    const activeIds = window.SPQMStore.getWeakQuestionIds("active");
    const allWrongIds = window.SPQMStore.getWeakQuestionIds("all_wrong");
    const starredIds = window.SPQMStore.getWeakQuestionIds("starred");

    document.getElementById("tabActiveCount").textContent = String(activeIds.length);
    document.getElementById("tabAllCount").textContent = String(allWrongIds.length);
    document.getElementById("tabStarredCount").textContent = String(starredIds.length);

    const items = getFilteredItems();
    const drillBtn = document.getElementById("startDrillBtn");
    if (items.length > 0) {
      drillBtn.disabled = false;
      drillBtn.textContent = `🎯 Làm bài luyện ${items.length} câu này`;
    } else {
      drillBtn.disabled = true;
      drillBtn.textContent = "🎯 Làm bài luyện tập";
    }

    const listEl = document.getElementById("mistakeList");
    if (!items.length) {
      const msg = currentTab === "active"
        ? "Tuyệt vời! Hiện không còn câu nào đang bị sai chưa khắc phục."
        : currentTab === "starred"
          ? "Bạn chưa đánh dấu ⭐ câu hỏi khó nào."
          : "Chưa có câu hỏi nào bị trả lời sai. Khi bạn làm bài trắc nghiệm, các câu sai sẽ tự động được lưu tại đây.";
      listEl.innerHTML = `
        <div class="card empty-state">
          <div class="empty-state-icon">${currentTab === "active" ? "🎉" : "📌"}</div>
          <p style="margin:0 0 14px;">${msg}</p>
          <a href="quiz.html" class="btn btn-primary">Làm bài trắc nghiệm ngay</a>
        </div>
      `;
      window.SPQMUI.updateMistakeBadges();
      return;
    }

    listEl.innerHTML = items.map(({ q, s }) => {
      const topic = window.SPQMUI.getTopicById(q.topicId);
      const errRate = s.attempts ? Math.round((s.wrong / s.attempts) * 100) : 0;
      const correctOpt = q.options.find(o => o.key === q.answer);
      const itemCls = s.wrong === 0 && s.starred
        ? "mistake-item starred-only"
        : s.resolved
          ? "mistake-item resolved"
          : "mistake-item";

      return `
        <article class="${itemCls}" data-qid="${q.id}">
          <div class="question-meta">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="badge badge-primary">Câu #${q.id}</span>
              <span class="badge badge-muted">${window.SPQMUI.escapeHtml(topic.short)}</span>
              ${s.wrong > 0 ? `<span class="badge badge-danger">Sai ${s.wrong}/${s.attempts} lần (${errRate}%)</span>` : ""}
              ${s.resolved ? `<span class="badge badge-success">✓ Đã khắc phục (chuỗi đúng: ${s.streak})</span>` : ""}
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;">
              <button type="button" class="flag-btn ${s.starred ? "active" : ""}" data-toggle-star="${q.id}">
                ${s.starred ? "⭐ Khó" : "☆ Lưu khó"}
              </button>
              ${s.wrong > 0 ? `
                <button type="button" class="flag-btn" data-toggle-resolve="${q.id}" data-resolved="${s.resolved ? "1" : "0"}">
                  ${s.resolved ? "↩ Ôn lại" : "✓ Đã nắm vững"}
                </button>
              ` : ""}
            </div>
          </div>

          <h3 class="question-text" style="font-size:1rem;margin-bottom:10px;">
            ${window.SPQMUI.escapeHtml(q.question)}
          </h3>

          <div style="display:grid;gap:6px;margin-bottom:10px;font-size:0.9rem;">
            ${q.options.map(o => `
              <div style="padding:6px 10px;border-radius:8px;background:var(--surface-alt);">
                <strong>${o.key}.</strong> ${window.SPQMUI.escapeHtml(o.text)}
              </div>
            `).join("")}
          </div>

          <button type="button" class="btn btn-secondary btn-sm" data-toggle-ans="${q.id}">
            ${revealAll ? "Ẩn đáp án & giải thích" : "👁 Hiện đáp án & giải thích"}
          </button>

          <div class="mistake-answer-panel ${revealAll ? "" : "hidden"}" id="ansPanel_${q.id}">
            <div style="font-weight:800;color:var(--success);margin-bottom:6px;">
              ✓ Đáp án đúng: ${q.answer}. ${window.SPQMUI.escapeHtml(correctOpt ? correctOpt.text : "")}
            </div>
            <div style="font-size:0.9rem;">${window.SPQMUI.escapeHtml(q.explanation)}</div>
            <div style="margin-top:6px;font-size:0.86rem;color:var(--text-muted);">
              <strong>Tiếng Việt:</strong> ${window.SPQMUI.escapeHtml(q.explanationVi)}
            </div>
            <div class="source-tag">📚 Nguồn slide: ${window.SPQMUI.escapeHtml(q.source)}</div>
            ${q.externalNote ? `<div class="external-note">ℹ️ ${window.SPQMUI.escapeHtml(q.externalNote)}</div>` : ""}
          </div>
        </article>
      `;
    }).join("");

    // Bind events
    listEl.querySelectorAll("[data-toggle-ans]").forEach(btn => {
      btn.addEventListener("click", () => {
        const panel = document.getElementById("ansPanel_" + btn.dataset.toggleAns);
        const hidden = panel.classList.toggle("hidden");
        btn.textContent = hidden ? "👁 Hiện đáp án & giải thích" : "Ẩn đáp án & giải thích";
      });
    });

    listEl.querySelectorAll("[data-toggle-star]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = parseInt(btn.dataset.toggleStar, 10);
        const starred = window.SPQMStore.toggleStar(qid);
        window.SPQMUI.showToast(starred ? "Đã lưu vào câu khó ⭐" : "Đã bỏ đánh dấu câu khó");
        render();
      });
    });

    listEl.querySelectorAll("[data-toggle-resolve]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = parseInt(btn.dataset.toggleResolve, 10);
        const currentlyResolved = btn.dataset.resolved === "1";
        window.SPQMStore.setResolved(qid, !currentlyResolved);
        window.SPQMUI.showToast(!currentlyResolved ? "Đã đánh dấu nắm vững ✓" : "Đã đưa lại vào danh sách cần ôn");
        render();
      });
    });

    window.SPQMUI.updateMistakeBadges();
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.SPQMUI.initShell("mistakes");

    document.querySelectorAll("[data-tab]").forEach(btn => {
      btn.addEventListener("click", () => {
        currentTab = btn.dataset.tab;
        document.querySelectorAll("[data-tab]").forEach(b => b.classList.toggle("active", b === btn));
        render();
      });
    });

    document.getElementById("startDrillBtn").addEventListener("click", () => {
      const ids = getFilteredItems().map(x => x.q.id);
      if (!ids.length) return;
      window.location.href = `quiz.html?mode=weak&ids=${ids.join(",")}`;
    });

    document.getElementById("toggleRevealAllBtn").addEventListener("click", (e) => {
      revealAll = !revealAll;
      e.currentTarget.textContent = revealAll ? "🙈 Ẩn tất cả đáp án" : "👁 Hiện tất cả đáp án";
      render();
    });

    render();
  });
})();
