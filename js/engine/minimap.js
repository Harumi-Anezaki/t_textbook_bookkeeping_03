(function () {
  window.BokiApp = window.BokiApp || {};

  class Minimap {
    constructor(svgEl, islands, camera) {
      this.svgEl = svgEl;
      this.islands = islands;
      this.camera = camera;
      this.dragging = false;
      this.renderStatic();
      this.bindEvents();
    }

    renderStatic() {
      const rects = this.islands.map((is) => `
        <rect x="${is.x}" y="${is.y}" width="${is.w}" height="${is.h}" rx="120"
          fill="${is.color}" fill-opacity="0.32" stroke="${is.color}" stroke-width="60"/>
      `).join('');
      this.svgEl.innerHTML = `
        <rect x="0" y="0" width="16800" height="11400" fill="#f8fafc"/>
        ${rects}
        <rect id="minimap-viewport-rect" x="0" y="0" width="2000" height="1400"
          fill="rgba(239,68,68,0.12)" stroke="#ef4444" stroke-width="140"/>
      `;
      this.vpRectEl = document.getElementById('minimap-viewport-rect');
    }

    update(camera) {
      if (!this.vpRectEl) return;
      const r = camera.getExactViewRect();
      this.vpRectEl.setAttribute('x', r.x);
      this.vpRectEl.setAttribute('y', r.y);
      this.vpRectEl.setAttribute('width', Math.max(200, r.w));
      this.vpRectEl.setAttribute('height', Math.max(200, r.h));
    }

    jumpFromEvent(e) {
      const box = this.svgEl.getBoundingClientRect();
      const nx = (e.clientX - box.left) / box.width;
      const ny = (e.clientY - box.top) / box.height;
      const wx = Math.max(0, Math.min(window.BokiApp.WORLD_W, nx * window.BokiApp.WORLD_W));
      const wy = Math.max(0, Math.min(window.BokiApp.WORLD_H, ny * window.BokiApp.WORLD_H));
      const pos = this.camera.centerOn(wx, wy, this.camera.scale);
      this.camera.cancelAnim();
      this.camera.tx = pos.tx;
      this.camera.ty = pos.ty;
      this.camera.scheduleApply();
    }

    bindEvents() {
      this.svgEl.addEventListener('pointerdown', (e) => {
        this.dragging = true;
        this.svgEl.setPointerCapture(e.pointerId);
        this.jumpFromEvent(e);
      });
      this.svgEl.addEventListener('pointermove', (e) => {
        if (!this.dragging) return;
        this.jumpFromEvent(e);
      });
      const stop = () => { this.dragging = false; };
      this.svgEl.addEventListener('pointerup', stop);
      this.svgEl.addEventListener('pointercancel', stop);
    }
  }

  window.BokiApp.Minimap = Minimap;
})();
