// "Khay nước": hạt trắng tròn, kích thước cố định, nằm trong hình chữ nhật của hero.
// Nghiêng khay (chuột trên máy tính, cảm biến nghiêng hoặc kéo tay trên điện thoại) -> hạt dồn về góc đó,
// va vào thành khay chứ không ra ngoài. Hạt đẩy nhau nên khi khay thẳng lại thì dàn đều như mặt nước.

export type TrayOptions = {
  size?: number; // 1 = cỡ gốc; 2 = 200%
  density?: number; // độ dày hạt: 1 = 100%, tối đa 3 = 300%
  speed?: number; // hệ số tốc độ
};

export function startGrainTray(host: HTMLElement, canvas: HTMLCanvasElement, opts: TrayOptions = {}) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  const size = opts.size ?? 2;
  const density = Math.max(0.1, Math.min(3, opts.density ?? 1.5));
  const speed = opts.speed ?? 1;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const RADIUS = 0.9 * size; // bán kính hạt (px CSS), cố định
  // Đã chỉnh: nghiêng hết cỡ thì hạt dồn thành vũng ~1/4 khay ở góc, như nước thật
  const AREA = 260; // px² cho mỗi hạt ở độ dày 100% (nhỏ hơn = nhiều hạt hơn)
  const R = 28 * Math.sqrt(AREA / (520 * (density / 0.75))); // tầm đẩy co theo mật độ: vũng khi nghiêng giữ tỉ lệ, máy vẫn nhẹ
  const K = 3200; // lực đẩy
  const G = 260 * Math.min(2, speed / 2 + 0.5); // lực nghiêng tối đa

  let W = 0, H = 0, dpr = 1, N = 0;
  let x = new Float32Array(0), y = new Float32Array(0), vx = new Float32Array(0), vy = new Float32Array(0);
  let gx = 0, gy = 0, tx = 0, ty = 0; // nghiêng hiện tại / nghiêng mục tiêu (-1..1)
  let lastInput = -1e9, raf = 0, last = 0, visible = true, t = 0;
  let cols = 0, rows = 0, head = new Int32Array(0), next = new Int32Array(0);

  function seed() {
    N = Math.round(((W * H) / AREA) * density);
    x = new Float32Array(N); y = new Float32Array(N); vx = new Float32Array(N); vy = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      x[i] = RADIUS + Math.random() * (W - 2 * RADIUS);
      y[i] = RADIUS + Math.random() * (H - 2 * RADIUS);
    }
    cols = Math.ceil(W / R) + 1; rows = Math.ceil(H / R) + 1;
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
    if (t - lastInput > 2.5) { tx = 0.18 * Math.sin(t * 0.35); ty = 0.12 * Math.cos(t * 0.27); }
    const ease = 1 - Math.exp(-dt * 3);
    gx += (tx - gx) * ease; gy += (ty - gy) * ease;
    const ax0 = gx * G, ay0 = gy * G;

    head.fill(-1);
    for (let i = 0; i < N; i++) {
      const c = ((y[i] / R) | 0) * cols + ((x[i] / R) | 0);
      next[i] = head[c]; head[c] = i;
    }
    const damp = Math.exp(-dt * 2.2);
    const R2 = R * R;
    for (let i = 0; i < N; i++) {
      let ax = ax0, ay = ay0;
      const cx = (x[i] / R) | 0, cy = (y[i] / R) | 0;
      for (let oy = -1; oy <= 1; oy++) {
        const yy = cy + oy; if (yy < 0 || yy >= rows) continue;
        for (let ox = -1; ox <= 1; ox++) {
          const xx = cx + ox; if (xx < 0 || xx >= cols) continue;
          for (let j = head[yy * cols + xx]; j !== -1; j = next[j]) {
            if (j === i) continue;
            const dx = x[i] - x[j], dy = y[i] - y[j], d2 = dx * dx + dy * dy;
            if (d2 < R2 && d2 > 1e-6) {
              const d = Math.sqrt(d2), f = (K * (1 - d / R)) / d;
              ax += dx * f; ay += dy * f;
            }
          }
        }
      }
      vx[i] = (vx[i] + ax * dt) * damp;
      vy[i] = (vy[i] + ay * dt) * damp;
      x[i] += vx[i] * dt; y[i] += vy[i] * dt;
      // Thành khay: hạt nảy nhẹ lại, không bao giờ ra ngoài
      if (x[i] < RADIUS) { x[i] = RADIUS; vx[i] *= -0.3; } else if (x[i] > W - RADIUS) { x[i] = W - RADIUS; vx[i] *= -0.3; }
      if (y[i] < RADIUS) { y[i] = RADIUS; vy[i] *= -0.3; } else if (y[i] > H - RADIUS) { y[i] = H - RADIUS; vy[i] *= -0.3; }
    }
  }

  function draw() {
    if (!ctx) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = "#ffffff";
    if (RADIUS * dpr < 1.5) {
      // Hạt nhỏ hơn ~1.5 điểm ảnh: vẽ điểm ảnh trắng bám lưới màn hình, tránh mép mờ thành xám
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const s = Math.max(1, Math.round(2 * RADIUS * dpr));
      for (let i = 0; i < N; i++) ctx.fillRect(Math.round(x[i] * dpr - s / 2), Math.round(y[i] * dpr - s / 2), s, s);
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
    step(dt / 2); step(dt / 2);
    draw();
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
    _debug: () => ({ N, W, H, x, y, RADIUS }),
    _tilt: (a: number, b: number) => { tx = a; ty = b; lastInput = t + 1e6; },
  };
}
