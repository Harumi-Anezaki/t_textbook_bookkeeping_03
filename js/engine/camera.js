(function () {
  window.BokiApp = window.BokiApp || {};

  const WORLD_W = 16800;
  const WORLD_H = 11400;
  const MIN_SCALE = 0.08;
  const MAX_SCALE = 2.0;

  class Camera {
    constructor(viewportEl, worldEl, onChange) {
      this.viewportEl = viewportEl;
      this.worldEl = worldEl;
      this.onChange = onChange;

      const saved = window.BokiApp.Storage.getState().camera;
      this.tx = Number.isFinite(saved.tx) ? saved.tx : -100;
      this.ty = Number.isFinite(saved.ty) ? saved.ty : -80;
      this.scale = Number.isFinite(saved.scale) ? saved.scale : 0.38;

      this.anim = null;
      this.rafId = null;
      this.saveTimer = null;
      this.isPanning = false;
      this.lastX = 0;
      this.lastY = 0;

      this.bindEvents();
      this.apply();
    }

    getLod() {
      if (this.scale < 0.25) return 0;
      if (this.scale < 0.55) return 1;
      if (this.scale < 0.90) return 2;
      return 3;
    }

    getViewRect(marginPx = 450) {
      const vw = this.viewportEl.clientWidth || window.innerWidth;
      const vh = this.viewportEl.clientHeight || window.innerHeight;
      const wx = (-this.tx) / this.scale;
      const wy = (-this.ty) / this.scale;
      const ww = vw / this.scale;
      const wh = vh / this.scale;
      const m = marginPx / this.scale;
      return { x: wx - m, y: wy - m, w: ww + m * 2, h: wh + m * 2 };
    }

    getExactViewRect() {
      const vw = this.viewportEl.clientWidth || window.innerWidth;
      const vh = this.viewportEl.clientHeight || window.innerHeight;
      return {
        x: (-this.tx) / this.scale,
        y: (-this.ty) / this.scale,
        w: vw / this.scale,
        h: vh / this.scale
      };
    }

    scheduleApply() {
      if (this.rafId) return;
      this.rafId = requestAnimationFrame(() => {
        this.rafId = null;
        this.apply();
      });
    }

    apply() {
      this.worldEl.style.transform = `translate3d(${this.tx.toFixed(1)}px, ${this.ty.toFixed(1)}px, 0) scale(${this.scale.toFixed(4)})`;
      if (this.onChange) this.onChange(this);
      clearTimeout(this.saveTimer);
      this.saveTimer = setTimeout(() => {
        window.BokiApp.Storage.saveCamera(this.tx, this.ty, this.scale);
      }, 300);
    }

    zoomAt(screenX, screenY, factor) {
      this.cancelAnim();
      const nextScale = Math.min(MAX_SCALE, Math.max(MIN_SCALE, this.scale * factor));
      const ratio = nextScale / this.scale;
      this.tx = screenX - (screenX - this.tx) * ratio;
      this.ty = screenY - (screenY - this.ty) * ratio;
      this.scale = nextScale;
      this.scheduleApply();
    }

    panBy(dx, dy) {
      this.cancelAnim();
      this.tx += dx;
      this.ty += dy;
      this.scheduleApply();
    }

    centerOn(worldX, worldY, targetScale) {
      const vw = this.viewportEl.clientWidth || window.innerWidth;
      const vh = this.viewportEl.clientHeight || window.innerHeight;
      const s = targetScale || this.scale;
      return {
        tx: vw / 2 - worldX * s,
        ty: vh / 2 - worldY * s,
        scale: Math.min(MAX_SCALE, Math.max(MIN_SCALE, s))
      };
    }

    flyTo(worldX, worldY, targetScale, durationMs = 420) {
      this.cancelAnim();
      const target = this.centerOn(worldX, worldY, targetScale);
      const start = { tx: this.tx, ty: this.ty, scale: this.scale };
      const t0 = performance.now();
      const step = (now) => {
        const p = Math.min(1, (now - t0) / durationMs);
        const ease = 1 - Math.pow(1 - p, 3);
        this.tx = start.tx + (target.tx - start.tx) * ease;
        this.ty = start.ty + (target.ty - start.ty) * ease;
        this.scale = start.scale + (target.scale - start.scale) * ease;
        this.apply();
        if (p < 1) {
          this.anim = requestAnimationFrame(step);
        } else {
          this.anim = null;
        }
      };
      this.anim = requestAnimationFrame(step);
    }

    fitOverview() {
      const vw = this.viewportEl.clientWidth || window.innerWidth;
      const vh = this.viewportEl.clientHeight || window.innerHeight;
      const s = Math.min((vw - 80) / WORLD_W, (vh - 120) / WORLD_H);
      this.flyTo(WORLD_W / 2, WORLD_H / 2, Math.max(MIN_SCALE, s), 450);
    }

    cancelAnim() {
      if (this.anim) {
        cancelAnimationFrame(this.anim);
        this.anim = null;
      }
    }

    bindEvents() {
      const vp = this.viewportEl;

      vp.addEventListener('pointerdown', (e) => {
        if (e.button !== 0 && e.button !== 1) return;
        const interactive = e.target.closest('button, input, select, textarea, label, .quiz-box');
        if (interactive) return;
        this.isPanning = true;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        vp.classList.add('is-panning');
        vp.setPointerCapture(e.pointerId);
      });

      vp.addEventListener('pointermove', (e) => {
        if (!this.isPanning) return;
        const dx = e.clientX - this.lastX;
        const dy = e.clientY - this.lastY;
        this.lastX = e.clientX;
        this.lastY = e.clientY;
        this.panBy(dx, dy);
      });

      const endPan = () => {
        if (!this.isPanning) return;
        this.isPanning = false;
        vp.classList.remove('is-panning');
      };
      vp.addEventListener('pointerup', endPan);
      vp.addEventListener('pointercancel', endPan);

      vp.addEventListener('wheel', (e) => {
        const scrollable = e.target.closest('.card-body');
        if (scrollable && !e.ctrlKey && !e.metaKey) {
          const canScroll = scrollable.scrollHeight > scrollable.clientHeight + 2;
          if (canScroll) {
            const atTop = scrollable.scrollTop <= 0 && e.deltaY < 0;
            const atBottom = scrollable.scrollTop + scrollable.clientHeight >= scrollable.scrollHeight - 1 && e.deltaY > 0;
            if (!atTop && !atBottom && this.scale >= 0.65) {
              return; // allow internal card scroll when zoomed in
            }
          }
        }
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.13 : 1 / 1.13;
        this.zoomAt(e.clientX, e.clientY, factor);
      }, { passive: false });

      window.addEventListener('resize', () => this.scheduleApply());
    }
  }

  window.BokiApp.Camera = Camera;
  window.BokiApp.WORLD_W = WORLD_W;
  window.BokiApp.WORLD_H = WORLD_H;
})();
