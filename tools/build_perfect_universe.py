import os
import cv2
import numpy as np
import imageio_ffmpeg
import subprocess

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC_ORIG = os.path.join(ROOT, "public", "media", "universe_orig.mp4")
TOOLS_DIR = os.path.join(ROOT, "public", "tools")
OUT_VIDEO = os.path.join(ROOT, "public", "media", "universe.mp4")
OUT_POSTER = os.path.join(ROOT, "public", "media", "universe.jpg")

# Zoom anchor — the apparent centre the camera zooms towards
XC, YC = 705.6, 379.6

# The 10 3D slab face regions in the original video (at frame 0 / scale 1.0).
# Each entry: (tool_name, x1, y1, x2, y2, logo_scale)
SLABS_CONFIG = [
    ("wireshark",  324, 0,   492, 127, 0.75),
    ("splunk",     133, 169, 302, 361, 0.72),
    ("nmap",       390, 260, 495, 340, 0.76),
    ("metasploit", 330, 340, 430, 425, 0.74),
    ("burpsuite",  250, 430, 370, 530, 0.75),
    ("docker",     360, 530, 470, 650, 0.74),
    ("langchain",  1000, 220, 1140, 350, 0.72),
    ("snort",      930, 380, 1070, 470, 0.75),
    ("python",     720, 390, 830, 490, 0.74),
    ("linux",      820, 470, 940, 590, 0.75),
]

# Text / label regions in the original Gireesh video that must be erased on
# every frame.  These are measured at scale 1.0 (frame 0).  We add generous
# padding so that even at maximum zoom (s ≈ 1.15) no remnant leaks in.
TEXT_REGIONS = [
    (10,   610, 260,  720),   # bottom-left "PRODUCT DESIGNER" role tag
    (0,    140,  90,  500),   # left-edge vertical slogan
    (1190, 140, 1280, 500),   # right-edge vertical slogan
    (1160, 560, 1280, 720),   # bottom-right impact slogan
]


def make_feather(h, w, b=6):
    """Soft alpha ramp at rectangle edges for seamless compositing."""
    feather = np.ones((h, w), dtype=np.float32)
    b_y = min(b, h // 2)
    b_x = min(b, w // 2)
    if b_y > 0:
        for i in range(b_y):
            f = float(i) / float(b_y)
            feather[i, :] = np.minimum(feather[i, :], f)
            feather[h - 1 - i, :] = np.minimum(feather[h - 1 - i, :], f)
    if b_x > 0:
        for i in range(b_x):
            f = float(i) / float(b_x)
            feather[:, i] = np.minimum(feather[:, i], f)
            feather[:, w - 1 - i] = np.minimum(feather[:, w - 1 - i], f)
    return feather[:, :, np.newaxis]


def erase_old_content_from_frame(frame):
    """Erase old Gireesh text labels directly on every raw frame BEFORE any
    card compositing.  This operates on the un-zoomed original frame so the
    coordinates stay stable.  We paint to pure near-black matching the dark
    room floor/walls, with a feathered edge so the patch is invisible."""
    H, W = frame.shape[:2]
    for x1, y1, x2, y2 in TEXT_REGIONS:
        # Clamp to frame bounds
        rx1 = max(0, x1)
        ry1 = max(0, y1)
        rx2 = min(W, x2)
        ry2 = min(H, y2)
        if rx2 <= rx1 or ry2 <= ry1:
            continue
        rw = rx2 - rx1
        rh = ry2 - ry1

        # Sample the background tone from the rim of this region (2px edge)
        rim = np.concatenate([
            frame[ry1:ry1+2, rx1:rx2].reshape(-1, 3),
            frame[ry2-2:ry2, rx1:rx2].reshape(-1, 3),
            frame[ry1:ry2, rx1:rx1+2].reshape(-1, 3),
            frame[ry1:ry2, rx2-2:rx2].reshape(-1, 3),
        ], axis=0)
        bg = np.median(rim, axis=0).astype(np.uint8)

        # Build a feathered mask — 1.0 at centre, 0.0 at edges
        b = min(8, rw // 4, rh // 4)
        fmask = make_feather(rh, rw, b=b)

        roi = frame[ry1:ry2, rx1:rx2]
        bg_fill = np.full_like(roi, bg)
        frame[ry1:ry2, rx1:rx2] = (fmask * bg_fill + (1.0 - fmask) * roi).astype(np.uint8)


def build_clean_slab(slab_crop, tool_name, logo_scale):
    """Take a raw slab crop from the original, completely erase the old logo,
    and composite the new cybersecurity tool logo."""
    h, w = slab_crop.shape[:2]
    slab = slab_crop.copy()

    # --- 1. Erase the old logo completely ---
    # Sample the dark slab face tone from the very edge pixels (which are the
    # 3D bevel, always dark) — use the darkest 25th-percentile to avoid
    # sampling the old logo itself.
    edge_pixels = np.concatenate([
        slab[0:3, :].reshape(-1, 3),
        slab[-3:, :].reshape(-1, 3),
        slab[:, 0:3].reshape(-1, 3),
        slab[:, -3:].reshape(-1, 3),
    ], axis=0).astype(np.float64)
    bg = np.percentile(edge_pixels, 25, axis=0).astype(np.uint8)

    # Build an inner mask that covers everything except a thin 3px rim
    # (the rim carries the 3D bevel lighting we want to keep)
    rim = 3
    inner = np.zeros((h, w), dtype=np.float32)
    inner[rim:h-rim, rim:w-rim] = 1.0
    inner = cv2.GaussianBlur(inner, (5, 5), 0)[:, :, np.newaxis]

    # Flatten the entire inner area to the sampled background tone
    bg_fill = np.full_like(slab, bg)
    slab = (inner * bg_fill + (1.0 - inner) * slab).astype(np.uint8)

    # --- 2. Place the new tool logo ---
    logo_path = os.path.join(TOOLS_DIR, f"{tool_name}.png")
    logo = cv2.imread(logo_path, cv2.IMREAD_UNCHANGED)
    if logo is None:
        print(f"  WARNING: {logo_path} not found, skipping")
        return slab

    # Scale logo to fit inside the slab face
    target_w = int(w * logo_scale)
    sc = target_w / logo.shape[1]
    target_h = int(logo.shape[0] * sc)
    max_h = int(h * 0.84)
    if target_h > max_h:
        sc = max_h / logo.shape[0]
        target_h = int(logo.shape[0] * sc)
        target_w = int(logo.shape[1] * sc)

    logo_res = cv2.resize(logo, (target_w, target_h), interpolation=cv2.INTER_AREA)
    ox = (w - target_w) // 2
    oy = (h - target_h) // 2

    if logo_res.shape[2] == 4:
        alpha = (logo_res[:, :, 3] / 255.0)[:, :, np.newaxis]
        rgb = logo_res[:, :, :3]
    else:
        alpha = np.ones((target_h, target_w, 1), dtype=np.float32)
        rgb = logo_res

    roi = slab[oy:oy+target_h, ox:ox+target_w]
    slab[oy:oy+target_h, ox:ox+target_w] = (alpha * rgb + (1.0 - alpha) * roi).astype(np.uint8)

    return slab


def build_card_assets(f0):
    """Build all 10 clean card overlays from the original frame 0."""
    card_overlays = []
    for tool_name, x1, y1, x2, y2, scale in SLABS_CONFIG:
        w = x2 - x1
        h = y2 - y1
        slab_crop = f0[y1:y2, x1:x2].copy()
        clean = build_clean_slab(slab_crop, tool_name, scale)
        card_overlays.append({
            "tool": tool_name,
            "x1": x1, "y1": y1, "w": w, "h": h,
            "overlay": clean,
            "feather": make_feather(h, w, b=5),
        })
        print(f"  [OK] {tool_name} ({w}x{h})")
    return card_overlays


def clean_text_regions(frame):
    """Inpaint old Gireesh text labels (role tag, edge slogans) directly on the
    frame so that floor reflections and lighting are preserved without leaving text artifacts."""
    for x1, y1, x2, y2 in [
        (0,    580, 280,  720),   # bottom-left role tag
        (0,    140,  90,  550),   # left-edge vertical slogan
        (1190, 140, 1280, 550),   # right-edge vertical slogan
        (1150, 560, 1280, 720),   # bottom-right impact slogan
    ]:
        patch = frame[y1:y2, x1:x2]
        gray = cv2.cvtColor(patch, cv2.COLOR_BGR2GRAY)
        text_mask = (gray > 26).astype(np.uint8) * 255
        if np.any(text_mask):
            k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (5, 5))
            dil = cv2.dilate(text_mask, k)
            cleaned = cv2.inpaint(patch, dil, 5, cv2.INPAINT_TELEA)
            frame[y1:y2, x1:x2] = cleaned


def apply_frame_composite(frame, s, card_overlays):
    """Composite one output frame: erase old text, then place all cards."""
    H, W = frame.shape[:2]

    # --- Step 1: Inpaint old Gireesh text on raw frame ---
    clean_text_regions(frame)

    # --- Step 2: Composite each card with the new tool logo ---
    for card in card_overlays:
        w_cur = int(round(card["w"] * s))
        h_cur = int(round(card["h"] * s))
        x_cur = int(round(XC + s * (card["x1"] - XC)))
        y_cur = int(round(YC + s * (card["y1"] - YC)))

        x_start = max(0, x_cur)
        y_start = max(0, y_cur)
        x_end   = min(W, x_cur + w_cur)
        y_end   = min(H, y_cur + h_cur)
        if x_end <= x_start or y_end <= y_start:
            continue

        ov = cv2.resize(card["overlay"], (w_cur, h_cur), interpolation=cv2.INTER_LANCZOS4)
        fe = cv2.resize(card["feather"], (w_cur, h_cur), interpolation=cv2.INTER_LANCZOS4)[:, :, np.newaxis]

        # Clip to visible area
        px_s = x_start - x_cur
        py_s = y_start - y_cur
        px_e = px_s + (x_end - x_start)
        py_e = py_s + (y_end - y_start)

        c   = ov[py_s:py_e, px_s:px_e]
        f   = fe[py_s:py_e, px_s:px_e]
        roi = frame[y_start:y_end, x_start:x_end]

        blended = (f * c + (1.0 - f) * roi).astype(np.uint8)
        frame[y_start:y_end, x_start:x_end] = blended

    return frame


def run():
    cap = cv2.VideoCapture(SRC_ORIG)
    total_orig = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
    fps = cap.get(cv2.CAP_PROP_FPS) or 24.0
    W = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    H = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
    print(f"Loaded {SRC_ORIG}: {W}x{H}, {total_orig} frames @ {fps} fps")

    print("Buffering all original frames...")
    orig_frames = []
    while True:
        ret, f = cap.read()
        if not ret:
            break
        orig_frames.append(f)
    cap.release()
    print(f"  {len(orig_frames)} frames buffered")

    # Build clean card assets from frame 0
    print("Building clean card overlays...")
    card_overlays = build_card_assets(orig_frames[0])
    print(f"Built {len(card_overlays)} clean card assets!")

    # 480-frame seamless ping-pong loop: 0..239 forward, 240..479 reverse
    total_loop = 480
    temp_out = os.path.join(ROOT, "public", "media", "universe_rebuilt.mp4")

    ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
    cmd = [
        ffmpeg_exe,
        "-y",
        "-f", "rawvideo",
        "-vcodec", "rawvideo",
        "-s", f"{W}x{H}",
        "-pix_fmt", "bgr24",
        "-r", str(fps),
        "-i", "-",
        "-c:v", "libx264",
        "-pix_fmt", "yuv420p",
        "-preset", "slow",
        "-crf", "16",
        "-movflags", "+faststart",
        temp_out,
    ]

    pipe = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    poster_frame = None

    print(f"Rendering {total_loop} frames (ghost-free)...")
    for idx in range(total_loop):
        if idx < 240:
            frame_raw = orig_frames[idx].copy()
            t_ratio = float(idx) / 239.0
        else:
            rev_idx = 479 - idx
            frame_raw = orig_frames[rev_idx].copy()
            t_ratio = float(rev_idx) / 239.0

        ease = 0.5 * (1.0 - np.cos(np.pi * t_ratio))
        s = 1.0 + 0.1505 * ease

        out = apply_frame_composite(frame_raw, s, card_overlays)

        if idx == 0:
            poster_frame = out.copy()

        pipe.stdin.write(out.tobytes())
        if idx % 60 == 0:
            print(f"  frame {idx}/{total_loop} (zoom={s:.4f})")

    pipe.stdin.close()
    pipe.wait()
    print("Encoding complete!")

    if os.path.exists(temp_out) and os.path.getsize(temp_out) > 500_000:
        cv2.imwrite(OUT_POSTER, poster_frame)
        os.replace(temp_out, OUT_VIDEO)
        print(f"Deployed ghost-free universe to {OUT_VIDEO} and {OUT_POSTER}")
    else:
        print("ERROR: output file too small or missing!")


if __name__ == "__main__":
    run()
