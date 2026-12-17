(function () {
  window.BokiApp = window.BokiApp || {};

  class SpatialIndex {
    constructor(cellSize = 1000) {
      this.cellSize = cellSize;
      this.cells = new Map();
      this.items = [];
    }

    add(item) {
      this.items.push(item);
      const minX = Math.floor(item.x / this.cellSize);
      const maxX = Math.floor((item.x + item.w) / this.cellSize);
      const minY = Math.floor(item.y / this.cellSize);
      const maxY = Math.floor((item.y + item.h) / this.cellSize);
      for (let cx = minX; cx <= maxX; cx++) {
        for (let cy = minY; cy <= maxY; cy++) {
          const key = cx + ',' + cy;
          let bucket = this.cells.get(key);
          if (!bucket) {
            bucket = [];
            this.cells.set(key, bucket);
          }
          bucket.push(item);
        }
      }
    }

    query(rect) {
      const minX = Math.floor(rect.x / this.cellSize);
      const maxX = Math.floor((rect.x + rect.w) / this.cellSize);
      const minY = Math.floor(rect.y / this.cellSize);
      const maxY = Math.floor((rect.y + rect.h) / this.cellSize);
      const seen = new Set();
      const result = [];
      for (let cx = minX; cx <= maxX; cx++) {
        for (let cy = minY; cy <= maxY; cy++) {
          const bucket = this.cells.get(cx + ',' + cy);
          if (!bucket) continue;
          for (let i = 0; i < bucket.length; i++) {
            const it = bucket[i];
            if (seen.has(it.id)) continue;
            seen.add(it.id);
            if (
              it.x + it.w >= rect.x &&
              it.x <= rect.x + rect.w &&
              it.y + it.h >= rect.y &&
              it.y <= rect.y + rect.h
            ) {
              result.push(it);
            }
          }
        }
      }
      return result;
    }
  }

  window.BokiApp.SpatialIndex = SpatialIndex;
})();
