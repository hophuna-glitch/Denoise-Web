// "Khay nước": hạt trắng tròn, kích thước cố định, nằm trong hình chữ nhật của hero.
// Nghiêng khay (chuột trên máy tính, cảm biến nghiêng hoặc kéo tay trên điện thoại) -> hạt dồn về góc đó,
// va vào thành khay chứ không ra ngoài. Hạt đẩy nhau nên khi khay thẳng lại thì dàn đều như mặt nước.

export type TrayOptions = {
  size?: number; // 1 = cỡ gốc; 2 = 200%
  density?: number; // độ dày hạt: 1 = 100%, tối đa 8 = 800%
  speed?: number; // hệ số tốc độ
};

export function startGrainTray(host: HTMLElement, canvas: HTMLCanvasElement, opts: TrayOptions = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const size = opts.size ?? 2;
  const density = Math.max(0.1, Math.min(8, opts.density ?? 8));
  const speed = opts.speed ?? 1;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const RADIUS = 0.9 * size; // bán kính hạt (px CSS), cố định
  // Đã chỉnh: nghiêng hết cỡ thì hạt dồn thành vũng ~1/4 khay ở góc, như nước thật
  const AREA = 260; // px² cho mỗi hạt ở độ dày 100% (nhỏ hơn = nhiều hạt hơn)
  const R = 28 * Math.sqrt(AREA / (520 * (density / 0.75))); // tầm đẩy co theo mật độ: vũng khi nghiêng giữ tỉ lệ, máy vẫn nhẹ
  // Hướng A "mặt nước lặng": đẩy mềm, lực nghiêng giảm cùng tỉ lệ (vũng dồn góc giữ cỡ), có độ sánh
  const K = 1600; // lực đẩy (mềm)
  const G = 140 * Math.min(2, speed / 2 + 0.5); // lực nghiêng tối đa
  const VISC = 0.55; // độ sánh: hạt hoà vận tốc với hạt lân cận, trôi thành mảng
  const VMAX = 160; // trần tốc độ (px/s), tránh hạt bắn loạn

  let W = 0, H = 0, dpr = 1, N = 0;
  let x = new Float32Array(0), y = new Float32Array(0), vx = new Float32Array(0), vy = new Float32Array(0);
  // Khay lắc rất nhẹ khi không ai tác động, bắt đầu từ thẳng: nghiêng đều cả khay ngay lúc vào trang làm cả đám hạt
  // trượt như một khối, để lại mép thẳng song song với khung.
  const idleX = (t: number) => 0.12 * Math.sin(t * 0.13);
  const idleY = (t: number) => 0.08 * Math.sin(t * 0.1);
  let gx = 0, gy = 0, tx = 0, ty = 0; // nghiêng hiện tại / nghiêng mục tiêu (-1..1)
  // Dòng chảy ngầm: trường xoáy mượt, không nén (div = 0), xoay lệch khung và đổi theo thời gian. Hạt trôi theo dòng
  // (không qua quán tính nên không bị văng dồn thành vệt). Mỗi vùng trôi một hướng riêng nên mặt nước chảy ngay
  // từ khung đầu, mép đám hạt luôn gợn chứ không thẳng.
  const FLOW = 14; // tốc độ dòng chảy ngầm (px/s), giữ nhẹ để tốc độ chung như cũ
  const ROT = 0.45, CR = Math.cos(ROT), SR = Math.sin(ROT);
  const FCELL = 24; // ô lưới tính dòng chảy (px), hạt tra theo ô cho nhẹ máy
  const K1 = (2 * Math.PI) / 520, K2 = (2 * Math.PI) / 430, K3 = (2 * Math.PI) / 760;
  let fcols = 0, frows = 0, fu = new Float32Array(0), fv = new Float32Array(0);
  // Rung rất nhỏ từng hạt (dưới 1/5 điểm ảnh): đủ phá thế xếp hàng khi hạt bị dồn chặt, mắt không thấy nhấp nháy
  const JIT = 0.18;
  let lastInput = -1e9, raf = 0, last = 0, visible = true, t = 0;
  let cols = 0, rows = 0, head = new Int32Array(0), next = new Int32Array(0);
  let img: ImageData | null = null, buf = new Uint32Array(0);
  let tStep = 0, tDraw = 0, frame = 0, pending = 0; // đo thời gian + nhịp mô phỏng

  function seed() {
    N = Math.round(((W * H) / AREA) * density);
    x = new Float32Array(N); y = new Float32Array(N); vx = new Float32Array(N); vy = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      x[i] = RADIUS + Math.random() * (W - 2 * RADIUS);
      y[i] = RADIUS + Math.random() * (H - 2 * RADIUS);
    }
    cols = Math.ceil(W / R) + 1; rows = Math.ceil(H / R) + 1;
    fcols = Math.ceil(W / FCELL) + 1; frows = Math.ceil(H / FCELL) + 1;
    fu = new Float32Array(fcols * frows); fv = new Float32Array(fcols * frows);
    head = new Int32Array(cols * rows); next = new Int32Array(N);
  }

  function resize() {
    const r = host.getBoundingClientRect();
    const nw = Math.max(1, Math.round(r.width)), nh = Math.max(1, Math.round(r.height));
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(nw * dpr); canvas.height = Math.round(nh * dpr);
    canvas.style.width = nw + "px"; canvas.style.height = nh + "px";
    if (nw !== W || nh !== H) { W = nw; H = nh; seed(); }
    draw();
  }

  function step(dt: number) {
    t += dt;
    // Không ai tác động: khay lắc rất nhẹ để hạt vẫn chuyển động
    if (t - lastInput > 2.5) { tx = idleX(t); ty = idleY(t); }
    const ease = 1 - Math.exp(-dt * 1.4); // đổi hướng nghiêng êm
    gx += (tx - gx) * ease; gy += (ty - gy) * ease;
    const ax0 = gx * G, ay0 = gy * G;

    // psi = sin(p)·sin(q) (trục xoay ROT) + 0.6·sin(r); vận tốc dòng = (∂psi/∂y, -∂psi/∂x)
    const sc = FLOW / K1;
    for (let cy = 0; cy < frows; cy++) {
      const py = cy * FCELL;
      for (let cx = 0; cx < fcols; cx++) {
        const px = cx * FCELL;
        const p = (px * CR + py * SR) * K1 + t * 0.31, q = (py * CR - px * SR) * K2 - t * 0.23, r = (px * 0.6 + py * 0.8) * K3 + t * 0.17;
        const a = K1 * Math.cos(p) * Math.sin(q), b = K2 * Math.sin(p) * Math.cos(q), cr = 0.6 * K3 * Math.cos(r);
        const dx = a * CR - b * SR + cr * 0.6, dy = a * SR + b * CR + cr * 0.8;
        const c = cy * fcols + cx;
        fu[c] = sc * dy; fv[c] = -sc * dx;
      }
    }

    head.fill(-1);
    for (let i = 0; i < N; i++) {
      const c = ((y[i] / R) | 0) * cols + ((x[i] / R) | 0);
      next[i] = head[c]; head[c] = i;
    }
    const damp = Math.exp(-dt * 4);
    const R2 = R * R;
    // Thành khay "mềm": đẩy hạt ra trước khi chạm viền, để hạt không trượt dọc viền thành đường thẳng
    const M = R * 1.6, KW = K * 1.8, WM = W - M, HM = H - M;
    for (let i = 0; i < N; i++) {
      let ax = ax0, ay = ay0, sw = 0, svx = 0, svy = 0;
      const cx = (x[i] / R) | 0, cy = (y[i] / R) | 0;
      for (let oy = -1; oy <= 1; oy++) {
        const yy = cy + oy; if (yy < 0 || yy >= rows) continue;
        for (let ox = -1; ox <= 1; ox++) {
          const xx = cx + ox; if (xx < 0 || xx >= cols) continue;
          for (let j = head[yy * cols + xx]; j !== -1; j = next[j]) {
            if (j === i) continue;
            const dx = x[i] - x[j], dy = y[i] - y[j], d2 = dx * dx + dy * dy;
            if (d2 < R2 && d2 > 1e-6) {
              const d = Math.sqrt(d2), w = 1 - d / R, f = (K * w) / d;
              ax += dx * f; ay += dy * f;
              sw += w; svx += w * vx[j]; svy += w * vy[j];
            }
          }
        }
      }
      const xi = x[i], yi = y[i];
      if (xi < M) ax += KW * (1 - xi / M); else if (xi > WM) ax -= KW * (1 - (W - xi) / M);
      if (yi < M) ay += KW * (1 - yi / M); else if (yi > HM) ay -= KW * (1 - (H - yi) / M);
      let nvx = (vx[i] + ax * dt) * damp, nvy = (vy[i] + ay * dt) * damp;
      if (sw > 0) { nvx += VISC * (svx / sw - nvx); nvy += VISC * (svy / sw - nvy); }
      const sp = Math.hypot(nvx, nvy);
      if (sp > VMAX) { nvx *= VMAX / sp; nvy *= VMAX / sp; }
      vx[i] = nvx; vy[i] = nvy;
      const fc = ((y[i] / FCELL) | 0) * fcols + ((x[i] / FCELL) | 0);
      x[i] += (vx[i] + fu[fc]) * dt + (Math.random() - 0.5) * JIT;
      y[i] += (vy[i] + fv[fc]) * dt + (Math.random() - 0.5) * JIT;
      // Chạm viền: nảy nhẹ, êm (không lệch ngẫu nhiên); thành khay mềm ở trên đã giữ hạt khỏi viền
      if (x[i] < RADIUS) { x[i] = RADIUS; vx[i] = Math.abs(vx[i]) * 0.25; }
      else if (x[i] > W - RADIUS) { x[i] = W - RADIUS; vx[i] = -Math.abs(vx[i]) * 0.25; }
      if (y[i] < RADIUS) { y[i] = RADIUS; vy[i] = Math.abs(vy[i]) * 0.25; }
      else if (y[i] > H - RADIUS) { y[i] = H - RADIUS; vy[i] = -Math.abs(vy[i]) * 0.25; }
    }
  }

  function draw(ahead = 0) {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#ffffff";
    if (RADIUS * dpr < 1.5) {
      // Hạt nhỏ hơn ~1.5 điểm ảnh: ghi thẳng điểm ảnh trắng vào bộ đệm (nhanh với hàng chục nghìn hạt,
      // bám lưới màn hình nên không có mép xám), rồi đẩy lên màn hình một lần.
      const cw = canvas.width, ch = canvas.height;
      if (!img || img.width !== cw || img.height !== ch) { img = ctx.createImageData(cw, ch); buf = new Uint32Array(img.data.buffer); }
      buf.fill(0);
      const s = Math.max(1, Math.round(2 * RADIUS * dpr)), h = s / 2;
      for (let i = 0; i < N; i++) {
        const px = Math.round((x[i] + vx[i] * ahead) * dpr - h), py = Math.round((y[i] + vy[i] * ahead) * dpr - h);
        for (let yy = 0; yy < s; yy++) {
          const row = py + yy; if (row < 0 || row >= ch) continue;
          const o = row * cw;
          for (let xx = 0; xx < s; xx++) { const col = px + xx; if (col >= 0 && col < cw) buf[o + col] = 0xffffffff; }
        }
      }
      ctx.putImageData(img, 0, 0);
      return;
    }
    ctx.beginPath();
    for (let i = 0; i < N; i++) { ctx.moveTo(x[i] + RADIUS, y[i]); ctx.arc(x[i], y[i], RADIUS, 0, Math.PI * 2); }
    ctx.fill();
  }

  function loop(ts: number) {
    raf = 0;
    if (!visible || document.hidden) { last = 0; return; }
    const dt = last ? Math.min(1 / 30, (ts - last) / 1000) : 1 / 60;
    last = ts;
    // chia nhỏ bước để va chạm ổn định
    // nhiều hạt: 1 bước/khung cho nhẹ; ít hạt: chia 2 bước cho va chạm êm hơn
    // Máy chậm (bước tính > 8ms): mô phỏng mỗi khung thứ 2, khung xen giữa vẽ theo hướng trôi -> hình vẫn 60 khung/giây
    frame++;
    const half = tStep > 8;
    const t0 = performance.now();
    let t1 = t0;
    if (!half || frame % 2 === 0) {
      const sdt = half ? Math.min(1 / 15, dt + pending) : dt;
      pending = 0;
      if (N > 12000) step(sdt); else { step(sdt / 2); step(sdt / 2); }
      t1 = performance.now();
      tStep = tStep * 0.9 + (t1 - t0) * 0.1;
      draw();
    } else {
      pending = dt;
      draw(dt);
    }
    tDraw = tDraw * 0.9 + (performance.now() - t1) * 0.1;
    raf = requestAnimationFrame(loop);
  }
  const kick = () => { if (!reduced && !raf && visible && !document.hidden) raf = requestAnimationFrame(loop); };

  // Nghiêng bằng chuột / ngón tay: vị trí so với tâm hero
  const tiltFrom = (cx: number, cy: number) => {
    const r = host.getBoundingClientRect();
    if (cy < r.top || cy > r.bottom) return;
    tx = Math.max(-1, Math.min(1, ((cx - r.left) / r.width) * 2 - 1));
    ty = Math.max(-1, Math.min(1, ((cy - r.top) / r.height) * 2 - 1));
    lastInput = t;
  };
  const onPointer = (e: PointerEvent) => tiltFrom(e.clientX, e.clientY);
  // Nghiêng điện thoại thật
  const onOrient = (e: DeviceOrientationEvent) => {
    if (e.gamma == null || e.beta == null) return;
    tx = Math.max(-1, Math.min(1, e.gamma / 35));
    ty = Math.max(-1, Math.min(1, (e.beta - 45) / 35));
    lastInput = t;
  };
  // iOS cần xin quyền cảm biến từ một lần chạm
  const askMotion = () => {
    const D = window.DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> };
    if (typeof D?.requestPermission === "function") D.requestPermission().then((s) => { if (s === "granted") window.addEventListener("deviceorientation", onOrient); }).catch(() => {});
  };

  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("deviceorientation", onOrient);
  host.addEventListener("pointerdown", askMotion, { once: true });
  const ro = new ResizeObserver(resize); ro.observe(host);
  const io = new IntersectionObserver((es) => { visible = es[0].isIntersecting; kick(); }); io.observe(host);
  document.addEventListener("visibilitychange", kick);
  resize(); kick();

  return {
    stop() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("deviceorientation", onOrient);
      document.removeEventListener("visibilitychange", kick);
    },
    // cho kiểm thử: số hạt, vị trí
    _debug: () => ({ N, W, H, x, y, vx, vy, RADIUS, tStep, tDraw }),
    _tilt: (a: number, b: number) => { tx = a; ty = b; lastInput = t + 1e6; },
  };
}
