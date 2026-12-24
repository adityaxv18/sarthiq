/* SARTHIQ background. Add a script tag before the closing body tag:
   <script src="sarthiq-background.js" data-mode="paths"></script>
   Modes: paths (default — best fit for SARTHIQ) | contours | circuit */
(() => {
  'use strict';

  const tag = document.currentScript;
  let mode = (tag && tag.dataset.mode) || 'paths';

  const c = document.createElement('canvas');
  const x = c.getContext('2d');
  if (!x) return;

  c.setAttribute('aria-hidden', 'true');
  c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:-1;pointer-events:none';

  const mount = () => {
    if (!c.isConnected && document.body) document.body.prepend(c);
  };

  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const sys = matchMedia('(prefers-color-scheme: dark)');

  let W = 0, H = 0, t = 0, id = 0, last = 0, paused = false;
  const m = { x: -9999, y: -9999, active: false };
  const p = { x: -9999, y: -9999, alpha: 0 };

  const isDark = () => {
    const th = document.documentElement.dataset.theme;
    return th ? th === 'dark' : sys.matches;
  };

  // Smooth Gaussian proximity (no hard edges or kinks)
  const falloff = (dx, dy, r) => Math.exp(-(dx * dx + dy * dy) / (2 * r * r));

  // Brand-matched palettes aligned with SARTHIQ identity tokens
  const getPalette = dark => dark
    ? {
        glowA: 'rgba(0, 121, 72, 0.16)',
        glowB: 'rgba(214, 232, 121, 0.065)',
        glowC: 'rgba(212, 240, 224, 0.055)',
        cursor: 'rgba(214, 232, 121, 0.075)',
        faint: 'rgba(212, 240, 224, 0.055)',
        line: 'rgba(212, 240, 224, 0.115)',
        lineStrong: 'rgba(212, 240, 224, 0.22)',
        tail: 'rgba(0, 121, 72, 0)',
        mid: 'rgba(117, 211, 159, 0.36)',
        glow: 'rgba(214, 232, 121, 0.85)',
        bead: 'rgba(250, 247, 239, 0.92)'
      }
    : {
        glowA: 'rgba(212, 240, 224, 0.42)',
        glowB: 'rgba(214, 232, 121, 0.16)',
        glowC: 'rgba(0, 95, 58, 0.05)',
        cursor: 'rgba(0, 121, 72, 0.06)',
        faint: 'rgba(0, 95, 58, 0.055)',
        line: 'rgba(0, 95, 58, 0.105)',
        lineStrong: 'rgba(0, 95, 58, 0.20)',
        tail: 'rgba(0, 121, 72, 0)',
        mid: 'rgba(0, 121, 72, 0.28)',
        glow: 'rgba(0, 121, 72, 0.62)',
        bead: 'rgba(0, 95, 58, 0.86)'
      };

  // Soft atmospheric washes so the surface breathes with quiet studio depth
  function drawAtmosphere(col) {
    const spots = [
      [0.16 + Math.sin(t * 0.14) * 0.05, 0.22 + Math.cos(t * 0.11) * 0.04, 0.44, col.glowA],
      [0.84 + Math.cos(t * 0.12) * 0.05, 0.28 + Math.sin(t * 0.15) * 0.05, 0.36, col.glowB],
      [0.52 + Math.sin(t * 0.09) * 0.06, 0.84 + Math.cos(t * 0.13) * 0.04, 0.42, col.glowC]
    ];
    for (const [fx, fy, fr, color] of spots) {
      const cx = W * fx, cy = H * fy, rad = Math.max(W, H) * fr;
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.fillStyle = g;
      x.fillRect(0, 0, W, H);
    }

    if (p.alpha > 0.005) {
      const rad = Math.min(300, Math.max(180, W * 0.2));
      const g = x.createRadialGradient(p.x, p.y, 0, p.x, p.y, rad);
      g.addColorStop(0, col.cursor);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      x.save();
      x.globalAlpha = p.alpha;
      x.fillStyle = g;
      x.fillRect(p.x - rad, p.y - rad, rad * 2, rad * 2);
      x.restore();
    }
  }

  const draw = {
    // Default: Guided silk paths that drift forward, part smoothly around the cursor,
    // and carry subtle tapered light pulses — built around SARTHIQ's "guide + precision" identity.
    paths(col) {
      const n = W < 700 ? 6 : 10;
      const step = W < 700 ? 18 : 14;
      const slope = W < 700 ? -0.045 : -0.075;

      const edgeMask = (opacity) => {
        const g = x.createLinearGradient(0, 0, W, 0);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(0.14, opacity);
        g.addColorStop(0.86, opacity);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        return g;
      };

      const mainStroke = edgeMask(col.line);
      const accentStroke = edgeMask(col.lineStrong);
      const faintStroke = edgeMask(col.faint);

      const lineY = (k, i, offset = 0, ampScale = 1, speedScale = 1) => {
        const norm = (i + 0.5) / n;
        const center = H * (norm + offset) + (k - W * 0.5) * slope;
        const wave =
          Math.sin(k * 0.0032 + t * 0.42 * speedScale + i * 0.85) * 42 * ampScale +
          Math.cos(k * 0.0078 - t * 0.26 * speedScale + i * 1.9) * 16 * ampScale;
        const base = center + wave;
        if (p.alpha <= 0.005) return base;
        const influence = falloff(k - p.x, base - p.y, 165) * p.alpha;
        const dir = Math.tanh((base - p.y) / 68);
        return base + influence * dir * 74;
      };

      // Quiet secondary weave lines echoing four connected disciplines
      const weaveCount = W < 700 ? 2 : 4;
      x.lineWidth = 1;
      x.strokeStyle = faintStroke;
      for (let w = 0; w < weaveCount; w++) {
        const idx = (w + 0.5) * (n / weaveCount);
        x.beginPath();
        for (let k = -24; k <= W + 24; k += step) {
          const y = lineY(k, idx, 0.04, 1.35, -0.75);
          if (k === -24) x.moveTo(k, y);
          else x.lineTo(k, y);
        }
        x.stroke();
      }

      // Primary guide lines + smooth tapered luminous pulses
      for (let i = 0; i < n; i++) {
        const isAccent = i % 3 === 1;
        x.beginPath();
        for (let k = -24; k <= W + 24; k += step) {
          const y = lineY(k, i);
          if (k === -24) x.moveTo(k, y);
          else x.lineTo(k, y);
        }
        x.strokeStyle = isAccent ? accentStroke : mainStroke;
        x.lineWidth = isAccent ? 1.35 : 1;
        x.stroke();

        // Single continuous tapered pulse per active lane
        if (W >= 700 || i % 2 === 0) {
          const speed = 58 + (i % 4) * 16;
          const span = W + 420;
          const head = (t * speed + i * 263) % span - 210;
          const tailLen = isAccent ? 190 : 140;
          const tailX = head - tailLen;

          if (head > -30 && tailX < W + 30) {
            const hy = lineY(head, i);
            const ty = lineY(tailX, i);
            const pg = x.createLinearGradient(tailX, ty, head, hy);
            pg.addColorStop(0, col.tail);
            pg.addColorStop(0.55, col.mid);
            pg.addColorStop(1, col.glow);

            x.beginPath();
            const segStep = 10;
            for (let k = tailX; k <= head; k += segStep) {
              const y = lineY(k, i);
              if (k === tailX) x.moveTo(k, y);
              else x.lineTo(k, y);
            }
            x.lineTo(head, hy);
            x.strokeStyle = pg;
            x.lineWidth = isAccent ? 2.1 : 1.5;
            x.lineCap = 'round';
            x.stroke();

            // Crisp luminous bead at leading edge
            x.beginPath();
            x.arc(head, hy, isAccent ? 2.4 : 1.8, 0, Math.PI * 2);
            x.fillStyle = col.bead;
            x.fill();
          }
        }
      }
    },

    // Organic topographic contour lines that swell gently near the cursor
    contours(col) {
      const centers = W < 700 ? [[0.2, 0.2], [0.85, 0.8]] : [[0.14, 0.22], [0.86, 0.76]];
      const ringCount = W < 700 ? 8 : 11;
      for (const [fx, fy] of centers) {
        const ox = W * fx, oy = H * fy;
        for (let r = 1; r <= ringCount; r++) {
          x.beginPath();
          for (let a = 0; a <= Math.PI * 2 + 0.08; a += 0.075) {
            const rad =
              (r * Math.max(W, H)) / 24 +
              Math.sin(a * 3 + t * 0.48 + r * 0.5) * 13 +
              Math.cos(a * 5 - t * 0.32) * 6;
            let px = ox + Math.cos(a) * rad;
            let py = oy + Math.sin(a) * rad;
            if (p.alpha > 0.005) {
              const f = falloff(px - p.x, py - p.y, 140) * 44 * p.alpha;
              px += Math.cos(a) * f;
              py += Math.sin(a) * f;
            }
            if (a === 0) x.moveTo(px, py);
            else x.lineTo(px, py);
          }
          x.closePath();
          const accent = r % 4 === 0;
          x.strokeStyle = accent ? col.glow : col.line;
          x.lineWidth = accent ? 1.4 : 1;
          x.stroke();
        }
      }
    },

    // Refined architectural grid with smooth travelling signals and node highlights
    circuit(col) {
      const g = W < 700 ? 48 : 64;
      x.beginPath();
      for (let a = 0; a <= W; a += g) { x.moveTo(a, 0); x.lineTo(a, H); }
      for (let b = 0; b <= H; b += g) { x.moveTo(0, b); x.lineTo(W, b); }
      x.strokeStyle = col.faint;
      x.lineWidth = 1;
      x.stroke();

      const count = W < 700 ? 7 : 14;
      for (let i = 0; i < count; i++) {
        const across = i % 2 === 0;
        const len = across ? W : H;
        const lanes = Math.max(1, Math.floor((across ? H : W) / g));
        const lane = ((i * 5 + 2) % lanes) * g;
        const h = (t * (54 + (i * 13) % 52) + i * 211) % (len + 240) - 120;
        const [x1, y1, x2, y2] = across ? [h - 110, lane, h, lane] : [lane, h - 110, lane, h];
        const gr = x.createLinearGradient(x1, y1, x2, y2);
        gr.addColorStop(0, col.tail);
        gr.addColorStop(0.65, col.mid);
        gr.addColorStop(1, col.glow);
        x.beginPath();
        x.moveTo(x1, y1);
        x.lineTo(x2, y2);
        x.strokeStyle = gr;
        x.lineWidth = 1.8;
        x.lineCap = 'round';
        x.stroke();
      }

      if (p.alpha > 0.005) {
        const startX = Math.max(0, Math.floor((p.x - 190) / g) * g);
        const endX = Math.min(W, Math.ceil((p.x + 190) / g) * g);
        const startY = Math.max(0, Math.floor((p.y - 190) / g) * g);
        const endY = Math.min(H, Math.ceil((p.y + 190) / g) * g);
        for (let a = startX; a <= endX; a += g) {
          for (let b = startY; b <= endY; b += g) {
            const f = falloff(a - p.x, b - p.y, 90) * p.alpha;
            if (f > 0.04) {
              x.beginPath();
              x.arc(a, b, 1 + f * 3, 0, Math.PI * 2);
              x.globalAlpha = f * 0.9;
              x.fillStyle = col.glow;
              x.fill();
            }
          }
        }
        x.globalAlpha = 1;
      }
    }
  };

  function getDarkBands() {
    if (isDark()) return [];
    const bands = [];
    const els = document.querySelectorAll('.services-section, .contact-section, .site-footer, [data-bg-tone="dark"]');
    for (const el of els) {
      const r = el.getBoundingClientRect();
      if (r.bottom > 0 && r.top < H && r.height > 0) {
        bands.push([Math.max(0, r.left), Math.max(0, r.top), Math.min(W, r.right) - Math.max(0, r.left), Math.min(H, r.bottom) - Math.max(0, r.top)]);
      }
    }
    return bands;
  }

  function render() {
    if (!W || !H) return;
    const dark = isDark();
    const lightCol = getPalette(false);
    const darkCol = getPalette(true);
    const renderer = draw[mode] || draw.paths;

    x.clearRect(0, 0, W, H);
    const baseCol = dark ? darkCol : lightCol;
    drawAtmosphere(baseCol);
    renderer(baseCol);

    // Keep background crisp & luminous right across dark sections even in light mode
    const darkBands = dark ? [] : getDarkBands();
    if (darkBands.length) {
      x.save();
      x.beginPath();
      for (const [bx, by, bw, bh] of darkBands) x.rect(bx, by, bw, bh);
      x.clip();
      x.fillStyle = 'rgba(12, 28, 22, 0.90)';
      for (const [bx, by, bw, bh] of darkBands) x.fillRect(bx, by, bw, bh);
      drawAtmosphere(darkCol);
      renderer(darkCol);
      x.restore();
    }
  }

  function loop(now) {
    t += Math.min(now - (last || now), 50) / 1000;
    last = now;
    if (m.active) {
      if (p.alpha <= 0.01) { p.x = m.x; p.y = m.y; }
      else { p.x += (m.x - p.x) * 0.085; p.y += (m.y - p.y) * 0.085; }
      p.alpha += (1 - p.alpha) * 0.1;
    } else {
      p.alpha *= 0.92;
      if (p.alpha < 0.004) p.alpha = 0;
    }
    render();
    id = requestAnimationFrame(loop);
  }

  function sync() {
    cancelAnimationFrame(id);
    id = 0;
    last = 0;
    if (still.matches || paused || document.hidden) render();
    else id = requestAnimationFrame(loop);
  }

  function size() {
    const r = Math.min(devicePixelRatio || 1, 1.75);
    W = innerWidth;
    H = innerHeight;
    c.width = Math.round(W * r);
    c.height = Math.round(H * r);
    x.setTransform(r, 0, 0, r, 0, 0);
    sync();
  }

  const onMove = e => { m.x = e.clientX; m.y = e.clientY; m.active = true; };
  const onLeave = () => { m.active = false; };
  const observer = new MutationObserver(sync);

  function init() {
    mount();
    size();
    addEventListener('resize', size, { passive: true });
    addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    addEventListener('pointercancel', onLeave);
    document.addEventListener('visibilitychange', sync);
    still.addEventListener('change', sync);
    sys.addEventListener('change', sync);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  }

  window.sarthiqBackground = {
    mode: () => mode,
    set(name) { if (draw[name]) { mode = name; sync(); } },
    toggle() { paused = !paused; sync(); return paused; },
    destroy() {
      cancelAnimationFrame(id);
      observer.disconnect();
      removeEventListener('resize', size);
      removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      removeEventListener('pointercancel', onLeave);
      document.removeEventListener('visibilitychange', sync);
      still.removeEventListener('change', sync);
      sys.removeEventListener('change', sync);
      c.remove();
    }
  };

  if (document.body) init();
  else document.addEventListener('DOMContentLoaded', init, { once: true });
})();
