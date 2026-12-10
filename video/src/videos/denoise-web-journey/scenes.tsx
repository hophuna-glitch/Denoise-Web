import { AbsoluteFill, Img, Sequence, staticFile } from "remotion";
import { IndexList } from "@/components/remocn/index-list";
import { PerCharacterRise } from "@/components/remocn/per-character-rise";
import { RulerAlign } from "@/components/remocn/ruler-align";
import { UpClose } from "@/components/remocn/up-close";
import { C, DotMark, EASE, EASE_IO, Grain, Grid, Label, MONO, SANS, Sfx, Stroke, Wordmark, useT } from "./parts";

const MOB = staticFile("shots/mob-hero.jpg"); // 1170 × 2532 (hero mobile thật)
const DESK = staticFile("shots/desk-hero.jpg"); // 2880 × 1800 (hero desktop thật)
const PAGE = staticFile("shots/mob-page.jpg"); // 1170 × 7600 (trang chủ mobile thật)
const POSTER = staticFile("shots/mob-poster.jpg"); // 1170 × 1270 (khối chữ hero mobile thật)

/** Một dòng chữ trồi lên từng ký tự (per-character-rise), đặt ở toạ độ cho trước. */
function Line({ text, at, x = 80, y, size = 84, w = 920, align = "left", color = C.frost, weight = 700, stretch = "118%" }: {
  text: string; at: number; x?: number; y: number; size?: number; w?: number; align?: "left" | "center"; color?: string; weight?: number; stretch?: string;
}) {
  const { F } = useT();
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: size * 1.25 }}>
      <Sequence from={F(at)} layout="none">
        <PerCharacterRise text={text} fontSize={size} color={color} fontWeight={weight} fontFamily={SANS} fontStretch={stretch} letterSpacing="-0.025em" align={align} distance={size * 0.4} />
      </Sequence>
    </div>
  );
}

const Ink = ({ children }: { children: React.ReactNode }) => <AbsoluteFill style={{ background: C.ink }}>{children}</AbsoluteFill>;

/* 1 · Mở đầu: giấy kẻ ô, khung điện thoại tự vẽ → hero thật hiện trong khung */
export function S1Open() {
  const { t, k } = useT();
  const px = 300, py = 520, pw = 480, ph = 1040, r = 56;
  const reveal = k(70, 106, EASE_IO);
  const per = 2 * (pw + ph - 4 * r) + 2 * Math.PI * r;
  return (
    <Ink>
      <Grid p={k(0, 30, EASE_IO)} />
      <Sfx name="static" at={0} volume={0.55} />
      <Sfx name="line" at={18} volume={0.45} />
      <Sfx name="tick" at={70} volume={0.6} />
      <Label opacity={k(6, 20)}>/ 00 Bản vẽ · x 0 · y 0</Label>
      <Line text="Trước khi có web," at={8} y={225} />
      <Line text="có một tờ giấy kẻ ô." at={16} y={320} />
      <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
        <rect x={px} y={py} width={pw} height={ph} rx={r} fill="none" stroke={C.mist} strokeWidth={2.5} strokeDasharray={per} strokeDashoffset={per * (1 - k(18, 58, EASE_IO))} />
        <line x1={px} x2={px + pw * k(40, 56)} y1={py - 34} y2={py - 34} stroke={C.steel} strokeWidth={2} />
      </svg>
      <Label x={px + pw / 2 - 52} y={py - 76} size={22} opacity={k(48, 58)}>← 390 px →</Label>
      <Label x={px} y={py + ph + 22} size={22} opacity={k(50, 60)}>390 × 844 · bản vẽ → thật</Label>
      <div style={{ position: "absolute", left: px, top: py, width: pw, height: ph, borderRadius: r, overflow: "hidden", clipPath: `inset(0 0 ${(1 - reveal) * 100}% 0)` }}>
        <Img src={MOB} style={{ width: pw, display: "block" }} />
      </div>
      {reveal > 0 && reveal < 1 && <div style={{ position: "absolute", left: px - 20, width: pw + 40, top: py + ph * reveal, height: 2, background: C.frost }} />}
      <div style={{ opacity: t > 0 ? 1 : 0 }} />
    </Ink>
  );
}

/* 2 · Ý tưởng: vòng hạt có chú thích → soi cận hạt trên hero thật (up-close) */
export function S2Idea() {
  const { t, k, F } = useT();
  const cx = 540, cy = 720, R = 300;
  const out = 1 - k(58, 72);
  const clip = (ctx: CanvasRenderingContext2D) => {
    ctx.beginPath();
    ctx.arc(cx, cy, R, 0, Math.PI * 2);
  };
  const call = (pts: string, a: number) => k(a, a + 14, EASE_IO);
  return (
    <Ink>
      <Grid />
      <Sfx name="whoosh" at={0} volume={0.5} />
      {[18, 24, 30].map((a) => <Sfx key={a} name="click" at={a} volume={0.5} />)}
      <Sfx name="swipe" at={95} volume={0.3} />
      <AbsoluteFill style={{ opacity: out }}>
        <Label opacity={k(0, 12)}>/ 01 Ý tưởng</Label>
        <div style={{ position: "absolute", inset: 0, opacity: k(4, 24) }}>
          <Grain count={2600} seed={7} t={t} clip={clip} />
        </div>
        <Stroke d={`M ${cx + R} ${cy} A ${R} ${R} 0 1 1 ${cx - R} ${cy} A ${R} ${R} 0 1 1 ${cx + R} ${cy}`} p={k(0, 26, EASE_IO)} len={1900} />
        <Stroke d="M 700 467 L 820 380 L 860 380" p={call("", 18)} len={260} />
        <Stroke d="M 840 720 L 880 720" p={call("", 24)} len={60} />
        <Stroke d="M 700 973 L 800 1060 L 840 1060" p={call("", 30)} len={200} />
        {[[700, 467, 18], [840, 720, 24], [700, 973, 30]].map(([x, y, a]) => (
          <div key={a} style={{ position: "absolute", left: x - 7, top: y - 7, width: 14, height: 14, borderRadius: 7, background: C.frost, opacity: k(a, a + 6) }} />
        ))}
        <Label x={872} y={362} size={28} opacity={k(28, 38)}>hạt = nhiễu</Label>
        <Label x={892} y={702} size={28} opacity={k(34, 44)}>cuộn → tan</Label>
        <Label x={852} y={1042} size={28} opacity={k(40, 50)}>DeNoise</Label>
        <Line text="Hạt noise" at={20} y={1180} size={104} />
        <Line text="= DeNoise." at={28} y={1290} size={104} />
      </AbsoluteFill>
      <Sequence from={F(58)}>
        <AbsoluteFill style={{ opacity: k(58, 70) }}>
          <UpClose src={DESK} aspect={2880 / 1800} focus={{ x: 0.625, y: 0.77 }} zoom={3.2} close="Soi gần: từng hạt nhiễu." wide="Nhìn xa: hero của DeNoise." readoutLabel="Zoom" fontFamily="Archivo" accent={C.steel} background="transparent" theme="dark" />
        </AbsoluteFill>
      </Sequence>
    </Ink>
  );
}

/* 3 · Màu: bảng màu ghi thông số (index-list) → hút màu trên hero thật */
export function S3Color() {
  const { k, F } = useT();
  const sw = ["#101820", "#354B60", "#7394AC", "#B8D0DE", "#F0F5F7"];
  const names = ["Ink", "Slate", "Steel", "Mist", "Frost"];
  const pw = 500, ph = (pw * 2532) / 1170, px = 290, py = 250;
  const lx = px + 300 * (pw / 1170), ly = py + 2000 * (pw / 1170); // điểm hút màu trên ảnh thật: #2B3C4E
  const loupe = k(106, 120);
  const hex = "#2B3C4E";
  const typed = Math.round(k(116, 130, (x) => x) * hex.length);
  return (
    <Ink>
      <Grid />
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="metal" at={58} volume={0.45} />
      <Sfx name="blip" at={106} volume={0.55} />
      <AbsoluteFill style={{ opacity: 1 - k(86, 98) }}>
        <Sequence durationInFrames={F(100)}>
          <IndexList items={names.map((n, i) => `${n}  ${sw[i]}`)} swatches={sw} highlight={2} title="Xanh thép" countLabel="màu" logo={<DotMark size={46} />} accent={C.steel} ink={C.frost} background="transparent" fontFamily={SANS} grain={false} theme="dark" speed={1.4} />
        </Sequence>
      </AbsoluteFill>
      <AbsoluteFill style={{ opacity: k(88, 102), transform: `translateY(${(1 - k(88, 108)) * 60}px)` }}>
        <Label>/ 02 Màu · trên web thật</Label>
        <div style={{ position: "absolute", left: px - 10, top: py - 10, width: pw + 20, height: ph + 20, borderRadius: 62, background: "#1d252d", boxShadow: "0 40px 120px rgba(0,0,0,.55)" }} />
        <div style={{ position: "absolute", left: px, top: py, width: pw, height: ph, borderRadius: 54, overflow: "hidden" }}>
          <Img src={MOB} style={{ width: pw, display: "block" }} />
        </div>
      </AbsoluteFill>
      {loupe > 0 && (
        <>
          <div style={{ position: "absolute", left: lx - 110 * loupe, top: ly - 110 * loupe, width: 220 * loupe, height: 220 * loupe, borderRadius: "50%", background: hex, border: `6px solid ${C.frost}`, boxShadow: "0 20px 60px rgba(0,0,0,.6)" }} />
          <div style={{ position: "absolute", left: lx + 130, top: ly - 22, fontFamily: MONO, fontSize: 34, color: C.frost }}>{hex.slice(0, typed)}</div>
        </>
      )}
      <Line text="Từ chất thép Hải Phòng." at={100} y={1400} size={54} weight={600} stretch="112%" />
    </Ink>
  );
}

/* 4 · Chữ hero: thước kéo chữ về thẳng hàng (ruler-align) → tour trên hero mobile thật (screenshot-tour) */
export function S4Type() {
  const { k, F } = useT();
  return (
    <Ink>
      <Grid />
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="swipe" at={9} volume={0.25} />
      {/* 2 nhịp gõ của thước (ruler-align: tap 112 và 130, speed 1.5) */}
      <Sfx name="snap" at={75} volume={0.6} />
      <Sfx name="snap" at={87} volume={0.6} />
      {[1, 2, 3, 4, 5].map((i) => <Sfx key={i} name={`tick${i}`} at={118 + (i - 1) * 9} volume={0.5} />)}
      <Label opacity={k(0, 12) * (1 - k(98, 108))}>/ 03 Chữ · trước</Label>
      <AbsoluteFill style={{ opacity: 1 - k(98, 110) }}>
        <Sequence durationInFrames={F(112)}>
          <RulerAlign text="We do what we do best." fontFamily="InterT" fontWeight={500} accent={C.steel} ink={C.mist} background="transparent" theme="dark" speed={1.5} scale={1.05} />
        </Sequence>
      </AbsoluteFill>
      {/* hero thật: vòng tròn lần lượt khoanh vào số (01)–(05) (dựng riêng, thay screenshot-tour cho khổ dọc) */}
      <AbsoluteFill style={{ opacity: k(100, 112) }}>
        <Label opacity={k(104, 116)}>/ 03 Chữ · trên web thật</Label>
        <div style={{ position: "absolute", left: 0, top: 300, width: 1080, height: 1172, overflow: "hidden", transform: `scale(${1 + k(100, 225, EASE_IO) * 0.04})`, transformOrigin: "50% 40%" }}>
          <Img src={POSTER} style={{ width: 1080, display: "block" }} />
        </div>
        {[[451, 568, "(01)"], [701, 410, "(02)"], [623, 831, "(03)"], [352, 1091, "(04)"], [474, 1196, "(05)"]].map(([x, y, id], i) => {
          const p = k(118 + i * 9, 130 + i * 9);
          const d = 96 * p;
          return (
            <div key={id} style={{ position: "absolute", left: (x as number) - d / 2, top: (y as number) - d / 2, width: d, height: d, borderRadius: "50%", border: `3px solid ${C.frost}`, opacity: p }} />
          );
        })}
      </AbsoluteFill>
      <Line text="Có chủ đích, vẫn có cá tính." at={178} y={1540} size={54} weight={600} stretch="112%" />
    </Ink>
  );
}

/* 5 · Bố cục: khung dây 5 khối → vạch quét sang trang thật, trang cuộn */
export function S5Layout() {
  const { k } = useT();
  const fx = 270, fy = 280, fw = 540, fh = 1080;
  const blocks: [string, number][] = [["Hero · 100svh", 330], ["Lĩnh vực · 4 thẻ so le", 210], ["Tác phẩm · lưới mosaic", 250], ["Quy trình · 4 bước", 120], ["Liên hệ · form", 110]];
  const sweep = k(48, 84, EASE_IO);
  const scroll = k(62, 142, EASE_IO);
  const scaleW = fw / 1170;
  const pageH = 7600 * scaleW;
  const tilt = k(96, 142, EASE_IO);
  let y = 0;
  return (
    <Ink>
      <Grid />
      <Sfx name="whoosh" at={0} volume={0.5} />
      <Sfx name="swipe" at={48} volume={0.45} />
      <Label opacity={k(0, 12)}>/ 04 Bố cục · phác thảo → thật</Label>
      <div style={{ position: "absolute", left: fx, top: fy, width: fw, height: fh, perspective: 1600 }}>
        <div style={{ position: "absolute", inset: 0, transform: `rotateX(${tilt * 16}deg) scale(${1 - tilt * 0.06})`, transformOrigin: "50% 40%" }}>
          {blocks.map(([label, h], i) => {
            const top = y;
            y += h + 14;
            const p = k(6 + i * 6, 22 + i * 6);
            return (
              <div key={label} style={{ position: "absolute", left: 0, top, width: fw, height: h * p, border: `2px dashed rgba(184,208,222,${0.6 * p})`, borderRadius: 16, padding: "12px 16px", fontFamily: MONO, fontSize: 22, color: C.mist, overflow: "hidden", opacity: p }}>
                {label}
              </div>
            );
          })}
          <div style={{ position: "absolute", inset: 0, borderRadius: 22, overflow: "hidden", clipPath: `inset(0 ${(1 - sweep) * 100}% 0 0)`, boxShadow: "0 40px 120px rgba(0,0,0,.55)" }}>
            <Img src={PAGE} style={{ width: fw, display: "block", transform: `translateY(${-scroll * (pageH - fh) * 0.62}px)` }} />
          </div>
          {sweep > 0 && sweep < 1 && <div style={{ position: "absolute", top: -20, bottom: -20, left: fw * sweep - 1, width: 2, background: C.frost }} />}
        </div>
      </div>
      <Line text="Từ khung dây đến trang thật." at={20} y={1420} size={54} weight={600} stretch="112%" />
    </Ink>
  );
}

// Lúc từng chấm logo bắt đầu nở (DotMark: chấm i hiện khi EASE((t − 14) / 28) ≥ i × 0.025); lấy 8 chấm cho thưa.
const popTimes = [0, 2, 4, 6, 8, 10, 12, 15].map((i) => {
  for (let t = 14; t <= 42; t += 0.25) if (EASE((t - 14) / 28) >= i * 0.025) return t;
  return 42;
});

/* 6 · Kết: dựng logo lưới chấm từ đường kẻ → web thật trong trình duyệt, nền xanh thép của hero */
export function S6End() {
  const { k } = useT();
  const lines = k(0, 22, EASE_IO);
  const fadeLines = 1 - k(48, 62);
  const move = k(52, 76, EASE_IO);
  const hero = k(50, 80);
  const card = k(60, 86);
  const mx = 360, my = 360, ms = 360; // logo 360 px; tâm chấm: mx + (6 + 12i) * 7.5
  const c = (i: number) => mx + (6 + 12 * i) * (ms / 48);
  const cyy = (i: number) => my + (6 + 12 * i) * (ms / 48);
  const lineD = [0, 1, 2, 3].map((i) => `M ${c(i)} ${my - 40} L ${c(i)} ${my + ms + 40} M ${mx - 40} ${cyy(i)} L ${mx + ms + 40} ${cyy(i)}`).join(" ");
  return (
    <AbsoluteFill style={{ background: C.ink }}>
      <Grid opacity={1 - hero} />
      <Sfx name="whoosh" at={0} volume={0.5} />
      {popTimes.map((at, i) => <Sfx key={i} name={`pop${(i % 4) + 1}`} at={at} volume={0.35} />)}
      <Sfx name="boom" at={84} volume={0.7} />
      <AbsoluteFill
        style={{
          opacity: hero,
          background:
            "radial-gradient(80% 24% at 0% 104%,rgba(240,245,247,.9) 0%,rgba(184,208,222,.5) 35%,rgba(53,75,96,0) 75%),radial-gradient(90% 50% at 20% 100%,#354b60 0%,rgba(53,75,96,0) 70%),linear-gradient(205deg,#101820 35%,#18242f 62%,#354b60 100%)",
        }}
      />
      <div style={{ position: "absolute", inset: 0, opacity: fadeLines }}>
        <Stroke d={lineD} p={lines} width={1.5} color="rgba(184,208,222,.45)" len={4000} />
        {[0, 1, 2, 3].map((i) => (
          <Stroke key={i} d={(() => { const rr = (1.6 + i) * 7.5 + 12; return `M ${c(i) + rr} ${cyy(3)} A ${rr} ${rr} 0 1 1 ${c(i) - rr} ${cyy(3)} A ${rr} ${rr} 0 1 1 ${c(i) + rr} ${cyy(3)}`; })()} p={k(8 + i * 3, 26 + i * 3, EASE_IO)} width={1.5} color="rgba(115,148,172,.9)" len={400} />
        ))}
        <Label opacity={k(0, 12)}>/ 05 DeNoise</Label>
      </div>
      {/* logo lớn thu nhỏ về khoá ngang phía trên: (360,360) cỡ 360 → (250,250) cỡ 130 */}
      <div style={{ position: "absolute", left: mx, top: my, width: ms, height: ms, transformOrigin: "0 0", transform: `translate(${(250 - mx) * move}px, ${(250 - my) * move}px) scale(${1 - move * (1 - 130 / ms)})` }}>
        <DotMark size={ms} p={k(14, 42)} />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center", opacity: k(30, 46) * (1 - k(48, 56)) }}>
        <Wordmark scale={1.1} y={(1 - k(30, 46)) * 30} />
      </div>
      <div style={{ position: "absolute", left: 412, top: 266, opacity: k(66, 82) }}>
        <Wordmark scale={0.9} y={(1 - k(66, 82)) * 16} />
      </div>
      <div style={{ position: "absolute", left: 80, top: 560, width: 920, borderRadius: 22, overflow: "hidden", border: "1px solid rgba(240,245,247,.14)", boxShadow: "0 40px 120px rgba(0,0,0,.6)", opacity: card, transform: `translateY(${(1 - card) * 80}px)` }}>
        <div style={{ height: 64, background: "#1a2027", display: "flex", alignItems: "center", gap: 12, padding: "0 24px" }}>
          <i style={{ width: 16, height: 16, borderRadius: 8, background: "#3a434c" }} />
          <i style={{ width: 16, height: 16, borderRadius: 8, background: "#3a434c" }} />
          <span style={{ marginLeft: 18, fontFamily: MONO, fontSize: 26, color: C.mist }}>denoiseproduction.vn</span>
        </div>
        <Img src={DESK} style={{ width: 920, display: "block" }} />
      </div>
      <Line text="We do what we do best." at={84} y={1220} size={64} weight={600} stretch="112%" align="center" />
    </AbsoluteFill>
  );
}
