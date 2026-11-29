"use client";

import { useEffect, useRef } from "react";

// Hạt "dòng nước": các chấm tròn (sáng/tối, cỡ khác nhau) trôi theo trường dòng chảy đổi dần theo không gian và thời gian.
// WebGL vẽ trên GPU; nếu máy không hỗ trợ, lớp CSS dự phòng (chấm tròn trôi đều một hướng) vẫn hiển thị.
// Mặc định = thông số studio đã chọn; admin (Thiết kế > Hạt ở hero) ghi đè qua props.

const VERT = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0.0, 1.0); }";
const FRAG = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 u_res; uniform float u_time; uniform float u_size;
float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1.,0.)), f.x), mix(hash(i+vec2(0.,1.)), hash(i+vec2(1.,1.)), f.x), f.y); }
float fbm(vec2 p){ float a = .5, s = 0.; for(int i = 0; i < 4; i++){ s += a*vn(p); p = p*2.03 + vec2(1.7, 9.2); a *= .5; } return s; }
// Một ô = tối đa một chấm tròn. Lưới cố định, chỉ đổi bán kính (rs) nên chấm luôn tròn.
float dots(vec2 p, float rMin, float rMax, float rs){
  vec2 i = floor(p), f = fract(p);
  float has = step(.3, hash(i + 9.3));                       // dày hơn
  vec2 c = vec2(.32 + .36*hash(i), .32 + .36*hash(i + 17.3));
  float h3 = hash(i + 41.7);
  float r = mix(rMin, rMax, h3*h3) * rs;
  float m = 1. - smoothstep(r*.55, r, length(f - c));
  return has * m * (.35 + .65*hash(i + 3.1));                 // chỉ chấm trắng, sáng khác nhau
}
float grain(vec2 p, float rs){ return max(dots(p, .1, .2, rs), .6*dots(p*1.9 + 5., .09, .18, rs)); }
vec2 flowAt(vec2 q, float t){
  vec2 f = (vec2(fbm(q*.38 + vec2(0., t*.05)), fbm(q*.38 + vec2(5.2, 1.3) - vec2(t*.045, 0.))) - .5) * 2.4;
  return f + vec2(.35, -.15);
}
void main(){
  vec2 uv = gl_FragCoord.xy / u_res.y;
  float t = u_time;
  float freq = 140. / u_size;   // u_size lớn = hạt to; 1.0 = cỡ hạt studio đã chọn
  vec2 b = uv * freq;
  // mỗi khối 5x5 ô trôi nguyên khối theo dòng tại tâm khối -> chấm không bị kéo méo
  vec2 uvq = (floor(b / 5.) * 5. + 2.5) / freq;
  vec2 fl = flowAt(uvq, t);
  float D = mix(6., 14., fbm(uvq*.8 + vec2(3.1, 1.7) + vec2(t*.02, 0.)));
  float rs = mix(.75, 1.15, fbm(uv*.8 + vec2(t*.03, -t*.025)));
  float ph = fract(t/10.), ph2 = fract(ph + .5);
  float w1 = 1. - abs(2.*ph - 1.), w2 = 1. - w1;
  float n1 = grain(b - fl*D*ph, rs);
  float n2 = grain(b - fl*D*ph2 + 31.7, rs);
  float n = (n1*w1 + n2*w2) / sqrt(w1*w1 + w2*w2);
  gl_FragColor = vec4(vec3(clamp(n, 0., 1.)), 1.);           // nền đen: trong suốt khi hoà screen
}`;

export function HeroGrain({
  mode = "water",
  amount: AMP = 0.75,
  speed: SPEED = 4,
  size: SIZE = 0.65,
}: {
  mode?: "water" | "drift" | "off";
  amount?: number;
  speed?: number;
  size?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = host.current;
    const cv = canvas.current;
    if (!el || !cv) return;

    // Độ đậm tan dần khi cuộn qua hero (JS để chạy ở mọi trình duyệt)
    const fade = () => {
      const p = Math.min(1, (window.scrollY || 0) / (window.innerHeight * 0.7));
      el.style.setProperty("--grain", (AMP - AMP * 0.93 * p).toFixed(3));
    };
    fade();
    window.addEventListener("scroll", fade, { passive: true });

    let stop = () => {};
    // "Trôi đều": bỏ qua WebGL, dùng 2 lớp CSS dự phòng
    const gl = mode !== "water" ? null : cv.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
    const compile = (type: number, src: string) => {
      if (!gl) return null;
      const o = gl.createShader(type)!;
      gl.shaderSource(o, src);
      gl.compileShader(o);
      return gl.getShaderParameter(o, gl.COMPILE_STATUS) ? o : null;
    };
    const vs = gl && compile(gl.VERTEX_SHADER, VERT);
    const fs = gl && compile(gl.FRAGMENT_SHADER, FRAG);

    if (gl && vs && fs) {
      const pr = gl.createProgram()!;
      gl.attachShader(pr, vs);
      gl.attachShader(pr, fs);
      gl.linkProgram(pr);
      if (gl.getProgramParameter(pr, gl.LINK_STATUS)) {
        gl.useProgram(pr);
        const buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const loc = gl.getAttribLocation(pr, "p");
        gl.enableVertexAttribArray(loc);
        gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
        const uRes = gl.getUniformLocation(pr, "u_res");
        const uT = gl.getUniformLocation(pr, "u_time");
        const uS = gl.getUniformLocation(pr, "u_size");
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

        let raf = 0;
        let last = 0;
        let tAcc = 40 + Math.random() * 60;
        let visible = true;
        const draw = () => {
          gl.uniform2f(uRes, cv.width, cv.height);
          gl.uniform1f(uT, tAcc);
          gl.uniform1f(uS, SIZE);
          gl.drawArrays(gl.TRIANGLES, 0, 3);
        };
        const loop = (ts: number) => {
          raf = 0;
          if (!visible || document.hidden) {
            last = 0;
            return;
          }
          if (last) tAcc += Math.min(0.1, (ts - last) / 1000) * SPEED;
          last = ts;
          draw();
          if (!reduced) raf = requestAnimationFrame(loop);
        };
        const kick = () => {
          if (!raf && visible && !document.hidden) raf = requestAnimationFrame(loop);
        };
        const resize = () => {
          const r = el.getBoundingClientRect();
          const sc = 0.8 * Math.min(window.devicePixelRatio || 1, 2); // đủ độ phân giải để chấm giữ hình tròn
          cv.width = Math.max(2, Math.round(r.width * sc));
          cv.height = Math.max(2, Math.round(r.height * sc));
          gl.viewport(0, 0, cv.width, cv.height);
          draw();
        };
        const ro = new ResizeObserver(resize);
        ro.observe(el);
        const io = new IntersectionObserver((es) => {
          visible = es[0].isIntersecting;
          kick();
        });
        io.observe(el);
        document.addEventListener("visibilitychange", kick);
        resize();
        kick();
        el.classList.add("gl");
        stop = () => {
          if (raf) cancelAnimationFrame(raf);
          ro.disconnect();
          io.disconnect();
          document.removeEventListener("visibilitychange", kick);
          gl.getExtension("WEBGL_lose_context")?.loseContext();
        };
      }
    }

    return () => {
      window.removeEventListener("scroll", fade);
      stop();
    };
  }, [mode, AMP, SPEED, SIZE]);

  if (mode === "off") return null;
  return (
    <div ref={host} className="hero-grain" aria-hidden>
      <canvas ref={canvas} className="grain-gl" />
    </div>
  );
}
