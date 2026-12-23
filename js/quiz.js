/* Multiple-Choice Exam & Practice Engine */
(function () {
  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    selectedMode: "exam", // 'exam' | 'practice' | 'weak'
    questions: [],        // [{ raw, displayOptions: [{ displayKey, origKey, text }], correctDisplayKey }]
    answers: {},          // { [qIndex]: displayKey }
    flagged: {},          // { [qIndex]: true }
    currentIndex: 0,
    startedAt: 0,
    timerTotalSec: 0,
    timerLeftSec: 0,
    timerInterval: null,
    finished: false,
    topicLabel: "Tất cả 12 chủ đề",
    reviewFilter: "all"   // 'all' | 'wrong' | 'flagged'
  };

  function el(id) { return document.getElementById(id); }

  function populateTopics() {
    const select = el("topicFilter");
    const topics = window.SPQM_TOPICS || [];
    const mcqs = window.SPQM_MCQS || [];
    let html = `<option value="ALL">Tất cả bài giảng (${mcqs.length} câu)</option>`;
    topics.forEach(t => {
      const count = mcqs.filter(q => q.topicId === t.id).length;
      html += `<option value="${t.id}">${window.SPQMUI.escapeHtml(t.name)} (${count} câu)</option>`;
    });
    select.innerHTML = html;
  }

  function updateWeakModeHint() {
    const activeWeak = window.SPQMStore.getWeakQuestionIds("active");
    const anyWeak = window.SPQMStore.getWeakQuestionIds("any_weak");
    const allWrong = window.SPQMStore.getWeakQuestionIds("all_wrong");
    const count = activeWeak.length || anyWeak.length || allWrong.length;
    const label = el("weakModeSub");
    if (activeWeak.length > 0) {
      label.textContent = `${activeWeak.length} câu đang hay sai cần khắc phục`;
    } else if (anyWeak.length > 0) {
      label.textContent = `${anyWeak.length} câu đã đánh dấu ⭐`;
    } else if (allWrong.length > 0) {
      label.textContent = `${allWrong.length} câu từng làm sai trước đây`;
    } else {
      label.textContent = "Chưa có câu sai nào — hãy làm đề thi thử trước!";
    }
    el("weakModeCard").dataset.weakCount = String(count);
  }

  function selectMode(mode) {
    state.selectedMode = mode;
    document.querySelectorAll(".mode-option").forEach(btn => {
      btn.classList.toggle("selected", btn.dataset.mode === mode);
    });
    // Adjust sensible defaults
    const topicField = el("topicFieldWrap");
    const countField = el("countFieldWrap");
    const timerField = el("timerFieldWrap");
    if (mode === "weak") {
      topicField.classList.add("hidden");
      countField.classList.add("hidden");
      timerField.classList.add("hidden");
    } else {
      topicField.classList.remove("hidden");
      countField.classList.remove("hidden");
      timerField.classList.toggle("hidden", mode === "practice");
    }
  }

  function prepareQuestions(pool, shuffleQs, shuffleOpts) {
    let list = pool.slice();
    if (shuffleQs) list = window.SPQMUI.shuffleArray(list);
    return list.map(q => {
      const opts = shuffleOpts ? window.SPQMUI.shuffleArray(q.options) : q.options.slice();
      let correctDisplayKey = q.answer;
      const displayOptions = opts.map((opt, idx) => {
        const displayKey = LETTERS[idx] || opt.key;
        if (opt.key === q.answer) correctDisplayKey = displayKey;
        return {
          displayKey,
          origKey: opt.key,
          text: opt.text
        };
      });
      return {
        raw: q,
        displayOptions,
        correctDisplayKey
      };
    });
  }

  function startQuizWithIds(idList, mode, topicLabel, timerMinutes, shuffleQs, shuffleOpts) {
    const map = {};
    (window.SPQM_MCQS || []).forEach(q => { map[q.id] = q; });
    const pool = idList.map(id => map[id]).filter(Boolean);
    if (!pool.length) {
      window.SPQMUI.showToast("Không có câu hỏi nào phù hợp để bắt đầu.");
      return;
    }

    clearTimer();
    state.selectedMode = mode;
    state.questions = prepareQuestions(pool, shuffleQs, shuffleOpts);
    state.answers = {};
    state.flagged = {};
    state.currentIndex = 0;
    state.startedAt = Date.now();
    state.timerTotalSec = (mode === "exam" && timerMinutes > 0) ? timerMinutes * 60 : 0;
    state.timerLeftSec = state.timerTotalSec;
    state.finished = false;
    state.topicLabel = topicLabel;
    state.reviewFilter = "all";

    el("setupView").classList.add("hidden");
    el("resultView").classList.add("hidden");
    el("activeView").classList.remove("hidden");

    if (state.timerTotalSec > 0) {
      el("timerPill").classList.remove("hidden");
      updateTimerDisplay();
      state.timerInterval = setInterval(() => {
        state.timerLeftSec -= 1;
        updateTimerDisplay();
        if (state.timerLeftSec <= 0) {
          clearTimer();
          window.SPQMUI.showToast("Hết giờ làm bài! Hệ thống tự động nộp bài.");
          submitQuiz(true);
        }
      }, 1000);
    } else {
      el("timerPill").classList.add("hidden");
    }

    el("submitQuizBtn").textContent = state.selectedMode === "practice" ? "Kết thúc & Xem tổng kết" : "Nộp bài";
    renderActiveQuestion();
    renderPalette();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startFromSetup() {
    const mode = state.selectedMode;
    const shuffleQs = el("shuffleQuestionsChk").checked;
    const shuffleOpts = el("shuffleOptionsChk").checked;
    const timerMin = parseInt(el("timerSelect").value, 10) || 0;

    if (mode === "weak") {
      let ids = window.SPQMStore.getWeakQuestionIds("active");
      let label = "Câu hay sai (chưa khắc phục)";
      if (!ids.length) {
        ids = window.SPQMStore.getWeakQuestionIds("any_weak");
        label = "Câu đã đánh dấu khó";
      }
      if (!ids.length) {
        ids = window.SPQMStore.getWeakQuestionIds("all_wrong");
        label = "Tất cả câu từng làm sai";
      }
      if (!ids.length) {
        window.SPQMUI.showToast("Bạn chưa có câu sai nào! Hãy thử làm đề thi trước.");
        return;
      }
      startQuizWithIds(ids, "weak", label, 0, shuffleQs, shuffleOpts);
      return;
    }

    const topicVal = el("topicFilter").value;
    const countVal = el("countSelect").value;
    let pool = (window.SPQM_MCQS || []).slice();
    let topicLabel = "Tất cả 12 chủ đề";

    if (topicVal !== "ALL") {
      pool = pool.filter(q => q.topicId === topicVal);
      topicLabel = window.SPQMUI.getTopicById(topicVal).name;
    }

    if (shuffleQs) {
      pool = window.SPQMUI.shuffleArray(pool);
    }

    const limit = countVal === "ALL" ? pool.length : Math.min(parseInt(countVal, 10), pool.length);
    const chosenIds = pool.slice(0, limit).map(q => q.id);
    startQuizWithIds(chosenIds, mode, topicLabel, timerMin, false, shuffleOpts);
  }

  function clearTimer() {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
  }

  function updateTimerDisplay() {
    const pill = el("timerPill");
    pill.textContent = "⏱ " + window.SPQMUI.formatDuration(state.timerLeftSec);
    pill.classList.toggle("urgent", state.timerLeftSec <= 120);
  }

  function renderActiveQuestion() {
    const idx = state.currentIndex;
    const item = state.questions[idx];
    const total = state.questions.length;
    const answeredCount = Object.keys(state.answers).length;
    const topic = window.SPQMUI.getTopicById(item.raw.topicId);
    const storeState = window.SPQMStore.loadState();
    const qStat = storeState.mcqStats[String(item.raw.id)];
    const userChoice = state.answers[idx];
    const isPracticeLocked = state.selectedMode === "practice" && !!userChoice;
    const isWeakModeLocked = state.selectedMode === "weak" && !!userChoice;
    const showInstantFeedback = isPracticeLocked || isWeakModeLocked;

    el("progressCounter").textContent = `Câu ${idx + 1} / ${total}`;
    el("answeredCounter").textContent = `Đã chọn: ${answeredCount}/${total}`;
    el("quizProgressFill").style.width = `${Math.round(((idx + 1) / total) * 100)}%`;

    const liveScorePill = el("quizLiveScorePill");
    if (liveScorePill) {
      if (state.selectedMode === "practice" || state.selectedMode === "weak") {
        let correctSoFar = 0;
        Object.keys(state.answers).forEach(k => {
          const i = parseInt(k, 10);
          if (state.questions[i] && state.answers[k] === state.questions[i].correctDisplayKey) {
            correctSoFar += 1;
          }
        });
        liveScorePill.classList.remove("hidden");
        if (answeredCount === 0) {
          liveScorePill.textContent = "Điểm: — / 10";
          liveScorePill.className = "score-pill";
        } else {
          const pct = Math.round((correctSoFar / answeredCount) * 100);
          const scoreTen = ((correctSoFar / answeredCount) * 10).toFixed(1);
          liveScorePill.textContent = `Điểm: ${scoreTen}/10 (${correctSoFar}/${answeredCount})`;
          liveScorePill.className = "score-pill " + (pct >= 80 ? "good" : pct >= 50 ? "mid" : "low");
        }
      } else {
        liveScorePill.classList.add("hidden");
      }
    }

    let statBadge = "";
    if (qStat && qStat.wrong > 0) {
      statBadge = `<span class="badge badge-danger" title="Lịch sử làm sai">Hay sai: ${qStat.wrong}/${qStat.attempts}</span>`;
    }

    const isFlagged = !!state.flagged[idx];
    const isStarred = !!(qStat && qStat.starred);

    const optionsHtml = item.displayOptions.map(opt => {
      let cls = "option-btn";
      if (showInstantFeedback) {
        if (opt.displayKey === item.correctDisplayKey) cls += " correct";
        else if (opt.displayKey === userChoice) cls += " wrong";
      } else if (opt.displayKey === userChoice) {
        cls += " selected";
      }
      return `
        <button type="button" class="${cls}" data-opt="${opt.displayKey}" ${showInstantFeedback ? "disabled" : ""}>
          <span class="option-letter">${opt.displayKey}</span>
          <span class="option-text">${window.SPQMUI.escapeHtml(opt.text)}</span>
        </button>
      `;
    }).join("");

    let feedbackHtml = "";
    if (showInstantFeedback) {
      const ok = userChoice === item.correctDisplayKey;
      feedbackHtml = `
        <div class="feedback-box ${ok ? "is-correct" : "is-wrong"}">
          <div style="font-weight:800;margin-bottom:4px;color:${ok ? "var(--success)" : "var(--danger)"};">
            ${ok ? "✓ Chính xác!" : `✗ Chưa đúng — Đáp án đúng là ${item.correctDisplayKey}`}
          </div>
          <div>${window.SPQMUI.escapeHtml(item.raw.explanation)}</div>
          <div style="margin-top:6px;color:var(--text-muted);font-size:0.86rem;">
            <strong>Tiếng Việt:</strong> ${window.SPQMUI.escapeHtml(item.raw.explanationVi)}
          </div>
          <div class="source-tag">📚 Nguồn slide: ${window.SPQMUI.escapeHtml(item.raw.source)}</div>
          ${item.raw.externalNote ? `<div class="external-note">ℹ️ ${window.SPQMUI.escapeHtml(item.raw.externalNote)}</div>` : ""}
        </div>
      `;
    }

    el("questionContainer").innerHTML = `
      <div class="question-meta">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="badge badge-primary">Câu #${item.raw.id}</span>
          <span class="badge badge-muted">${window.SPQMUI.escapeHtml(topic.short)}</span>
          ${statBadge}
        </div>
        <div style="display:flex;gap:6px;">
          <button type="button" class="flag-btn ${isFlagged ? "active" : ""}" id="flagCurrentBtn" title="Đánh dấu xem lại trong bài thi này">
            🚩 ${isFlagged ? "Đã gắn cờ" : "Xem lại"}
          </button>
          <button type="button" class="flag-btn ${isStarred ? "active" : ""}" id="starCurrentBtn" title="Lưu vào mục câu khó">
            ${isStarred ? "⭐ Đã lưu khó" : "☆ Lưu khó"}
          </button>
        </div>
      </div>
      <h2 class="question-text">${window.SPQMUI.escapeHtml(item.raw.question)}</h2>
      <div class="options-list">${optionsHtml}</div>
      ${feedbackHtml}
    `;

    // Bind option clicks
    el("questionContainer").querySelectorAll("[data-opt]").forEach(btn => {
      btn.addEventListener("click", () => handleAnswerSelect(btn.dataset.opt));
    });

    el("flagCurrentBtn").addEventListener("click", () => {
      state.flagged[idx] = !state.flagged[idx];
      renderActiveQuestion();
      renderPalette();
    });

    el("starCurrentBtn").addEventListener("click", () => {
      const nowStarred = window.SPQMStore.toggleStar(item.raw.id);
      window.SPQMUI.showToast(nowStarred ? "Đã lưu vào danh sách câu khó ⭐" : "Đã bỏ đánh dấu câu khó");
      renderActiveQuestion();
    });

    el("prevBtn").disabled = idx === 0;
    el("nextBtn").textContent = idx === total - 1
      ? (state.selectedMode === "exam" ? "Xem lại & Nộp bài" : "Xem tổng kết")
      : "Câu tiếp →";
  }

  function handleAnswerSelect(displayKey) {
    const idx = state.currentIndex;
    const item = state.questions[idx];
    const instant = state.selectedMode === "practice" || state.selectedMode === "weak";
    if (instant && state.answers[idx]) return;

    state.answers[idx] = displayKey;

    if (instant) {
      const isCorrect = displayKey === item.correctDisplayKey;
      window.SPQMStore.recordAnswer(item.raw.id, isCorrect);
      window.SPQMUI.updateMistakeBadges();
    }

    renderActiveQuestion();
    renderPalette();
  }

  function renderPalette() {
    const grid = el("paletteGrid");
    grid.innerHTML = state.questions.map((item, i) => {
      let cls = "palette-cell";
      if (i === state.currentIndex) cls += " current";
      else if (state.answers[i]) {
        if (state.selectedMode === "practice" || state.selectedMode === "weak") {
          cls += state.answers[i] === item.correctDisplayKey ? " rev-correct" : " rev-wrong";
        } else {
          cls += " answered";
        }
      }
      if (state.flagged[i]) cls += " flagged";
      return `<button type="button" class="${cls}" data-jump="${i}">${i + 1}</button>`;
    }).join("");

    grid.querySelectorAll("[data-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.currentIndex = parseInt(btn.dataset.jump, 10);
        renderActiveQuestion();
        renderPalette();
      });
    });
  }

  function submitQuiz(forced) {
    if (state.finished) return;
    const total = state.questions.length;
    const answeredCount = Object.keys(state.answers).length;
    if (!forced && answeredCount < total) {
      const unanswered = total - answeredCount;
      if (!confirm(`Còn ${unanswered} câu chưa chọn đáp án. Bạn vẫn muốn nộp bài chứ?`)) {
        return;
      }
    }

    clearTimer();
    state.finished = true;

    const durationSec = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
    const alreadyRecordedPerClick = state.selectedMode === "practice" || state.selectedMode === "weak";

    let correctCount = 0;
    const wrongIds = [];
    const topicMap = {};

    state.questions.forEach((item, i) => {
      const chosen = state.answers[i] || null;
      const isCorrect = chosen === item.correctDisplayKey;
      if (isCorrect) correctCount += 1;
      else wrongIds.push(item.raw.id);

      // Record stats for exam mode (or unanswered items in practice mode)
      if (!alreadyRecordedPerClick || !chosen) {
        window.SPQMStore.recordAnswer(item.raw.id, isCorrect);
      }

      const tid = item.raw.topicId;
      if (!topicMap[tid]) topicMap[tid] = { total: 0, correct: 0 };
      topicMap[tid].total += 1;
      if (isCorrect) topicMap[tid].correct += 1;
    });

    const scorePct = Math.round((correctCount / total) * 100);

    window.SPQMStore.recordExamAttempt({
      mode: state.selectedMode,
      topicLabel: state.topicLabel,
      total,
      correct: correctCount,
      scorePct,
      durationSec,
      wrongIds
    });

    window.SPQMUI.updateMistakeBadges();
    renderResults(correctCount, total, scorePct, durationSec, wrongIds, topicMap);
  }

  function renderResults(correctCount, total, scorePct, durationSec, wrongIds, topicMap) {
    el("activeView").classList.add("hidden");
    el("resultView").classList.remove("hidden");

    const circle = el("scoreCircle");
    circle.className = "score-circle " + (scorePct >= 80 ? "pass" : scorePct >= 50 ? "mid" : "low");
    el("scoreMain").textContent = `${scorePct}%`;
    el("scoreFraction").textContent = `${correctCount}/${total} câu đúng`;

    const verdict = scorePct >= 90
      ? "Xuất sắc! Bạn đã rất vững kiến thức phần này."
      : scorePct >= 75
        ? "Khá tốt! Ôn kỹ lại các câu sai bên dưới để đạt điểm tối đa."
        : scorePct >= 50
          ? "Đạt mức trung bình. Các câu sai đã được tự động lưu vào Ngân hàng câu hay sai."
          : "Cần ôn tập thêm! Hãy bấm 'Làm lại các câu vừa sai' để ghi nhớ ngay.";

    el("scoreVerdict").textContent = verdict;
    el("scoreMeta").textContent = `Chủ đề: ${state.topicLabel} · Thời gian: ${window.SPQMUI.formatDuration(durationSec)} · Sai: ${wrongIds.length} câu`;

    const retryWrongBtn = el("retryWrongBtn");
    if (wrongIds.length > 0) {
      retryWrongBtn.classList.remove("hidden");
      retryWrongBtn.textContent = `🎯 Làm lại ${wrongIds.length} câu vừa sai`;
      retryWrongBtn.onclick = () => {
        startQuizWithIds(wrongIds, "weak", `Ôn lại ${wrongIds.length} câu vừa sai`, 0, true, true);
      };
    } else {
      retryWrongBtn.classList.add("hidden");
    }

    // Topic breakdown for this attempt
    const breakdownEl = el("resultTopicBreakdown");
    const entries = Object.keys(topicMap).map(tid => ({
      topic: window.SPQMUI.getTopicById(tid),
      ...topicMap[tid]
    }));
    breakdownEl.innerHTML = entries.map(e => {
      const pct = Math.round((e.correct / e.total) * 100);
      const cls = pct >= 80 ? "good" : pct >= 50 ? "warn" : "bad";
      return `
        <div class="topic-row">
          <div class="topic-row-name">${window.SPQMUI.escapeHtml(e.topic.name)}</div>
          <div class="topic-row-meta">${e.correct}/${e.total} (${pct}%)</div>
          <div class="topic-row-bar">
            <div class="progress-track">
              <div class="progress-fill ${cls}" style="width:${Math.max(pct, 4)}%"></div>
            </div>
          </div>
        </div>
      `;
    }).join("");

    renderReviewList();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderReviewList() {
    const listEl = el("reviewList");
    const storeState = window.SPQMStore.loadState();

    const filtered = state.questions.map((item, i) => ({ item, i })).filter(({ item, i }) => {
      const isCorrect = state.answers[i] === item.correctDisplayKey;
      if (state.reviewFilter === "wrong") return !isCorrect;
      if (state.reviewFilter === "flagged") return !!state.flagged[i];
      return true;
    });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state"><p>Không có câu hỏi nào trong bộ lọc này.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered.map(({ item, i }) => {
      const chosen = state.answers[i] || null;
      const isCorrect = chosen === item.correctDisplayKey;
      const topic = window.SPQMUI.getTopicById(item.raw.topicId);
      const qStat = storeState.mcqStats[String(item.raw.id)] || {};
      const optsHtml = item.displayOptions.map(opt => {
        let cls = "option-btn";
        if (opt.displayKey === item.correctDisplayKey) cls += " correct";
        else if (opt.displayKey === chosen) cls += " wrong";
        return `
          <div class="${cls}" style="cursor:default;">
            <span class="option-letter">${opt.displayKey}</span>
            <span class="option-text">${window.SPQMUI.escapeHtml(opt.text)}</span>
          </div>
        `;
      }).join("");

      return `
        <div class="question-card" style="border-left:4px solid ${isCorrect ? "var(--success)" : "var(--danger)"};">
          <div class="question-meta">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="badge ${isCorrect ? "badge-success" : "badge-danger"}">
                ${isCorrect ? "✓ Đúng" : (chosen ? "✗ Sai" : "✗ Bỏ trống")}
              </span>
              <span class="badge badge-primary">Câu #${item.raw.id}</span>
              <span class="badge badge-muted">${window.SPQMUI.escapeHtml(topic.short)}</span>
              ${qStat.wrong > 0 ? `<span class="badge badge-danger">Tổng sai: ${qStat.wrong}/${qStat.attempts}</span>` : ""}
            </div>
            <button type="button" class="flag-btn ${qStat.starred ? "active" : ""}" data-review-star="${item.raw.id}">
              ${qStat.starred ? "⭐ Đã lưu khó" : "☆ Lưu khó"}
            </button>
          </div>
          <h3 class="question-text" style="font-size:1rem;">${i + 1}. ${window.SPQMUI.escapeHtml(item.raw.question)}</h3>
          <div class="options-list">${optsHtml}</div>
          <div class="feedback-box ${isCorrect ? "is-correct" : "is-wrong"}">
            <div><strong>Giải thích:</strong> ${window.SPQMUI.escapeHtml(item.raw.explanation)}</div>
            <div style="margin-top:5px;color:var(--text-muted);font-size:0.86rem;">
              <strong>Tiếng Việt:</strong> ${window.SPQMUI.escapeHtml(item.raw.explanationVi)}
            </div>
            <div class="source-tag">📚 Nguồn slide: ${window.SPQMUI.escapeHtml(item.raw.source)}</div>
            ${item.raw.externalNote ? `<div class="external-note">ℹ️ ${window.SPQMUI.escapeHtml(item.raw.externalNote)}</div>` : ""}
          </div>
        </div>
      `;
    }).join("");

    listEl.querySelectorAll("[data-review-star]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = parseInt(btn.dataset.reviewStar, 10);
        const nowStarred = window.SPQMStore.toggleStar(qid);
        window.SPQMUI.showToast(nowStarred ? "Đã lưu vào câu khó ⭐" : "Đã bỏ đánh dấu câu khó");
        renderReviewList();
      });
    });
  }

  function returnToSetup() {
    clearTimer();
    el("activeView").classList.add("hidden");
    el("resultView").classList.add("hidden");
    el("setupView").classList.remove("hidden");
    updateWeakModeHint();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const mode = params.get("mode");
    const topic = params.get("topic");
    const idsParam = params.get("ids");
    const autostart = params.get("autostart");

    if (idsParam) {
      const ids = idsParam.split(",").map(x => parseInt(x, 10)).filter(Boolean);
      if (ids.length) {
        startQuizWithIds(ids, mode || "weak", "Luyện tập danh sách câu đã chọn", 0, true, true);
        return;
      }
    }

    if (mode === "weak") {
      selectMode("weak");
      const activeIds = window.SPQMStore.getWeakQuestionIds("active");
      const fallbackIds = activeIds.length ? activeIds : window.SPQMStore.getWeakQuestionIds("any_weak");
      if (fallbackIds.length && autostart !== "0") {
        startQuizWithIds(fallbackIds, "weak", "Ôn câu hay trả lời sai", 0, true, true);
        return;
      }
    } else if (mode === "practice") {
      selectMode("practice");
    } else {
      selectMode("exam");
    }

    if (topic) {
      const select = el("topicFilter");
      if (Array.from(select.options).some(o => o.value === topic)) {
        select.value = topic;
      }
    }

    if (autostart === "1") {
      startFromSetup();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.SPQMUI.initShell("quiz");
    populateTopics();
    updateWeakModeHint();

    document.querySelectorAll(".mode-option").forEach(btn => {
      btn.addEventListener("click", () => selectMode(btn.dataset.mode));
    });

    el("startQuizBtn").addEventListener("click", startFromSetup);

    el("prevBtn").addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        renderActiveQuestion();
        renderPalette();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    el("nextBtn").addEventListener("click", () => {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        renderActiveQuestion();
        renderPalette();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        submitQuiz(false);
      }
    });

    el("submitQuizBtn").addEventListener("click", () => submitQuiz(false));
    el("quitQuizBtn").addEventListener("click", () => {
      if (confirm("Thoát khỏi lượt làm bài hiện tại? Tiến độ lượt này chưa nộp sẽ không được tính.")) {
        returnToSetup();
      }
    });

    el("togglePaletteBtn").addEventListener("click", () => {
      el("paletteBox").classList.toggle("hidden");
    });

    el("retakeSameBtn").addEventListener("click", () => {
      const ids = state.questions.map(q => q.raw.id);
      const timerMin = state.timerTotalSec > 0 ? Math.round(state.timerTotalSec / 60) : 0;
      startQuizWithIds(ids, state.selectedMode, state.topicLabel, timerMin, true, true);
    });

    el("newSetupBtn").addEventListener("click", returnToSetup);

    document.querySelectorAll("[data-review-filter]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.dataset.reviewFilter;
        document.querySelectorAll("[data-review-filter]").forEach(b => b.classList.toggle("active", b === btn));
        renderReviewList();
      });
    });

    handleQueryParams();
  });
})();
