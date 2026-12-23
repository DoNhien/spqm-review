/* Study Mode — Instant per-question grading & live score tracking */
(function () {
  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    preset: "all",       // 'all' | 'unmastered' | 'weak'
    questions: [],       // [{ raw, displayOptions, correctDisplayKey }]
    answers: {},         // { [idx]: displayKey }
    graded: {},          // { [idx]: { isCorrect, chosen, pointsDelta } }
    currentIndex: 0,
    startedAt: 0,
    streak: 0,
    maxStreak: 0,
    finished: false,
    topicLabel: "Tất cả bài giảng",
    reviewFilter: "all"  // 'all' | 'wrong' | 'correct'
  };

  function el(id) { return document.getElementById(id); }

  function populateTopics() {
    const select = el("studyTopicFilter");
    const topics = window.SPQM_TOPICS || [];
    const mcqs = window.SPQM_MCQS || [];
    let html = `<option value="ALL">Tất cả bài giảng (${mcqs.length} câu)</option>`;
    topics.forEach(t => {
      const count = mcqs.filter(q => q.topicId === t.id).length;
      html += `<option value="${t.id}">${window.SPQMUI.escapeHtml(t.name)} (${count} câu)</option>`;
    });
    select.innerHTML = html;
  }

  function updatePresetHints() {
    const store = window.SPQMStore.loadState();
    const mcqs = window.SPQM_MCQS || [];
    const unmastered = mcqs.filter(q => {
      const s = store.mcqStats[String(q.id)];
      if (!s || s.attempts === 0) return true;
      return s.wrong > 0 && !s.resolved;
    });
    const activeWeak = window.SPQMStore.getWeakQuestionIds("active");
    const anyWeak = window.SPQMStore.getWeakQuestionIds("any_weak");
    const allWrong = window.SPQMStore.getWeakQuestionIds("all_wrong");

    el("unmasteredPresetSub").textContent = unmastered.length > 0
      ? `Hiện có ${unmastered.length} câu chưa làm hoặc chưa nắm vững.`
      : "Bạn đã nắm vững toàn bộ 45 câu! Có thể học lại bất kỳ lúc nào.";

    if (activeWeak.length > 0) {
      el("weakPresetSub").textContent = `${activeWeak.length} câu đang hay sai cần học kỹ lại.`;
    } else if (anyWeak.length > 0) {
      el("weakPresetSub").textContent = `${anyWeak.length} câu đã đánh dấu ⭐ khó.`;
    } else if (allWrong.length > 0) {
      el("weakPresetSub").textContent = `${allWrong.length} câu từng làm sai trước đây.`;
    } else {
      el("weakPresetSub").textContent = "Chưa có câu sai nào — hãy bắt đầu học theo bài giảng!";
    }
  }

  function selectPreset(preset) {
    state.preset = preset;
    document.querySelectorAll("[data-study-preset]").forEach(btn => {
      btn.classList.toggle("selected", btn.dataset.studyPreset === preset);
    });
    const filterWrap = el("studyFilterFields");
    filterWrap.classList.toggle("hidden", preset === "weak");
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
        return { displayKey, origKey: opt.key, text: opt.text };
      });
      return { raw: q, displayOptions, correctDisplayKey };
    });
  }

  function computeLiveScores() {
    const total = state.questions.length;
    let answered = 0;
    let correct = 0;
    let wrong = 0;
    Object.keys(state.graded).forEach(k => {
      answered += 1;
      if (state.graded[k].isCorrect) correct += 1;
      else wrong += 1;
    });
    const accuracyPct = answered > 0 ? Math.round((correct / answered) * 100) : 0;
    const scoreTen = answered > 0 ? ((correct / answered) * 10).toFixed(1) : null;
    const totalScoreTen = total > 0 ? ((correct / total) * 10).toFixed(1) : "0.0";
    return { total, answered, correct, wrong, accuracyPct, scoreTen, totalScoreTen };
  }

  function startStudyWithIds(idList, topicLabel, shuffleQs, shuffleOpts) {
    const map = {};
    (window.SPQM_MCQS || []).forEach(q => { map[q.id] = q; });
    const pool = idList.map(id => map[id]).filter(Boolean);
    if (!pool.length) {
      window.SPQMUI.showToast("Không có câu hỏi nào phù hợp để học.");
      return;
    }

    state.questions = prepareQuestions(pool, shuffleQs, shuffleOpts);
    state.answers = {};
    state.graded = {};
    state.currentIndex = 0;
    state.startedAt = Date.now();
    state.streak = 0;
    state.maxStreak = 0;
    state.finished = false;
    state.topicLabel = topicLabel;
    state.reviewFilter = "all";

    el("studySetupView").classList.add("hidden");
    el("studyResultView").classList.add("hidden");
    el("studyActiveView").classList.remove("hidden");

    updateLiveScoreBar();
    renderQuestion();
    renderPalette();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startFromSetup() {
    const shuffleQs = el("studyShuffleQuestionsChk").checked;
    const shuffleOpts = el("studyShuffleOptionsChk").checked;

    if (state.preset === "weak") {
      let ids = window.SPQMStore.getWeakQuestionIds("active");
      let label = "Học lại câu hay sai";
      if (!ids.length) {
        ids = window.SPQMStore.getWeakQuestionIds("any_weak");
        label = "Học lại câu đã đánh dấu ⭐ khó";
      }
      if (!ids.length) {
        ids = window.SPQMStore.getWeakQuestionIds("all_wrong");
        label = "Học lại tất cả câu từng sai";
      }
      if (!ids.length) {
        window.SPQMUI.showToast("Bạn chưa có câu sai nào! Hãy chọn 'Học theo bài giảng'.");
        return;
      }
      startStudyWithIds(ids, label, shuffleQs, shuffleOpts);
      return;
    }

    const topicVal = el("studyTopicFilter").value;
    const countVal = el("studyCountSelect").value;
    let pool = (window.SPQM_MCQS || []).slice();
    let topicLabel = "Tất cả 12 chủ đề";

    if (topicVal !== "ALL") {
      pool = pool.filter(q => q.topicId === topicVal);
      topicLabel = window.SPQMUI.getTopicById(topicVal).name;
    }

    if (state.preset === "unmastered") {
      const store = window.SPQMStore.loadState();
      const unmastered = pool.filter(q => {
        const s = store.mcqStats[String(q.id)];
        if (!s || s.attempts === 0) return true;
        return s.wrong > 0 && !s.resolved;
      });
      if (unmastered.length > 0) {
        pool = unmastered;
        topicLabel += " (Chưa vững)";
      } else {
        window.SPQMUI.showToast("Bạn đã vững hết phạm vi này — chuyển sang ôn toàn bộ!");
      }
    }

    if (shuffleQs) {
      pool = window.SPQMUI.shuffleArray(pool);
    }

    const limit = countVal === "ALL" ? pool.length : Math.min(parseInt(countVal, 10), pool.length);
    const chosenIds = pool.slice(0, limit).map(q => q.id);
    startStudyWithIds(chosenIds, topicLabel, false, shuffleOpts);
  }

  function updateLiveScoreBar() {
    const sc = computeLiveScores();
    el("studyProgressCounter").textContent = `Câu ${state.currentIndex + 1} / ${sc.total}`;
    const scorePill = el("liveScorePill");
    if (sc.answered === 0) {
      scorePill.textContent = "Điểm: — / 10";
      scorePill.className = "score-pill";
    } else {
      scorePill.textContent = `Điểm: ${sc.scoreTen}/10 (${sc.accuracyPct}%)`;
      scorePill.className = "score-pill " + (sc.accuracyPct >= 80 ? "good" : sc.accuracyPct >= 50 ? "mid" : "low");
    }

    el("liveCorrectBadge").textContent = `✓ ${sc.correct}`;
    el("liveWrongBadge").textContent = `✗ ${sc.wrong}`;

    const streakBadge = el("liveStreakBadge");
    if (state.streak >= 2) {
      streakBadge.textContent = `🔥 Chuỗi ${state.streak}`;
      streakBadge.classList.remove("hidden");
    } else {
      streakBadge.classList.add("hidden");
    }

    const correctPct = sc.total ? (sc.correct / sc.total) * 100 : 0;
    const wrongPct = sc.total ? (sc.wrong / sc.total) * 100 : 0;
    el("segCorrect").style.width = `${correctPct}%`;
    el("segWrong").style.width = `${wrongPct}%`;
  }

  function renderQuestion() {
    const idx = state.currentIndex;
    const item = state.questions[idx];
    const total = state.questions.length;
    const topic = window.SPQMUI.getTopicById(item.raw.topicId);
    const storeState = window.SPQMStore.loadState();
    const qStat = storeState.mcqStats[String(item.raw.id)];
    const userChoice = state.answers[idx];
    const isGraded = !!state.graded[idx];
    const isStarred = !!(qStat && qStat.starred);
    const sc = computeLiveScores();

    let statBadge = "";
    if (qStat && qStat.wrong > 0) {
      statBadge = `<span class="badge badge-danger">Hay sai: ${qStat.wrong}/${qStat.attempts}</span>`;
    }

    const optionsHtml = item.displayOptions.map(opt => {
      let cls = "option-btn";
      if (isGraded) {
        if (opt.displayKey === item.correctDisplayKey) cls += " correct";
        else if (opt.displayKey === userChoice) cls += " wrong";
      }
      return `
        <button type="button" class="${cls}" data-study-opt="${opt.displayKey}" ${isGraded ? "disabled" : ""}>
          <span class="option-letter">${opt.displayKey}</span>
          <span class="option-text">${window.SPQMUI.escapeHtml(opt.text)}</span>
        </button>
      `;
    }).join("");

    let feedbackHtml = "";
    if (isGraded) {
      const ok = state.graded[idx].isCorrect;
      const ptsPerQ = (10 / total).toFixed(2);
      feedbackHtml = `
        <div class="feedback-box ${ok ? "is-correct" : "is-wrong"}">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-bottom:6px;">
            <strong style="color:${ok ? "var(--success)" : "var(--danger)"};font-size:0.98rem;">
              ${ok ? `✓ Chính xác! (+${ptsPerQ} điểm)` : `✗ Chưa đúng — Đáp án đúng là ${item.correctDisplayKey}`}
            </strong>
            <span class="badge ${ok ? "badge-success" : "badge-danger"}">
              Điểm hiện tại: ${sc.scoreTen}/10 (${sc.correct}/${sc.answered} câu)
            </span>
          </div>
          ${!ok ? `<div style="font-size:0.82rem;font-weight:700;color:var(--danger);margin-bottom:6px;">📌 Đã tự động lưu vào Ngân hàng câu hay sai để bạn ôn lại.</div>` : ""}
          <div>${window.SPQMUI.escapeHtml(item.raw.explanation)}</div>
          <div style="margin-top:6px;color:var(--text-muted);font-size:0.86rem;">
            <strong>Tiếng Việt:</strong> ${window.SPQMUI.escapeHtml(item.raw.explanationVi)}
          </div>
          <div class="source-tag">📚 Nguồn slide: ${window.SPQMUI.escapeHtml(item.raw.source)}</div>
          ${item.raw.externalNote ? `<div class="external-note">ℹ️ ${window.SPQMUI.escapeHtml(item.raw.externalNote)}</div>` : ""}
        </div>
      `;
    }

    el("studyQuestionContainer").innerHTML = `
      <div class="question-meta">
        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
          <span class="badge badge-primary">Câu #${item.raw.id}</span>
          <span class="badge badge-muted">${window.SPQMUI.escapeHtml(topic.short)}</span>
          ${statBadge}
        </div>
        <button type="button" class="flag-btn ${isStarred ? "active" : ""}" id="studyStarBtn" title="Đánh dấu câu khó để ôn riêng">
          ${isStarred ? "⭐ Đã lưu khó" : "☆ Lưu khó"}
        </button>
      </div>
      <h2 class="question-text">${window.SPQMUI.escapeHtml(item.raw.question)}</h2>
      <div class="options-list">${optionsHtml}</div>
      ${feedbackHtml}
    `;

    el("studyQuestionContainer").querySelectorAll("[data-study-opt]").forEach(btn => {
      btn.addEventListener("click", () => handleAnswer(btn.dataset.studyOpt));
    });

    el("studyStarBtn").addEventListener("click", () => {
      const starred = window.SPQMStore.toggleStar(item.raw.id);
      window.SPQMUI.showToast(starred ? "Đã lưu vào danh sách câu khó ⭐" : "Đã bỏ đánh dấu câu khó");
      renderQuestion();
    });

    el("studyPrevBtn").disabled = idx === 0;
    el("studyNextBtn").textContent = idx === total - 1
      ? "Xem tổng kết phiên học ✓"
      : (isGraded ? "Câu tiếp theo →" : "Bỏ qua / Câu tiếp →");

    updateLiveScoreBar();
  }

  function handleAnswer(displayKey) {
    const idx = state.currentIndex;
    if (state.graded[idx]) return;

    const item = state.questions[idx];
    const isCorrect = displayKey === item.correctDisplayKey;

    state.answers[idx] = displayKey;
    state.graded[idx] = { isCorrect, chosen: displayKey };

    if (isCorrect) {
      state.streak += 1;
      if (state.streak > state.maxStreak) state.maxStreak = state.streak;
    } else {
      state.streak = 0;
    }

    window.SPQMStore.recordAnswer(item.raw.id, isCorrect);
    window.SPQMUI.updateMistakeBadges();

    renderQuestion();
    renderPalette();
  }

  function renderPalette() {
    const grid = el("studyPaletteGrid");
    grid.innerHTML = state.questions.map((item, i) => {
      let cls = "palette-cell";
      if (i === state.currentIndex) cls += " current";
      else if (state.graded[i]) {
        cls += state.graded[i].isCorrect ? " rev-correct" : " rev-wrong";
      }
      return `<button type="button" class="${cls}" data-study-jump="${i}">${i + 1}</button>`;
    }).join("");

    grid.querySelectorAll("[data-study-jump]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.currentIndex = parseInt(btn.dataset.studyJump, 10);
        renderQuestion();
        renderPalette();
      });
    });
  }

  function finishStudySession() {
    if (state.finished) return;
    const sc = computeLiveScores();
    if (sc.answered === 0) {
      if (confirm("Bạn chưa trả lời câu nào. Quay lại màn hình chọn bài học?")) {
        returnToSetup();
      }
      return;
    }
    if (sc.answered < sc.total) {
      const remaining = sc.total - sc.answered;
      if (!confirm(`Bạn đã hoàn thành ${sc.answered}/${sc.total} câu (còn ${remaining} câu chưa làm). Kết thúc phiên học và chấm điểm theo ${sc.answered} câu đã trả lời?`)) {
        return;
      }
    }

    state.finished = true;
    const durationSec = Math.max(1, Math.round((Date.now() - state.startedAt) / 1000));
    const wrongIds = [];
    const topicMap = {};

    state.questions.forEach((item, i) => {
      const g = state.graded[i];
      if (!g) return; // In Study mode, do NOT penalize untouched questions!
      if (!g.isCorrect) wrongIds.push(item.raw.id);
      const tid = item.raw.topicId;
      if (!topicMap[tid]) topicMap[tid] = { total: 0, correct: 0 };
      topicMap[tid].total += 1;
      if (g.isCorrect) topicMap[tid].correct += 1;
    });

    const scorePct = sc.accuracyPct;
    const scoreTen = ((sc.correct / sc.answered) * 10).toFixed(1);

    window.SPQMStore.recordExamAttempt({
      mode: "study",
      topicLabel: state.topicLabel,
      total: sc.answered,
      correct: sc.correct,
      scorePct,
      durationSec,
      wrongIds
    });

    window.SPQMUI.updateMistakeBadges();
    renderSummary(sc.correct, sc.answered, scorePct, scoreTen, durationSec, wrongIds, topicMap);
  }

  function renderSummary(correctCount, answeredCount, scorePct, scoreTen, durationSec, wrongIds, topicMap) {
    el("studyActiveView").classList.add("hidden");
    el("studyResultView").classList.remove("hidden");

    const circle = el("studyScoreCircle");
    circle.className = "score-circle " + (scorePct >= 80 ? "pass" : scorePct >= 50 ? "mid" : "low");
    el("studyScoreTen").textContent = scoreTen;
    el("studyScoreSub").textContent = `/ 10 (${correctCount}/${answeredCount})`;

    const verdict = scorePct >= 90
      ? "Xuất sắc! Bạn đã thuộc rất chắc phần vừa học."
      : scorePct >= 75
        ? "Học rất tốt! Chỉ cần xem lại vài câu sai là sẵn sàng đi thi."
        : scorePct >= 50
          ? "Tiến bộ tốt! Hãy bấm 'Học lại câu vừa sai' để nhớ sâu ngay."
          : "Cần ôn kỹ lại các câu sai bên dưới (đã được tự động lưu vào mục Hay sai).";

    el("studyVerdict").textContent = verdict;
    el("studyScoreMeta").textContent =
      `Chủ đề: ${state.topicLabel} · Đạt ${scorePct}% · Chuỗi đúng dài nhất: ${state.maxStreak} · Thời gian: ${window.SPQMUI.formatDuration(durationSec)}`;

    const retryWrongBtn = el("studyRetryWrongBtn");
    if (wrongIds.length > 0) {
      retryWrongBtn.classList.remove("hidden");
      retryWrongBtn.textContent = `🎯 Học lại ${wrongIds.length} câu vừa sai`;
      retryWrongBtn.onclick = () => {
        startStudyWithIds(wrongIds, `Học lại ${wrongIds.length} câu vừa sai`, true, true);
      };
    } else {
      retryWrongBtn.classList.add("hidden");
    }

    const breakdownEl = el("studyTopicBreakdown");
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
    const listEl = el("studyReviewList");
    const storeState = window.SPQMStore.loadState();

    const filtered = state.questions
      .map((item, i) => ({ item, i, g: state.graded[i] }))
      .filter(({ g }) => {
        if (!g) return false;
        if (state.reviewFilter === "wrong") return !g.isCorrect;
        if (state.reviewFilter === "correct") return g.isCorrect;
        return true;
      });

    if (!filtered.length) {
      listEl.innerHTML = `<div class="empty-state"><p>Không có câu hỏi nào trong bộ lọc này.</p></div>`;
      return;
    }

    listEl.innerHTML = filtered.map(({ item, i, g }) => {
      const topic = window.SPQMUI.getTopicById(item.raw.topicId);
      const qStat = storeState.mcqStats[String(item.raw.id)] || {};
      const optsHtml = item.displayOptions.map(opt => {
        let cls = "option-btn";
        if (opt.displayKey === item.correctDisplayKey) cls += " correct";
        else if (opt.displayKey === g.chosen) cls += " wrong";
        return `
          <div class="${cls}" style="cursor:default;">
            <span class="option-letter">${opt.displayKey}</span>
            <span class="option-text">${window.SPQMUI.escapeHtml(opt.text)}</span>
          </div>
        `;
      }).join("");

      return `
        <div class="question-card" style="border-left:4px solid ${g.isCorrect ? "var(--success)" : "var(--danger)"};">
          <div class="question-meta">
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span class="badge ${g.isCorrect ? "badge-success" : "badge-danger"}">
                ${g.isCorrect ? "✓ Đúng" : "✗ Sai"}
              </span>
              <span class="badge badge-primary">Câu #${item.raw.id}</span>
              <span class="badge badge-muted">${window.SPQMUI.escapeHtml(topic.short)}</span>
            </div>
            <button type="button" class="flag-btn ${qStat.starred ? "active" : ""}" data-study-rev-star="${item.raw.id}">
              ${qStat.starred ? "⭐ Đã lưu khó" : "☆ Lưu khó"}
            </button>
          </div>
          <h3 class="question-text" style="font-size:1rem;">${i + 1}. ${window.SPQMUI.escapeHtml(item.raw.question)}</h3>
          <div class="options-list">${optsHtml}</div>
          <div class="feedback-box ${g.isCorrect ? "is-correct" : "is-wrong"}">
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

    listEl.querySelectorAll("[data-study-rev-star]").forEach(btn => {
      btn.addEventListener("click", () => {
        const qid = parseInt(btn.dataset.studyRevStar, 10);
        const starred = window.SPQMStore.toggleStar(qid);
        window.SPQMUI.showToast(starred ? "Đã lưu vào câu khó ⭐" : "Đã bỏ đánh dấu câu khó");
        renderReviewList();
      });
    });
  }

  function returnToSetup() {
    el("studyActiveView").classList.add("hidden");
    el("studyResultView").classList.add("hidden");
    el("studySetupView").classList.remove("hidden");
    updatePresetHints();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleQueryParams() {
    const params = new URLSearchParams(window.location.search);
    const topic = params.get("topic");
    const preset = params.get("preset");
    const autostart = params.get("autostart");

    if (preset === "unmastered" || preset === "weak") {
      selectPreset(preset);
    }
    if (topic) {
      const sel = el("studyTopicFilter");
      if (Array.from(sel.options).some(o => o.value === topic)) {
        sel.value = topic;
      }
    }
    if (autostart === "1") {
      startFromSetup();
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    window.SPQMUI.initShell("study");
    populateTopics();
    updatePresetHints();

    document.querySelectorAll("[data-study-preset]").forEach(btn => {
      btn.addEventListener("click", () => selectPreset(btn.dataset.studyPreset));
    });

    el("startStudyBtn").addEventListener("click", startFromSetup);

    el("studyPrevBtn").addEventListener("click", () => {
      if (state.currentIndex > 0) {
        state.currentIndex -= 1;
        renderQuestion();
        renderPalette();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    el("studyNextBtn").addEventListener("click", () => {
      if (state.currentIndex < state.questions.length - 1) {
        state.currentIndex += 1;
        renderQuestion();
        renderPalette();
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        finishStudySession();
      }
    });

    el("finishStudyBtn").addEventListener("click", finishStudySession);

    el("quitStudyBtn").addEventListener("click", () => {
      if (confirm("Thoát phiên học hiện tại? (Các câu bạn đã trả lời vẫn đã được lưu thống kê.)")) {
        returnToSetup();
      }
    });

    el("studyTogglePaletteBtn").addEventListener("click", () => {
      el("studyPaletteBox").classList.toggle("hidden");
    });

    el("studyRestartBtn").addEventListener("click", () => {
      const ids = state.questions.map(q => q.raw.id);
      const shuffleQs = el("studyShuffleQuestionsChk").checked;
      const shuffleOpts = el("studyShuffleOptionsChk").checked;
      startStudyWithIds(ids, state.topicLabel, shuffleQs, shuffleOpts);
    });

    el("studyNewSetupBtn").addEventListener("click", returnToSetup);

    document.querySelectorAll("[data-study-review]").forEach(btn => {
      btn.addEventListener("click", () => {
        state.reviewFilter = btn.dataset.studyReview;
        document.querySelectorAll("[data-study-review]").forEach(b => b.classList.toggle("active", b === btn));
        renderReviewList();
      });
    });

    // Keyboard shortcuts on desktop (A/B/C/D or 1/2/3/4 to answer, Enter / ArrowRight for next)
    document.addEventListener("keydown", (e) => {
      if (el("studyActiveView").classList.contains("hidden")) return;
      if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
      const key = e.key.toUpperCase();
      const numMap = { "1": "A", "2": "B", "3": "C", "4": "D" };
      const chosenLetter = LETTERS.includes(key) ? key : numMap[key];
      if (chosenLetter && !state.graded[state.currentIndex]) {
        handleAnswer(chosenLetter);
      } else if ((e.key === "Enter" || e.key === "ArrowRight") && state.graded[state.currentIndex]) {
        e.preventDefault();
        el("studyNextBtn").click();
      } else if (e.key === "ArrowLeft" && state.currentIndex > 0) {
        e.preventDefault();
        el("studyPrevBtn").click();
      }
    });

    handleQueryParams();
  });
})();
