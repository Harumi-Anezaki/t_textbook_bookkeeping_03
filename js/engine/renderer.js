(function () {
  window.BokiApp = window.BokiApp || {};

  const TYPE_META = {
    concept: { label: '解説', accent: '#2563eb' },
    journal: { label: '仕訳', accent: '#059669' },
    diagram: { label: '図表', accent: '#7c3aed' },
    quiz: { label: '確認問題', accent: '#ea580c' }
  };

  class Renderer {
    constructor(islands, cards, edges) {
      this.islands = islands;
      this.cards = cards;
      this.edges = edges;
      this.cardMap = new Map(cards.map((c) => [c.id, c]));
      this.islandMap = new Map(islands.map((is) => [is.id, is]));

      this.zonesLayer = document.getElementById('zones-layer');
      this.edgesLayer = document.getElementById('edges-layer');
      this.islandsLayer = document.getElementById('islands-layer');
      this.cardsLayer = document.getElementById('cards-layer');

      this.spatial = new window.BokiApp.SpatialIndex(1000);
      cards.forEach((c) => this.spatial.add(c));

      this.mounted = new Map(); // cardId -> HTMLElement
      this.bodyCache = new Map(); // cardId -> rendered HTML string
      this.currentLod = -1;

      this.renderZones();
      this.renderIslands();
      this.renderEdges();
    }

    renderZones() {
      const zones = [
        { x: 180, y: 180, w: 4650, h: 10980, color: '#2563eb', bg: 'rgba(37,99,235,0.035)', title: '西エリア：簿記3級 基礎大陸', sub: 'ゼロから学ぶ仕訳・T勘定・決算・精算表（島01〜04）' },
        { x: 5150, y: 180, w: 11450, h: 5250, color: '#059669', bg: 'rgba(5,150,105,0.035)', title: '北東エリア：商業簿記2級', sub: '第1〜3問対策（配点60点）｜右上のラスボスが連結会計（島05〜13）' },
        { x: 5150, y: 5650, w: 11450, h: 5510, color: '#ea580c', bg: 'rgba(234,88,12,0.035)', title: '南東エリア：工業簿記2級', sub: '第4〜5問対策（配点40点）｜右下のゴールが直接原価・CVP（島14〜22）' }
      ];
      this.zonesLayer.innerHTML = zones.map((z) => `
        <div class="zone-backdrop" style="left:${z.x}px;top:${z.y}px;width:${z.w}px;height:${z.h}px;background:${z.bg};border-color:${z.color}44;">
          <div class="zone-backdrop-title" style="color:${z.color}">${z.title}</div>
          <div class="zone-backdrop-sub" style="color:${z.color}">${z.sub}</div>
        </div>
      `).join('');
    }

    renderIslands() {
      this.islandsLayer.innerHTML = this.islands.map((is) => `
        <section class="island-frame" data-island-id="${is.id}"
          style="left:${is.x}px;top:${is.y}px;width:${is.w}px;height:${is.h}px;--island-color:${is.color};--island-bg:${is.bg};">
          <div class="island-header" data-fly-island="${is.id}">
            <div class="island-header-left">
              <span class="island-num">島${String(is.order).padStart(2, '0')}</span>
              <div>
                <h2 class="island-title">${is.title}</h2>
                <p class="island-subtitle">${is.subtitle}</p>
              </div>
            </div>
            <span class="island-progress-badge" id="isl-prog-${is.id}">0 / 0</span>
          </div>
        </section>
      `).join('');
      this.updateProgressUI();
    }

    renderEdges() {
      const defs = `
        <defs>
          <marker id="edge-arrow-route" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="9" markerHeight="9" orient="auto">
            <path d="M0,1 L12,6 L0,11 z" fill="#2563eb"/>
          </marker>
          <marker id="edge-arrow-rel" viewBox="0 0 12 12" refX="10" refY="6" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M0,1 L12,6 L0,11 z" fill="#64748b"/>
          </marker>
        </defs>
      `;

      const paths = this.edges.map((e) => {
        const from = this.islandMap.get(e.from) || this.cardMap.get(e.from);
        const to = this.islandMap.get(e.to) || this.cardMap.get(e.to);
        if (!from || !to) return '';
        const x1 = from.x + from.w / 2;
        const y1 = from.y + from.h / 2;
        const x2 = to.x + to.w / 2;
        const y2 = to.y + to.h / 2;
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 - (e.curve || 0);
        const isRoute = e.kind === 'route';
        const stroke = isRoute ? '#2563eb' : '#64748b';
        const sw = isRoute ? 6 : 3.5;
        const dash = isRoute ? '' : 'stroke-dasharray="14,10"';
        const marker = isRoute ? 'url(#edge-arrow-route)' : 'url(#edge-arrow-rel)';
        const label = e.label
          ? `<text class="edge-label" x="${mx}" y="${my - 10}" text-anchor="middle" font-size="22" font-weight="800" fill="${stroke}" paint-order="stroke" stroke="#f4f6f9" stroke-width="6">${e.label}</text>`
          : '';
        return `<path d="M ${x1} ${y1} Q ${mx} ${my} ${x2} ${y2}" fill="none" stroke="${stroke}" stroke-width="${sw}" ${dash} opacity="${isRoute ? 0.45 : 0.55}" marker-end="${marker}"/>${label}`;
      }).join('');

      this.edgesLayer.innerHTML = defs + paths;
    }

    buildCardBodyHTML(card) {
      if (this.bodyCache.has(card.id)) return this.bodyCache.get(card.id);
      const C = window.BokiApp.Components;
      const html = (card.blocks || []).map((b) => {
        switch (b.type) {
          case 'p': return `<p class="boki-p">${b.text}</p>`;
          case 'ul': return `<ul class="boki-ul">${(b.items || []).map((it) => `<li>${it}</li>`).join('')}</ul>`;
          case 'point': return `<div class="point-box"><strong>ポイント：</strong>${b.text}</div>`;
          case 'formula': return `<div class="formula-box">${b.text}</div>`;
          case 'revision': return `<div class="revision-note"><strong>2027年度改定注記：</strong>${b.text}</div>`;
          case 'journal': return C.journal(b);
          case 'tAccount': return C.tAccount(b);
          case 'worksheet': return C.worksheet(b);
          case 'consolidation': return C.consolidation(b);
          case 'statements': return C.statements(b);
          case 'costBox': return C.costBox(b);
          case 'schlatter': return C.schlatter(b);
          case 'varianceBox': return C.varianceBox(b);
          case 'cvpChart': return C.cvpChart(b);
          case 'quiz': return C.quizInline(b, card.id);
          default: return '';
        }
      }).join('');
      this.bodyCache.set(card.id, html);
      return html;
    }

    createCardElement(card, lod) {
      const meta = TYPE_META[card.type] || TYPE_META.concept;
      const done = window.BokiApp.Storage.isDone(card.id);
      const stars = '★'.repeat(card.importance || 2);
      const revBadge = card.revision2027 ? `<span class="badge-2027">2027改定注記</span>` : '';

      const el = document.createElement('article');
      el.className = 'boki-card' + (done ? ' is-done' : '');
      el.dataset.cardId = card.id;
      el.style.left = card.x + 'px';
      el.style.top = card.y + 'px';
      el.style.width = card.w + 'px';
      el.style.height = card.h + 'px';
      el.style.setProperty('--card-accent', meta.accent);

      el.innerHTML = `
        <div class="card-head" data-fly-card="${card.id}">
          <div>
            <div class="card-meta-row">
              <span class="card-type-tag">${meta.label}</span>
              <span class="card-stars">${stars}</span>
              ${revBadge}
            </div>
            <h3 class="card-title">${card.title}</h3>
          </div>
          <button type="button" class="card-done-btn" data-toggle-done="${card.id}" title="習得チェック">✓</button>
        </div>
        <div class="card-summary-lod1">${card.summary || ''}</div>
        <div class="card-body"></div>
      `;

      if (lod >= 2) {
        el.querySelector('.card-body').innerHTML = this.buildCardBodyHTML(card);
        el.dataset.hydrated = '1';
      }
      return el;
    }

    update(camera) {
      const lod = camera.getLod();
      if (lod !== this.currentLod) {
        this.currentLod = lod;
        document.body.dataset.lod = String(lod);
      }

      // LOD 0（世界地図）ではカードDOMを全アンマウントして極限まで軽量化
      if (lod === 0) {
        if (this.mounted.size > 0) {
          this.mounted.forEach((el) => el.remove());
          this.mounted.clear();
        }
        return 0;
      }

      const viewRect = camera.getViewRect(450);
      const visible = this.spatial.query(viewRect);
      const visibleIds = new Set(visible.map((c) => c.id));

      // 画面外カードのアンマウント
      for (const [id, el] of this.mounted.entries()) {
        if (!visibleIds.has(id)) {
          el.remove();
          this.mounted.delete(id);
        }
      }

      // 画面内カードのマウント & LOD2以上での遅延ハイドレーション
      const frag = document.createDocumentFragment();
      for (let i = 0; i < visible.length; i++) {
        const card = visible[i];
        let el = this.mounted.get(card.id);
        if (!el) {
          el = this.createCardElement(card, lod);
          this.mounted.set(card.id, el);
          frag.appendChild(el);
        } else if (lod >= 2 && el.dataset.hydrated !== '1') {
          el.querySelector('.card-body').innerHTML = this.buildCardBodyHTML(card);
          el.dataset.hydrated = '1';
        }
      }
      if (frag.childNodes.length > 0) {
        this.cardsLayer.appendChild(frag);
      }
      return this.mounted.size;
    }

    refreshCardDoneState(cardId) {
      const el = this.mounted.get(cardId);
      if (el) {
        el.classList.toggle('is-done', window.BokiApp.Storage.isDone(cardId));
      }
      this.updateProgressUI();
    }

    updateProgressUI() {
      const counts = new Map();
      let totalAll = 0;
      let doneAll = 0;

      this.cards.forEach((c) => {
        totalAll++;
        const done = window.BokiApp.Storage.isDone(c.id);
        if (done) doneAll++;
        const cur = counts.get(c.islandId) || { d: 0, t: 0 };
        cur.t++;
        if (done) cur.d++;
        counts.set(c.islandId, cur);
      });

      this.islands.forEach((is) => {
        const st = counts.get(is.id) || { d: 0, t: 0 };
        const badge = document.getElementById('isl-prog-' + is.id);
        if (badge) badge.textContent = `${st.d} / ${st.t} 習得`;
      });

      const pct = totalAll ? Math.round((doneAll / totalAll) * 100) : 0;
      const txt = document.getElementById('global-progress-text');
      const fill = document.getElementById('global-progress-fill');
      if (txt) txt.textContent = `習得 ${doneAll}/${totalAll} (${pct}%)`;
      if (fill) fill.style.width = pct + '%';
    }
  }

  window.BokiApp.Renderer = Renderer;
})();
