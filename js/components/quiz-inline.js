(function () {
  window.BokiApp = window.BokiApp || {};
  window.BokiApp.Components = window.BokiApp.Components || {};

  window.BokiApp.Components.quizInline = function (data, cardId) {
    const qid = data.id || (cardId + '_q');
    const saved = window.BokiApp.Storage.getQuizResult(qid);

    if (data.kind === 'number') {
      const val = saved ? saved.answer : '';
      const fb = saved
        ? `<div class="quiz-feedback ${saved.correct ? 'ok' : 'ng'}">${saved.correct ? '✅ 正解！' : '❌ 不正解（正解：' + data.answer.toLocaleString() + (data.unit || '') + '）'}<br>${data.explain}</div>`
        : '';
      return `
        <div class="quiz-box lod3-only" data-quiz-id="${qid}" data-card-id="${cardId}" data-kind="number" data-answer="${data.answer}" data-unit="${data.unit || ''}" data-explain="${encodeURIComponent(data.explain)}">
          <p class="quiz-q">Q. ${data.question}</p>
          <div class="quiz-input-row">
            <input type="text" class="quiz-num-input" value="${val}" placeholder="半角数字で入力（例: ${data.placeholder || '10000'}）" />
            <span>${data.unit || '円'}</span>
            <button type="button" class="quiz-check-btn">判定</button>
          </div>
          <div class="quiz-fb-slot">${fb}</div>
        </div>
      `;
    }

    // 選択式（4択・仕訳選択）
    const optsHtml = (data.options || []).map((opt, idx) => {
      let cls = 'quiz-opt-btn';
      if (saved) {
        if (idx === data.answerIndex) cls += ' is-correct';
        else if (saved.answer === idx && !saved.correct) cls += ' is-wrong';
      }
      return `<button type="button" class="${cls}" data-opt-idx="${idx}">${opt}</button>`;
    }).join('');

    const fb = saved
      ? `<div class="quiz-feedback ${saved.correct ? 'ok' : 'ng'}">${saved.correct ? '✅ 正解！' : '❌ もう一度確認しよう！'}<br>${data.explain}</div>`
      : '';

    return `
      <div class="quiz-box lod3-only" data-quiz-id="${qid}" data-card-id="${cardId}" data-kind="choice" data-answer-idx="${data.answerIndex}" data-explain="${encodeURIComponent(data.explain)}">
        <p class="quiz-q">Q. ${data.question}</p>
        <div class="quiz-options">${optsHtml}</div>
        <div class="quiz-fb-slot">${fb}</div>
      </div>
    `;
  };

  // イベント委譲でキャンバス上の全インライン問題を処理
  document.addEventListener('click', (e) => {
    const optBtn = e.target.closest('.quiz-opt-btn');
    if (optBtn) {
      const box = optBtn.closest('.quiz-box');
      const qid = box.dataset.quizId;
      const cardId = box.dataset.cardId;
      const chosen = Number(optBtn.dataset.optIdx);
      const ans = Number(box.dataset.answerIdx);
      const explain = decodeURIComponent(box.dataset.explain || '');
      const ok = chosen === ans;
      window.BokiApp.Storage.setQuizResult(qid, ok, chosen);

      box.querySelectorAll('.quiz-opt-btn').forEach((b, i) => {
        b.classList.remove('is-correct', 'is-wrong');
        if (i === ans) b.classList.add('is-correct');
        else if (i === chosen && !ok) b.classList.add('is-wrong');
      });
      box.querySelector('.quiz-fb-slot').innerHTML =
        `<div class="quiz-feedback ${ok ? 'ok' : 'ng'}">${ok ? '✅ 正解！' : '❌ 惜しい！解説をチェックしよう。'}<br>${explain}</div>`;
      if (ok && window.BokiApp.onCardAutoDone) window.BokiApp.onCardAutoDone(cardId);
      return;
    }

    const checkBtn = e.target.closest('.quiz-check-btn');
    if (checkBtn) {
      const box = checkBtn.closest('.quiz-box');
      const qid = box.dataset.quizId;
      const cardId = box.dataset.cardId;
      const input = box.querySelector('.quiz-num-input');
      const raw = (input.value || '').replace(/[,，\s円%個]/g, '');
      const userNum = Number(raw);
      const ans = Number(box.dataset.answer);
      const unit = box.dataset.unit || '';
      const explain = decodeURIComponent(box.dataset.explain || '');
      const ok = raw !== '' && Math.abs(userNum - ans) < 0.01;
      window.BokiApp.Storage.setQuizResult(qid, ok, raw);

      box.querySelector('.quiz-fb-slot').innerHTML =
        `<div class="quiz-feedback ${ok ? 'ok' : 'ng'}">${ok ? '✅ 正解！' : '❌ 不正解（正解：' + ans.toLocaleString('ja-JP') + unit + '）'}<br>${explain}</div>`;
      if (ok && window.BokiApp.onCardAutoDone) window.BokiApp.onCardAutoDone(cardId);
    }
  });
})();
