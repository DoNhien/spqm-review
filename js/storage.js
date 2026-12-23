/* SPQM Study State & Mistake Bank Storage (localStorage) */
(function () {
  const STORAGE_KEY = "spqm_review_state_v1";

  function defaultState() {
    return {
      version: 1,
      theme: "light", // 'light' | 'dark'
      mcqStats: {},   // { [id]: { attempts, correct, wrong, streak, lastResult, lastAt, lastWrongAt, starred, resolved } }
      attempts: [],   // [{ id, date, mode, topicLabel, total, correct, scorePct, durationSec, wrongIds: [] }]
      writtenMastered: {
        short: [],    // [1, 2, ...]
        essay: []     // ["1-a", "1-b", ...]
      },
      writtenPrefs: {
        hideAnswers: false,
        showVi: true
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed, {
        mcqStats: parsed.mcqStats || {},
        attempts: Array.isArray(parsed.attempts) ? parsed.attempts : [],
        writtenMastered: Object.assign({ short: [], essay: [] }, parsed.writtenMastered || {}),
        writtenPrefs: Object.assign({ hideAnswers: false, showVi: true }, parsed.writtenPrefs || {})
      });
    } catch (e) {
      return defaultState();
    }
  }

  function saveState(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Unable to save state to localStorage:", e);
    }
  }

  function getQuestionStat(state, qId) {
    const key = String(qId);
    if (!state.mcqStats[key]) {
      state.mcqStats[key] = {
        attempts: 0,
        correct: 0,
        wrong: 0,
        streak: 0,
        lastResult: null,
        lastAt: null,
        lastWrongAt: null,
        starred: false,
        resolved: false
      };
    }
    return state.mcqStats[key];
  }

  function recordAnswer(qId, isCorrect) {
    const state = loadState();
    const stat = getQuestionStat(state, qId);
    const now = Date.now();
    stat.attempts += 1;
    stat.lastAt = now;
    if (isCorrect) {
      stat.correct += 1;
      stat.streak = (stat.streak || 0) + 1;
      stat.lastResult = "correct";
      // Auto-mark resolved if answered right 2 times in a row after being wrong
      if (stat.wrong > 0 && stat.streak >= 2) {
        stat.resolved = true;
      }
    } else {
      stat.wrong += 1;
      stat.streak = 0;
      stat.lastResult = "wrong";
      stat.lastWrongAt = now;
      stat.resolved = false;
    }
    saveState(state);
    return stat;
  }

  function recordExamAttempt(attempt) {
    const state = loadState();
    const entry = Object.assign({
      id: "att_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      date: Date.now()
    }, attempt);
    state.attempts.unshift(entry);
    if (state.attempts.length > 50) {
      state.attempts = state.attempts.slice(0, 50);
    }
    saveState(state);
    return entry;
  }

  function toggleStar(qId) {
    const state = loadState();
    const stat = getQuestionStat(state, qId);
    stat.starred = !stat.starred;
    saveState(state);
    return stat.starred;
  }

  function setResolved(qId, resolved) {
    const state = loadState();
    const stat = getQuestionStat(state, qId);
    stat.resolved = !!resolved;
    if (!resolved) stat.streak = 0;
    saveState(state);
    return stat;
  }

  function getWeakQuestionIds(mode) {
    // mode: 'active' (wrong > 0 and not resolved), 'all_wrong' (wrong > 0), 'starred', 'any_weak' (active or starred)
    const state = loadState();
    const ids = [];
    const list = window.SPQM_MCQS || [];
    for (const q of list) {
      const s = state.mcqStats[String(q.id)];
      if (!s) continue;
      if (mode === "active" && s.wrong > 0 && !s.resolved) ids.push(q.id);
      else if (mode === "all_wrong" && s.wrong > 0) ids.push(q.id);
      else if (mode === "starred" && s.starred) ids.push(q.id);
      else if (mode === "any_weak" && ((s.wrong > 0 && !s.resolved) || s.starred)) ids.push(q.id);
    }
    // Sort by most wrong & highest error rate first
    ids.sort((a, b) => {
      const sa = state.mcqStats[String(a)] || { wrong: 0, attempts: 1 };
      const sb = state.mcqStats[String(b)] || { wrong: 0, attempts: 1 };
      if (sb.wrong !== sa.wrong) return sb.wrong - sa.wrong;
      const ra = sa.attempts ? sa.wrong / sa.attempts : 0;
      const rb = sb.attempts ? sb.wrong / sb.attempts : 0;
      return rb - ra;
    });
    return ids;
  }

  function toggleWrittenMastered(kind, key) {
    const state = loadState();
    const arr = state.writtenMastered[kind] || [];
    const idx = arr.indexOf(key);
    let mastered = false;
    if (idx >= 0) {
      arr.splice(idx, 1);
      mastered = false;
    } else {
      arr.push(key);
      mastered = true;
    }
    state.writtenMastered[kind] = arr;
    saveState(state);
    return mastered;
  }

  function updateWrittenPrefs(partial) {
    const state = loadState();
    state.writtenPrefs = Object.assign(state.writtenPrefs, partial);
    saveState(state);
    return state.writtenPrefs;
  }

  function setTheme(theme) {
    const state = loadState();
    state.theme = theme;
    saveState(state);
  }

  function exportData() {
    return JSON.stringify(loadState(), null, 2);
  }

  function importData(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== "object" || (!parsed.mcqStats && !parsed.attempts)) {
      throw new Error("Tệp dữ liệu không đúng định dạng SPQM Review.");
    }
    const merged = Object.assign(defaultState(), parsed);
    saveState(merged);
    return merged;
  }

  function resetProgress() {
    const current = loadState();
    const fresh = defaultState();
    fresh.theme = current.theme;
    saveState(fresh);
    return fresh;
  }

  window.SPQMStore = {
    loadState,
    saveState,
    getQuestionStat,
    recordAnswer,
    recordExamAttempt,
    toggleStar,
    setResolved,
    getWeakQuestionIds,
    toggleWrittenMastered,
    updateWrittenPrefs,
    setTheme,
    exportData,
    importData,
    resetProgress
  };
})();
