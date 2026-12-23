/* Home / Dashboard Page Logic */
(function () {
  function renderDashboard() {
    const state = window.SPQMStore.loadState();
    const mcqs = window.SPQM_MCQS || [];
    const attempts = state.attempts || [];

    const activeWeakIds = window.SPQMStore.getWeakQuestionIds("active");
    const allWrongIds = window.SPQMStore.getWeakQuestionIds("all_wrong");

    // Calculate stats
    const totalAttempts = attempts.length;
    const bestPct = totalAttempts
      ? Math.max(...attempts.map(a => a.scorePct || 0))
      : null;

    let totalAnswered = 0;
    let totalCorrect = 0;
    let masteredMcqs = 0;
    mcqs.forEach(q => {
      const s = state.mcqStats[String(q.id)];
      if (s && s.attempts > 0) {
        totalAnswered += s.attempts;
        totalCorrect += s.correct;
        if (s.lastResult === "correct" && (s.wrong === 0 || s.resolved)) {
          masteredMcqs += 1;
        }
      }
    });

    const writtenShortCount = (state.writtenMastered.short || []).length;
    const writtenEssayCount = (state.writtenMastered.essay || []).length;
    const totalWrittenItems = (window.SPQM_SHORT_ANSWERS || []).length +
      (window.SPQM_ESSAYS || []).reduce((acc, e) => acc + e.subquestions.length, 0);
    const masteredWrittenTotal = writtenShortCount + writtenEssayCount;

    document.getElementById("statAttempts").textContent = String(totalAttempts);
    document.getElementById("statBest").textContent = bestPct !== null ? `${bestPct}%` : "—";
    document.getElementById("statWeak").textContent = String(activeWeakIds.length);
    document.getElementById("statWeakSub").textContent =
      allWrongIds.length > activeWeakIds.length
        ? `${allWrongIds.length} câu từng sai`
        : "Tự động lưu khi làm sai";
    document.getElementById("statWritten").textContent = `${masteredWrittenTotal}/${totalWrittenItems}`;

    // Update Weak Action Card
    const weakDesc = document.getElementById("weakActionDesc");
    const weakCta = document.getElementById("weakActionCta");
    if (activeWeakIds.length > 0) {
      weakDesc.textContent = `Hiện có ${activeWeakIds.length} câu bạn hay trả lời sai chưa khắc phục. Ôn ngay để không mất điểm!`;
      weakCta.textContent = `Làm lại ${activeWeakIds.length} câu hay sai →`;
      document.getElementById("weakActionCard").href = "quiz.html?mode=weak";
    } else if (allWrongIds.length > 0) {
      weakDesc.textContent = `Tuyệt vời! Bạn đã khắc phục cả ${allWrongIds.length} câu từng sai. Xem lại lịch sử câu khó bất cứ lúc nào.`;
      weakCta.textContent = "Xem ngân hàng câu hay sai →";
      document.getElementById("weakActionCard").href = "mistakes.html";
    } else {
      weakDesc.textContent = "Mỗi khi trả lời sai trong bài thi, hệ thống sẽ tự động gom câu đó vào đây để bạn luyện riêng.";
      weakCta.textContent = "Mở ngân hàng câu hay sai →";
      document.getElementById("weakActionCard").href = "mistakes.html";
    }

    // Topic Mastery Breakdown
    const topicEl = document.getElementById("topicBreakdown");
    const topics = window.SPQM_TOPICS || [];
    topicEl.innerHTML = topics.map(t => {
      const qs = mcqs.filter(q => q.topicId === t.id);
      let att = 0, cor = 0, weak = 0;
      qs.forEach(q => {
        const s = state.mcqStats[String(q.id)];
        if (s && s.attempts > 0) {
          att += s.attempts;
          cor += s.correct;
          if (s.wrong > 0 && !s.resolved) weak += 1;
        }
      });
      const pct = att > 0 ? Math.round((cor / att) * 100) : 0;
      const barCls = att === 0 ? "" : pct >= 80 ? "good" : pct >= 50 ? "warn" : "bad";
      const metaText = att === 0
        ? `Chưa làm (${qs.length} câu)`
        : `${pct}% đúng${weak > 0 ? ` · ${weak} câu cần ôn` : ""}`;
      return `
        <div class="topic-row">
          <div class="topic-row-name">
            <a href="study.html?topic=${encodeURIComponent(t.id)}" style="color:inherit;">
              ${window.SPQMUI.escapeHtml(t.name)}
            </a>
          </div>
          <div class="topic-actions">
            <span class="topic-row-meta">${metaText}</span>
            <a href="study.html?topic=${encodeURIComponent(t.id)}&autostart=1" class="topic-chip-link">Học</a>
            <a href="quiz.html?topic=${encodeURIComponent(t.id)}" class="topic-chip-link">Thi</a>
          </div>
          <div class="topic-row-bar">
            <div class="progress-track">
              <div class="progress-fill ${barCls}" style="width:${att > 0 ? Math.max(pct, 4) : 0}%"></div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    // Recent Exam History
    const histEl = document.getElementById("historyList");
    if (attempts.length === 0) {
      histEl.innerHTML = `
        <div class="empty-state" style="padding:20px 10px;">
          <p style="margin:0;">Chưa có lượt làm bài nào. Hãy bấm <strong>Thi trắc nghiệm</strong> để bắt đầu lượt đầu tiên!</p>
        </div>
      `;
    } else {
      histEl.innerHTML = attempts.slice(0, 10).map(a => {
        const cls = a.scorePct >= 80 ? "badge-success" : a.scorePct >= 50 ? "badge-warning" : "badge-danger";
        const modeLabel = a.mode === "exam"
          ? "Kiểm tra"
          : a.mode === "study"
            ? "Chế độ Học"
            : a.mode === "weak"
              ? "Ôn câu hay sai"
              : "Luyện tập";
        const scoreTen = a.total ? ((a.correct / a.total) * 10).toFixed(1) : "0.0";
        return `
          <div class="history-item">
            <div>
              <div style="font-weight:700;font-size:0.93rem;">
                ${window.SPQMUI.escapeHtml(modeLabel)} · ${window.SPQMUI.escapeHtml(a.topicLabel || "Tất cả bài giảng")}
              </div>
              <div style="font-size:0.79rem;color:var(--text-muted);">
                ${window.SPQMUI.formatDate(a.date)} · Thời gian: ${window.SPQMUI.formatDuration(a.durationSec)}
                ${a.wrongIds && a.wrongIds.length ? ` · Sai ${a.wrongIds.length} câu` : " · Không sai câu nào"}
              </div>
            </div>
            <div style="display:flex;align-items:center;gap:8px;">
              <span class="badge ${cls}">${scoreTen}/10 · ${a.correct}/${a.total} (${a.scorePct}%)</span>
            </div>
          </div>
        `;
      }).join("");
    }

    window.SPQMUI.updateMistakeBadges();
  }

  function setupDataControls() {
    const exportBtn = document.getElementById("exportDataBtn");
    const importBtn = document.getElementById("importDataBtn");
    const importInput = document.getElementById("importFileInput");
    const resetBtn = document.getElementById("resetDataBtn");

    exportBtn.addEventListener("click", () => {
      const json = window.SPQMStore.exportData();
      const blob = new Blob([json], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `spqm-review-progress-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
      window.SPQMUI.showToast("Đã xuất tệp sao lưu tiến độ học!");
    });

    importBtn.addEventListener("click", () => importInput.click());

    importInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.SPQMStore.importData(reader.result);
          renderDashboard();
          window.SPQMUI.showToast("Đã khôi phục tiến độ học thành công!");
        } catch (err) {
          alert("Không thể nhập dữ liệu: " + err.message);
        }
      };
      reader.readAsText(file);
      importInput.value = "";
    });

    resetBtn.addEventListener("click", () => {
      if (confirm("Bạn có chắc muốn xóa toàn bộ lịch sử làm bài và danh sách câu hay sai không?")) {
        window.SPQMStore.resetProgress();
        renderDashboard();
        window.SPQMUI.showToast("Đã đặt lại toàn bộ dữ liệu ôn tập.");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.SPQMUI.initShell("home");
    renderDashboard();
    setupDataControls();
  });
})();
