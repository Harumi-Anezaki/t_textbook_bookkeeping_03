(function () {
  window.BokiApp = window.BokiApp || {};
  const STORAGE_KEY = 'boki2_2d_canvas_state_v1';

  const defaultState = {
    doneCards: {},
    quizResults: {},
    camera: { tx: -100, ty: -80, scale: 0.38 },
    showEdges: true
  };

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return JSON.parse(JSON.stringify(defaultState));
      const parsed = JSON.parse(raw);
      return Object.assign(JSON.parse(JSON.stringify(defaultState)), parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(defaultState));
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // ignore quota errors
    }
  }

  window.BokiApp.Storage = {
    getState() { return state; },
    isDone(cardId) { return !!state.doneCards[cardId]; },
    toggleDone(cardId) {
      if (state.doneCards[cardId]) delete state.doneCards[cardId];
      else state.doneCards[cardId] = Date.now();
      save();
      return !!state.doneCards[cardId];
    },
    setDone(cardId, val) {
      if (val) state.doneCards[cardId] = Date.now();
      else delete state.doneCards[cardId];
      save();
    },
    getQuizResult(quizId) { return state.quizResults[quizId] || null; },
    setQuizResult(quizId, correct, answer) {
      state.quizResults[quizId] = { correct: !!correct, answer: answer, ts: Date.now() };
      save();
    },
    saveCamera(tx, ty, scale) {
      state.camera = { tx, ty, scale };
      save();
    },
    setShowEdges(flag) {
      state.showEdges = !!flag;
      save();
    },
    exportJSON() {
      return JSON.stringify(state, null, 2);
    },
    importJSON(text) {
      const parsed = JSON.parse(text);
      state = Object.assign(JSON.parse(JSON.stringify(defaultState)), parsed);
      save();
      return state;
    }
  };
})();
