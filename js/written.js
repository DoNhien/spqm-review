/* Dedicated Short-Answer (19) & Essay (8 scenarios / 32 subquestions) Study Page */
(function () {
  let activePart = "all"; // 'all' | 'short' | 'essay'
  let topicFilter = "ALL";
  let searchQuery = "";
  let hideAnswers = false;
  let showVi = true;
  const revealedKeys = new Set();

  function populateTopics() {
    const select = document.getElementById("writtenTopicFilter");
    let html = `<option value="ALL">Tất cả bài giảng / chủ đề</option>`;
    (window.SPQM_TOPICS || []).forEach(t => {
      html += `<option value="${t.id}">${window.SPQMUI.escapeHtml(t.name)}</option>`;
    });
    select.innerHTML = html;
  }

  function updateProgress() {
    const state = window.SPQMStore.loadState();
    const shortTotal = (window.SPQM_SHORT_ANSWERS || []).length;
    const essayTotal = (window.SPQM_ESSAYS || []).reduce((acc, e) => acc + e.subquestions.length, 0);
    const total = shortTotal + essayTotal;
    const done = (state.writtenMastered.short || []).length + (state.writtenMastered.essay || []).length;
    const pct = total ? Math.round((done / total) * 100) : 0;

    document.getElementById("writtenProgressText").textContent = `Đã thuộc: ${done}/${total} ý (${pct}%)`;
    document.getElementById("writtenProgressFill").style.width = `${pct}%`;
  }

  function matchesSearch(text) {
    if (!searchQuery) return true;
    return text.toLowerCase().includes(searchQuery.toLowerCase());
  }

  function render() {
    const state = window.SPQMStore.loadState();
    const masteredShort = new Set(state.writtenMastered.short || []);
    const masteredEssay = new Set(state.writtenMastered.essay || []);
    const shortList = window.SPQM_SHORT_ANSWERS || [];
    const essayList = window.SPQM_ESSAYS || [];

    const container = document.getElementById("writtenContent");
    let html = "";
    let shownCount = 0;

    // Part II: Short-Answer Questions
    if (activePart === "all" || activePart === "short") {
      const filteredShort = shortList.filter(item => {
        if (topicFilter !== "ALL" && item.topicId !== topicFilter) return false;
        const blob = `${item.question} ${item.answer} ${item.keyPointsVi} ${item.source}`;
        return matchesSearch(blob);
      });

      if (filteredShort.length) {
        shownCount += filteredShort.length;
        html += `
          <section id="partShort" style="margin-bottom:24px;">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <h2 style="margin:0;font-size:1.22rem;">✍️ Part II. Short-answer questions (${filteredShort.length} câu)</h2>
              <span class="badge badge-primary">Đáp án hiển thị trực tiếp bên dưới từng câu</span>
            </div>
        `;

        filteredShort.forEach(item => {
          const topic = window.SPQMUI.getTopicById(item.topicId);
          const isMastered = masteredShort.has(item.id);
          const revKey = `short-${item.id}`;
          const isBlurred = hideAnswers && !revealedKeys.has(revKey);

          html += `
            <article class="qa-card ${isMastered ? "mastered" : ""}">
              <div class="qa-header">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                  <span class="badge badge-primary">Câu ${item.id}</span>
                  <span class="badge badge-muted">${window.SPQMUI.escapeHtml(topic.name)}</span>
                </div>
                <button type="button" class="master-btn ${isMastered ? "active" : ""}" data-master-kind="short" data-master-key="${item.id}">
                  ${isMastered ? "✓ Đã thuộc" : "○ Đánh dấu đã thuộc"}
                </button>
              </div>
              <h3 class="qa-question">${item.id}. ${window.SPQMUI.escapeHtml(item.question)}</h3>
              <div class="qa-answer-box ${isBlurred ? "blurred" : ""}" data-reveal="${revKey}">
                <div class="qa-reveal-hint">👆 Chạm để hiện đáp án</div>
                <div class="qa-answer-content">
                  <strong style="display:block;margin-bottom:4px;color:var(--primary);">Answer:</strong>${window.SPQMUI.escapeHtml(item.answer)}
                  ${showVi ? `<div class="qa-vi-box"><strong>🇻🇳 Tóm tắt tiếng Việt:</strong>\n${window.SPQMUI.escapeHtml(item.keyPointsVi)}</div>` : ""}
                  <div class="source-tag">📚 Nguồn slide: ${window.SPQMUI.escapeHtml(item.source)}</div>
                  ${item.externalNote ? `<div class="external-note">ℹ️ ${window.SPQMUI.escapeHtml(item.externalNote)}</div>` : ""}
                </div>
              </div>
            </article>
          `;
        });
        html += `</section>`;
      }
    }

    // Part III: Essay Questions
    if (activePart === "all" || activePart === "essay") {
      const filteredEssays = essayList.filter(essay => {
        if (topicFilter !== "ALL") {
          const matchesTopic = essay.topicId === topicFilter ||
            (essay.relatedTopics && essay.relatedTopics.includes(topicFilter));
          if (!matchesTopic) return false;
        }
        const blob = `${essay.title} ${essay.titleVi || ""} ${essay.scenario} ${essay.scenarioVi} ` +
          essay.subquestions.map(s => `${s.prompt} ${s.promptVi || ""} ${s.answer} ${s.answerVi} ${s.source}`).join(" ");
        return matchesSearch(blob);
      });

      if (filteredEssays.length) {
        shownCount += filteredEssays.length;
        html += `
          <section id="partEssay">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin-bottom:12px;">
              <h2 style="margin:0;font-size:1.22rem;">📄 Part III. Essay questions (${filteredEssays.length} tình huống · ${filteredEssays.length * 4} ý)</h2>
              <span class="badge badge-accent">Tình huống thực tế + Đáp án theo từng ý a, b, c, d</span>
            </div>
        `;

        filteredEssays.forEach(essay => {
          const topic = window.SPQMUI.getTopicById(essay.topicId);
          const subMasteredCount = essay.subquestions.filter(sub =>
            masteredEssay.has(`${essay.id}-${sub.label}`)
          ).length;

          html += `
            <article class="qa-card ${subMasteredCount === essay.subquestions.length ? "mastered" : ""}">
              <div class="qa-header">
                <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
                  <span class="badge badge-accent">Essay ${essay.id}</span>
                  <span class="badge badge-muted">${window.SPQMUI.escapeHtml(topic.short)}</span>
                </div>
                <span class="badge ${subMasteredCount === essay.subquestions.length ? "badge-success" : "badge-muted"}">
                  Đã thuộc ${subMasteredCount}/${essay.subquestions.length} ý
                </span>
              </div>

              <h3 class="qa-question" style="font-size:1.1rem;margin-bottom:6px;">
                ${window.SPQMUI.escapeHtml(essay.title)}
                ${showVi && essay.titleVi ? `<span style="display:block;font-size:0.88rem;font-weight:500;color:var(--text-muted);margin-top:2px;"><em>🇻🇳 ${window.SPQMUI.escapeHtml(essay.titleVi)}</em></span>` : ""}
              </h3>

              <div class="essay-scenario">
                <strong>Scenario:</strong>
                <div>${window.SPQMUI.escapeHtml(essay.scenario)}</div>
                ${showVi ? `<div style="margin-top:6px;font-size:0.86rem;opacity:0.9;"><em>🇻🇳 Tình huống: ${window.SPQMUI.escapeHtml(essay.scenarioVi)}</em></div>` : ""}
              </div>

              <div class="essay-sub-list">
                ${essay.subquestions.map(sub => {
                  const mKey = `${essay.id}-${sub.label}`;
                  const isMastered = masteredEssay.has(mKey);
                  const revKey = `essay-${mKey}`;
                  const isBlurred = hideAnswers && !revealedKeys.has(revKey);

                  return `
                    <div class="essay-sub">
                      <div class="essay-sub-q">
                        <span>
                          ${sub.label}) ${window.SPQMUI.escapeHtml(sub.prompt)}
                          ${showVi && sub.promptVi ? `<span style="display:block;font-size:0.85rem;font-weight:500;color:var(--text-muted);margin-top:2px;"><em>🇻🇳 ${window.SPQMUI.escapeHtml(sub.promptVi)}</em></span>` : ""}
                        </span>
                        <button type="button" class="master-btn ${isMastered ? "active" : ""}" data-master-kind="essay" data-master-key="${mKey}">
                          ${isMastered ? "✓ Thuộc" : "○ Chưa"}
                        </button>
                      </div>
                      <div class="qa-answer-box ${isBlurred ? "blurred" : ""}" data-reveal="${revKey}">
                        <div class="qa-reveal-hint">👆 Chạm để hiện đáp án ý ${sub.label})</div>
                        <div class="qa-answer-content">
                          <strong style="display:block;margin-bottom:4px;color:var(--primary);">Answer:</strong>${window.SPQMUI.escapeHtml(sub.answer)}
                          ${showVi ? `<div class="qa-vi-box"><strong>🇻🇳 Gợi ý tiếng Việt:</strong>\n${window.SPQMUI.escapeHtml(sub.answerVi)}</div>` : ""}
                          <div class="source-tag">📚 Nguồn slide: ${window.SPQMUI.escapeHtml(sub.source)}</div>
                          ${sub.externalNote ? `<div class="external-note">ℹ️ ${window.SPQMUI.escapeHtml(sub.externalNote)}</div>` : ""}
                        </div>
                      </div>
                    </div>
                  `;
                }).join("")}
              </div>
            </article>
          `;
        });
        html += `</section>`;
      }
    }

    if (!shownCount) {
      html = `
        <div class="card empty-state">
          <div class="empty-state-icon">🔍</div>
          <p style="margin:0;">Không tìm thấy câu hỏi nào khớp với bộ lọc hoặc từ khóa hiện tại.</p>
        </div>
      `;
    }

    container.innerHTML = html;

    // Bind reveal on click when self-test hide mode is on
    container.querySelectorAll("[data-reveal]").forEach(box => {
      box.addEventListener("click", () => {
        if (!hideAnswers) return;
        const key = box.dataset.reveal;
        if (revealedKeys.has(key)) revealedKeys.delete(key);
        else revealedKeys.add(key);
        box.classList.toggle("blurred", !revealedKeys.has(key));
      });
    });

    // Bind mastery toggle
    container.querySelectorAll("[data-master-kind]").forEach(btn => {
      btn.addEventListener("click", () => {
        const kind = btn.dataset.masterKind;
        const key = kind === "short" ? parseInt(btn.dataset.masterKey, 10) : btn.dataset.masterKey;
        window.SPQMStore.toggleWrittenMastered(kind, key);
        updateProgress();
        render();
      });
    });

    updateProgress();
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.SPQMUI.initShell("written");
    populateTopics();

    const prefs = window.SPQMStore.loadState().writtenPrefs || {};
    hideAnswers = !!prefs.hideAnswers;
    showVi = prefs.showVi !== false;

    const hideChk = document.getElementById("hideAnswersChk");
    const viChk = document.getElementById("showViChk");
    hideChk.checked = hideAnswers;
    viChk.checked = showVi;

    document.querySelectorAll("[data-part]").forEach(btn => {
      btn.addEventListener("click", () => {
        activePart = btn.dataset.part;
        document.querySelectorAll("[data-part]").forEach(b => b.classList.toggle("active", b === btn));
        render();
      });
    });

    document.getElementById("writtenTopicFilter").addEventListener("change", (e) => {
      topicFilter = e.target.value;
      render();
    });

    document.getElementById("writtenSearchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      render();
    });

    hideChk.addEventListener("change", (e) => {
      hideAnswers = e.target.checked;
      revealedKeys.clear();
      window.SPQMStore.updateWrittenPrefs({ hideAnswers });
      render();
    });

    viChk.addEventListener("change", (e) => {
      showVi = e.target.checked;
      window.SPQMStore.updateWrittenPrefs({ showVi });
      render();
    });

    // Support URL hash/query ?part=short or ?part=essay
    const params = new URLSearchParams(window.location.search);
    const p = params.get("part");
    if (p === "short" || p === "essay") {
      activePart = p;
      document.querySelectorAll("[data-part]").forEach(b => b.classList.toggle("active", b.dataset.part === p));
    }

    render();
  });
})();
