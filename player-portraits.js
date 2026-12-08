'use strict';

const observePlayerPortraits = (() => {
  const atlasFiles = {
    youth: 'assets/player-portraits-youth.webp',
    senior: 'assets/player-portraits-senior.webp',
  };
  const atlases = new Map();
  const tiles = new Map();
  const finished = new Map();
  const pending = new Set();
  const cacheLimit = 96;

  function randomFor(id) {
    let value = 2166136261;
    let salt = 5381;
    for (const character of id) {
      const code = character.charCodeAt(0);
      value = Math.imul(value ^ code, 16777619);
      salt = Math.imul(salt, 33) ^ code;
    }
    return () => {
      value = (value + 0x6d2b79f5) | 0;
      let n = Math.imul(value ^ (value >>> 15), 1 | value);
      n ^= n + Math.imul(n ^ (n >>> 7), 61 | n);
      salt = Math.imul(salt ^ (salt >>> 16), 0x45d9f3b);
      return ((n ^ (n >>> 14) ^ salt) >>> 0) / 4294967296;
    };
  }

  function atlas(group) {
    if (!atlases.has(group)) {
      atlases.set(group, new Promise((resolve, reject) => {
        const image = new Image();
        image.onload = () => resolve(image);
        image.onerror = reject;
        image.src = atlasFiles[group];
      }));
    }
    return atlases.get(group);
  }

  function sourceTile(image, group, index, size) {
    const key = `${group}/${index}/${size}`;
    if (tiles.has(key)) return tiles.get(key);
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    const tile = image.naturalWidth / 2;
    context.imageSmoothingQuality = 'high';
    context.drawImage(image, index % 2 * tile, Math.floor(index / 2) * tile,
      tile, tile, 0, 0, size, size);
    const pixels = context.getImageData(0, 0, size, size);
    // Keep thumbnail textures reusable and release HD source pixels after painting.
    if (size <= 128) tiles.set(key, pixels);
    return pixels;
  }

  function faceShape(random, size) {
    const centered = amount => (random() * 2 - 1) * amount;
    const forehead = centered(.17), cheek = centered(.22), jaw = centered(.27);
    const eyes = centered(.12), nose = centered(.24), mouth = centered(.20);
    const browHeight = centered(.030), noseHeight = centered(.025);
    const chinHeight = centered(.030), tilt = centered(.035);
    const rows = new Array(size);
    const curve = (x, center, width) => Math.exp(-(((x - center) / width) ** 2));

    for (let y = 0; y < size; y++) {
      const ny = y / (size - 1);
      rows[y] = {
        width: forehead * curve(ny, .29, .13)
          + eyes * curve(ny, .43, .035)
          + cheek * curve(ny, .50, .064)
          + jaw * curve(ny, .63, .080),
        centerWidth: nose * curve(ny, .50, .044) + mouth * curve(ny, .59, .040),
        height: browHeight * curve(ny, .40, .060)
          + noseHeight * curve(ny, .51, .060)
          + chinHeight * curve(ny, .67, .065),
        tilt: tilt * (ny - .37) * curve(ny, .49, .24),
        tint: curve(ny, .49, .28),
      };
    }
    return rows;
  }

  function drawPortrait(context, source, random) {
    const size = source.width;
    const result = context.createImageData(size, size);
    const rows = faceShape(random, size);
    const warmth = (random() - .5) * 13;
    const highlights = (random() - .5) * 10;
    const columns = Array.from({ length: size }, (_, x) => {
      const distance = x / (size - 1) - .5;
      return {
        distance,
        face: Math.exp(-((distance * 4.1) ** 2)),
        center: Math.exp(-((distance * 10) ** 2)),
      };
    });

    for (let y = 0; y < size; y++) {
      const row = rows[y];
      for (let x = 0; x < size; x++) {
        const { distance, face, center } = columns[x];
        const sx = Math.min(size - 1, Math.max(0,
          x + size * (distance * (row.width * face + row.centerWidth * center) + row.tilt * face)));
        const sy = Math.min(size - 1, Math.max(0, y + size * row.height * face));
        const left = Math.floor(sx), top = Math.floor(sy);
        const right = Math.min(size - 1, left + 1), bottom = Math.min(size - 1, top + 1);
        const fx = sx - left, fy = sy - top;
        const at = (y * size + x) * 4;
        const topLeft = (top * size + left) * 4, topRight = (top * size + right) * 4;
        const bottomLeft = (bottom * size + left) * 4, bottomRight = (bottom * size + right) * 4;
        const p = source.data;
        const tint = face * row.tint;

        for (let channel = 0; channel < 3; channel++) {
          const upper = p[topLeft + channel] * (1 - fx) + p[topRight + channel] * fx;
          const lower = p[bottomLeft + channel] * (1 - fx) + p[bottomRight + channel] * fx;
          result.data[at + channel] = upper * (1 - fy) + lower * fy
            + tint * (highlights + (1 - channel) * warmth);
        }
        result.data[at + 3] = 255;
      }
    }
    context.putImageData(result, 0, 0);
    return result;
  }

  async function paint(canvas) {
    const group = canvas.dataset.portraitGroup;
    const id = canvas.dataset.portraitId;
    try {
      const image = await atlas(group);
      if (!canvas.isConnected) return;
      const size = Math.min(canvas.width, image.naturalWidth / 2);
      if (canvas.width !== size) canvas.width = canvas.height = size;
      const key = `${group}/${id}/${size}`;
      const context = canvas.getContext('2d');
      const cached = finished.get(key);
      if (cached) {
        context.putImageData(cached, 0, 0);
      } else {
        const random = randomFor(id);
        const index = Math.floor(random() * 8);
        const result = drawPortrait(context, sourceTile(image, group, index, size), random);
        if (size <= 128) {
          if (finished.size >= cacheLimit) finished.delete(finished.keys().next().value);
          finished.set(key, result);
        }
      }
      canvas.dataset.portraitReady = '';
    } catch {
      // The neutral silhouette remains visible if artwork or Canvas is unavailable.
    }
  }

  const observer = typeof IntersectionObserver === 'function' && new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
      if (!target.isConnected || isIntersecting) {
        observer.unobserve(target);
        pending.delete(target);
      }
      if (target.isConnected && isIntersecting) void paint(target);
    }
  }, { rootMargin: '96px' });

  return root => {
    for (const canvas of pending) {
      if (canvas.isConnected) continue;
      observer.unobserve(canvas);
      pending.delete(canvas);
    }
    for (const canvas of root.querySelectorAll('canvas[data-portrait-id]')) {
      if (observer) {
        pending.add(canvas);
        observer.observe(canvas);
      }
      else void paint(canvas);
    }
  };
})();
