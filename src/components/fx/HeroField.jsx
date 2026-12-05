import { useEffect, useRef } from "react";

// Fondo del hero: rejilla de puntos de tinta que se agrupan alrededor del cursor,
// como un espacio de embeddings, y unen cada punto del grupo con sus 2 vecinos más
// cercanos. Sin ratón (táctil o cursor fuera) un "cursor fantasma" pasea despacio.
// Canvas 2D: se pausa fuera de pantalla o con la pestaña oculta, y con
// reduced-motion se pinta una sola vez, quieto.

const INK = "13,13,13";
const MAX_DPR = 2;

const HeroField = ({ sectionRef }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return undefined;
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let W = 0;
    let H = 0;
    let pts = [];
    // Rectángulos del texto (con margen): dentro, los puntos van más tenues.
    let dim = { l: 0, t: 0, r: 0, b: 0 };
    let rects = [];
    const inDim = (x, y) => rects.some((d) => x > d.l && x < d.r && y > d.t && y < d.b);
    let raf = 0;
    let visible = true;
    const mouse = { x: 0, y: 0, active: false };
    const focus = { x: 0, y: 0 };
    // Franja por la que pasea el foco cuando no sigue al ratón: en escritorio, el hueco
    // entre el texto y NOEL (así no se mete bajo la tarjeta); en una columna, todo.
    let lane = { x: 0.55, w: 0.25 };

    const layout = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      W = section.clientWidth;
      H = section.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const step = W < 700 ? 24 : 28;
      pts = [];
      for (let y = step / 2; y < H; y += step) {
        for (let x = step / 2; x < W; x += step) pts.push({ hx: x, hy: y, x, y, vx: 0, vy: 0, f: 0, d: 1 });
      }
      const s = section.getBoundingClientRect();
      const box = (el, m) => {
        const c = el.getBoundingClientRect();
        return { l: c.left - s.left - m, t: c.top - s.top - m, r: c.right - s.left + m, b: c.bottom - s.top + m };
      };
      const copy = section.querySelector(".hero-copy");
      const meta = section.querySelector(".hero-tokens");
      rects = [];
      if (copy) rects.push((dim = box(copy, 32)));
      // El resumen de tokens sale fuera del bloque de texto, en el hueco central.
      if (meta && meta.offsetParent) rects.push(box(meta, 16));
      const name = section.querySelector(".hero-name");
      lane = { x: 0.55, w: 0.25 };
      if (W > 1100 && copy && name) {
        const l = dim.r / W;
        const r = (name.getBoundingClientRect().left - s.left) / W;
        if (r > l) lane = { x: (l + r) / 2, w: (r - l) / 2 };
      }
      focus.x = W * lane.x;
      focus.y = H * 0.5;
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, W, H);
      const R = Math.min(200, W * 0.32);
      let tx = W * (lane.x + lane.w * Math.sin(t * 0.00023));
      let ty = H * (0.5 + 0.28 * Math.sin(t * 0.00031 + 1.3));
      if (mouse.active) {
        tx = mouse.x;
        ty = mouse.y;
      }
      // Sigue rápido al ratón; al soltarlo se va despacio a su paseo.
      const ease = mouse.active ? 0.12 : 0.025;
      focus.x += (tx - focus.x) * ease;
      focus.y += (ty - focus.y) * ease;

      const near = [];
      for (const p of pts) {
        let gx = p.hx + Math.sin(t * 0.0006 + p.hy * 0.021) * 2.2;
        let gy = p.hy + Math.cos(t * 0.0005 + p.hx * 0.019) * 2.2;
        const dx = focus.x - p.hx;
        const dy = focus.y - p.hy;
        const d = Math.hypot(dx, dy);
        p.f = 0;
        if (d < R) {
          p.f = 1 - d / R;
          const k = p.f * p.f * 0.5;
          gx += dx * k;
          gy += dy * k;
        }
        p.vx = (p.vx + (gx - p.x) * 0.08) * 0.78;
        p.vy = (p.vy + (gy - p.y) * 0.08) * 0.78;
        p.x += p.vx;
        p.y += p.vy;

        p.d = inDim(p.hx, p.hy) ? 0.45 : 1;
        ctx.fillStyle = `rgba(${INK},${(0.16 + p.f * 0.6) * p.d})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.05 + p.f * 1.7, 0, Math.PI * 2);
        ctx.fill();
        if (p.f > 0.35) near.push(p);
      }

      // k vecinos más cercanos (k = 2) dentro del grupo.
      ctx.lineWidth = 0.7;
      for (const p of near) {
        let a = null;
        let b = null;
        let da = Infinity;
        let db = Infinity;
        for (const q of near) {
          if (q === p) continue;
          const d = (q.x - p.x) ** 2 + (q.y - p.y) ** 2;
          if (d < da) {
            b = a;
            db = da;
            a = q;
            da = d;
          } else if (d < db) {
            b = q;
            db = d;
          }
        }
        ctx.strokeStyle = `rgba(${INK},${0.22 * p.f * p.d})`;
        for (const q of [a, b]) {
          if (!q) continue;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      // Rótulo junto al foco, solo con ratón y fuera del texto (encima lo ensuciaría).
      if (mouse.active && near.length && !inDim(focus.x, focus.y)) {
        ctx.font = "500 11px 'IBM Plex Mono', monospace";
        ctx.fillStyle = `rgba(${INK},0.55)`;
        ctx.fillText(`k=${near.length} · cos ${(0.86 + 0.1 * Math.sin(t * 0.002)).toFixed(3)}`, focus.x + 16, focus.y - 14);
      }
    };

    const loop = (t) => {
      draw(t);
      raf = requestAnimationFrame(loop);
    };
    const start = () => {
      if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    layout();
    if (reduced) {
      draw(0);
      const ro = new ResizeObserver(() => {
        layout();
        draw(0);
      });
      ro.observe(section);
      return () => ro.disconnect();
    }

    const onMove = (e) => {
      if (e.pointerType !== "mouse") return;
      // Sobre el título o la tarjeta manda su propia animación: el fondo se aparta.
      if (e.target.closest?.(".hero-title, .hero-visual")) {
        mouse.active = false;
        return;
      }
      const r = section.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = true;
    };
    const onLeave = () => {
      mouse.active = false;
    };
    const onVisibility = () => (document.hidden ? stop() : start());

    const ro = new ResizeObserver(layout);
    ro.observe(section);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
      else stop();
    });
    io.observe(section);
    section.addEventListener("pointermove", onMove);
    section.addEventListener("pointerleave", onLeave);
    document.addEventListener("visibilitychange", onVisibility);
    start();

    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [sectionRef]);

  return <canvas ref={canvasRef} className="hero-field" aria-hidden="true" />;
};

export default HeroField;
