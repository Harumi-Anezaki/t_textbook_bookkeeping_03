(function () {
  window.BokiApp = window.BokiApp || {};

  class RouteNav {
    constructor(islands, cards, camera) {
      this.islands = islands.slice().sort((a, b) => a.order - b.order);
      this.cards = cards;
      this.camera = camera;
      this.currentIndex = 0;

      this.selectEl = document.getElementById('island-jump-select');
      this.prevBtn = document.getElementById('btn-prev-island');
      this.nextBtn = document.getElementById('btn-next-island');
      this.searchInput = document.getElementById('search-input');
      this.searchResults = document.getElementById('search-results');

      this.populateSelect();
      this.bindEvents();
    }

    populateSelect() {
      this.selectEl.innerHTML = this.islands.map((is, idx) =>
        `<option value="${idx}">島${String(is.order).padStart(2, '0')}｜${is.title}</option>`
      ).join('');
    }

    goToIsland(index) {
      const clamped = Math.max(0, Math.min(this.islands.length - 1, index));
      this.currentIndex = clamped;
      this.selectEl.value = String(clamped);
      const is = this.islands[clamped];
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const fitScale = Math.min((vw - 120) / is.w, (vh - 160) / is.h, 0.72);
      this.camera.flyTo(is.x + is.w / 2, is.y + is.h / 2, Math.max(0.32, fitScale), 450);
    }

    goToIslandById(id) {
      const idx = this.islands.findIndex((is) => is.id === id);
      if (idx >= 0) this.goToIsland(idx);
    }

    goToCard(cardId) {
      const card = this.cards.find((c) => c.id === cardId);
      if (!card) return;
      const idx = this.islands.findIndex((is) => is.id === card.islandId);
      if (idx >= 0) {
        this.currentIndex = idx;
        this.selectEl.value = String(idx);
      }
      this.camera.flyTo(card.x + card.w / 2, card.y + card.h / 2, 1.0, 420);
    }

    bindEvents() {
      this.selectEl.addEventListener('change', () => this.goToIsland(Number(this.selectEl.value)));
      this.prevBtn.addEventListener('click', () => this.goToIsland(this.currentIndex - 1));
      this.nextBtn.addEventListener('click', () => this.goToIsland(this.currentIndex + 1));

      this.searchInput.addEventListener('input', () => {
        const q = this.searchInput.value.trim().toLowerCase();
        if (!q) {
          this.searchResults.hidden = true;
          this.searchResults.innerHTML = '';
          return;
        }
        const matches = this.cards.filter((c) => {
          const hay = (c.title + ' ' + (c.summary || '') + ' ' + (c.keywords || '')).toLowerCase();
          return hay.includes(q);
        }).slice(0, 14);

        if (matches.length === 0) {
          this.searchResults.innerHTML = `<div class="search-result-item">該当する論点が見つかりません</div>`;
          this.searchResults.hidden = false;
          return;
        }

        const islMap = new Map(this.islands.map((is) => [is.id, is]));
        this.searchResults.innerHTML = matches.map((c) => {
          const is = islMap.get(c.islandId);
          return `
            <div class="search-result-item" data-jump-card="${c.id}">
              <strong>${c.title}</strong>
              <span class="search-result-island">島${String(is.order).padStart(2, '0')}｜${is.title}</span>
            </div>
          `;
        }).join('');
        this.searchResults.hidden = false;
      });

      this.searchResults.addEventListener('click', (e) => {
        const item = e.target.closest('[data-jump-card]');
        if (!item) return;
        this.goToCard(item.dataset.jumpCard);
        this.searchResults.hidden = true;
        this.searchInput.value = '';
      });

      document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-box')) {
          this.searchResults.hidden = true;
        }
      });
    }
  }

  window.BokiApp.RouteNav = RouteNav;
})();
