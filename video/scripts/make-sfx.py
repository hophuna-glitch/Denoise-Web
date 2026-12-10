"""Tạo hiệu ứng âm thanh cho video "Hành trình làm web DeNoise" (hướng B: tín hiệu, + whoosh).

Tổng hợp hoàn toàn bằng code (sóng sin + tiếng nhiễu), không dùng thư viện âm thanh nào,
nên không vướng bản quyền. Chạy lại: python3 scripts/make-sfx.py  -> public/sfx/*.wav
"""

import math
import os
import wave

import numpy as np

SR = 48000
OUT = os.path.join(os.path.dirname(__file__), "..", "public", "sfx")
rng = np.random.default_rng(7)


def t_axis(sec):
    return np.arange(int(SR * sec)) / SR


def write(name, x, peak_db=-3.0):
    x = np.array(x, dtype=np.float64)
    # vào/ra 2 ms để không có tiếng "pụp" ở mép file, rồi mới chuẩn hoá độ lớn
    f = min(len(x) // 4, int(0.002 * SR))
    if f > 0:
        x[:f] *= np.linspace(0, 1, f)
        x[-f:] *= np.linspace(1, 0, f)
    m = np.max(np.abs(x)) or 1.0
    x = x / m * (10 ** (peak_db / 20))
    pcm = (np.clip(x, -1, 1) * 32767).astype("<i2")
    with wave.open(os.path.join(OUT, name + ".wav"), "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())


def bandpass(x, f_center, q=1.2):
    """Biquad band-pass (RBJ). f_center: số hoặc mảng (lọc quét theo thời gian)."""
    fc = np.broadcast_to(np.asarray(f_center, dtype=np.float64), x.shape)
    y = np.zeros_like(x)
    x1 = x2 = y1 = y2 = 0.0
    for n in range(len(x)):
        w0 = 2 * math.pi * fc[n] / SR
        alpha = math.sin(w0) / (2 * q)
        a0 = 1 + alpha
        b0, b2 = alpha / a0, -alpha / a0
        a1, a2 = -2 * math.cos(w0) / a0, (1 - alpha) / a0
        v = b0 * x[n] + b2 * x2 - a1 * y1 - a2 * y2
        x2, x1 = x1, x[n]
        y2, y1 = y1, v
        y[n] = v
    return y


def onepole_hp(x, fc):
    a = math.exp(-2 * math.pi * fc / SR)
    y = np.zeros_like(x)
    prev_x = prev_y = 0.0
    for n in range(len(x)):
        prev_y = a * (prev_y + x[n] - prev_x)
        prev_x = x[n]
        y[n] = prev_y
    return y


def onepole_lp(x, fc):
    a = math.exp(-2 * math.pi * fc / SR)
    y = np.zeros_like(x)
    acc = 0.0
    for n in range(len(x)):
        acc = (1 - a) * x[n] + a * acc
        y[n] = acc
    return y


def noise(sec):
    return rng.standard_normal(int(SR * sec))


os.makedirs(OUT, exist_ok=True)

# 1. Nhiễu rè: lên nhanh, giữ, tan dần trong ~0.9 s rồi tắt hẳn trước 2.3 s (lúc hero thật hiện ra)
t = t_axis(2.4)
hiss = onepole_lp(onepole_lp(onepole_hp(noise(2.4), 700), 5000), 5000) * 0.9  # rè ấm, không chói
crackle = np.zeros_like(t)
for i in rng.choice(len(t), 260, replace=False):
    crackle[i : i + 40] += rng.uniform(-1, 1) * np.exp(-np.arange(min(40, len(t) - i)) / 6)
env = np.clip(t / 0.08, 0, 1) * np.where(t < 1.3, 1.0, np.exp(-((t - 1.3) / 0.28) ** 2))
write("static", (hiss + crackle * 0.5) * env, -9)

# 2. Nét kẻ mảnh: nhiễu dải cao, có nhịp rất nhẹ như đầu bút lướt
t = t_axis(1.4)
line = bandpass(noise(1.4), 4200, 2.0)
tex = 0.75 + 0.25 * np.sin(2 * math.pi * 23 * t + rng.uniform(0, 6))
env = np.clip(t / 0.15, 0, 1) * np.clip((1.4 - t) / 0.35, 0, 1)
write("line", line * tex * env, -12)

# 3. Tick sạch
def tick(freq, dur=0.12, decay=0.018):
    t = t_axis(dur)
    body = np.sin(2 * math.pi * freq * t) * np.exp(-t / decay)
    click = np.zeros_like(t)
    click[: int(0.001 * SR)] = noise(0.001) * 0.15
    return body + click


write("tick", tick(2400), -6)
for i in range(5):  # 5 tick cao dần cho 5 số (01)–(05)
    write(f"tick{i + 1}", tick(1800 * 2 ** (i * 2 / 12)), -6)

# 4. Whoosh: nhiễu qua bộ lọc quét lên rồi xuống, đỉnh ở giữa
def whoosh(sec, f_lo, f_hi, q=0.9):
    t = t_axis(sec)
    shape = np.sin(math.pi * t / sec) ** 2
    fc = f_lo + (f_hi - f_lo) * shape
    x = bandpass(noise(sec), fc, q)
    body = onepole_lp(noise(sec), 500) * 0.8
    return onepole_lp(x + body, 3200) * shape ** 1.5


write("whoosh", whoosh(0.7, 380, 2200), -8)
write("swipe", whoosh(0.45, 1400, 4200, 1.2), -10)

# 5. Click giao diện nhỏ
t = t_axis(0.06)
c = np.sin(2 * math.pi * 1400 * t) * np.exp(-t / 0.01)
c[: int(0.004 * SR)] += onepole_hp(noise(0.004), 2000) * 0.2
write("click", c, -9)

# 6. Chạm kim loại nhẹ (gợi chất thép): các hoạ âm không đều của một thanh thép
t = t_axis(1.6)
f0 = 520
metal = sum(a * np.sin(2 * math.pi * f0 * r * t + rng.uniform(0, 6)) * np.exp(-t / d) for r, a, d in [(1, 1, 1.4), (2.76, 0.6, 0.9), (5.4, 0.35, 0.6), (8.93, 0.2, 0.4), (13.34, 0.1, 0.3)])
metal *= np.clip(t / 0.003, 0, 1)
write("metal", metal, -8)

# 7. Blip khi hút màu
t = t_axis(0.12)
ph = 2 * math.pi * np.cumsum(1400 + 700 * np.clip(t / 0.06, 0, 1)) / SR
write("blip", np.sin(ph) * np.clip(t / 0.005, 0, 1) * np.exp(-t / 0.04), -8)

# 8. "Tách" của thước: tiếng gõ khô + thân trầm ngắn
t = t_axis(0.15)
snap = bandpass(noise(0.15), 3200, 1.5) * np.exp(-t / 0.006)
snap += 0.6 * np.sin(2 * math.pi * 220 * t) * np.exp(-t / 0.04)
write("snap", snap, -6)

# 9. Hạt lách tách khi các chấm logo nở ra (4 cao độ, dùng xoay vòng)
for i, f in enumerate([3000, 3400, 3800, 4300]):
    t = t_axis(0.05)
    write(f"pop{i + 1}", np.sin(2 * math.pi * f * t) * np.exp(-t / 0.008), -10)

# 10. Tiếng trầm ấm ở câu kết, tắt dần
t = t_axis(2.8)
f = 62 - 7 * np.clip(t / 0.6, 0, 1)
ph = 2 * math.pi * np.cumsum(f) / SR
boom = (np.sin(ph) + 0.3 * np.sin(2 * ph) + 0.1 * np.sin(3 * ph)) * np.exp(-t / 0.9)
boom += onepole_lp(onepole_lp(noise(2.8), 200), 200) * np.exp(-t / 0.25) * 0.08
boom *= np.clip(t / 0.04, 0, 1)
write("boom", boom, -4)

print("đã tạo:", sorted(os.listdir(OUT)))
