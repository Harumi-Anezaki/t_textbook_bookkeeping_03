(function () {
  window.BokiApp = window.BokiApp || {};

  const LOD_LABELS = {
    0: 'LOD0 世界地図',
    1: 'LOD1 島俯瞰',
    2: 'LOD2 標準学習',
    3: 'LOD3 精読・演習'
  };

  document.addEventListener('DOMContentLoaded', () => {
    const islands = window.BokiApp.ISLANDS || [];
    const cards = window.BokiApp.CARDS || [];
    const edges = window.BokiApp.EDGES || [];

    const viewportEl = document.getElementById('viewport');
    const worldEl = document.getElementById('world');
    const minimapSvg = document.getElementById('minimap-svg');
    const zoomReadout = document.getElementById('zoom-readout');
    const lodBadge = document.getElementById('lod-badge');
    const perfReadout = document.getElementById('perf-readout');
    const edgesLayer = document.getElementById('edges-layer');
    const toggleEdgesBtn = document.getElementById('btn-toggle-edges');

    const renderer = new window.BokiApp.Renderer(islands, cards, edges);
    let minimap = null;

    const camera = new window.BokiApp.Camera(viewportEl, worldEl, (cam) => {
      const mountedCount = renderer.update(cam);
      if (minimap) minimap.update(cam);
      zoomReadout.textContent = Math.round(cam.scale * 100) + '%';
      lodBadge.textContent = LOD_LABELS[cam.getLod()] || '';
      perfReadout.textContent = `DOM: ${mountedCount}/${cards.length}`;
    });

    minimap = new window.BokiApp.Minimap(minimapSvg, islands, camera);
    const routeNav = new window.BokiApp.RouteNav(islands, cards, camera);

    // 初回描画
    const params = new URLSearchParams(window.location.search);
    const qView = params.get('view');
    const qIsland = params.get('island');
    const qCard = params.get('card');
    if (qView === 'overview') {
      const s = Math.min((window.innerWidth - 80) / window.BokiApp.WORLD_W, (window.innerHeight - 120) / window.BokiApp.WORLD_H);
      const pos = camera.centerOn(window.BokiApp.WORLD_W / 2, window.BokiApp.WORLD_H / 2, Math.max(0.08, s));
      camera.tx = pos.tx; camera.ty = pos.ty; camera.scale = pos.scale;
    } else if (qCard) {
      const target = cards.find((c) => c.id === qCard);
      if (target) {
        const pos = camera.centerOn(target.x + target.w / 2, target.y + target.h / 2, 0.95);
        camera.tx = pos.tx; camera.ty = pos.ty; camera.scale = pos.scale;
      }
    } else if (qIsland) {
      const target = islands.find((is) => is.id === qIsland);
      if (target) {
        const fitS = Math.min((window.innerWidth - 100) / target.w, (window.innerHeight - 140) / target.h, 0.85);
        const pos = camera.centerOn(target.x + target.w / 2, target.y + target.h / 2, Math.max(0.35, fitS));
        camera.tx = pos.tx; camera.ty = pos.ty; camera.scale = pos.scale;
      }
    }
    camera.apply();

    // 関連矢印表示切替
    let showEdges = window.BokiApp.Storage.getState().showEdges !== false;
    const syncEdgesBtn = () => {
      edgesLayer.classList.toggle('is-hidden', !showEdges);
      toggleEdgesBtn.textContent = showEdges ? '関連矢印 ON' : '関連矢印 OFF';
    };
    syncEdgesBtn();
    toggleEdgesBtn.addEventListener('click', () => {
      showEdges = !showEdges;
      window.BokiApp.Storage.setShowEdges(showEdges);
      syncEdgesBtn();
    });

    // ボタン操作
    document.getElementById('btn-zoom-in').addEventListener('click', () => {
      camera.zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1.25);
    });
    document.getElementById('btn-zoom-out').addEventListener('click', () => {
      camera.zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1 / 1.25);
    });
    document.getElementById('btn-overview').addEventListener('click', () => {
      camera.fitOverview();
    });

    // 進捗エクスポート／インポート
    document.getElementById('btn-export-progress').addEventListener('click', () => {
      const blob = new Blob([window.BokiApp.Storage.exportJSON()], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'boki2_progress.json';
      a.click();
      URL.revokeObjectURL(url);
    });

    document.getElementById('input-import-progress').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.BokiApp.Storage.importJSON(reader.result);
          renderer.updateProgressUI();
          renderer.mounted.forEach((_, id) => renderer.refreshCardDoneState(id));
          alert('進捗データを読み込みました。');
        } catch (err) {
          alert('JSONの読み込みに失敗しました。');
        }
      };
      reader.readAsText(file);
    });

    // カード習得チェック & ダブルクリック飛行
    worldEl.addEventListener('click', (e) => {
      const doneBtn = e.target.closest('[data-toggle-done]');
      if (doneBtn) {
        const id = doneBtn.dataset.toggleDone;
        window.BokiApp.Storage.toggleDone(id);
        renderer.refreshCardDoneState(id);
      }
    });

    worldEl.addEventListener('dblclick', (e) => {
      const cardHead = e.target.closest('[data-fly-card]');
      if (cardHead) {
        routeNav.goToCard(cardHead.dataset.flyCard);
        return;
      }
      const islHead = e.target.closest('[data-fly-island]');
      if (islHead) {
        routeNav.goToIslandById(islHead.dataset.flyIsland);
      }
    });

    // クイズ正解時の自動習得マーク
    window.BokiApp.onCardAutoDone = (cardId) => {
      if (!window.BokiApp.Storage.isDone(cardId)) {
        window.BokiApp.Storage.setDone(cardId, true);
        renderer.refreshCardDoneState(cardId);
      }
    };

    // キーボードショートカット
    document.addEventListener('keydown', (e) => {
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === '0') camera.fitOverview();
      else if (e.key === '+' || e.key === '=') camera.zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1.25);
      else if (e.key === '-') camera.zoomAt(window.innerWidth / 2, window.innerHeight / 2, 1 / 1.25);
      else if (e.key === 'ArrowRight') routeNav.goToIsland(routeNav.currentIndex + 1);
      else if (e.key === 'ArrowLeft') routeNav.goToIsland(routeNav.currentIndex - 1);
    });

    // テスト・デバッグ用フック
    window.BokiApp.instance = { camera, renderer, minimap, routeNav };
  });
})();
